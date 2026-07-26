const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();
const db = admin.firestore();
setGlobalOptions({ maxInstances: 10, region: 'us-central1' });

const hash = value => crypto.createHash('sha256').update(String(value)).digest('hex');
const now = () => admin.firestore.FieldValue.serverTimestamp();

exports.ensureProfile = onCall(async request => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Login required.');
  const uid = request.auth.uid;
  const userRef = db.collection('users').doc(uid);
  const counterRef = db.collection('_system').doc('payIdCounter');

  const payId = await db.runTransaction(async tx => {
    const userSnap = await tx.get(userRef);
    if (userSnap.exists && userSnap.data().payId) return userSnap.data().payId;

    const counterSnap = await tx.get(counterRef);
    const nextNumber = Math.max(100001, Number(counterSnap.data()?.nextNumber || 100001));
    const nextPayId = `EQP${nextNumber}`;

    tx.set(counterRef, { nextNumber: nextNumber + 1, updatedAt: now() }, { merge: true });
    tx.set(userRef, {
      email: String(request.auth.token.email || '').toLowerCase(),
      payId: nextPayId,
      walletBalance: userSnap.exists ? Number(userSnap.data().walletBalance || 0) : 0,
      role: userSnap.exists ? (userSnap.data().role || 'customer') : 'customer',
      accountStatus: userSnap.exists ? (userSnap.data().accountStatus || 'active') : 'active',
      createdAt: userSnap.exists ? (userSnap.data().createdAt || now()) : now(),
      updatedAt: now()
    }, { merge: true });
    return nextPayId;
  });

  return { success: true, payId };
});

exports.setTransactionPin = onCall(async request => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Login required.');
  const pin = String(request.data?.pin || '');
  if (!/^\d{6}$/.test(pin)) throw new HttpsError('invalid-argument', 'PIN must be exactly 6 digits.');
  await db.collection('users').doc(request.auth.uid).set({
    transactionPinHash: hash(pin),
    transactionPinSetAt: now(),
    updatedAt: now()
  }, { merge: true });
  return { success: true };
});

exports.transferMoney = onCall(async request => {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Please login.');
  const senderUid = request.auth.uid;
  const data = request.data || {};
  const lookup = String(data.receiverLookup || '').trim();
  const pin = String(data.pin || '');
  const note = String(data.note || '').trim().slice(0, 200);
  const amount = Number(data.amount);

  if (!lookup || !Number.isFinite(amount) || amount <= 0 || amount > 200000)
    throw new HttpsError('invalid-argument', 'Receiver and valid amount are required.');
  if (!/^\d{6}$/.test(pin)) throw new HttpsError('invalid-argument', 'Enter a valid 6-digit PIN.');

  let receiver = null;
  const direct = await db.collection('users').doc(lookup).get();
  if (direct.exists) receiver = direct;
  if (!receiver) {
    for (const field of ['payId', 'email']) {
      const value = field === 'email' ? lookup.toLowerCase() : lookup.toUpperCase();
      const q = await db.collection('users').where(field, '==', value).limit(1).get();
      if (!q.empty) { receiver = q.docs[0]; break; }
    }
  }
  if (!receiver) throw new HttpsError('not-found', 'Receiver not found.');
  if (receiver.id === senderUid) throw new HttpsError('failed-precondition', 'Cannot pay yourself.');

  const senderRef = db.collection('users').doc(senderUid);
  const receiverRef = receiver.ref;
  const transferId = db.collection('_ids').doc().id;

  await db.runTransaction(async tx => {
    const [senderSnap, receiverSnap] = await Promise.all([tx.get(senderRef), tx.get(receiverRef)]);
    if (!senderSnap.exists || !receiverSnap.exists) throw new HttpsError('not-found', 'Account not found.');
    const sender = senderSnap.data();
    const recipient = receiverSnap.data();
    if (sender.accountStatus === 'frozen') throw new HttpsError('permission-denied', 'Account is frozen.');
    if (!sender.transactionPinHash || hash(pin) !== sender.transactionPinHash)
      throw new HttpsError('permission-denied', 'Incorrect 6-digit PIN.');

    const senderBalance = Number(sender.walletBalance || 0);
    const receiverBalance = Number(recipient.walletBalance || 0);
    if (senderBalance < amount) throw new HttpsError('failed-precondition', 'Insufficient balance.');

    const timestamp = now();
    tx.update(senderRef, { walletBalance: senderBalance - amount, updatedAt: timestamp });
    tx.update(receiverRef, { walletBalance: receiverBalance + amount, updatedAt: timestamp });
    tx.set(senderRef.collection('transactions').doc(transferId), {
      title: `Paid to ${recipient.fullName || recipient.payId || 'user'}`,
      amount, type: 'debit', status: 'success', receiverUid: receiver.id,
      receiverPayId: recipient.payId || '', note, referenceId: transferId, createdAt: timestamp
    });
    tx.set(receiverRef.collection('transactions').doc(transferId), {
      title: `Received from ${sender.fullName || sender.payId || 'user'}`,
      amount, type: 'credit', status: 'success', senderUid,
      senderPayId: sender.payId || '', note, referenceId: transferId, createdAt: timestamp
    });
  });

  return { success: true, transferId, message: `₹${amount.toFixed(2)} sent successfully.` };
});

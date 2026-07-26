EQUILA PAY V51

FIXED
- Automatic sequential Equila Pay IDs: EQP100001, EQP100002, ...
- 6-digit PIN now saves through secure Cloud Function.
- Wallet transfer now sends the correct PIN field to Cloud Function.
- Wallet balance debit/credit and transaction records remain server-side.
- Updated Firestore rules protect wallet, admin role, Pay ID, and PIN hash.

DEPLOY
1. Publish firestore.rules in Firebase Console.
2. In terminal:
   cd functions
   npm install
   firebase deploy --only functions
3. Open the site through a local server and log in once.
4. Call ensureProfile from your app after login to assign a Pay ID to users who do not have one.

NOTE
Existing customers keep their current Pay ID. New customers receive sequential IDs.
Real banking, UPI, BBPS, AEPS, DMT and settlement still require a licensed provider and secure server integration.

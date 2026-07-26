EQUILA PAY V34
- Fixed 6-digit PIN save flow and clearer errors.
- Fixed wallet transfer: Cloud Function now finds receiver by UID, Pay ID or email.
- Customer service request status now appears without requiring a composite Firestore index.
- Added Indian bank dropdown.
- Added Jio, Airtel, Vi, BSNL, MTNL recharge operators.

IMPORTANT FOR WALLET TRANSFER:
1. cd functions
2. npm install
3. firebase deploy --only functions

Publish firestore.rules in Firebase Console.

EQUILA PAY V50 - FINAL DEMO BUILD

New customer modules:
- services-v50.html: Bank, UPI, mobile recharge, DTH, electricity, gas, water, broadband, FASTag and withdraw requests with live status.
- beneficiaries-v50.html: bank, UPI and mobile beneficiaries.
- kyc-v50.html: PAN + Aadhaar last 4 digits + address KYC workflow.

New admin module:
- admin/v50-console.html: users, wallet total, pending requests, KYC, request actions, remarks, wallet adjustment, broadcasts and CSV export.

Backend:
- Cloud Functions: ensureProfile, setTransactionPin, transferMoney.
- Updated firestore.rules for all V50 collections.

IMPORTANT SETUP:
1. Open Firebase Console > Firestore Database > Rules.
2. Paste firestore.rules and click Publish.
3. Run: cd functions && npm install && firebase deploy --only functions
4. Run site locally: python3 -m http.server 5500
5. Customer: http://localhost:5500/services-v50.html
6. Admin: http://localhost:5500/admin/v50-console.html
7. Admin user document must contain role:"admin" or isAdmin:true.

This is a Firebase demo/operations workflow. Actual UPI, bank settlement, BBPS, AEPS, DMT or payout requires a licensed payment provider, compliance onboarding and secure server-side API integration.

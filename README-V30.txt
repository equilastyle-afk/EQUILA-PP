EQUILA PAY V30
================

V27 - Add-money request workflow
V28 - Admin approval/rejection console
V29 - Atomic wallet credit and admin audit logs
V30 - User request tracking, search/filter, dashboard counts and duplicate-approval protection

FLOW
1. Customer submits amount + payment reference from add-money.html.
2. Request stays pending and wallet is unchanged.
3. Admin opens admin/add-money-requests.html.
4. Approve credits the user wallet exactly once and creates a transaction record.
5. Reject leaves wallet unchanged.
6. Wallet-to-wallet payments continue through the transferMoney Cloud Function and do not require admin approval.

REQUIRED
- Publish firestore.rules in Firebase Console.
- Admin user must have isAdmin=true or role=admin.
- For secure production use, move approval and wallet credit to a deployed Cloud Function/server.
- This project does not verify actual bank/UPI receipt authenticity.

RUN
python3 -m http.server 5500
User: http://localhost:5500/login.html
Admin: http://localhost:5500/admin/index.html
Approvals: http://localhost:5500/admin/add-money-requests.html

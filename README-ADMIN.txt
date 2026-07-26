EQUILA PAY ADMIN PANEL

Open: http://localhost:5500/admin/index.html

Admin access requirement:
In Firestore, users/{your-admin-uid} must include either:
  role: "admin"
or:
  isAdmin: true

Pages included:
- admin/index.html (overview)
- admin/users.html
- admin/transactions.html
- admin/kyc.html
- admin/notifications.html
- admin/settings.html

Important: Add Firestore Security Rules for admin-only data access before production.

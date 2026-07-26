EQUILA PAY V32

Added customer Bank Transfer, UPI Payment and Phone Bill request forms.
Admin can see bank account holder name, bank name, account number, IFSC, branch, UPI ID, mobile number, operator, amount and customer identity.
Requests move through Pending, Processing, Completed or Rejected.

Open customer page: transfer-services.html
Open admin page: admin/payment-requests.html
Publish firestore.rules before testing.

Security note: this version records and reviews payment requests. Real money movement and wallet debits should be performed by a trusted backend or Firebase Cloud Function, not browser code.

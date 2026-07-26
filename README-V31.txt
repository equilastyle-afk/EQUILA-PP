EQUILA PAY V31

NEW CUSTOMER ADD-MONEY STATUS FLOW
- After a customer submits an add-money request, the page displays Payment is Processing.
- Processing remains visible until an administrator approves or rejects the request.
- Dashboard displays a live pending-payment card.
- Approval automatically removes the pending card and updates wallet balance through the existing admin transaction flow.
- Request history labels: Processing, Success, Rejected.

Run: python3 -m http.server 5500
User: http://localhost:5500/login.html
Admin: http://localhost:5500/admin/index.html

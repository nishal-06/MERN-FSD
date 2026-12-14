# Exercise 03: Bank Loan Requests API

1. Start MongoDB.
2. `npm install`
3. Copy `.env.example` to `.env` and set JWT_SECRET:
   `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
4. `npm run create-admin`, then remove ADMIN_PASSWORD from `.env`.
5. `npm start`, then open GET http://localhost:5000/health
6. Run the 42 Postman tests from Section 9 of the problem statement.

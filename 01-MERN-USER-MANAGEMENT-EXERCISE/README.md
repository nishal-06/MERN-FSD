# Exercise 01 - User Management (CRUD) API

Express + Mongoose + MongoDB REST API, organised as route -> controller -> service -> model with a central error handler.

## Setup
```bash
npm install
cp .env.example .env     # then edit MONGO_URI if needed
npm start                # or: npm run dev
```
`.env`
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/user_management
```

## Endpoints
| Operation | Method | Route | Success |
|---|---|---|---|
| Health check | GET | /health | 200 |
| addUser | POST | /api/users | 201 |
| getAllUsers | GET | /api/users | 200 |
| getAUser | GET | /api/users/:id | 200 |
| updateUser | PATCH | /api/users/:id | 200 |
| deleteUser | DELETE | /api/users/:id | 200 |

Errors: 400 validation / invalid id / empty PATCH body, 404 user or route not found, 409 duplicate email, 500 unexpected.

## User fields
`name` (required, trimmed), `email` (required, unique, lowercase, regex), `password` (8+ chars, upper + lower + special, stored as bcrypt hash, never returned), `age` (>= 18), `role` (USER | ADMIN, default USER). Timestamps enabled.

## Testing
Import `MERN-FSD-User-Management.postman_collection.json` into Postman and run the collection (26 requests, each asserts the expected status code).

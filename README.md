# E-Commerce Store

A full-stack e-commerce store, currently in early development. The Express backend, MongoDB connection and JWT authentication are in place; products, cart and payments are next.

## Tech Stack

**In use:** Node.js, Express, MongoDB (Mongoose), JWT auth with httpOnly cookies, bcrypt password hashing

**Frontend:** React, Vite, Tailwind CSS, React Router, Zustand

**Planned:** Redis (caching and sessions), Stripe (payments), Cloudinary (product images)

## Setup

### Backend

```bash
npm install
cp .env.example .env   # then set MONGO_URI and JWT_SECRET
npm run dev
```

The API runs on `http://localhost:5001` by default.

For a local database, run MongoDB in Docker and keep the default `MONGO_URI`:

```bash
docker run -d --name ecommerce-mongo -p 27017:27017 mongo:7
```

### Frontend

In a second terminal, with the backend running:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite forwards `/api` requests to the backend, so the auth cookie works without any CORS setup.

## API

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create an account (`name`, `email`, `password`) and sign in |
| POST | `/api/auth/login` | No | Sign in with `email` and `password` |
| POST | `/api/auth/logout` | No | Clear the session cookie |
| GET | `/api/auth/profile` | Yes | Get the signed-in user |

Signing up or logging in sets an `httpOnly` cookie containing a JWT that lasts 7 days. Passwords are hashed with bcrypt and never returned by the API.

### Example

```bash
curl -X POST http://localhost:5001/api/auth/signup \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"name":"Shrey","email":"shrey@example.com","password":"secret123"}'

curl http://localhost:5001/api/auth/profile -b cookies.txt
```

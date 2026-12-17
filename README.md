# E-Commerce Store

A full-stack e-commerce store, currently in early development. The Express backend and MongoDB connection are set up; authentication is next.

## Tech Stack

**In use:** Node.js, Express, MongoDB (Mongoose)

**Planned:** Redis (caching and sessions), Stripe (payments), Cloudinary (product images), JWT auth, Tailwind (frontend)

## Setup

```bash
npm install
cp .env.example .env   # then set MONGO_URI
npm run dev
```

The API runs on `http://localhost:5001` by default.

## API

| Method | Endpoint | Status |
|---|---|---|
| POST | `/api/auth/signup` | Placeholder |
| POST | `/api/auth/login` | Placeholder |
| POST | `/api/auth/logout` | Placeholder |

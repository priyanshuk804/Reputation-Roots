# Micro Marketplace App

A full-stack micro marketplace application consisting of a Node.js backend, a React web app, and a React Native mobile app.

## Project Structure
- `/backend`: Node.js + Express + SQLite (Prisma)
- `/web`: React + Vite + Tailwind CSS
- `/mobile`: React Native + Expo

## Features
- **Authentication**: JWT-based login and registration.
- **Product Management**: CRUD operations for products (Backend).
- **Listing & Search**: Browse products with real-time search and pagination.
- **Favorites**: Add/remove products from your personal favorites list.
- **Animations**: Framer Motion for web micro-interactions.
- **Responsive Design**: Fully responsive web UI.

## Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. `cp env.example .env`
4. `npx prisma generate`
5. `npx prisma db push`
6. `node seed.js` (Seeds 10 products and 2 users)
7. `npm start` (Runs on port 5000)

### Web App
1. `cd web`
2. `npm install`
3. `npm run dev`

### Mobile App
1. `cd mobile`
2. `npm install`
3. `npx expo start`

## Test Credentials
- **User 1**: `user1@example.com` / `password123`
- **User 2**: `user2@example.com` / `secret456`

## API Endpoints
- `POST /auth/register`: Register a new user
- `POST /auth/login`: Login and receive JWT
- `GET /products`: List products (with `search`, `page`, `limit` queries)
- `GET /products/:id`: Get product details
- `POST /products/:id/favorite`: Add to favorites (Protected)
- `DELETE /products/:id/favorite`: Remove from favorites (Protected)

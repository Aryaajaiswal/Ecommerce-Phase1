
# Phase-1 E-commerce (React + Node + MongoDB)

This repo contains a minimal full-stack project for an e-commerce products listing with pagination and filters.

## Structure
- backend/  -- Express + Mongoose API, seeder
- frontend/ -- Vite + React frontend displaying products, filters and pagination

## Quick start (local)
1. Start MongoDB locally or use Atlas.
2. Backend:
   - cd backend
   - npm install
   - set MONGO_URI if needed
   - npm run seed   # seeds sample products
   - npm run dev    # starts server on port 5000
3. Frontend:
   - cd frontend
   - npm install
   - npm run dev    # starts dev server (default 5173)
   - open browser to the frontend URL

## Notes
- The `/api/seed` HTTP endpoint is included for development convenience and is **not protected**. Do not expose it in production.
- Customize `backend/seed/products.json` for realistic data and images.

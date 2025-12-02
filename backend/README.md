
# Backend (Phase-1)

## Setup
- Copy `.env.example` to `.env` and set MONGO_URI if needed.
- Install:
```
cd backend
npm install
```

## Seed DB
Either:
- Run the seeder script:
```
npm run seed
```
(make sure MongoDB is reachable via MONGO_URI)

- Or use HTTP seed (dev only):
Start the server (npm run dev) then POST to:
`POST http://localhost:5000/api/seed`

## Run
```
npm run dev
# or
npm start
```

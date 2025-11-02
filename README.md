# EcoBasket (MERN Grocery Delivery MVP)

End-to-end MERN stack app (Instamart/Blinkit style) with real-time order tracking via Socket.io.

## Tech
- Client: Vite + React, React Router, Socket.io client
- Server: Node.js, Express, MongoDB + Mongoose, JWT auth, Socket.io
- Tests: Jest, Supertest, mongodb-memory-server (server). Vitest + RTL (client)
- DevOps: Dockerfiles (client/server) + docker-compose (MongoDB)

## Quick Start

1) Clone and create envs
```
cp .env.example .env
cp server/.env.example server/.env
```
Update values if needed.

2) Install deps
```
npm install
npm run install:all
```

3) Seed DB (creates admin and sample products)
```
npm run seed
```

4) Run dev (two terminals)
```
# Terminal A (server)
npm run server

# Terminal B (client)
npm run client
```
Server: http://localhost:5000
Client: http://localhost:5173

Or run both via workspace script:
```
npm run dev
```

5) Tests
```
# Server tests
npm run test:server

# Client tests
npm run test:client
```

## Env Vars

Root `.env` (optional for docker-compose):
```
CLIENT_URL=http://localhost:5173
```

Server `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecobasket
JWT_SECRET=supersecretchangeme
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@ecobasket.com
ADMIN_PASSWORD=Admin@123
```

## Admin Login
- email: admin@ecobasket.com
- password: Admin@123

## API Base
- `http://localhost:5000/api`

## Postman/OpenAPI
- Postman collection: `docs/EcoBasket.postman_collection.json`
- OpenAPI: `docs/openapi.yaml` (minimal)

## Docker
```
docker-compose up --build
```
- Client: http://localhost:5173
- Server: http://localhost:5000
- MongoDB: mongodb://localhost:27017/ecobasket

## Scripts
- `npm run dev` – start server and client concurrently
- `npm run server` – start backend with nodemon
- `npm run client` – start Vite dev server
- `npm run seed` – seed admin + sample products
- `npm run test:server` – Jest tests (backend)
- `npm run test:client` – Vitest tests (frontend)
- `npm run lint:server` / `npm run lint:client`

## Flow
1) Signup → Login.
2) Browse products, add to cart (localStorage).
3) Checkout → creates order → joins `order_<orderId>` room.
4) Admin updates order status → Socket broadcasts → client toasts + progress bar moves.

## Deployment
- Heroku-like Procfile provided for server (`web: node src/index.js`).
- Adapt `CLIENT_URL`, `MONGO_URI`, `JWT_SECRET` accordingly.


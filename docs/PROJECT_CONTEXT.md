# Electronics Store: Project Context

## 1. Project
Single-vendor electronics e-commerce website (earbuds, headphones, smartwatches, speakers, chargers).
Brand name: to be decided. Design direction: Nova (premium minimal, white background, graphite text, orange accent).

## 2. Tech Stack
- Frontend: React, Vite, JavaScript, Tailwind CSS, React Router, Axios
- Backend: Node.js, Express.js (REST API, modular monolith)
- Database: PostgreSQL (planned)
- Auth: JWT + bcrypt (planned)
- Payments: Cash on Delivery first

## 3. Folder Structure
- `client/`: React app
- `server/`: Express API (`src/app.js`, `src/server.js`)
- `database/`: schema and seed files (planned)
- `docs/`: project documentation

## 4. Current Status
Phase 0 (Project Foundation):
- [x] Folder structure created
- [x] React + Vite client running on port 5173
- [x] Express server running on port 5000
- [x] Health check API: `GET /api/health`
- [x] Frontend connected to backend with Axios
- [x] Tailwind CSS configured
- [x] ESLint passing
- [x] Git + GitHub setup
- [x] Server `.env.example` and client `.env.example`

## 5. Next Steps
1. Finish Phase 0 (`.env.example` files)
2. Phase 1: PostgreSQL connection, schema design, seed data
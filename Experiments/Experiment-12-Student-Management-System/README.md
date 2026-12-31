# Experiment 12: Student Management System (SMS)

## Aim

Design, build, Dockerize, and prepare for Render deployment a complete full-stack **Student Management System (SMS)** using **React**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**.

## Technologies Used

- **Frontend:** React 19, Vite 6, responsive modern CSS
- **Backend:** Node.js, Express `^4.21.2`, Mongoose `^9.0.0`, `cors`, `morgan`, `dotenv`
- **Database:** MongoDB (verified locally against MongoDB Server 9.0; MongoDB Atlas compatible)
- **Containerization:** Docker (`node:22-alpine`, `nginx:1.27-alpine`, `mongo:7`) & Docker Compose
- **Deployment Target:** Render (Blueprint included in `render.yaml`)

## Folder Structure

```text
Experiment-12-Student-Management-System/
├── backend/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/errorHandler.js
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── seed.js
│   ├── server.js
│   └── test-api.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── SearchFilterBar.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentTable.jsx
│   │   │   └── Toast.jsx
│   │   ├── services/studentApi.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── .env.example
├── docker-compose.yml
├── render.yaml
└── README.md
```

## Key Features

- **Add students** with validation (name, unique roll number, unique email, age, branch, semester, optional phone)
- **View students** in a clean responsive table with summary stat cards (total, avg age, active branches, highest semester)
- **Search, filter & sort** by name/roll number/email, branch, and sort order
- **Update students** via a pre-filled modal form
- **Delete students** with a confirmation dialog
- **Live API health indicator** in the dashboard header
- **Idempotent seed script** (`npm run seed`) with 5 sample student records
- **Production-ready Dockerfiles, Compose stack, and Render Blueprint**

## Verification & Deployment Status

- **Backend API & MongoDB CRUD tests:** Passed locally against MongoDB Server 9.0 (`npm test` → 7/7 checks passed, 5 sample records seeded).
- **Frontend Production Build:** Passed locally (`npm run build` via Vite → clean bundle in `dist/`).
- **Docker Container Build/Run:** Not executed here because Docker CLI is not installed on the local machine.
- **Render Deployment:** **Prepared, not yet deployed** (`render.yaml` and environment templates are ready; live deployment requires connecting the GitHub repository and Atlas URI in your Render account).

## Local Development Setup

### 1. Start Backend

```bash
cd Experiments/Experiment-12-Student-Management-System/backend
npm install
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm run seed           # Seeds 5 sample students into smsDB.students
npm start              # Starts API on http://localhost:5000
```

### 2. Start Frontend (in a second terminal)

```bash
cd Experiments/Experiment-12-Student-Management-System/frontend
npm install
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm run dev            # Opens UI on http://localhost:5173
```

### 3. Run Automated Backend Tests

```bash
cd Experiments/Experiment-12-Student-Management-System/backend
npm test
```

## Docker Compose Execution

```bash
cd Experiments/Experiment-12-Student-Management-System
docker compose up --build -d
```

- Frontend UI: `http://localhost:8080`
- Backend API: `http://localhost:5000/api/health`
- Stop stack: `docker compose down`

## Deployment Instructions (Render)

1. Push this repository (`Backend_FSD`) to GitHub.
2. Create a free MongoDB Atlas cluster and copy your connection string (`MONGODB_URI`).
3. In Render, choose **New → Blueprint** and select `https://github.com/jaiswalranjana/Backend_FSD`.
4. Render reads `Experiments/Experiment-12-Student-Management-System/render.yaml` and provisions:
   - **`sms-backend-api`** (Docker Web Service)
   - **`sms-frontend-ui`** (Static Site built via `npm ci && npm run build`)
5. Set the following secret/environment variables in Render (never commit real values):
   - Backend (`sms-backend-api`):
     - `MONGODB_URI` = your MongoDB Atlas SRV string (include `/smsDB`)
     - `CORS_ORIGIN` = your deployed frontend URL (e.g., `https://sms-frontend-ui.onrender.com`)
   - Frontend (`sms-frontend-ui`):
     - `VITE_API_BASE_URL` = your deployed backend URL + `/api` (e.g., `https://sms-backend-api.onrender.com/api`)
6. Trigger a redeploy on the frontend after setting `VITE_API_BASE_URL` so Vite embeds it into the production bundle.
7. Verify `https://<backend>/api/health` returns `{"status":"ok","database":"connected"}` and test CRUD in the live UI.

## Environment Variables

| Scope | Variable | Example |
|-------|----------|---------|
| Backend | `PORT` | `5000` |
| Backend | `NODE_ENV` | `development` / `production` |
| Backend | `MONGODB_URI` | `mongodb://127.0.0.1:27017/smsDB` |
| Backend | `CORS_ORIGIN` | `http://localhost:5173` |
| Frontend | `VITE_API_BASE_URL` | `http://localhost:5000/api` |

## Important Concepts Learned

- Full-stack separation of concerns (React UI ↔ REST API ↔ MongoDB)
- MVC backend design with controllers, models, routes, and centralized error middleware
- MongoDB aggregation pipeline (`$group`, `$avg`, `$addToSet`, `$max`) for dashboard stats
- Multi-stage Docker builds (`node:22-alpine` → `nginx:1.27-alpine`)
- Production deployment configuration using Render Blueprints and environment variables

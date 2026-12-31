# Experiment 11: Dockerization of Node.js + MongoDB App

## Aim

Dockerize a Node.js + Express + MongoDB application by writing a production-ready `Dockerfile`, `.dockerignore`, and `docker-compose.yml`, configuring environment variables, and documenting container build/run commands.

## Technologies Used

- Docker & Docker Compose (`node:22-alpine`, `mongo:7`)
- Node.js (v22 in container; verified locally on v24.13.1)
- Express `^4.21.2`
- Mongoose `^9.0.0` (verified locally against MongoDB Server 9.0)
- `dotenv`

## Folder Structure

```text
Experiment-11-Dockerization/
├── models/
│   └── Student.js
├── .dockerignore
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Verification Status

- **Node.js + MongoDB API:** Verified locally (`GET /health` returned `{"status":"ok","database":"connected"}`).
- **Docker Container Build/Run:** Not executed in this environment because the `docker` CLI is not installed on the host machine. Run the commands below on a machine with Docker Desktop / Docker Engine installed to build and verify the containers.

## Installation & Execution (With Docker)

```bash
cd Experiments/Experiment-11-Dockerization

# Build and start MongoDB + Node.js API containers
docker compose up --build

# Run detached (background)
docker compose up --build -d

# Check container status and logs
docker compose ps
docker compose logs -f app

# Stop containers (preserve MongoDB volume)
docker compose down

# Stop containers AND remove persisted volume
docker compose down -v
```

### Standalone Docker Image Commands

```bash
# Build image manually
docker build -t backend-fsd-exp11 .

# Run image connected to an external MongoDB URI
docker run --rm -p 5002:5002 \
  -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB_docker" \
  backend-fsd-exp11
```

## Running Without Docker (Local Node.js)

```bash
cd Experiments/Experiment-11-Dockerization
npm install
cp .env.example .env
npm start
```

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `5002` | HTTP port exposed by the Express server |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/studentDB_docker` | MongoDB connection string (`mongodb://mongo:27017/studentDB_docker` inside Compose) |
| `NODE_ENV` | `production` (in Docker) | Runtime environment mode |

## Expected Output

When running:
- `GET http://localhost:5002/health` → `{"status":"ok","database":"connected"}`
- `GET http://localhost:5002/students` → `{"count":0,"data":[]}`
- `POST http://localhost:5002/students` → `201 Created`

## Explanation of Implementation

- **`Dockerfile`**: Uses lightweight `node:22-alpine`, copies `package*.json` first for cached `npm ci --omit=dev`, drops privileges with `USER node`, exposes `5002`, and configures a container `HEALTHCHECK` against `/health`.
- **`.dockerignore`**: Prevents `node_modules`, `.env`, `.git`, and docs from bloating the image or leaking secrets.
- **`docker-compose.yml`**: Runs `mongo:7` with a named volume (`mongo_data`) and healthcheck, then starts `app` only after MongoDB reports healthy on the shared `fsd-net` bridge network.

## Important Concepts Learned

- Writing clean, secure, non-root Dockerfiles with layer caching
- Multi-container orchestration using Docker Compose, healthchecks, and bridge networks
- Persisting MongoDB data across container restarts via named volumes
- Passing environment-specific database URLs securely at runtime

# Backend_FSD — FSD Workshop-I (Semester III)

Complete practical work repository for **B.Tech Semester III — Full Stack Development (FSD) Workshop-I** (**Course Code:** `25VA351`).

- **GitHub Repository:** https://github.com/jaiswalranjana/Backend_FSD
- **Branch:** `main`
- **Author:** Ranjana Jaiswal

---

## Complete Experiment Index

| Exp. | Title | Folder & Documentation | Key Concepts / Stack |
|------|-------|------------------------|----------------------|
| **01** | Node.js Events & Event Loop | [`Experiments/Experiment-01-Node-Events/`](./Experiments/Experiment-01-Node-Events/README.md) | Custom `EventEmitter`, DOM-like simulation, `nextTick`, `Promise`, `setTimeout`, `setImmediate` |
| **02** | File System Operations | [`Experiments/Experiment-02-File-System/`](./Experiments/Experiment-02-File-System/README.md) | Async (`fs/promises`) & Sync (`fs.*Sync`) Create, Read, Append, Rename, Stat, Delete |
| **03** | Basic HTTP Server | [`Experiments/Experiment-03-HTTP-Server/`](./Experiments/Experiment-03-HTTP-Server/README.md) | `http.createServer()`, `Hello World`, custom headers, status codes (`200`, `204`, `404`, `405`) |
| **04** | GraphQL API | [`Experiments/Experiment-04-GraphQL-API/`](./Experiments/Experiment-04-GraphQL-API/README.md) | Express, `graphql`, `graphql-http`, schema, queries, mutations, built-in explorer |
| **05** | HTTP Routing | [`Experiments/Experiment-05-HTTP-Routing/`](./Experiments/Experiment-05-HTTP-Routing/README.md) | Pure Node.js `GET`, `POST`, `PUT`, `DELETE`, JSON parsing, validation, error handling |
| **06** | Express HTML Routes | [`Experiments/Experiment-06-Express-HTML-Routes/`](./Experiments/Experiment-06-Express-HTML-Routes/README.md) | Express + `fs.readFile()` serving `/`, `/about`, `/contact`, and custom `404.html` |
| **07** | MongoDB Setup | [`Experiments/Experiment-07-MongoDB-Setup/`](./Experiments/Experiment-07-MongoDB-Setup/README.md) | MongoDB driver, `studentDB`, `students` collection with `$jsonSchema` validator & unique index |
| **08** | MongoDB CRUD Operations | [`Experiments/Experiment-08-MongoDB-CRUD/`](./Experiments/Experiment-08-MongoDB-CRUD/README.md) | `insertMany` (5 records), `find` (`$gt: 20`), `updateOne` (`$set`), `deleteOne` |
| **09** | Student REST API | [`Experiments/Experiment-09-Student-REST-API/`](./Experiments/Experiment-09-Student-REST-API/README.md) | Express + Mongoose MVC REST API with validation, filtering & centralized error handling |
| **10** | GitHub Submission | [`Experiments/Experiment-10-GitHub-Submission/`](./Experiments/Experiment-10-GitHub-Submission/README.md) | Clean structure, `.gitignore`, documentation, security hygiene & submission checklist |
| **11** | Dockerization | [`Experiments/Experiment-11-Dockerization/`](./Experiments/Experiment-11-Dockerization/README.md) | `Dockerfile` (`node:22-alpine`, non-root), `.dockerignore`, `docker-compose.yml` (`app` + `mongo`) |
| **12** | Student Management System (SMS) | [`Experiments/Experiment-12-Student-Management-System/`](./Experiments/Experiment-12-Student-Management-System/README.md) | Full-stack React 19 + Vite + Express + MongoDB + Docker Compose + Render Blueprint (`render.yaml`) |

> **Preserved Coursework:** Existing repository directories (`Assignment/`, `ClassWork/`, and `TEST/`) from earlier Semester III sessions are preserved intact alongside the 12 structured experiments.

---

## Technologies Used

- **Runtime:** Node.js (v18+ recommended; verified on `v24.13.1`)
- **Backend Frameworks:** Node.js core (`events`, `fs`, `http`), Express.js (`^4.21.2`)
- **APIs:** RESTful JSON APIs, GraphQL (`graphql` + `graphql-http`)
- **Database:** MongoDB (verified locally on MongoDB Server `9.0`; MongoDB Atlas compatible), Mongoose (`^9.0.0`), official `mongodb` driver (`^8.0.0`)
- **Frontend:** React 19, Vite 6, responsive CSS
- **DevOps & Deployment:** Docker, Docker Compose, Nginx, Render Blueprint (`render.yaml`)
- **Version Control:** Git & GitHub

---

## Prerequisites

- **Node.js** v18+ and **npm** v9+
- **MongoDB** (local service on port `27017` or MongoDB Atlas URI) — required for Experiments `07`, `08`, `09`, `11`, and `12`
- **Docker & Docker Compose** *(optional)* — required only for running containers in Experiments `11` and `12`
- **Git** — for cloning and contributing

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/jaiswalranjana/Backend_FSD.git
cd Backend_FSD

# Experiments 01, 02, 03, 05 (zero external dependencies)
cd Experiments/Experiment-01-Node-Events && npm start
cd ../Experiment-02-File-System && npm start
cd ../Experiment-03-HTTP-Server && npm test
cd ../Experiment-05-HTTP-Routing && npm test

# Experiments 04 & 06 (Express dependencies)
cd ../Experiment-04-GraphQL-API && npm install && npm test
cd ../Experiment-06-Express-HTML-Routes && npm install && npm test

# Experiments 07, 08, 09 (MongoDB required)
cd ../Experiment-07-MongoDB-Setup && npm install && npm start
cd ../Experiment-08-MongoDB-CRUD && npm install && npm start
cd ../Experiment-09-Student-REST-API && npm install && npm test

# Experiment 12: Full-Stack Student Management System
cd ../Experiment-12-Student-Management-System/backend && npm install && npm run seed && npm start
# In a second terminal:
cd Experiments/Experiment-12-Student-Management-System/frontend && npm install && npm run dev
```

Refer to each experiment's `README.md` for detailed environment setup (`.env.example`), API examples, expected outputs, and troubleshooting.

---

## Project Highlights

- Every experiment (`01`–`12`) is **independently runnable** with its own `package.json` and comprehensive `README.md`.
- **Automated verification scripts** included for HTTP, GraphQL, Express HTML routes, Mongoose REST API, and SMS backend API.
- **Zero npm audit vulnerabilities** across all newly added experiment packages.
- **Security-first Git hygiene**: comprehensive `.gitignore`, `.env.example` templates everywhere, zero hardcoded credentials, and no tracked `node_modules/`.
- **Production-ready full-stack capstone (Exp 12)** with live health check, search/filter/sort, MongoDB stats aggregation, modal forms, confirmation dialogs, toast notifications, Docker Compose stack, and Render Blueprint.

---

## Repository Information

- **Repository:** `Backend_FSD`
- **URL:** https://github.com/jaiswalranjana/Backend_FSD
- **License:** ISC (Academic Lab Submission)

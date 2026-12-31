# Experiment 12: Deployment & Operations Runbook (Render + Docker)

> **Status:** Prepared and ready for deployment. No live Render deployment is claimed in this repository until you link GitHub and supply secrets in your Render dashboard.

## 1. Pre-Deployment Checklist

- MongoDB Atlas cluster created (M0 free tier works) with database user credentials saved outside Git.
- Atlas Network Access configured to allow Render egress IPs (or `0.0.0.0/0` only if required for dynamic hosting, with strong database passwords).
- Local verification completed:
  - Backend: `cd backend && npm test` (all 7 checks passing)
  - Frontend: `cd frontend && npm run build` (clean Vite production build)

## 2. Deploy via Render Blueprint (`render.yaml`)

1. Sign in to [Render](https://render.com) and click **New → Blueprint**.
2. Connect repository `https://github.com/jaiswalranjana/Backend_FSD` on branch `main`.
3. Render detects `Experiments/Experiment-12-Student-Management-System/render.yaml` and creates:
   - `sms-backend-api` (Docker Web Service, port `5000`, health check `/api/health`)
   - `sms-frontend-ui` (Static Site publishing `frontend/dist`)
4. Configure environment variables in the Render dashboard:
   - **`sms-backend-api`**:
     - `MONGODB_URI`: `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/smsDB?retryWrites=true&w=majority`
     - `CORS_ORIGIN`: `https://<your-frontend-service>.onrender.com`
   - **`sms-frontend-ui`**:
     - `VITE_API_BASE_URL`: `https://<your-backend-service>.onrender.com/api`
5. Trigger a manual rebuild/redeploy on `sms-frontend-ui` after updating `VITE_API_BASE_URL` (Vite embeds `VITE_*` variables at build time).

## 3. Post-Deployment Verification

- Open `https://<your-backend-service>.onrender.com/api/health` → confirm `{"status":"ok","database":"connected"}`.
- Open `https://<your-frontend-service>.onrender.com` → confirm Header badge displays **API Connected**.
- Add, search, edit, and delete a test student record in the UI, then verify persistence after refreshing the browser.

## 4. Common Troubleshooting

- **CORS error in browser:** Ensure `CORS_ORIGIN` matches the exact frontend origin (scheme + host, no trailing slash).
- **Frontend calls `localhost:5000` in production:** Set `VITE_API_BASE_URL` in Render and trigger a fresh frontend build.
- **Database disconnected on startup:** Check Atlas IP access list, password URL-encoding, and that `/smsDB` is included in `MONGODB_URI`.

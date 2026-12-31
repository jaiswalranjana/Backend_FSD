# Submission & Viva Verification Checklist

Use this checklist before evaluating or submitting `Backend_FSD`.

## Repository & Git Checks
- [x] Remote `origin` points to `https://github.com/jaiswalranjana/Backend_FSD.git`
- [x] Active branch is `main`
- [x] Existing useful work (`Assignment/`, `ClassWork/`, `TEST/`) preserved
- [x] No force pushes or history rewrites used
- [x] Meaningful, progressive commit messages used throughout

## Security Checks
- [x] Root `.gitignore` created and committed
- [x] `node_modules/` excluded from Git tracking
- [x] `.env` excluded from Git tracking (`.env.example` templates provided)
- [x] No hardcoded MongoDB Atlas credentials, passwords, or API keys

## Documentation Checks
- [x] Root `README.md` with complete experiment index and links
- [x] Individual `README.md` inside every experiment folder (01–12)
- [x] Clear installation, execution, and expected output sections

## Functional Checks
- [x] Experiments 01–06 run independently without external services
- [x] Experiments 07–09 verified against local MongoDB Server 9.0
- [x] Experiments 11–12 include valid Dockerfiles, `docker-compose.yml`, and Render deployment config
- [x] Experiment 12 backend API and React frontend build verified

# Experiment 10: GitHub Submission (`Backend_FSD`)

## Aim

Push the MongoDB + Express project and all FSD Workshop-I experiments to GitHub cleanly, ensuring:
- Proper root `README.md` and per-experiment `README.md` files
- Comprehensive `.gitignore` excluding `node_modules/`, `.env`, secrets, and build artifacts
- Clean, modular folder structure
- Meaningful Git commit history and verified remote synchronization

## Repository Information

- **Repository Name:** `Backend_FSD`
- **Repository URL:** https://github.com/jaiswalranjana/Backend_FSD
- **Clone URL:** `https://github.com/jaiswalranjana/Backend_FSD.git`
- **Branch:** `main`
- **Course:** B.Tech Semester III — FSD Workshop-I (`25VA351`)

## Folder Structure

```text
Experiment-10-GitHub-Submission/
├── submission-checklist.md
└── README.md
```

## Technologies Used

- Git (verified with `git version 2.51.1.windows.1`)
- GitHub (`https://github.com/jaiswalranjana/Backend_FSD`)
- Markdown documentation

## Setup & Submission Workflow Commands

```bash
# 1. Verify remote URL
git remote -v
# Expected:
# origin  https://github.com/jaiswalranjana/Backend_FSD.git (fetch)
# origin  https://github.com/jaiswalranjana/Backend_FSD.git (push)

# 2. Check repository status and staged changes
git status
git diff --staged --stat

# 3. Verify no sensitive files (.env, keys, node_modules) are tracked
git ls-files | grep -E '(^|/)\.env$|node_modules/' || echo "Clean"

# 4. Stage, commit, and push
git add <files>
git commit -m "feat: descriptive milestone message"
git push origin main

# 5. Verify commit count and remote alignment
git rev-list --count HEAD
git ls-remote origin refs/heads/main
```

## Expected Output

- `git status` shows a clean working tree (no untracked secrets or build artifacts committed).
- `git remote -v` points exclusively to `https://github.com/jaiswalranjana/Backend_FSD.git`.
- All 12 experiment folders (`Experiment-01-*` through `Experiment-12-*`) are visible on GitHub.
- No `.env` files, database credentials, or `node_modules/` folders exist in Git history/tracking.

## Security Practices Enforced

- `.gitignore` excludes `.env`, `.env.*` (while explicitly keeping `!.env.example`), `*.pem`, `*.key`, `node_modules/`, `dist/`, `build/`, and log files.
- Every project requiring credentials ships an `.env.example` template with placeholder/local values only.
- Existing coursework folders (`Assignment/`, `ClassWork/`, `TEST/`) are preserved intact.

## Important Concepts Learned

- Organizing multi-experiment full-stack repositories cleanly
- Writing clear conventional-style Git commit messages
- Protecting secrets and generated files with `.gitignore`
- Verifying remote synchronization before final submission

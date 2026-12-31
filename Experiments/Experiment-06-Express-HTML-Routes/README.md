# Experiment 06: Express HTML Routes Using `fs` Module

## Aim

Create a simple Express.js server that serves separate HTML files using the Node.js `fs` module for the routes `/`, `/about`, and `/contact` (plus shared CSS and a custom 404 page).

## Technologies Used

- Node.js (v18+ recommended; verified on v24.13.1)
- Express `^4.21.2`
- Built-in `fs` and `path` modules

## Folder Structure

```text
Experiment-06-Express-HTML-Routes/
├── public/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   ├── 404.html
│   └── style.css
├── server.js
├── test-routes.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation Instructions

```bash
cd Experiments/Experiment-06-Express-HTML-Routes
npm install
```

## Execution Commands

```bash
# Start server on http://localhost:3003
npm start

# Run automated route checks
npm test
```

## Expected Output

```text
PASS: GET / -> 200 index.html
PASS: GET /about -> 200 about.html
PASS: GET /contact -> 200 contact.html
PASS: GET /style.css -> 200 text/css
PASS: GET /does-not-exist -> 404 custom 404.html

All Experiment 6 Express HTML route checks passed!
```

## Explanation of Implementation

A shared helper `serveFileWithFs(res, fileName, contentType, statusCode)` resolves the file path inside `public/`, reads it asynchronously via `fs.readFile`, handles missing/unreadable files with a `500` status, and responds with the correct MIME type. Express maps `/`, `/about`, `/contact`, and `/style.css` explicitly and returns `404.html` with status `404` for any unmatched path.

## Important Concepts Learned

- Serving HTML documents in Express using `fs.readFile()`
- Setting proper `Content-Type` headers (`text/html`, `text/css`)
- Structuring reusable file-serving helpers to avoid duplicated route code
- Adding a fallback 404 middleware in Express

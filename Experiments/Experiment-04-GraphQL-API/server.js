/**
 * Experiment 4: GraphQL API Server using Express + graphql-http
 * Endpoints:
 *   GET  /        -> Simple built-in GraphQL Explorer UI
 *   GET  /health  -> Health status JSON
 *   ALL  /graphql -> GraphQL API endpoint
 */

const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { schema } = require('./schema');
const { createStore } = require('./data');
const { createResolvers } = require('./resolvers');

const PORT = Number(process.env.PORT) || 4000;

function createApp() {
  const app = express();
  const store = createStore();
  const rootValue = createResolvers(store);

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Experiment 04 GraphQL API',
      studentsCount: store.students.length,
    });
  });

  // Lightweight browser playground without external CDN dependencies
  app.get('/', (_req, res) => {
    res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Experiment 04 - GraphQL API Playground</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; background: #f6f8fa; color: #1f2328; }
    textarea, pre { width: 100%; box-sizing: border-box; font-family: ui-monospace, monospace; font-size: 14px; padding: 12px; border-radius: 6px; border: 1px solid #d0d7de; background: #fff; }
    button { margin-top: 0.75rem; padding: 0.6rem 1.2rem; background: #0969da; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; }
    button:hover { background: #0550ae; }
    pre { min-height: 160px; overflow-x: auto; }
  </style>
</head>
<body>
  <h1>Experiment 04: GraphQL API</h1>
  <p>Send queries and mutations directly to <code>/graphql</code>.</p>
  <textarea id="query" rows="10">query {
  hello
  students {
    id
    name
    age
    branch
    courses {
      code
      title
    }
  }
}</textarea>
  <button id="run">Run Query</button>
  <h3>Response</h3>
  <pre id="output">Click "Run Query" to execute against /graphql.</pre>
  <script>
    document.getElementById('run').addEventListener('click', async () => {
      const query = document.getElementById('query').value;
      const output = document.getElementById('output');
      output.textContent = 'Running...';
      try {
        const res = await fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
        });
        const json = await res.json();
        output.textContent = JSON.stringify(json, null, 2);
      } catch (err) {
        output.textContent = 'Error: ' + err.message;
      }
    });
  </script>
</body>
</html>`);
  });

  app.all(
    '/graphql',
    createHandler({
      schema,
      rootValue,
    })
  );

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
    console.log(`Interactive Explorer at http://localhost:${PORT}/`);
  });
}

module.exports = { createApp };

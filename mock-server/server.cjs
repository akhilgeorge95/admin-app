// Action 11 — magicpath-react-fixer
//
// json-server instance that:
//   1. Composes a fresh db.json from every JSON file in seeds/ on every start
//      (mutations are restart-clean — db.json is regenerated each run).
//   2. Adds custom /auth/login + /auth/logout + /auth/me handlers.
//   3. Adds artificial latency so the UI paints loading states.

const fs = require('fs');
const path = require('path');
const jsonServer = require('json-server');

const SEEDS_DIR = path.join(__dirname, 'seeds');
const DB_PATH = path.join(__dirname, 'db.json');
const PORT = Number(process.env.MOCK_PORT ?? 3001);

function composeSeedDb() {
  const files = fs.readdirSync(SEEDS_DIR).filter(f => f.endsWith('.json'));
  const db = { meta: { apiVersion: '1.0' } };
  for (const file of files) {
    const key = file.replace(/\.json$/, '');
    db[key] = JSON.parse(fs.readFileSync(path.join(SEEDS_DIR, file), 'utf8'));
  }
  return db;
}

fs.writeFileSync(DB_PATH, JSON.stringify(composeSeedDb(), null, 2));
console.log(`[mock] composed db.json from ${fs.readdirSync(SEEDS_DIR).length} seed files`);

const server = jsonServer.create();
const router = jsonServer.router(DB_PATH);
const middlewares = jsonServer.defaults({ bodyParser: true });

server.use(middlewares);

// Demo auth — credentials match src/data/auth.ts.
server.post('/auth/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (email === 'admin@admin.com' && password === 'admin') {
    const me = router.db.get('me').value();
    return res.status(200).json({ token: 'demo-admin-token', user: me });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

server.post('/auth/logout', (_req, res) => res.status(204).end());

server.get('/auth/me', (_req, res) => {
  res.json(router.db.get('me').value());
});

// Artificial latency so screens paint loading states (also mirrors a real backend).
server.use((_req, _res, next) => setTimeout(next, 120));

server.use(router);
server.listen(PORT, () => {
  console.log(`[mock] json-server running on http://localhost:${PORT}`);
});

import { createServer } from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_FILE = join(__dirname, 'db.json');
const PORT = 3000;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function readDb() {
  return JSON.parse(readFileSync(DB_FILE, 'utf-8'));
}

function writeDb(data) {
  writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

function send(res, status, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', chunk => (data += chunk));
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); }
      catch { resolve({}); }
    });
  });
}

// ─── Route handlers ───────────────────────────────────────────────────────────

function handleHealth(res) {
  send(res, 200, { status: 'ok', timestamp: new Date().toISOString() });
}

function handleShipmentsStats(res) {
  const { shipments = [] } = readDb();
  send(res, 200, {
    total: shipments.length,
    inTransit: shipments.filter(s => s.status === 'In Transit').length,
    delivered: shipments.filter(s => s.status === 'Delivered').length,
    pending: shipments.filter(s => s.status === 'Pending').length,
  });
}

function handleWarehouseStats(res) {
  const { warehouse = [] } = readDb();
  send(res, 200, {
    total: warehouse.length,
    inStock: warehouse.filter(i => i.status === 'In Stock').length,
    lowStock: warehouse.filter(i => i.status === 'Low Stock').length,
    outOfStock: warehouse.filter(i => i.status === 'Out of Stock').length,
    totalUnits: warehouse.reduce((sum, i) => sum + i.quantity, 0),
  });
}

function handleList(res, resource) {
  const db = readDb();
  const items = db[resource];
  if (!items) return send(res, 404, { error: 'Resource not found' });
  send(res, 200, items);
}

function handleGetById(res, resource, id) {
  const db = readDb();
  const items = db[resource] ?? [];
  const item = items.find(i => String(i.id) === id);
  if (!item) return send(res, 404, { error: 'Not found' });
  send(res, 200, item);
}

async function handleCreate(req, res, resource) {
  const body = await readBody(req);
  const db = readDb();
  const items = db[resource] ?? [];
  const newItem = { id: String(Date.now()), ...body };
  items.push(newItem);
  db[resource] = items;
  writeDb(db);
  send(res, 201, newItem);
}

async function handleUpdate(req, res, resource, id, partial = false) {
  const body = await readBody(req);
  const db = readDb();
  const items = db[resource] ?? [];
  const idx = items.findIndex(i => String(i.id) === id);
  if (idx === -1) return send(res, 404, { error: 'Not found' });
  items[idx] = partial ? { ...items[idx], ...body } : { id, ...body };
  db[resource] = items;
  writeDb(db);
  send(res, 200, items[idx]);
}

function handleDelete(res, resource, id) {
  const db = readDb();
  const items = db[resource] ?? [];
  const idx = items.findIndex(i => String(i.id) === id);
  if (idx === -1) return send(res, 404, { error: 'Not found' });
  const [deleted] = items.splice(idx, 1);
  db[resource] = items;
  writeDb(db);
  send(res, 200, deleted);
}

// ─── Router ───────────────────────────────────────────────────────────────────

const RESOURCES = ['shipments', 'warehouse', 'users', 'shipment-cards'];

async function router(req, res) {
  const method = req.method;
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const parts = url.pathname.replace(/^\//, '').split('/');

  // OPTIONS preflight
  if (method === 'OPTIONS') return send(res, 204, {});

  // GET /health
  if (method === 'GET' && url.pathname === '/health')
    return handleHealth(res);

  // GET /shipments/stats
  if (method === 'GET' && url.pathname === '/shipments/stats')
    return handleShipmentsStats(res);

  // GET /warehouse/stats
  if (method === 'GET' && url.pathname === '/warehouse/stats')
    return handleWarehouseStats(res);

  const [resource, id] = parts;

  if (!RESOURCES.includes(resource))
    return send(res, 404, { error: 'Not found' });

  if (!id) {
    if (method === 'GET') return handleList(res, resource);
    if (method === 'POST') return handleCreate(req, res, resource);
  } else {
    if (method === 'GET')    return handleGetById(res, resource, id);
    if (method === 'PUT')    return handleUpdate(req, res, resource, id, false);
    if (method === 'PATCH')  return handleUpdate(req, res, resource, id, true);
    if (method === 'DELETE') return handleDelete(res, resource, id);
  }

  send(res, 405, { error: 'Method not allowed' });
}

// ─── Start ────────────────────────────────────────────────────────────────────

createServer(router).listen(PORT, () => {
  console.log(`\nMock API server  →  http://localhost:${PORT}\n`);
  console.log('Endpoints:');
  console.log(`  GET             /health`);
  console.log(`  GET             /shipments           GET /shipments/:id`);
  console.log(`  POST            /shipments           PUT|PATCH|DELETE /shipments/:id`);
  console.log(`  GET             /shipments/stats`);
  console.log(`  GET             /warehouse           GET /warehouse/:id`);
  console.log(`  POST            /warehouse           PUT|PATCH|DELETE /warehouse/:id`);
  console.log(`  GET             /warehouse/stats`);
  console.log(`  GET             /users               GET /users/:id`);
  console.log(`  POST            /users               PUT|PATCH|DELETE /users/:id`);
  console.log(`\nAngular proxy:   /api/shipments  →  http://localhost:${PORT}/shipments`);
});

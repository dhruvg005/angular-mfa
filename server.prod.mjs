import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = (app) => join(__dirname, 'dist', app);

// ── Remotes (shipments: 4201, warehouse: 4202) ───────────────────────────────

const shipments = express();
shipments.use(express.static(dist('shipments')));
shipments.listen(4201, () => console.log('Shipments  →  http://localhost:4201'));

const warehouse = express();
warehouse.use(express.static(dist('warehouse')));
warehouse.listen(4202, () => console.log('Warehouse  →  http://localhost:4202'));

// ── Host (4200) with proxy for remotes + API ─────────────────────────────────

const host = express();

host.use('/digitalshipments', createProxyMiddleware({
  target: 'http://localhost:4201',
  changeOrigin: true,
  pathRewrite: { '^/digitalshipments': '' },
}));

host.use('/digitalwarehouse', createProxyMiddleware({
  target: 'http://localhost:4202',
  changeOrigin: true,
  pathRewrite: { '^/digitalwarehouse': '' },
}));

host.use('/api', createProxyMiddleware({
  target: 'http://localhost:3000',
  changeOrigin: true,
  pathRewrite: { '^/api': '' },
}));

// Serve host app — SPA fallback to index.html
host.use(express.static(dist('digital-platform')));
host.get('*', (_req, res) => res.sendFile(join(dist('digital-platform'), 'index.html')));

host.listen(4200, () => console.log('Host       →  http://localhost:4200'));

const MOCK_SERVER = 'http://localhost:3000';

/**
 * Angular dev-server proxy configuration.
 *
 * All /api/* calls made from any micro-frontend are forwarded to the
 * json-server mock running on port 3000. The /api prefix is stripped so that
 * /api/shipments  →  http://localhost:3000/shipments
 * /api/warehouse  →  http://localhost:3000/warehouse
 * /api/users      →  http://localhost:3000/users
 *
 * Usage: ng serve <project> --proxy-config ../../proxy.conf.js
 */
const proxyConfig = {
  // Shipments API  →  GET /api/shipments, /api/shipments/:id, /api/shipments/stats
  '/api/shipments': {
    target: MOCK_SERVER,
    secure: false,
    changeOrigin: true,
    pathRewrite: { '^/api': '' },
    logLevel: 'debug',
  },

  // Warehouse API  →  GET /api/warehouse, /api/warehouse/:id, /api/warehouse/stats
  '/api/warehouse': {
    target: MOCK_SERVER,
    secure: false,
    changeOrigin: true,
    pathRewrite: { '^/api': '' },
    logLevel: 'debug',
  },

  // Users API  →  GET /api/users, /api/users/:id
  '/api/users': {
    target: MOCK_SERVER,
    secure: false,
    changeOrigin: true,
    pathRewrite: { '^/api': '' },
    logLevel: 'debug',
  },
};

module.exports = proxyConfig;

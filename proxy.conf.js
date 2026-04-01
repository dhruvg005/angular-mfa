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
  // Shipments micro-app  →  /digitalshipments/** proxied to port 4201
  '/digitalshipments/**': {
    target: 'http://localhost:4201',
    pathRewrite: { '^/digitalshipments': '' },
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
  },

  // Warehouse micro-app  →  /digitalwarehouse/** proxied to port 4202
  '/digitalwarehouse/**': {
    target: 'http://localhost:4202',
    pathRewrite: { '^/digitalwarehouse': '' },
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
  },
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

  // Shipment Cards API  →  GET /api/shipment-cards
  '/api/shipment-cards': {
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

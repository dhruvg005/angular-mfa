const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

// Remote URLs are injected at build time via environment variables.
// In Docker: pass --build-arg SHIPMENTS_URL=... WAREHOUSE_URL=...
// Defaults work when running containers locally with standard port mapping.
const shipmentsUrl = process.env.SHIPMENTS_REMOTE_URL || 'http://localhost:5001';
const warehouseUrl  = process.env.WAREHOUSE_REMOTE_URL  || 'http://localhost:5002';

module.exports = withModuleFederationPlugin({

  remotes: {
    "shipments": `${shipmentsUrl}/remoteEntry.js`,
    "warehouse":  `${warehouseUrl}/remoteEntry.js`,
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});

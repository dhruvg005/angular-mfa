const { share, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const mfSharedConfig = require('../../mf-shared.config');

const mfConfig = withModuleFederationPlugin({

  name: 'digitalwarehouse',

  exposes: {
    './MicroAppMFWrapperModule': './projects/warehouse/src/app/modules/warehouse-mf-wrapper/WarehouseMFWrapper.module.ts',
  },

  shared: share({ ...mfSharedConfig }),

  // Explicitly share mono-repo libs:
  sharedMappings: ['digital-core', 'digital-core/l3'],

});

module.exports = {
  ...mfConfig,
  optimization: {
    ...mfConfig.optimization,
    splitChunks: {
      cacheGroups: {
        default: false,
        defaultVendors: false,
        common: false,

        digital_core_l3: {
          test: /[\\/]projects[\\/]digital-core[\\/]l3[\\/]|digital-core[\\/]l3/,
          chunks: 'async',
          name: 'digital_core_l3',
          priority: 35,
          enforce: true,
        },

        digital_core: {
          test: /[\\/]projects[\\/]digital-core[\\/]src[\\/](?!l3[\\/])|digital-core(?![\\/]l3)/,
          chunks: 'all',
          name: 'digital_core',
          priority: 30,
          enforce: true,
        },
      },
    },
  },
};

const { share, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const mfSharedConfig = require('../../mf-shared.config');

const webpackConfig = withModuleFederationPlugin({

  remotes: {
    "digitalshipments": "http://localhost:4201/remoteEntry.js",
    "digitalwarehouse": "http://localhost:4202/remoteEntry.js",
  },

  shared: share({ ...mfSharedConfig }),

  // Explicitly share mono-repo libs:
  sharedMappings: ['digital-core', 'digital-core/l3'],

});

module.exports = {
  ...webpackConfig,
  optimization: {
    splitChunks: {
      cacheGroups: {
        default: false,
        defaultVendors: false,
        common: false,

        // Secondary entry point — loads only when requested
        digital_core_l3: {
          test: /[\\/]projects[\\/]digital-core[\\/]l3[\\/]|digital-core[\\/]l3/,
          chunks: 'async',
          name: 'digital_core_l3',
          priority: 35,
          enforce: true,
        },

        // Local shared library (excludes secondary entry points)
        digital_core: {
          test: /[\\/]projects[\\/]digital-core[\\/]src[\\/](?!l3[\\/])|digital-core(?![\\/]l3)/,
          chunks: 'all',
          name: 'digital_core',
          priority: 30,
          enforce: true,
        },

        // Angular core — heaviest, isolated for long-term caching
        angular_core: {
          test: /[\\/]node_modules[\\/]@angular[\\/]core[\\/]/,
          chunks: 'all',
          name: 'angular_core',
          priority: 25,
          enforce: true,
        },

        // Remaining Angular libs bundled together
        angular_helper_libs: {
          test: /[\\/]node_modules[\\/]@angular[\\/](common|router|forms|animations|platform-browser)/,
          chunks: 'all',
          name: 'angular_helper_libs',
          priority: 20,
          enforce: true,
        },

        // RxJS — changes independently from Angular
        rxjs: {
          test: /[\\/]node_modules[\\/]rxjs[\\/]/,
          chunks: 'all',
          name: 'rxjs',
          priority: 15,
          enforce: true,
        },

        // tslib — tiny but shared everywhere
        tslib: {
          test: /[\\/]node_modules[\\/]tslib[\\/]/,
          chunks: 'all',
          name: 'tslib',
          priority: 10,
          enforce: true,
        },
      },
    },
  },
};

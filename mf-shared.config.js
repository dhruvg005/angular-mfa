const shared = {
  rxjs: {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  'rxjs/operators': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/core': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/common': {
    singleton: true,
    // eager: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/common/http': {
    singleton: true,
    // eager: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/forms': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/router': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/animations': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  '@angular/platform-browser': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
  'tslib': {
    singleton: true,
    strictVersion: true,
    requiredVersion: 'auto',
  },
};

module.exports = shared;

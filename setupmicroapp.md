# Microapp Setup

## Overview

This guide provides step-by-step instructions for setting up a new microapp with module federation in the SupplyChain Angular platform. Module federation allows you to split your application into independently deployable micro-frontends.

---

## Step-by-Step Implementation

### 1. Create Microapp Project Structure

#### 1.1 Directory Structure

Create the following directory structure for your new microapp:

```
<Platform>/
  <MicroAppName>/
    ClientApp/
      src/
        app/
          modules/
            <microapp-name>-mf-wrapper/
              <MicroAppName>MFWrapper.module.ts
          app.module.ts
          main.ts
        index.html
        global/
          variables.scss
      angular.<microapp-name>.json
      webpack.config.js
      tsconfig.json
      tsconfig.app.json
      tsconfig.spec.json
      tsconfig.lib.json
      package.json
      .eslintrc.json
      karma.conf.js
    WebApp/
      Properties/
        LaunchSettings.json
      appsettings.*.json (for each environment)
      Startup.cs
```

---

### 2. Configure Webpack for Module Federation

#### 2.1 Create Webpack Configuration

Create `webpack.config.js` in the microapp's ClientApp directory:

```js
const ModuleFederationPlugin = require('@angular-architects/module-federation/webpack');

module.exports = {
  mode: 'development',
  plugins: [
    new ModuleFederationPlugin({
      name: '<microapp-name>',
      filename: 'remoteEntry.js',
      exposes: {
        './MicroAppMFWrapperModule': './src/app/modules/<microapp-name>-mf-wrapper/<MicroAppName>MFWrapper.module.ts'
      },
      shared: {
        '@angular/core': { singleton: true, strictVersion: true },
        '@angular/common': { singleton: true, strictVersion: true },
        '@angular/router': { singleton: true, strictVersion: true },
        '@angular/forms': { singleton: true, strictVersion: true },
        'rxjs': { singleton: true, strictVersion: true },
        '@digital/core': { singleton: true, strictVersion: false }
      }
    })
  ]
};
```

#### 2.2 Key Configuration Points

- **name**: Unique identifier for the microfrontend
- **filename**: Entry point file (always use `remoteEntry.js`)
- **exposes**: Modules to expose to the host application
- **shared**: Dependencies shared with host application

---

### 3. Create Module Federation Wrapper

#### 3.1 MF Wrapper Module

Create the module federation wrapper (`<MicroAppName>MFWrapper.module.ts`):

```ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { <MicroAppName>Module } from '../<microapp-name>/<microapp-name>.module';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        loadChildren: () => import('../<microapp-name>/<microapp-name>.module')
          .then(m => m.<MicroAppName>Module)
      }
    ])
  ]
})
export class <MicroAppName>MFWrapperModule { }
```

---

### 4. Update Host Application Routing

#### 4.1 Add Route Matcher (if needed)

Add a URL matcher function in the host application to handle routing for the microapp.

```ts
} [
  return { consumed: url };
] else {
  return null;
}
```

#### 4.2 Add Module Federation Route

Add the route configuration in the host application:

```ts
{
  matcher: (url): UrlMatchResult => <microappName>Matcher(url),
  data: {
    loader: true,
  },
  loadChildren: (): any =>
    loadRemoteModule({
      type: 'module',
      remoteEntry: `/${environment.<microappname>.path}/remoteEntry.js?v=${Date.now()}`,
      exposedModule: './MicroAppMFWrapperModule'
    }).then(m => m.<MicroAppName>MFWrapperModule),
  canMatch: [HamburgerInclusionGuard], // Add appropriate guards
}
```

---

### 5. Angular Configuration Updates

#### 5.1 Create Angular Configuration File

Create `angular.<microapp-name>.json` with project-specific build configuration:

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "newProjectRoot": "projects",
  "projects": {
    "<microapp-name>": {
      "projectType": "application",
      "root": "",
      "schematics": [],
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-architects/module-federation:build",
          "options": {
            "outputPath": "dist/<microapp-name>",
            "index": "src/index.html",
            "main": "src/main.ts",
            "polyfills": "src/polyfills.ts",
            "tsConfig": "tsconfig.json",
            "assets": ["src/assets"],
            "styles": ["src/global/variables.scss"],
            "scripts": [],
            "customWebpackConfig": {
              "path": "webpack.config.js"
            }
          }
        },
        "serve": {
          "builder": "@angular-architects/module-federation:dev-server",
          "options": {
            "buildTarget": "<microapp-name>:build",
            "path": "webpack.config.js"
          }
        }
      }
    }
  }
}
```

#### 5.2 Update Main Angular.json

Add the new microapp to the main `angular.json` file.

#### 5.3 Update Environment Files

Add microapp path to environment configuration:

```ts
export const environment = {
  // existing config
  <microappname>: {
    path: '<microapp-name>'
  }
};
```

---

### 6. Update appsettings.json Files

#### 6.2 Update Environment-Specific appsettings.json Files

Update all environment-specific `appsettings.json` files:

```json
{
  "AllowedHosts": "*",
  "SpaSettings": {
    "SourcePath": "ClientApp"
  }
}
```

---

### 7. Build System Integration

#### 7.1 Update Package.json

Add build scripts for the new microapp:

```json
{
  "scripts": {
    "build:<microapp-name>": "ng build <microapp-name> --configuration production",
    "serve:<microapp-name>": "ng serve <microapp-name>",
    "test:<microapp-name>": "ng test <microapp-name>"
  }
}
```

#### 7.2 Update Build Configuration

Update `angular-build-config.js`:

```js
const microApps = [
  // existing apps
  '<microapp-name>'
];
```

---

### 8. Proxy Configuration for Development

#### 8.1 Update Core Proxy Configuration

Add proxy rules in `core/proxy.conf.js`:

```js
const proxyConfig = {
  // existing config
  '/<microapp-name>/*': {
    target: 'http://localhost:<port>',
    secure: false,
    changeOrigin: true,
    logLevel: 'debug'
  }
};
```

---

### 9. Docker Configuration

#### 9.1 Create Dockerfile

Create `Dockerfile.<microappname>`: Refer existing dockerfiles and change build commands.

---

### 10. Testing Configuration

#### 10.1 Update Karma Configuration

Create/update `karma.conf.js` for the microapp:

```js
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-headless'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    // ... configuration
  });
};
```

---

### 11. SonarQube Configuration

#### 11.1 Create Azure DevOps Build Pipeline

Create a new Azure DevOps YAML pipeline file in the `Build/` directory:

**File:** `Build/microapp-fe<microappname>-build-pr.yaml` — Refer existing yaml file and update configurations mentioned in 11.4

#### 11.2 Create SonarQube Test Script

Create a SonarQube test script in the `Development/k8s/test/` directory:

**File:** `Development/k8s/test/GLO-fe<microappname>-sonarqubeTest.sh` — Refer existing bash file and update configurations mentioned in 11.4

#### 11.3 Update Jenkins Pipeline Files

Update all Jenkins pipeline files to reference the correct SonarQube test script:

**Files to Update:**
- `<Platform>/<MicroAppName>/Jenkinsfile`
- `<Platform>/<MicroAppName>/Jenkinsfile-eu`
- `<Platform>/<MicroAppName>/Jenkinsfile-preprod`
- `<Platform>/<MicroAppName>/Jenkinsfile-qa`
- `<Platform>/<MicroAppName>/Jenkinsfile-qa-eu`
- `<Platform>/<MicroAppName>/Jenkinsfile-uat`
- `<Platform>/<MicroAppName>/Jenkinsfile-uat-eu`

**Change Required:**

```
// Replace the testScript path from
testScript: "Development/k8s/test/GLO-fe<oldname>-sonarqubeTest.sh",

// To:
testScript: "Development/k8s/test/GLO-fe<microappname>-sonarqubeTest.sh",
```

#### 11.4 SonarQube Configuration Properties

**Key Configuration Properties:**

- **Project Key**: `GTS_SCS-digital_GLO_FE<MicroAppName>` — Unique identifier for SonarQube project
- **Coverage Report Path**: `coverage/<microapp-name>/lcov.info` — Location of test coverage report
- **TypeScript Config**: `<MicroAppName>/ClientApp/tsconfig.json` — Path to TypeScript configuration
- **Test Command**: `<platform>:<microappname>:test:coverage` — npm script to run tests with coverage

**Standard Exclusions:**

- Interface files: `**/interfaces/**, **/*interface*`
- Model files: `**/models/*`
- Test files: `**/*.spec.ts`
- Configuration files: `**/*config*, **/environments/**`
- Assets and static files: `**/assets/**, **/store/**`
- Angular framework files: `**/*.module.ts, **/main.ts, **/bootstrap.ts`
- Test configuration: `**/karma.conf.js, **/test.ts`
- End-to-end tests: `**/e2e/**`

---

### 12. TypeScript Configuration

#### 12.1 Create tsconfig.json (Main TypeScript Configuration)

```json
{
  "extends": "../../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "../../../out-tsc/<microapp-name>",
    "types": ["node"]
  },
  "files": ["src/main.ts"],
  "include": ["src/**/*.d.ts"],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.spec.json"
    }
  ]
}
```

#### 12.2 Create tsconfig.app.json (Application Build Configuration)

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "../../../out-tsc/<microapp-name>",
    "types": []
  },
  "files": [
    "src/main.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}
```

#### 12.3 Create tsconfig.spec.json (Test Configuration)

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "../../../out-tsc/<microapp-name>",
    "types": []
  },
  "include": [
    "src/**/*.spec.ts",
    "src/**/*.d.ts"
  ]
}
```

#### 12.4 Create tsconfig.lib.json (Library Build Configuration)

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "../../../out-tsc/lib",
    "declaration": true,
    "declarationMap": true,
    "inlineSources": true,
    "types": []
  },
  "exclude": [
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}
```

---

## Best Practices

### 1. Naming Conventions

- Use kebab-case for directory names: `my-microapp`
- Use PascalCase for module names: `MyMicroAppModule`
- Use camelCase for configuration keys: `myMicroapp`

### 2. Shared Dependencies

- Always share Angular core dependencies
- Share common UPS libraries (`@digital/core`, `@gld/core`, etc.)
- Be careful with version conflicts

### 3. Security Considerations

- Implement proper guards (`canActivate`, `canMatch`)
- Follow existing authentication patterns
- Validate user permissions

### 4. Performance Optimization

- Use lazy loading for all routes
- Implement proper caching strategies
- Monitor bundle sizes

### 5. Development Workflow

- Test locally with mock server
- Implement proper error handling
- Follow existing code quality standards

---

## Validation Checklist

Before deploying your new microapp:

- [ ] Webpack configuration is correct
- [ ] Module federation wrapper is implemented
- [ ] Host application routing is updated
- [ ] Environment configurations are added
- [ ] appsettings.json files are updated
- [ ] Build scripts added to package.json
- [ ] Proxy configuration updated
- [ ] Dockerfile created
- [ ] Karma configuration updated
- [ ] SonarQube pipeline and test scripts created
- [ ] Jenkins pipeline files updated
- [ ] TypeScript configurations created

# SupplyChain — Angular Micro-Frontend Architecture

A multi-app Angular workspace built with **Module Federation**. Three independent Angular applications share a common UI component library and communicate through a mock REST API.

---

## Project Structure

```
angular-mfa/
├── projects/
│   ├── digital-core/          # Shared UI component library
│   ├── digital-platform/      # Host / shell application
│   ├── shipments/             # Shipments micro-frontend
│   └── warehouse/             # Warehouse micro-frontend
├── server.mjs                 # Mock API server (port 3000)
├── db.json                    # Mock database
├── proxy.conf.js              # Angular dev proxy config
├── angular.json               # Angular CLI workspace config
└── package.json               # Root scripts and dependencies
```

---

## Applications Overview

| App | Role | Dev Port |
|-----|------|----------|
| `digital-core` | Shared component library | — |
| `digital-platform` | Host shell app | 4200 |
| `shipments` | Shipments micro-frontend | 4201 |
| `warehouse` | Warehouse micro-frontend | 4202 |
| `server.mjs` | Mock API server | 3000 |

---

## digital-core — Shared Component Library

The shared library that all micro-frontends consume. Organised using the **Atomic Design** pattern.

```
digital-core/src/lib/
├── atoms/              # Basic building blocks
│   ├── button/         # ButtonComponent
│   ├── input/          # InputComponent
│   └── badge/          # BadgeComponent
├── molecules/          # Composed components
│   ├── search-bar/     # SearchBarComponent
│   └── data-card/      # DataCardComponent
└── organisms/          # Complex components
    ├── data-table/     # DataTableComponent
    └── page-header/    # PageHeaderComponent
```

### Components

**Atoms**

| Component | Purpose | Key Inputs |
|-----------|---------|-----------|
| `ButtonComponent` | Clickable button | `variant` (primary/secondary/danger/ghost), `size` (sm/md/lg) |
| `InputComponent` | Form text input (ControlValueAccessor) | `label`, `placeholder`, `hint`, `error` |
| `BadgeComponent` | Status indicator | `status` (success/warning/danger/info/neutral), `label` |

**Molecules**

| Component | Purpose | Key Outputs |
|-----------|---------|------------|
| `SearchBarComponent` | Search input + button | `(search)` — emits query string |
| `DataCardComponent` | KPI display card | `title`, `value`, `subtitle` |

**Organisms**

| Component | Purpose | Key Inputs |
|-----------|---------|-----------|
| `DataTableComponent` | Configurable data table | `columns: TableColumn[]`, `rows: Record<string, unknown>[]` |
| `PageHeaderComponent` | Page title bar with actions | `title`, `subtitle`, `ng-content` for action buttons |

### Using the Library

```typescript
import {
  PageHeaderComponent,
  DataTableComponent,
  SearchBarComponent,
  BadgeComponent,
  ButtonComponent,
  TableColumn,
} from 'digital-core';
```

---

## digital-platform — Host Shell App

The entry point of the application. Renders the top navigation and a `<router-outlet>` where micro-frontends are loaded dynamically.

```
digital-platform/src/app/
├── app.component.ts       # Root component — nav + router-outlet
├── app.component.html     # Shell navigation markup
├── app.component.scss     # Shell styles
├── app.routes.ts          # Lazy loads MFEs via Module Federation
├── app.config.ts          # Providers: Router + HttpClient
├── webpack.config.js      # MF remote declarations (dev)
└── webpack.prod.config.js # MF remote declarations (production)
```

### Routing

```
/                → redirects to /shipments
/shipments       → loads shipments MFE routes
/shipments/:id   → loads shipment detail (from shipments MFE)
/warehouse       → loads warehouse MFE routes
/warehouse/:id   → loads warehouse item detail (from warehouse MFE)
```

### How Module Federation Works Here

```typescript
// app.routes.ts
{
  path: 'shipments',
  loadChildren: () =>
    loadRemoteModule({
      type: 'module',
      remoteEntry: 'http://localhost:4201/remoteEntry.js',
      exposedModule: './Routes',
    }).then((m) => m.routes),
}
```

When the user navigates to `/shipments`, the host fetches `remoteEntry.js` from the shipments app and dynamically loads its routes — no page refresh, no pre-bundling.

---

## shipments — Micro-Frontend

Manages shipment tracking. Runs independently on port 4201 and exposes its routes to the host via Module Federation.

```
shipments/src/app/
├── app.routes.ts                     # Exposes routes for MF consumption
├── app.config.ts                     # Providers: Router + HttpClient
├── shipments-list/
│   ├── shipments-list.component.ts   # Lists all shipments, search/filter
│   └── shipments-list.component.html
└── shipment-detail/
    ├── shipment-detail.component.ts  # Fetches single shipment by ID
    └── shipment-detail.component.html
```

### ShipmentsListComponent

- Fetches all shipments from `GET /api/shipments` on init
- Renders a `DataTableComponent` with columns: `#`, `Tracking No.`, `Destination`, `Status`, `ETA`
- Client-side search filters by tracking number or destination

### ShipmentDetailComponent

- Reads `:id` from the route params
- Fetches `GET /api/shipments/:id`
- Displays a detail grid: tracking number, status, destination, ETA, carrier, weight

### Module Federation Config

```javascript
// webpack.config.js
module.exports = withModuleFederationPlugin({
  name: 'shipments',
  exposes: {
    './Routes': './projects/shipments/src/app/app.routes.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
```

---

## warehouse — Micro-Frontend

Manages inventory and stock levels. Runs independently on port 4202.

```
warehouse/src/app/
├── app.routes.ts                      # Exposes routes for MF consumption
├── app.config.ts                      # Providers: Router + HttpClient
├── warehouse-list/
│   ├── warehouse-list.component.ts    # Lists all items, search/filter
│   └── warehouse-list.component.html
└── warehouse-detail/
    ├── warehouse-detail.component.ts  # Fetches single item by ID
    └── warehouse-detail.component.html
```

### WarehouseListComponent

- Fetches all items from `GET /api/warehouse` on init
- Renders a `DataTableComponent` with columns: `#`, `SKU`, `Item Name`, `Quantity`, `Location`, `Status`
- Client-side search filters by SKU or item name

### WarehouseDetailComponent

- Reads `:id` from the route params
- Fetches `GET /api/warehouse/:id`
- Displays a detail grid: SKU, status, location, quantity, category

---

## Mock API Server

A lightweight Node.js HTTP server (`server.mjs`) that reads and writes to `db.json`. Uses the built-in `http` module — no external dependencies.

### Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/health` | Health check |
| GET | `/shipments` | List all shipments |
| GET | `/shipments/:id` | Get shipment by ID |
| POST | `/shipments` | Create shipment |
| PUT | `/shipments/:id` | Replace shipment |
| PATCH | `/shipments/:id` | Partially update shipment |
| DELETE | `/shipments/:id` | Delete shipment |
| GET | `/shipments/stats` | Aggregated stats (total, inTransit, delivered, pending) |
| GET | `/warehouse` | List all items |
| GET | `/warehouse/:id` | Get item by ID |
| POST | `/warehouse` | Create item |
| PUT | `/warehouse/:id` | Replace item |
| PATCH | `/warehouse/:id` | Partially update item |
| DELETE | `/warehouse/:id` | Delete item |
| GET | `/warehouse/stats` | Aggregated stats (total, inStock, lowStock, outOfStock) |
| GET | `/users` | List all users |
| GET | `/users/:id` | Get user by ID |

### Proxy Config

Angular components call `/api/shipments` — the dev proxy strips `/api` and forwards to `http://localhost:3000/shipments`.

```
Component → GET /api/shipments
         → proxy.conf.js strips /api
         → http://localhost:3000/shipments
         → server.mjs reads db.json
         → JSON response
```

---

## API Integration

`HttpClient` is provided at the host app level (`digital-platform`) so it is available to all micro-frontends loaded via Module Federation.

```typescript
// app.config.ts (digital-platform)
export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideHttpClient()]
};
```

Components use `inject(HttpClient)` to fetch data:

```typescript
export class ShipmentsListComponent implements OnInit {
  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get<Shipment[]>('/api/shipments').subscribe(data => {
      this.rows = data as unknown as Record<string, unknown>[];
    });
  }
}
```

---

## npm Scripts

| Script | What it does |
|--------|-------------|
| `npm run serve:mock` | Start mock API server on port 3000 |
| `npm run serve:host` | Serve digital-platform on port 4200 |
| `npm run serve:shipments` | Serve shipments on port 4201 |
| `npm run serve:warehouse` | Serve warehouse on port 4202 |
| `npm run serve:all` | Start mock server + all 3 Angular apps concurrently |
| `npm run build:lib` | Build digital-core library |
| `npm run build:all` | Build lib + all 3 apps (development) |
| `npm run build:prod` | Build lib + all 3 apps (production, sequential) |

### Running Locally

```bash
# Install dependencies
npm install

# Start everything
npm run serve:all
```

Then open `http://localhost:4200`

---

## Data Flow

```
User opens http://localhost:4200
        ↓
digital-platform shell loads (port 4200)
        ↓
User clicks "Shipments" nav link
        ↓
Module Federation fetches remoteEntry.js from port 4201
        ↓
Shipments routes and components load into the host
        ↓
ShipmentsListComponent calls GET /api/shipments
        ↓
proxy.conf.js forwards to http://localhost:3000/shipments
        ↓
server.mjs reads db.json and returns JSON
        ↓
Table renders with live data
```

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Angular | 17.3.0 | Frontend framework |
| TypeScript | 5.4.2 | Type safety |
| @angular-architects/module-federation | 17.0.8 | Micro-frontend wiring |
| ngx-build-plus | 17.0.0 | Custom webpack config in Angular CLI |
| RxJS | 7.8.0 | Reactive HTTP calls |
| ng-packagr | 17.3.0 | Library build tooling |
| concurrently | 9.2.1 | Run multiple dev servers at once |
| Node.js (server.mjs) | 20 | Mock API runtime |

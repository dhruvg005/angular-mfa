import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { environment } from '../environments/environment';
import { authGuard } from './guards/auth.guard';
import { RemoteErrorComponent } from './components/remote-error/remote-error.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/shipments',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'shipments',
    canActivate: [authGuard],
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: `${environment.remotes.shipments}/remoteEntry.js`,
        exposedModule: './MicroAppMFWrapperModule',
      })
        .then((m) => m.ShipmentsMFWrapperModule)
        .catch(() => [{ path: '', component: RemoteErrorComponent }]),
  },
  {
    path: 'warehouse',
    canActivate: [authGuard],
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: `${environment.remotes.warehouse}/remoteEntry.js`,
        exposedModule: './MicroAppMFWrapperModule',
      })
        .then((m) => m.WarehouseMFWrapperModule)
        .catch(() => [{ path: '', component: RemoteErrorComponent }]),
  },
];

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const isAuthenticated = !!localStorage.getItem('auth_token');
  if (!isAuthenticated) {
    return inject(Router).createUrlTree(['/login']);
  }
  return true;
};

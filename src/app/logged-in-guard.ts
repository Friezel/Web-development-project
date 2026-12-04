import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth/auth-service';

export const loggedInGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  await authService.whenReady();
  if(!authService.isLoggedIn()){
    router.navigate(['login']);
    return false;
  }
  return true;
};

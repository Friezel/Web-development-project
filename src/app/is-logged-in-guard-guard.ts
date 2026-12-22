import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth/auth-service';
import { inject } from '@angular/core';

export const isLoggedInGuardGuard: CanMatchFn = async (route, state) => {
  const authservice = inject(AuthService)
  const router = inject(Router);
  

  await authservice.whenReady();

  if(authservice.isLoggedIn()){
    let user = authservice.getUserName();
    if(user!=null){
      router.navigate(['admin/'+user.split('@')[0]]);
      return false;
    }
    else{
      router.navigate(['admin/userfout']);
      return false;
    }
  }
  return true;
};

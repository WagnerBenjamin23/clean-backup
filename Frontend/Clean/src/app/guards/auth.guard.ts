import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';
import { LoginService } from '../services/login.service';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const loginService = new LoginService();
  const router = new Router();

  if(loginService.isLoggedIn()) return true;
  else {
    router.navigate(['/login']);
    return false;
  }
};

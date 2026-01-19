import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();
  
  console.log('Admin guard - Current user:', user); // Debug log
  
  if (user && user.role === 'admin') {
    return true;
  }

  console.log('Access denied - not admin'); // Debug log
  router.navigate(['/']);
  return false;
};
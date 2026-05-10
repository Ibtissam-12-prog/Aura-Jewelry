import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard = () => {
  const router = inject(Router);
  const userString = localStorage.getItem('user');

  if (userString) {
    const user = JSON.parse(userString);
    // Vérification wach l-user 3ndo role ADMIN
    if (user.role === 'ADMIN') {
      return true;
    }
  }

  // Ila machi admin, k-n-rj3oh l-login
  router.navigate(['/login']);
  return false;
};
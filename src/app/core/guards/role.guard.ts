import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../models/user.model';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth   = inject(AuthService);
  const router = inject(Router);
  const roles: UserRole[] = route.data['roles'] ?? [];

  if (!auth.getToken()) return router.createUrlTree(['/auth/login']);
  if (auth.hasRole(...roles)) return true;
  return router.createUrlTree(['/turnos']);
};

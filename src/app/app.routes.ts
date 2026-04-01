import { Routes } from '@angular/router';
import { ShellComponent } from './features/shell/shell.component';
import { AUTH_ROUTES } from './features/auth/auth.routes';
import { TURNOS_ROUTES } from './features/turnos/turnos.routes';
import { ADMIN_ROUTES } from './features/admin/admin.routes';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'turnos', pathMatch: 'full' },
  { path: 'auth', children: AUTH_ROUTES },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: 'turnos', children: TURNOS_ROUTES },
      { path: 'admin',  canActivate: [roleGuard], data: { roles: ['admin'] }, children: ADMIN_ROUTES }
    ]
  },
  { path: '**', redirectTo: 'turnos' }
];

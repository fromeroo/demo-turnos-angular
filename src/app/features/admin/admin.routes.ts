import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'users',
    loadComponent: () => import('./users-list/users-list.component').then(m => m.UsersListComponent)
  },
  { path: '', redirectTo: 'users', pathMatch: 'full' }
];

import { Component, inject, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '@angular/common';
import { UsersService } from '../../../core/services/users.service';
import { AuthService } from '../../../core/services/auth.service';
import { User, UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [DatePipe, MatTableModule, MatSelectModule, MatSnackBarModule, MatProgressSpinnerModule],
  templateUrl: './users-list.component.html'
})
export class UsersListComponent implements OnInit {
  private service = inject(UsersService);
  private snack   = inject(MatSnackBar);
  auth            = inject(AuthService);

  users: User[] = [];
  loading = true;
  displayedColumns = ['id', 'nombre', 'email', 'rol', 'createdAt'];
  roleOptions: UserRole[] = ['admin', 'empleado', 'cliente'];

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: u => { this.users = u; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  changeRol(user: User, rol: UserRole): void {
    if (user.id === this.auth.currentUser?.id) {
      this.snack.open('No podés cambiar tu propio rol', 'Cerrar', { duration: 3000 });
      return;
    }
    this.service.updateRol(user.id, rol).subscribe({
      next: () => {
        user.rol = rol;
        this.snack.open('Rol actualizado', 'OK', { duration: 2000 });
      },
      error: err => this.snack.open(err.error?.message ?? 'Error', 'Cerrar', { duration: 4000 })
    });
  }
}

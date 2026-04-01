import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private fb     = inject(FormBuilder);
  private auth   = inject(AuthService);
  private router = inject(Router);
  private snack  = inject(MatSnackBar);

  form = this.fb.group({
    nombre:   ['', Validators.required],
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading = false;

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const { nombre, email, password } = this.form.value;
    this.auth.register({ nombre: nombre!, email: email!, password: password! }).subscribe({
      next: () => {
        this.snack.open('Cuenta creada. Ingresá con tus credenciales.', 'OK', { duration: 4000 });
        this.router.navigate(['/auth/login']);
      },
      error: err => {
        this.loading = false;
        this.snack.open(err.error?.message ?? 'Error al registrarse', 'Cerrar', { duration: 4000 });
      }
    });
  }
}

import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TurnosService } from '../../../core/services/turnos.service';

@Component({
  selector: 'app-turno-form',
  standalone: true,
  imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './turno-form.component.html'
})
export class TurnoFormComponent {
  private fb      = inject(FormBuilder);
  private service = inject(TurnosService);
  private snack   = inject(MatSnackBar);
  dialogRef       = inject(MatDialogRef<TurnoFormComponent>);

  form = this.fb.group({
    servicio: ['', Validators.required],
    fecha:    ['', Validators.required]
  });

  loading = false;

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    const { servicio, fecha } = this.form.value;
    this.service.create({ servicio: servicio!, fecha: new Date(fecha!).toISOString() }).subscribe({
      next: turno => this.dialogRef.close(turno),
      error: err => {
        this.loading = false;
        this.snack.open(err.error?.message ?? 'Error al crear turno', 'Cerrar', { duration: 4000 });
      }
    });
  }
}

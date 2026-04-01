import { Component, inject, OnInit } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { TurnosService } from '../../../core/services/turnos.service';
import { AuthService } from '../../../core/services/auth.service';
import { Turno, TurnoEstado } from '../../../core/models/turno.model';
import { TurnoFormComponent } from '../turno-form/turno-form.component';

@Component({
  selector: 'app-turnos-list',
  standalone: true,
  imports: [DatePipe, NgClass, MatTableModule, MatButtonModule, MatIconModule, MatSelectModule,
            MatDialogModule, MatSnackBarModule, MatProgressSpinnerModule, MatChipsModule],
  templateUrl: './turnos-list.component.html'
})
export class TurnosListComponent implements OnInit {
  private service = inject(TurnosService);
  auth            = inject(AuthService);
  private dialog  = inject(MatDialog);
  private snack   = inject(MatSnackBar);

  turnos: Turno[] = [];
  loading = true;

  get isAdminOrEmpleado(): boolean {
    return this.auth.hasRole('admin', 'empleado');
  }

  get displayedColumns(): string[] {
    const cols = ['servicio', 'fecha', 'estado'];
    if (this.isAdminOrEmpleado) cols.splice(2, 0, 'cliente');
    cols.push('acciones');
    return cols;
  }

  readonly estadoOptions: TurnoEstado[] = ['pendiente', 'atendido', 'cancelado'];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.service.getAll().subscribe({
      next: t => { this.turnos = t; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openForm(): void {
    const ref = this.dialog.open(TurnoFormComponent, { width: '400px' });
    ref.afterClosed().subscribe((turno?: Turno) => {
      if (turno) {
        this.turnos = [...this.turnos, turno];
        this.snack.open('Turno reservado correctamente', 'OK', { duration: 3000 });
      }
    });
  }

  changeEstado(turno: Turno, estado: TurnoEstado): void {
    this.service.updateEstado(turno.id, estado).subscribe({
      next: updated => {
        turno.estado = updated.estado;
        this.snack.open('Estado actualizado', 'OK', { duration: 2000 });
      },
      error: err => this.snack.open(err.error?.message ?? 'Error', 'Cerrar', { duration: 4000 })
    });
  }

  cancelar(turno: Turno): void {
    this.service.cancel(turno.id).subscribe({
      next: res => {
        turno.estado = res.turno.estado;
        this.snack.open('Turno cancelado', 'OK', { duration: 3000 });
      },
      error: err => this.snack.open(err.error?.message ?? 'Error', 'Cerrar', { duration: 4000 })
    });
  }

  canCancel(turno: Turno): boolean {
    if (this.auth.hasRole('admin')) return turno.estado !== 'cancelado';
    if (this.auth.hasRole('cliente')) return turno.estado === 'pendiente';
    return false;
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateTurnoDto, Turno, TurnoEstado } from '../models/turno.model';

@Injectable({ providedIn: 'root' })
export class TurnosService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/turnos`;

  getAll(): Observable<Turno[]> {
    return this.http.get<Turno[]>(this.base);
  }

  create(dto: CreateTurnoDto): Observable<Turno> {
    return this.http.post<Turno>(this.base, dto);
  }

  updateEstado(id: number, estado: TurnoEstado): Observable<Turno> {
    return this.http.patch<Turno>(`${this.base}/${id}/estado`, { estado });
  }

  cancel(id: number): Observable<{ message: string; turno: Turno }> {
    return this.http.delete<{ message: string; turno: Turno }>(`${this.base}/${id}`);
  }
}

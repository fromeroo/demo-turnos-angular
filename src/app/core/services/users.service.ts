import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, UserRole } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/users`;

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.base);
  }

  updateRol(id: number, rol: UserRole): Observable<{ message: string; user: Partial<User> }> {
    return this.http.patch<{ message: string; user: Partial<User> }>(`${this.base}/${id}/rol`, { rol });
  }
}

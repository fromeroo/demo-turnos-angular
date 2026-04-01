import { User } from './user.model';

export type TurnoEstado = 'pendiente' | 'atendido' | 'cancelado';

export interface Turno {
  id: number;
  servicio: string;
  fecha: string;
  estado: TurnoEstado;
  cliente: User;
  createdAt: string;
}

export interface CreateTurnoDto {
  servicio: string;
  fecha: string;
}

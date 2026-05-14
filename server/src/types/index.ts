export interface Turno {
  id: number;
  fecha: string;       // YYYY-MM-DD
  horaInicio: string;  // HH:MM
  horaFin: string;
  capacidadMaxima: number;
  estado: 'activo' | 'inactivo';
}

export interface Reserva {
  id: number;
  turnoId: number;
  nombreCliente: string;
  carnetIdentidad: string;
  fechaReserva: string; // ISO
  estado: 'activa' | 'cancelada';
}

export interface Usuario {
  id: number;
  email: string;
  password: string;
  rol: 'admin';
}

export interface DB {
  turnos: Turno[];
  reservas: Reserva[];
  usuarios: Usuario[];
}
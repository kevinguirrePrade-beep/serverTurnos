export interface Turno {
id?: number;
fecha: string; // YYYY-MM-DD
horaInicio: string; // HH:MM
horaFin: string;
capacidadMaxima: number;
estado: 'activo' | 'inactivo';
}

export interface Reserva {
id?: number;
turnoId: number;
nombreCliente: string;
carnetIdentidad: string;
fechaReserva: string; // ISO string
estado: 'activa' | 'cancelada';
}

export interface Usuario {
id?: number;
email: string;
password: string; // En un caso real se hashea, para examen plain text
rol: 'admin';
}

export interface TurnoConCupo extends Turno {
cupoRestante: number;
}
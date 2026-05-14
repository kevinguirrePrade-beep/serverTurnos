import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import turnosRouter from './routes/turnos';
import reservasRouter from './routes/reservas';
import healthRouter from './routes/health';
import authRouter from './routes/auth';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rutas públicas
app.use('/health', healthRouter);
app.use('/api/auth', authRouter);

// Rutas protegidas (requieren autenticación)
app.use('/api/turnos', turnosRouter);
app.use('/api/reservas', reservasRouter);

// Manejo de errores
app.use(errorHandler);

// Inicio del servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Reporte: http://localhost:${PORT}/health/report`);
});
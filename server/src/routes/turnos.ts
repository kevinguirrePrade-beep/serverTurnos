import { Router } from 'express';
import { getTurnos, createTurno, updateTurno, deleteTurno } from '../controllers/turnosController';
import { validateTurno, checkOverlap } from '../middleware/validationMiddleware';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
// Todas las rutas de turnos requieren autenticación (admin)
router.use(authMiddleware);
router.get('/', getTurnos);
router.post('/', validateTurno, checkOverlap, createTurno);
router.put('/:id', validateTurno, checkOverlap, updateTurno);
router.delete('/:id', deleteTurno);

export default router;
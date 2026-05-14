import { Router } from 'express';
import { getReservas, createReserva, cancelReserva } from '../controllers/reservasController';
import { validateReserva, checkCupo } from '../middleware/validationMiddleware';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
router.use(authMiddleware);
router.get('/', getReservas);
router.post('/', validateReserva, checkCupo, createReserva);
router.delete('/:id', cancelReserva);

export default router;
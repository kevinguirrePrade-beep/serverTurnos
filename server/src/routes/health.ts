import { Router } from 'express';
import { getHealth, getReport } from '../controllers/healthController';

const router = Router();
router.get('/', getHealth);
router.get('/report', getReport);

export default router;
import { Router, Request, Response } from 'express';
import { readDB } from '../utils/fileDb';

const router = Router();

router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const db = await readDB();
  const user = db.usuarios.find(u => u.email === email && u.password === password);
  if (!user) {
    res.status(401).json({ error: 'Credenciales incorrectas' });
    return;
  }
  // Generar token simple (en producción usar JWT)
  const token = 'admin-token'; // Token fijo para demo
  res.json({ token, user: { id: user.id, email: user.email, rol: user.rol } });
});

export default router;
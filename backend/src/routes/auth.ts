import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { stmts } from '../db';
import { signToken, authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/signup', async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({ message: 'Password must be at least 6 characters' });
    return;
  }

  if (stmts.findByEmail.get(email)) {
    res.status(409).json({ message: 'Email already registered' });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  stmts.insert.run(id, email, passwordHash);

  const token = signToken({ userId: id, email });
  res.status(201).json({ token, email });
});

router.post('/signin', async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }

  const user = stmts.findByEmail.get(email);
  if (!user) {
    res.status(401).json({ message: 'Invalid email or password' });
    return;
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    res.status(401).json({ message: 'Invalid email or password' });
    return;
  }

  const token = signToken({ userId: user.id, email: user.email });
  res.json({ token, email: user.email });
});

router.get('/me', authenticateToken, (req: Request, res: Response): void => {
  res.json({ email: req.user!.email });
});

export default router;

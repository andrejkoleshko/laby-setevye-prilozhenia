import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/auth';

dotenv.config();

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

const generateToken = (id: string, email: string, role: string): string => {
  return jwt.sign({ id, email, role }, JWT_SECRET, { expiresIn: '24h' });
};

// Регистрация
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      res.status(400).json({ message: 'Email, password, and name are required' });
      return;
    }

    const existing = await User.findOne({ email });
    if (existing) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const user = new User({ email, password, name });
    await user.save();

    const token = generateToken(user._id.toString(), user.email, user.role);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: user.toJSON()
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration error', error: String(error) });
  }
});

// Логин
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const token = generateToken(user._id.toString(), user.email, user.role);

    res.json({ message: 'Login successful', token, user: user.toJSON() });
  } catch (error) {
    res.status(500).json({ message: 'Login error', error: String(error) });
  }
});

// Профиль
router.get('/profile', authMiddleware, async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.user?.id);
  res.json({ user: user?.toJSON() });
});

// Админ-панель
router.get(
  '/admin',
  authMiddleware,
  roleMiddleware('admin'),
  async (req: AuthRequest, res: Response) => {
    const users = await User.find().select('-password');
    res.json({ message: 'Admin panel', users });
  }
);

export default router;

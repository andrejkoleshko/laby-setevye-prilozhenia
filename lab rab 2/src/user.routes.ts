// ===============================
// Задача 20: Router для /users
// ===============================
import { Router, Request, Response, NextFunction } from 'express';
import { AppError } from './index';

const router = Router();

// ===== DTO =====
// ===============================
// Задача 10: DTO
// ===============================
interface CreateUserDto {
  username: string;
  email: string;
  age: number;
}

interface User extends CreateUserDto {
  id: number;
}

// ===== In-memory DB =====
// ===============================
// Задача 11: In-memory DB
// ===============================
let users: User[] = [
  { id: 1, username: 'admin', email: 'admin@test.com', age: 30 },
  { id: 2, username: 'user', email: 'user@test.com', age: 22 }
];

// ===== Auth Middleware =====
// ===============================
// Задача 19: Middleware авторизации
// ===============================
const validateAuthToken = (req: Request, res: Response, next: NextFunction) => {
  if (req.headers.authorization === 'secret-123') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden' });
  }
};

// ===== GET all users =====
// ===============================
// Задача 12: GET /users
// ===============================
router.get('/', (req: Request, res: Response) => {
  res.json(users);
});

// ===== GET user by id =====
// ===============================
// Задача 6: Route params
// ===============================
router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json({ userId: id, status: 'active' });
});

// ===== CREATE user =====
// ===============================
// Задачи 13–14: POST /users + валидация
// ===============================
router.post('/', validateAuthToken, (req: Request<{}, {}, CreateUserDto>, res: Response) => {
  const { username, email, age } = req.body;

  if (!email) {
    res.status(400).json({ message: 'Email is required' });
    return;
  }

  if (age <= 18) {
    res.status(400).json({ message: 'Age must be greater than 18' });
    return;
  }

  const newUser: User = {
    id: Date.now(),
    username,
    email,
    age
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// ===== UPDATE user =====
// ===============================
// Задача 14: PUT /users/:id
// ===============================
router.put('/:id', validateAuthToken, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  Object.assign(user, req.body);
  res.json(user);
});

// ===== DELETE user =====
// ===============================
// Задача 15: DELETE /users/:id
// ===============================
router.delete('/:id', validateAuthToken, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  users.splice(index, 1);
  res.status(204).send();
});

export default router;
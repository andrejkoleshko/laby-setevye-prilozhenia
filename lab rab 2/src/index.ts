// ===============================
// Задачи 1–2: базовый сервер, конфигурация Express + TypeScript
// ===============================
import express, { Request, Response, NextFunction } from 'express';
import userRouter from './user.routes';

const app = express();
const port = 3000;

// ===== Middleware: JSON =====
app.use(express.json());

// ===== Middleware: Logger =====
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ===== Routes =====
// ===============================
// Задача 1: корневой маршрут
// ===============================
app.get('/', (req: Request, res: Response) => {
  res.send('Server is running!');
});

// ===============================
// Задача 3: GET /info
// ===============================
app.get('/info', (req: Request, res: Response) => {
  res.send('Колешко Андрей Алексеевич — Лабораторная работа: REST API на Express.js + TypeScript');
});

// ===============================
// Задача 4: JSON-ответ
// ===============================
app.get('/api/status', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date()
  });
});

// ===============================
// Задача 5: Query parameters
// ===============================
app.get('/greet', (req: Request<{}, {}, {}, { name?: string; lang?: string }>, res: Response) => {
  const { name = 'Andrej', lang } = req.query;
  const message = lang === 'ru' ? `Привет, ${name}!` : `Hello, ${name}!`;
  res.send(message);
});

// ===============================
// Задача 7: статус-коды
// ===============================
app.get('/teapot', (req: Request, res: Response) => {
  res.status(418).send("I'm a teapot");
});

// ===============================
// Задача 9: POST + Body
// ===============================
app.post('/api/echo', (req: Request, res: Response) => {
  res.json({
    ...req.body,
    receivedAt: new Date()
  });
});

// ===============================
// Задача 16: тест ошибки
// ===============================
app.get('/error-test', () => {
  throw new Error('Случайная ошибка сервера');
});

// ===== User routes =====
app.use('/users', userRouter);

// ===== Error classes =====
// ===============================
// Задачи 17–18: кастомная ошибка + глобальный error middleware
// ===============================
class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

// ===== Global Error Middleware =====
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
  } else {
    res.status(500).json({ message: 'Что-то пошло не так' });
  }
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});

export { AppError };
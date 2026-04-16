import express, { Express, Request, Response, NextFunction } from 'express';
import fileRoutes from './routes/fileRoutes';

const app: Express = express();
const PORT: number = 3000;

interface LogRequest extends Request {
  timestamp?: Date;
}

// Логгер: время запроса
app.use((req: LogRequest, res: Response, next: NextFunction): void => {
  req.timestamp = new Date();
  console.log(`[${req.timestamp.toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логгер: длительность и статус
app.use((req: Request, res: Response, next: NextFunction): void => {
  const start: number = Date.now();
  res.on('finish', () => {
    const duration: number = Date.now() - start;
    console.log(`[${req.method} ${req.path}] ${res.statusCode} ${duration}ms`);
  });
  next();
});

// Основные маршруты API
app.use('/api', fileRoutes);

// Health-check
app.get('/health', (req: Request, res: Response): void => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    message: 'File Manager API is running'
  });
});

// 404
app.use((req: Request, res: Response): void => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Глобальный обработчик ошибок
app.use((err: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error('Error:', err.message);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || 'Unknown error occurred'
  });
});

app.listen(PORT, (): void => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});

export default app;

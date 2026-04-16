// ======================================================
// Лабораторная: Безопасность API
// Helmet + CORS + Rate Limiting
// ======================================================

// ===============================
// ЗАДАНИЕ 1: Базовый сервер
// ===============================

import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();
const port = 3000;

app.use(express.json());


// ===============================
// ЗАДАНИЕ 3: Подключение Helmet
app.use(helmet());
// ЗАДАНИЕ 4: Настройка CSP
// ===============================

app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                // Отключаем upgradeInsecureRequests (пример настройки)
                upgradeInsecureRequests: null
            }
        }
    })
);


// ===============================
// ЗАДАНИЕ 6: Подключение CORS
app.use(cors());
// ЗАДАНИЕ 7: Настройка whitelist
// ===============================

/* app.use(
  cors({
    origin: ['http://127.0.0.1:5500', 'null']
  })
); */



// ===============================
// ЗАДАНИЕ 8: Глобальный Rate Limit
// ===============================

const globalLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 минута
    max: 5, // максимум 5 запросов
    message: {
        error: "Слишком много запросов, попробуйте позже"
    }
});

app.use(globalLimiter);


// ===============================
// ЗАДАНИЕ 10: Отдельный лимитер для sensitive-data
// ===============================

const sensitiveLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 2,
    message: {
        error: "Слишком много запросов к защищённому ресурсу"
    }
});


// ===============================
// ЗАДАНИЕ 1: Маршруты
// ===============================

app.get('/', (req: Request, res: Response) => {
    res.json({
        message: "Welcome to the secure API",
        timestamp: new Date()
    });
});

app.get('/sensitive-data', sensitiveLimiter, (req: Request, res: Response) => {
    res.json({
        secret: "42",
        data: "Top Secret"
    });
});


// ===============================
// Запуск сервера
// ===============================

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

// Установи пакет: npm install jsonwebtoken
const jwt = require('jsonwebtoken');

// payload — данные, которые будут внутри токена
const payload = {
  sub: 1,              // идентификатор пользователя
  username: 'Андрей',  // имя пользователя
};

// секрет должен совпадать с тем, что указан в JwtStrategy
const secret = 'jwt-secret-key';

// создаём токен
const token = jwt.sign(payload, secret, { expiresIn: '1h' });

console.log('Ваш JWT токен:', token);

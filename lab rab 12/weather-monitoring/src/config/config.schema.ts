import * as Joi from 'joi';

export const configSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().port().default(3000),
  APP_NAME: Joi.string().default('Weather Monitoring Belarus'),
  APP_VERSION: Joi.string().default('1.0.0'),
  WEATHER_API_URL: Joi.string().uri().default('https://api.open-meteo.com/v1/forecast'),
  WEATHER_CACHE_TTL: Joi.number().min(0).default(300),
  DEFAULT_CITY: Joi.string().default('Минск'),
  DEFAULT_LAT: Joi.number().min(-90).max(90).default(53.9025),
  DEFAULT_LON: Joi.number().min(-180).max(180).default(27.5615),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'info', 'debug').default('info'),
  LOG_JSON: Joi.boolean().default(false),
  LOG_DIR: Joi.string().default('./logs'),
  METRICS_ENABLED: Joi.boolean().default(true),
  METRICS_PORT: Joi.number().port().default(9090),
});
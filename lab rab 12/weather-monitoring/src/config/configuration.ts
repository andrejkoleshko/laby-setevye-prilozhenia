export default () => ({
  app: {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    name: process.env.APP_NAME || 'Weather Monitoring Belarus',
    version: process.env.APP_VERSION || '1.0.0',
  },
  weather: {
    apiUrl: process.env.WEATHER_API_URL || 'https://api.open-meteo.com/v1/forecast',
    cacheTtl: parseInt(process.env.WEATHER_CACHE_TTL || '300', 10),
    defaultCity: process.env.DEFAULT_CITY || 'Минск',
    defaultLat: parseFloat(process.env.DEFAULT_LAT || '53.9025'),
    defaultLon: parseFloat(process.env.DEFAULT_LON || '27.5615'),
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    json: process.env.LOG_JSON === 'true',
    directory: process.env.LOG_DIR || './logs',
  },
  metrics: {
    enabled: process.env.METRICS_ENABLED !== 'false',
    port: parseInt(process.env.METRICS_PORT || '9090', 10),
  },
});
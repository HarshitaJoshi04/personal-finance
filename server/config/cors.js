const localOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
];

const normalizeOrigin = (origin) => origin.trim().replace(/\/+$/, '');

const parseOrigins = (value) =>
  (value || '')
    .split(',')
    .map(normalizeOrigin)
    .filter((origin) => origin && origin !== '*');

const allowedOrigins = [
  ...new Set([
    ...localOrigins,
    ...parseOrigins(process.env.CLIENT_URL),
    ...parseOrigins(process.env.ALLOWED_ORIGINS),
  ]),
];

export const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(normalizeOrigin(origin))) {
      return callback(null, true);
    }

    const error = new Error(`Origin ${origin} not allowed by CORS`);
    error.statusCode = 403;
    return callback(error);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  exposedHeaders: ['Content-Length'],
  optionsSuccessStatus: 204,
};

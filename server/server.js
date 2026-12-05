import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { corsOptions } from './config/cors.js';
import { env } from './config/env.js';
import './dnsConfig.js';
// Route files
import authRoutes from './routes/authRoutes.js';
import incomeRoutes from './routes/incomeRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

// Establish connection to MongoDB
connectDB();

const app = express();

app.set('trust proxy', 1);

// Global Middlewares
app.use(cors(corsOptions));
app.use(express.json()); // Body parser middleware for parsing application/json

// Mount API routes exactly as specified in requirements
app.use('/', authRoutes); // Handles /register, /login, and /profile
app.use('/income', incomeRoutes); // Handles /income (GET, POST, PUT, DELETE)
app.use('/expenses', expenseRoutes); // Handles /expenses (GET, POST, PUT, DELETE)
app.use('/budget', budgetRoutes); // Handles /budget (GET, PUT)
app.use('/ai', aiRoutes); // Handles /ai/advice (POST)
app.use('/dashboard', dashboardRoutes); // Handles /dashboard (GET)

// Default API route check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', message: 'AI Finance Advisor API is running' });
});

// Error handling middleware for 404 routes
app.use((req, res, next) => {
  res.status(404).json({ message: `Route not found - ${req.originalUrl}` });
});

// Global exception handler middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || err.status || (res.statusCode === 200 ? 500 : res.statusCode);
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = env.port;

app.listen(PORT, () => {
  console.log(`Server running in ${env.nodeEnv} mode on port ${PORT}`);
});

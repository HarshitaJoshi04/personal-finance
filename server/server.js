import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Route files
import authRoutes from './routes/authRoutes.js';
import incomeRoutes from './routes/incomeRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

// Load environment variables
dotenv.config();

// Establish connection to MongoDB
connectDB();

const app = express();

// Global Middlewares
app.use(cors()); // Allow cross-origin requests from frontend server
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
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});

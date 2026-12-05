import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error('VITE_API_URL is not set');
}

// Create central Axios instance with the configured API base URL
const API = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically attach JWT token to headers if it exists in local storage
API.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('userInfo'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  register: (name, email, password) => API.post('/register', { name, email, password }),
  login: (email, password) => API.post('/login', { email, password }),
  getProfile: () => API.get('/profile'),
  updateProfile: (profileData) => API.put('/profile', profileData),
};

// Income Services
export const incomeService = {
  getIncomes: () => API.get('/income'),
  addIncome: (incomeData) => API.post('/income', incomeData),
  updateIncome: (id, incomeData) => API.put(`/income/${id}`, incomeData),
  deleteIncome: (id) => API.delete(`/income/${id}`),
};

// Expense Services
export const expenseService = {
  getExpenses: () => API.get('/expenses'),
  addExpense: (expenseData) => API.post('/expenses', expenseData),
  updateExpense: (id, expenseData) => API.put(`/expenses/${id}`, expenseData),
  deleteExpense: (id) => API.delete(`/expenses/${id}`),
};

// Budget Services
export const budgetService = {
  getBudget: () => API.get('/budget'),
  updateBudget: (monthlyBudget) => API.put('/budget', { monthlyBudget }),
};

// Dashboard Services
export const dashboardService = {
  getDashboardData: () => API.get('/dashboard'),
};

// AI Advisor Services
export const aiService = {
  getAdvice: () => API.post('/ai/advice'),
};

export default API;

import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import User from '../models/User.js';

// @desc    Get dashboard metrics and charts data
// @route   GET /dashboard
// @access  Private
export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch user details for monthly budget
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Fetch all incomes and expenses for the user
    const incomes = await Income.find({ userId });
    const expenses = await Expense.find({ userId });

    // Calculate total income and total expense
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const currentBalance = totalIncome - totalExpense;

    // 1. Category breakdown for Expenses (for Pie Chart)
    const categories = ['Food', 'Shopping', 'Travel', 'Rent', 'Entertainment', 'Bills', 'Education', 'Other'];
    const categoryDataMap = {};
    categories.forEach(cat => {
      categoryDataMap[cat] = 0;
    });

    expenses.forEach(item => {
      if (categoryDataMap[item.category] !== undefined) {
        categoryDataMap[item.category] += item.amount;
      } else {
        categoryDataMap['Other'] += item.amount;
      }
    });

    const categoryBreakdown = Object.keys(categoryDataMap).map(key => ({
      name: key,
      value: categoryDataMap[key]
    })).filter(item => item.value > 0); // Only return categories with spendings > 0

    // 2. Monthly Summary (for Bar and Line Charts)
    // We will group income and expenses for the last 6 months
    const monthlySummaryMap = {};
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // Initialize the last 6 months in the map
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const year = d.getFullYear();
      const monthIndex = d.getMonth();
      const key = `${year}-${String(monthIndex + 1).padStart(2, '0')}`; // e.g. "2026-07"
      monthlySummaryMap[key] = {
        month: monthNames[monthIndex],
        monthYear: `${monthNames[monthIndex]} ${year}`,
        income: 0,
        expense: 0,
        sortKey: key
      };
    }

    // Populate monthly summary with income records
    incomes.forEach(item => {
      const date = new Date(item.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (monthlySummaryMap[key]) {
        monthlySummaryMap[key].income += item.amount;
      }
    });

    // Populate monthly summary with expense records
    expenses.forEach(item => {
      const date = new Date(item.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (monthlySummaryMap[key]) {
        monthlySummaryMap[key].expense += item.amount;
      }
    });

    // Convert map to sorted array
    const monthlySummary = Object.values(monthlySummaryMap).sort((a, b) => a.sortKey.localeCompare(b.sortKey));

    // Send aggregated dashboard data
    res.json({
      summary: {
        totalIncome,
        totalExpense,
        currentBalance,
        monthlyBudget: user.monthlyBudget,
      },
      categoryBreakdown,
      monthlySummary
    });
  } catch (error) {
    console.error('Get dashboard data error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

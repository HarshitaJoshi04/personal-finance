import OpenAI from 'openai';
import User from '../models/User.js';
import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import { env } from '../config/env.js';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const formatINR = (value) => inrFormatter.format(Number(value) || 0);

// Initialize OpenAI client
// Note: If no API key is provided, the client will fail to instantiate or call, 
// so we wrap the API call and use a dummy fallback.
let openai = null;
if (env.openAiApiKey) {
  openai = new OpenAI({
    apiKey: env.openAiApiKey,
  });
}

// @desc    Get financial advice from AI or dummy fallback
// @route   POST /ai/advice
// @access  Private
export const getFinancialAdvice = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch user details for budget
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Fetch incomes and expenses
    const incomes = await Income.find({ userId });
    const expenses = await Expense.find({ userId });

    // Calculate aggregated figures
    const totalIncome = incomes.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
    const savings = totalIncome - totalExpense;
    const monthlyBudget = user.monthlyBudget;

    // Calculate category breakdown
    const categoryTotals = {};
    expenses.forEach(exp => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    const categoryBreakdownString = Object.entries(categoryTotals)
      .map(([cat, amount]) => `${cat}: ${formatINR(amount)}`)
      .join(', ');

    // Generate prompt text
    const systemPrompt = `You are a helpful, professional, and friendly AI Personal Finance Advisor.
Analyze the user's financial metrics and offer:
1. A brief Spending Analysis.
2. Saving Tips tailored to their status.
3. Budgeting Advice based on their limit.
4. Actionable Financial Suggestions.

Ensure the response is formatted cleanly in Markdown, using bullet points and bold titles. Keep it encouraging and easy to read. All monetary values are in Indian Rupees (INR); always use the ₹ symbol and Indian digit grouping when referring to money.`;

    const userPrompt = `Here is my financial profile:
- Total Income: ${formatINR(totalIncome)}
- Total Expenses: ${formatINR(totalExpense)}
- Monthly Budget Limit: ${formatINR(monthlyBudget)}
- Net Savings: ${formatINR(savings)}
- Expense Categories Breakdown: ${categoryBreakdownString || 'No expenses logged yet.'}

Provide me with personalized recommendations on how I can reduce my expenses, save more money, and achieve financial security.`;

    // Check if OpenAI key is available
    if (openai) {
      try {
        const response = await openai.chat.completions.create({
          model: 'gpt-4o-mini', // Capable and cost-effective default
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
        });

        const adviceText = response.choices[0].message.content;
        return res.json({ advice: adviceText, isMock: false });
      } catch (apiError) {
        console.warn('OpenAI API call failed, falling back to mock data:', apiError.message);
        // Fall through to dummy data if API key fails or errors
      }
    }

    // Return smart dummy data based on user numbers if OpenAI not configured or fails
    const mockAdvice = generateMockAdvice(totalIncome, totalExpense, monthlyBudget, savings, categoryTotals);
    res.json({ advice: mockAdvice, isMock: true });

  } catch (error) {
    console.error('AI Advisor error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// Generates dynamic, highly realistic financial advice based on database metrics
function generateMockAdvice(income, expense, budget, savings, categories) {
  const overBudget = budget > 0 && expense > budget;
  const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : 0;
  
  // Find top spending category
  let topCategory = 'None';
  let maxSpend = 0;
  Object.entries(categories).forEach(([cat, amt]) => {
    if (amt > maxSpend) {
      maxSpend = amt;
      topCategory = cat;
    }
  });

  let analysis = `Based on your numbers, your total income is **${formatINR(income)}** and total expenses are **${formatINR(expense)}**, leaving you with a net savings of **${formatINR(savings)}** (Savings Rate: **${savingsRate}%**).`;
  
  if (overBudget) {
    analysis += `\n\n⚠️ **Alert**: You have exceeded your monthly budget of **${formatINR(budget)}** by **${formatINR(expense - budget)}**. It is critical to curb discretionary spending immediately.`;
  } else if (budget > 0) {
    const remaining = budget - expense;
    analysis += `\n\n You are currently within your monthly budget of **${formatINR(budget)}** with **${formatINR(remaining)}** remaining. Excellent work!`;
  }

  if (topCategory !== 'None') {
    analysis += ` Your highest expense category is **${topCategory}** (${formatINR(maxSpend)}), which represents a prime target for optimization.`;
  }

  return `### 📊 Financial Advisor Report (Demo Mode)

${analysis}

---

### 💡 Personalized Saving Tips
1. **Reduce ${topCategory} Costs**: Since **${topCategory}** is your largest expense source, look for ways to cut back here. For instance, swap dining out for home cooking, or compare utility plans.
2. **Automate Savings**: Set a goal to automatically transfer **10-15%** of your income (${formatINR(income * 0.1)} - ${formatINR(income * 0.15)}) to a high-yield savings account as soon as you get paid.
3. **Audit Subscription Services**: Check for forgotten monthly bills. Cancel any memberships (gyms, streaming apps, software) you haven't used in the past 30 days.

---

### 📝 Budgeting Advice
* **Implement the 50/30/20 Rule**: Allocate 50% of income to Needs, 30% to Wants, and 20% to Savings. 
* **Track Daily Micro-Transactions**: Small daily purchases like premium coffees or snacks can easily add up to hundreds of rupees a month. Record every expense!
* **Establish an Emergency Fund**: Aim to save 3 to 6 months of living expenses (${formatINR(expense * 3)} - ${formatINR(expense * 6)}) to insulate yourself from unexpected hardships.

*Note: Configure the \`OPENAI_API_KEY\` environment variable to enable live, conversational AI responses.*`;
}

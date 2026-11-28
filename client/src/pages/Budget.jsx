import React, { useState, useEffect } from 'react';
import { budgetService, expenseService } from '../services/api.js';
import toast from 'react-hot-toast';
import { PiggyBank, IndianRupee, Edit, AlertTriangle, ShieldCheck } from 'lucide-react';
import { formatINR } from '../utils/currency.js';

const Budget = () => {
  const [budget, setBudget] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);
  
  const [newBudget, setNewBudget] = useState('');
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);

  const fetchBudgetData = async () => {
    try {
      const budgetRes = await budgetService.getBudget();
      const expenseRes = await expenseService.getExpenses();
      
      const budgetValue = budgetRes.data.monthlyBudget || 0;
      setBudget(budgetValue);
      setNewBudget(budgetValue.toString());

      // Sum all expenses
      const expenseSum = expenseRes.data.reduce((sum, item) => sum + item.amount, 0);
      setTotalExpense(expenseSum);
    } catch (error) {
      console.error('Fetch budget data error:', error);
      toast.error('Failed to load budget details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgetData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newBudget === '' || Number(newBudget) < 0) {
      return toast.error('Please enter a valid budget limit (0 or greater)');
    }

    setFormLoading(true);
    try {
      await budgetService.updateBudget(Number(newBudget));
      toast.success('Monthly budget limit updated');
      setBudget(Number(newBudget));
      fetchBudgetData();
    } catch (error) {
      console.error('Update budget error:', error);
      toast.error('Failed to update monthly budget');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="ag-loading">
        <div className="ag-spinner"></div>
      </div>
    );
  }

  const remaining = budget - totalExpense;
  const isExceeded = budget > 0 && totalExpense > budget;
  const percentUsed = budget > 0 ? Math.min((totalExpense / budget) * 100, 100) : 0;

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Budget Planner</h1>
          <p className="ag-page-subtitle">Set a cap on your spending and monitor your financial health metrics</p>
        </div>
        <span className="ag-page-icon"><PiggyBank className="h-6 w-6" /></span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left Side: Budget Limits & Progress Indicator */}
        <div className="space-y-6">
          {/* Main budget status card */}
          <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '80ms' }}>
            <div className="flex items-center justify-between">
              <h3 className="ag-card-title">Current Budget Status</h3>
              <PiggyBank className="h-6 w-6 text-green-700" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-green-100 bg-green-50/70 p-4">
                <p className="ag-stat-label">Budget Limit</p>
                <p className="ag-stat-value mt-1 text-2xl">{formatINR(budget)}</p>
              </div>
              <div className="rounded-2xl border border-green-100 bg-green-50/70 p-4">
                <p className="ag-stat-label">Expenses Logged</p>
                <p className="ag-stat-value mt-1 text-2xl text-rose-600">{formatINR(totalExpense)}</p>
              </div>
            </div>

            {budget > 0 ? (
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Usage: {percentUsed.toFixed(0)}%</span>
                  <span className={isExceeded ? 'text-rose-600 font-semibold' : 'text-emerald-600 font-semibold'}>
                    {isExceeded ? `Over by ${formatINR(Math.abs(remaining))}` : `Left: ${formatINR(remaining)}`}
                  </span>
                </div>
                {/* Progress bar */}
                <div className="ag-progress">
                  <div
                    className={`ag-progress-fill ${isExceeded ? 'ag-progress-fill--danger' : ''}`}
                    style={{ width: `${percentUsed}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <p className="mt-6 text-sm text-slate-500 text-center italic">
                No budget limit set. Set a limit to monitor your savings progress!
              </p>
            )}
          </div>

          {/* Budget warning/success alerts */}
          {budget > 0 && (
            <div className={`ag-alert ${isExceeded ? 'ag-alert-danger' : 'ag-alert-success'}`}>
              {isExceeded ? (
                <>
                  <AlertTriangle className="h-6 w-6 shrink-0 text-rose-600 animate-pulse" />
                  <div>
                    <h5 className="ag-alert-title">⚠️ Budget Exceeded</h5>
                    <p className="ag-alert-text">
                      Your total spendings ({formatINR(totalExpense)}) have surpassed your budget limit of {formatINR(budget)}. We recommend consulting the AI advisor for tips on cutting costs.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600" />
                  <div>
                    <h5 className="ag-alert-title">Stable Financial Standing</h5>
                    <p className="ag-alert-text">
                      Excellent work! You are currently keeping within your budget limit. Keep monitoring your expenditures!
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Side: Update Budget Form */}
        <div className="ag-card ag-card-hover animate-fade-up h-fit" style={{ animationDelay: '160ms' }}>
          <h3 className="ag-card-title mb-4">⚙️ Configure Monthly Budget</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="ag-label">
                Monthly Spending Limit (₹)
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <IndianRupee className="h-5 w-5" />
                </span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  className="ag-input"
                  placeholder="Set limit"
                  required
                />
              </div>
              <p className="ag-note">Enter 0 to clear the current budget limit.</p>
            </div>

            <button
              type="submit"
              disabled={formLoading}
              className="ag-btn ag-btn-blue w-full"
            >
              {formLoading ? (
                <div className="ag-spinner h-5 w-5"></div>
              ) : (
                <>
                  <Edit className="h-4 w-4" />
                  <span>Update Budget Limit</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Budget;

import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services/api.js';
import toast from 'react-hot-toast';
import { formatINR } from '../utils/currency.js';
import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  AlertTriangle,
  Scale,
  PiggyBank
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardService.getDashboardData();
      setData(response.data);
    } catch (error) {
      console.error('Fetch dashboard error:', error);
      toast.error('Failed to load dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="ag-loading">
        <div className="ag-spinner"></div>
        <p>Loading wallet insights...</p>
      </div>
    );
  }

  const { summary, categoryBreakdown, monthlySummary } = data || {
    summary: { totalIncome: 0, totalExpense: 0, currentBalance: 0, monthlyBudget: 0 },
    categoryBreakdown: [],
    monthlySummary: []
  };

  // Calculations for budget alert
  const monthlyBudget = summary.monthlyBudget || 0;
  const totalExpense = summary.totalExpense || 0;
  const percentUsed = monthlyBudget > 0 ? Math.min((totalExpense / monthlyBudget) * 100, 100) : 0;
  const isBudgetExceeded = monthlyBudget > 0 && totalExpense > monthlyBudget;

  // Colors for Recharts Pie Chart
  const COLORS = ['#16a34a', '#22c55e', '#15803d', '#0ea5e9', '#f59e0b', '#f43f5e', '#8b5cf6', '#64748b'];

  return (
    <div className="space-y-8">
      {/* Top Banner Header */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Financial Dashboard</h1>
          <p className="ag-page-subtitle">Real-time overview of your incomes, expenses, and budget metrics</p>
        </div>
        <div className="ag-page-icon">
          <Scale className="h-5 w-5" />
        </div>
      </div>

      {/* Statistics Cards Row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Income Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="ag-stat-label">Total Income</p>
              <h3 className="ag-stat-value mt-2 text-emerald-700">{formatINR(summary.totalIncome)}</h3>
            </div>
            <div className="ag-stat-icon text-emerald-700 bg-emerald-50 border-emerald-200">
              <TrendingUp className="h-6 w-6" />
            </div>
          </div>
          <div className="ag-stat-stripe bg-gradient-to-r from-emerald-600 to-emerald-400"></div>
        </div>

        {/* Total Expense Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '180ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="ag-stat-label">Total Expenses</p>
              <h3 className="ag-stat-value mt-2 text-rose-600">{formatINR(summary.totalExpense)}</h3>
            </div>
            <div className="ag-stat-icon text-rose-600 bg-rose-50 border-rose-200">
              <TrendingDown className="h-6 w-6" />
            </div>
          </div>
          <div className="ag-stat-stripe bg-gradient-to-r from-rose-500 to-rose-300"></div>
        </div>

        {/* Net Balance Card */}
        <div className="ag-card ag-card-hover animate-fade-up sm:col-span-2 lg:col-span-1" style={{ animationDelay: '240ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="ag-stat-label">Net Savings Balance</p>
              <h3 className={`ag-stat-value mt-2 ${summary.currentBalance >= 0 ? 'text-green-700' : 'text-rose-600'}`}>
                {formatINR(summary.currentBalance)}
              </h3>
            </div>
            <div className={`ag-stat-icon ${summary.currentBalance >= 0 ? 'text-green-700 bg-green-50 border-green-200' : 'text-rose-600 bg-rose-50 border-rose-200'}`}>
              <IndianRupee className="h-6 w-6" />
            </div>
          </div>
          <div className="ag-stat-stripe"></div>
        </div>
      </div>

      {/* Budget Summary Card & Warning Banner */}
      {monthlyBudget > 0 && (
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '300ms' }}>
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <PiggyBank className="h-5 w-5 text-green-700" />
              <h3 className="ag-section-title">Monthly Budget Planner</h3>
            </div>
            {isBudgetExceeded ? (
              <span className="ag-badge ag-badge-danger">
                <AlertTriangle className="h-4 w-4 animate-bounce" />
                <span>⚠️ Budget Exceeded</span>
              </span>
            ) : (
              <span className="ag-badge ag-badge-blue">
                Remaining: {formatINR(monthlyBudget - totalExpense)}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-slate-700">
              <span>Spent: {formatINR(totalExpense)}</span>
              <span>Budget: {formatINR(monthlyBudget)}</span>
            </div>
            {/* Custom progress bar */}
            <div className="ag-progress">
              <div
                className={`ag-progress-fill ${isBudgetExceeded ? 'ag-progress-fill--danger' : ''}`}
                style={{ width: `${percentUsed}%` }}
              ></div>
            </div>
            <p className="text-right text-xs text-slate-500">{percentUsed.toFixed(0)}% budget consumed</p>
          </div>
        </div>
      )}

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Monthly Incomes vs Expenses (Line Chart) */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '360ms' }}>
          <div className="mb-4 flex items-center justify-between">
            <h4 className="ag-section-title">Income vs Expenses Trends</h4>
            <span className="ag-badge ag-badge-blue">6-Month Window</span>
          </div>
          <div className="h-72">
            {monthlySummary.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlySummary} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.12)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: 'rgba(22,163,74,0.25)', borderRadius: '16px' }}
                    labelStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                    formatter={(value) => formatINR(value)}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="income" name="Income" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="expense" name="Expenses" stroke="#f43f5e" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="ag-empty h-full min-h-0">No summary data available</div>
            )}
          </div>
        </div>

        {/* Monthly Expense Bar Chart */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '420ms' }}>
          <div className="mb-4 flex items-center justify-between">
            <h4 className="ag-section-title">Monthly Expenses Analysis</h4>
            <span className="ag-badge ag-badge-blue">Spend Bar</span>
          </div>
          <div className="h-72">
            {monthlySummary.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySummary} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,101,52,0.12)" />
                  <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: 'rgba(22,163,74,0.25)', borderRadius: '16px' }}
                    labelStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                    formatter={(value) => formatINR(value)}
                  />
                  <Bar dataKey="expense" name="Spend Amount" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="ag-empty h-full min-h-0">No transactions recorded yet</div>
            )}
          </div>
        </div>

        {/* Expense Category Breakdown (Pie Chart) */}
        <div className="ag-card ag-card-hover animate-fade-up md:col-span-2" style={{ animationDelay: '480ms' }}>
          <div className="mb-4 flex items-center justify-between">
            <h4 className="ag-section-title">Category-wise Expense Breakdown</h4>
            <span className="ag-badge ag-badge-blue">Share %</span>
          </div>
          <div className="grid gap-4 md:grid-cols-5 md:items-center">
            {/* Chart */}
            <div className="h-64 md:col-span-3">
              {categoryBreakdown.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {categoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: 'rgba(22,163,74,0.25)', borderRadius: '16px' }}
                      itemStyle={{ color: '#334155' }}
                      formatter={(value) => formatINR(value)}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="ag-empty h-full min-h-0">
                  No expense records to analyze. Create one under Expenses page.
                </div>
              )}
            </div>

            {/* Legends */}
            <div className="space-y-2 md:col-span-2">
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2">
                {categoryBreakdown.map((entry, index) => {
                  const percent = ((entry.value / totalExpense) * 100).toFixed(0);
                  return (
                    <div key={entry.name} className="ag-card flex items-center gap-2 p-3 rounded-2xl bg-green-50/70 border-green-100 shadow-none">
                      <div className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-slate-900">{entry.name}</p>
                        <p className="text-[10px] text-slate-500">{formatINR(entry.value)} ({percent}%)</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

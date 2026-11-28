import React, { useState, useEffect } from 'react';
import { dashboardService } from '../services/api.js';
import toast from 'react-hot-toast';
import { formatINR } from '../utils/currency.js';
import {
  TrendingUp,
  TrendingDown,
  Percent,
  TrendingUpIcon,
  ShoppingBag,
  PiggyBank,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const Reports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReportData = async () => {
    try {
      const response = await dashboardService.getDashboardData();
      setData(response.data);
    } catch (error) {
      console.error('Fetch reports error:', error);
      toast.error('Failed to generate monthly reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReportData();
  }, []);

  if (loading) {
    return (
      <div className="ag-loading">
        <div className="ag-spinner"></div>
      </div>
    );
  }

  const { summary, categoryBreakdown } = data || {
    summary: { totalIncome: 0, totalExpense: 0, currentBalance: 0 },
    categoryBreakdown: []
  };

  const totalIncome = summary.totalIncome || 0;
  const totalExpense = summary.totalExpense || 0;
  const savings = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((savings / totalIncome) * 100).toFixed(1) : 0;

  // Find top spending category
  let topCategory = 'N/A';
  let topCategoryAmount = 0;
  if (categoryBreakdown && categoryBreakdown.length > 0) {
    // Find the entry with maximum value
    const topEntry = categoryBreakdown.reduce((prev, current) => {
      return (prev.value > current.value) ? prev : current;
    });
    topCategory = topEntry.name;
    topCategoryAmount = topEntry.value;
  }

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Monthly Reports</h1>
          <p className="ag-page-subtitle">Detailed overview of monthly savings ratios and spending distributions</p>
        </div>
        <div className="ag-page-icon">
          <TrendingUpIcon className="h-5 w-5" />
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Income Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center justify-between">
            <span className="ag-stat-label">Total Income</span>
            <TrendingUp className="h-4 w-4 text-emerald-700" />
          </div>
          <h3 className="ag-stat-value mt-2 text-2xl sm:text-3xl text-slate-900">{formatINR(totalIncome)}</h3>
        </div>

        {/* Expenses Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '180ms' }}>
          <div className="flex items-center justify-between">
            <span className="ag-stat-label">Total Expenses</span>
            <TrendingDown className="h-4 w-4 text-rose-600" />
          </div>
          <h3 className="ag-stat-value mt-2 text-2xl sm:text-3xl text-slate-900">{formatINR(totalExpense)}</h3>
        </div>

        {/* Savings Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '240ms' }}>
          <div className="flex items-center justify-between">
            <span className="ag-stat-label">Net Savings</span>
            <PiggyBank className="h-4 w-4 text-green-700" />
          </div>
          <h3 className={`ag-stat-value mt-2 text-2xl sm:text-3xl ${savings >= 0 ? 'text-green-700' : 'text-rose-600'}`}>
            {formatINR(savings)}
          </h3>
        </div>

        {/* Savings Rate Card */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between">
            <span className="ag-stat-label">Savings Rate</span>
            <Percent className="h-4 w-4 text-green-700" />
          </div>
          <h3 className="ag-stat-value mt-2 text-2xl sm:text-3xl text-slate-900">{savingsRate}%</h3>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left Column: Top Spending Category & Report Insights */}
        <div className="space-y-6">
          {/* Top Category Card */}
          <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '360ms' }}>
            <div className="flex items-center justify-between border-b border-green-100 pb-4">
              <h4 className="ag-section-title">Top Spending Category</h4>
              <ShoppingBag className="h-5 w-5 text-green-700" />
            </div>
            <div className="mt-4 py-4 text-center">
              <p className="ag-stat-label">Highest Expenditure Source</p>
              <h2 className="mt-1 text-3xl font-extrabold text-green-700">{topCategory}</h2>
              <p className="mt-1.5 text-lg font-semibold text-slate-900">
                {formatINR(topCategoryAmount)}
              </p>
              {totalExpense > 0 && topCategory !== 'N/A' && (
                <p className="mt-1.5 text-xs text-slate-500">
                  Accounts for {((topCategoryAmount / totalExpense) * 100).toFixed(0)}% of total monthly spending
                </p>
              )}
            </div>
          </div>

          {/* Quick Advisor Status Alert */}
          <div className={`ag-alert animate-fade-up ${savings >= 0 ? 'ag-alert-success' : 'ag-alert-danger'}`} style={{ animationDelay: '420ms' }}>
            {savings >= 0 ? (
              <>
                <CheckCircle className="h-6 w-6 shrink-0 text-emerald-700" />
                <div>
                  <h5 className="ag-alert-title">Positive Savings Rate</h5>
                  <p className="ag-alert-text">
                    Congratulations! Your monthly earnings exceeded your expenses. Retaining {savingsRate}% of your income is a solid foundation for long-term compounding investments.
                  </p>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="h-6 w-6 shrink-0 text-rose-600" />
                <div>
                  <h5 className="ag-alert-title">Negative Savings Rate</h5>
                  <p className="ag-alert-text">
                    Warning: You are currently spending more than you earn. Consider checking the AI Advisor page for budgeting suggestions to get your savings back on track.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: All Categories Spend List */}
        <div className="ag-card ag-card-hover animate-fade-up" style={{ animationDelay: '480ms' }}>
          <h4 className="ag-section-title mb-4 border-b border-green-100 pb-4">
            Spending Category Breakdown
          </h4>
          
          {categoryBreakdown.length === 0 ? (
            <div className="ag-empty h-48 min-h-0 italic">
              No transactions recorded to categorize.
            </div>
          ) : (
            <div className="space-y-4">
              {categoryBreakdown.map((item) => {
                const percent = totalExpense > 0 ? ((item.value / totalExpense) * 100).toFixed(0) : 0;
                return (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900">{item.name}</span>
                      <span className="text-slate-500">
                        {formatINR(item.value)} ({percent}%)
                      </span>
                    </div>
                    {/* Progress slider bar */}
                    <div className="ag-progress h-2">
                      <div
                        className="ag-progress-fill"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;

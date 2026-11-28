import React, { useState, useEffect } from 'react';
import { expenseService } from '../services/api.js';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Calendar, IndianRupee, Tag, Info, Check, X } from 'lucide-react';
import { formatINR } from '../utils/currency.js';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  // Edit mode tracking
  const [editId, setEditId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const categories = [
    'Food',
    'Shopping',
    'Travel',
    'Rent',
    'Entertainment',
    'Bills',
    'Education',
    'Other'
  ];

  const fetchExpenses = async () => {
    try {
      const response = await expenseService.getExpenses();
      setExpenses(response.data);
    } catch (error) {
      console.error('Fetch expenses error:', error);
      toast.error('Failed to load expense history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validations
    if (!amount || Number(amount) <= 0) {
      return toast.error('Please enter a valid amount greater than 0');
    }
    if (!category) {
      return toast.error('Please select an expense category');
    }
    if (!description.trim()) {
      return toast.error('Please provide a short description');
    }

    setFormLoading(true);

    const expenseData = {
      amount: Number(amount),
      category,
      description: description.trim(),
      date: date ? new Date(date).toISOString() : undefined
    };

    try {
      if (editId) {
        // Edit existing record
        await expenseService.updateExpense(editId, expenseData);
        toast.success('Expense record updated');
      } else {
        // Create new record
        await expenseService.addExpense(expenseData);
        toast.success('Expense record logged');
      }

      // Reset Form
      setAmount('');
      setCategory('');
      setDescription('');
      setDate('');
      setEditId(null);

      // Refresh list
      fetchExpenses();
    } catch (error) {
      console.error('Submit expense error:', error);
      toast.error(error.response?.data?.message || 'Failed to record expense');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (item) => {
    setEditId(item._id);
    setAmount(item.amount);
    setCategory(item.category);
    setDescription(item.description);
    // Format date string to YYYY-MM-DD for input field
    const formattedDate = item.date ? new Date(item.date).toISOString().split('T')[0] : '';
    setDate(formattedDate);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setAmount('');
    setCategory('');
    setDescription('');
    setDate('');
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense record?')) return;

    try {
      await expenseService.deleteExpense(id);
      toast.success('Expense record removed');
      fetchExpenses();
    } catch (error) {
      console.error('Delete expense error:', error);
      toast.error('Failed to delete expense record');
    }
  };

  return (
    <div className="py-8">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Expenses Log</h1>
          <p className="ag-page-subtitle">Track and manage your outgoing purchases, payments, and bill structures</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Side: Add / Edit Form Card */}
        <div
          className="ag-card ag-card-hover animate-fade-up h-fit"
          style={{ animationDelay: '80ms' }}
        >
          <h3 className="ag-card-title mb-5">
            {editId ? '📝 Edit Expense Record' : '💸 Record New Expense'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Amount */}
            <div>
              <label className="ag-label">
                Amount (₹)
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <IndianRupee className="h-5 w-5" />
                </span>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="ag-input"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            {/* Category Select */}
            <div>
              <label className="ag-label">
                Category
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <Tag className="h-5 w-5" />
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="ag-input appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled>-- Select Category --</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="ag-label">
                Description
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <Info className="h-5 w-5" />
                </span>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="ag-input"
                  placeholder="e.g. Weekly grocery, Utility bill"
                  required
                />
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="ag-label">
                Transaction Date
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <Calendar className="h-5 w-5" />
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="ag-input"
                />
              </div>
              <p className="ag-note">Defaults to today if left empty.</p>
            </div>

            {/* Form actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={formLoading}
                className="ag-btn ag-btn-blue flex-1"
              >
                {formLoading ? (
                  <div className="ag-spinner h-5 w-5 border-2"></div>
                ) : editId ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Update Spend</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Log Expense</span>
                  </>
                )}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="ag-icon-button"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Side: Expense History table */}
        <div
          className="ag-card ag-card-hover animate-fade-up lg:col-span-2"
          style={{ animationDelay: '160ms' }}
        >
          <h3 className="ag-card-title mb-5">📊 Expense History</h3>

          {loading ? (
            <div className="ag-loading">
              <div className="ag-spinner"></div>
            </div>
          ) : expenses.length === 0 ? (
            <div className="ag-empty">
              <p>No expenses logged yet. Use the form to record your first transaction!</p>
            </div>
          ) : (
            <div className="ag-table-wrap overflow-x-auto">
              <table className="ag-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-700">
                  {expenses.map((item) => (
                    <tr key={item._id}>
                      <td className="font-medium text-slate-700">{item.description}</td>
                      <td>
                        <span className="ag-chip">
                          {item.category}
                        </span>
                      </td>
                      <td className="ag-amount-out">{formatINR(item.amount)}</td>
                      <td className="text-slate-500">
                        {new Date(item.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td className="space-x-2 text-right">
                        <button
                          onClick={() => handleEditClick(item)}
                          className="ag-icon-button"
                          title="Edit transaction"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(item._id)}
                          className="ag-icon-button ag-icon-button-danger"
                          title="Delete transaction"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Expenses;

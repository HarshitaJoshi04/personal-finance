import React, { useState, useEffect } from 'react';
import { incomeService } from '../services/api.js';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Calendar, IndianRupee, Tag, Check, X } from 'lucide-react';
import { formatINR } from '../utils/currency.js';

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('');
  const [date, setDate] = useState('');
  
  // Edit mode tracking
  const [editId, setEditId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const fetchIncomes = async () => {
    try {
      const response = await incomeService.getIncomes();
      setIncomes(response.data);
    } catch (error) {
      console.error('Fetch incomes error:', error);
      toast.error('Failed to load income history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validations
    if (!amount || Number(amount) <= 0) {
      return toast.error('Please enter a valid amount greater than 0');
    }
    if (!source.trim()) {
      return toast.error('Please specify the source of income');
    }

    setFormLoading(true);

    const incomeData = {
      amount: Number(amount),
      source: source.trim(),
      date: date ? new Date(date).toISOString() : undefined,
    };

    try {
      if (editId) {
        // Edit existing record
        await incomeService.updateIncome(editId, incomeData);
        toast.success('Income transaction updated');
      } else {
        // Create new record
        await incomeService.addIncome(incomeData);
        toast.success('Income transaction recorded');
      }
      
      // Reset Form
      setAmount('');
      setSource('');
      setDate('');
      setEditId(null);
      
      // Refresh list
      fetchIncomes();
    } catch (error) {
      console.error('Submit income error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit transaction');
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (item) => {
    setEditId(item._id);
    setAmount(item.amount);
    setSource(item.source);
    // Format date string to YYYY-MM-DD for input field
    const formattedDate = item.date ? new Date(item.date).toISOString().split('T')[0] : '';
    setDate(formattedDate);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setAmount('');
    setSource('');
    setDate('');
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete this income record?')) return;

    try {
      await incomeService.deleteIncome(id);
      toast.success('Income record deleted');
      fetchIncomes();
    } catch (error) {
      console.error('Delete income error:', error);
      toast.error('Failed to delete income record');
    }
  };

  return (
    <div className="py-8">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Income Management</h1>
          <p className="ag-page-subtitle">Track your incoming earnings, paychecks, and investment logs</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left Side: Add / Edit Form Card */}
        <div
          className="ag-card ag-card-hover animate-fade-up h-fit"
          style={{ animationDelay: '80ms' }}
        >
          <h3 className="ag-card-title mb-5">
            {editId ? '📝 Edit Income Record' : '💰 Record New Income'}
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

            {/* Source */}
            <div>
              <label className="ag-label">
                Income Source
              </label>
              <div className="relative">
                <span className="ag-field-icon">
                  <Tag className="h-5 w-5" />
                </span>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="ag-input"
                  placeholder="e.g. Salary, Dividend, Freelance"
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
                    <span>Update Record</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Add Income</span>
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

        {/* Right Side: Table list of Income Transactions */}
        <div
          className="ag-card ag-card-hover animate-fade-up lg:col-span-2"
          style={{ animationDelay: '160ms' }}
        >
          <h3 className="ag-card-title mb-5">📊 Income History</h3>

          {loading ? (
            <div className="ag-loading">
              <div className="ag-spinner"></div>
            </div>
          ) : incomes.length === 0 ? (
            <div className="ag-empty">
              <p>No incomes logged yet. Use the form to record your first paycheck!</p>
            </div>
          ) : (
            <div className="ag-table-wrap overflow-x-auto">
              <table className="ag-table">
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-700">
                  {incomes.map((item) => (
                    <tr key={item._id}>
                      <td className="font-medium text-slate-700">{item.source}</td>
                      <td className="ag-amount-in">{formatINR(item.amount)}</td>
                      <td className="text-slate-500">
                        {new Date(item.date).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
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

export default Income;

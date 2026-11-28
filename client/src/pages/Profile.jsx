import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { authService } from '../services/api.js';
import toast from 'react-hot-toast';
import { User, Mail, PiggyBank, Settings, Save, Lock } from 'lucide-react';

const Profile = () => {
  const { user, refreshUser } = useAuth();
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [password, setPassword] = useState(''); // Optional password change
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [formLoading, setFormLoading] = useState(false);

  // Initialize fields on load
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setMonthlyBudget(user.monthlyBudget !== undefined ? user.monthlyBudget.toString() : '0');
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input Validations
    if (!name.trim() || !email.trim()) {
      return toast.error('Name and Email are required');
    }

    if (monthlyBudget !== '' && Number(monthlyBudget) < 0) {
      return toast.error('Monthly budget must be 0 or a positive number');
    }

    // Password validation if input is filled
    if (password) {
      if (password.length < 6) {
        return toast.error('New password must be at least 6 characters');
      }
      if (password !== confirmPassword) {
        return toast.error('Passwords do not match');
      }
    }

    setFormLoading(true);

    const profileData = {
      name: name.trim(),
      email: email.trim(),
      monthlyBudget: monthlyBudget !== '' ? Number(monthlyBudget) : 0,
      ...(password && { password }), // Only send password if updated
    };

    try {
      const response = await authService.updateProfile(profileData);
      
      // Update global context & local storage details
      refreshUser(response.data);
      
      // Clear password fields
      setPassword('');
      setConfirmPassword('');
      
      toast.success('Profile settings updated successfully');
    } catch (error) {
      console.error('Update profile error:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile settings');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="ag-page-header">
        <div>
          <h1 className="ag-page-title">Profile Settings</h1>
          <p className="ag-page-subtitle">Configure your personal information and monthly savings thresholds</p>
        </div>
        <span className="ag-page-icon"><User className="h-6 w-6" /></span>
      </div>

      <div className="ag-card ag-card-hover mx-auto max-w-2xl animate-fade-up" style={{ animationDelay: '80ms' }}>
        <div className="mb-4 flex items-center gap-3">
          <Settings className="h-5 w-5 text-green-700" />
          <h3 className="ag-section-title">Account Information</h3>
        </div>
        <div className="ag-divider mb-6" />

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="ag-label">
              Full Name
            </label>
            <div className="relative">
              <span className="ag-field-icon">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="ag-input"
                placeholder="Name"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="ag-label">
              Email Address
            </label>
            <div className="relative">
              <span className="ag-field-icon">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ag-input"
                placeholder="email@example.com"
                required
              />
            </div>
          </div>

          {/* Monthly Budget */}
          <div>
            <label className="ag-label">
              Monthly Budget Limit (₹)
            </label>
            <div className="relative">
              <span className="ag-field-icon">
                <PiggyBank className="h-5 w-5" />
              </span>
              <input
                type="number"
                min="0"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
                className="ag-input"
                placeholder="0"
              />
            </div>
            <p className="ag-note">Limits are used to trigger warnings in the dashboard progress bar.</p>
          </div>

          {/* Password update header */}
          <div className="ag-divider pt-5 mt-2">
            <h4 className="mb-4 text-sm font-semibold text-slate-700 flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-slate-500" />
              Change Password <span className="text-xs text-slate-500 font-light">(leave blank to keep current)</span>
            </h4>
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Password */}
              <div>
                <label className="ag-label">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="ag-input ag-input--plain"
                  placeholder="Min. 6 characters"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="ag-label">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="ag-input ag-input--plain"
                  placeholder="Confirm new password"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={formLoading}
              className="ag-btn ag-btn-blue w-full"
            >
              {formLoading ? (
                <div className="ag-spinner h-5 w-5"></div>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Configuration</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import { WalletMinimal, Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation checks
    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }

    setLocalLoading(true);
    const result = await login(email, password);
    setLocalLoading(false);

    if (result.success) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="ag-shell flex items-center justify-center px-4 py-10">
      <div aria-hidden="true" className="ag-backdrop" />

      <div className="ag-card ag-content w-full max-w-md animate-hero-in p-8 sm:p-10">
        <div className="mb-6 flex justify-start">
          <Link to="/" className="ag-btn ag-btn-outline">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="mb-8 text-center">
          <div className="ag-brand-mark mx-auto mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#15803d] to-[#22c55e]">
            <WalletMinimal className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Welcome Back</h2>
          <p className="ag-page-subtitle">Sign in to manage your budget and savings</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="ag-label">Email Address</label>
            <div className="relative">
              <span className="ag-field-icon">
                <Mail className="h-5 w-5" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ag-input"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="ag-label">Password</label>
            <div className="relative">
              <span className="ag-field-icon">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ag-input"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={localLoading}
            className="ag-btn ag-btn-blue w-full"
          >
            {localLoading ? (
              <div className="ag-spinner h-5 w-5 border-2" />
            ) : (
              <>
                <LogIn className="h-5 w-5" />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="ag-link">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

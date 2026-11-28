import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import { WalletMinimal, User, Mail, Lock, UserPlus, ArrowLeft } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Field validations
    if (!name || !email || !password || !confirmPassword) {
      return toast.error('Please fill in all fields');
    }

    if (password.length < 6) {
      return toast.error('Password must be at least 6 characters long');
    }

    if (password !== confirmPassword) {
      return toast.error('Passwords do not match');
    }

    setLocalLoading(true);
    const result = await register(name, email, password);
    setLocalLoading(false);

    if (result.success) {
      toast.success('Registration successful! Welcome aboard.');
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

        <div className="mb-7 text-center">
          <div className="ag-brand-mark mx-auto mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#15803d] to-[#22c55e]">
            <WalletMinimal className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Create Account</h2>
          <p className="ag-page-subtitle">Get started by setting up your finance wallet</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="ag-label">Full Name</label>
            <div className="relative">
              <span className="ag-field-icon">
                <User className="h-5 w-5" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="ag-input"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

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
                placeholder="john@example.com"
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
                placeholder="Min. 6 characters"
                required
              />
            </div>
          </div>

          <div>
            <label className="ag-label">Confirm Password</label>
            <div className="relative">
              <span className="ag-field-icon">
                <Lock className="h-5 w-5" />
              </span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="ag-input"
                placeholder="Re-type password"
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
                <UserPlus className="h-5 w-5" />
                <span>Sign Up</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="ag-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Menu, LogOut, WalletMinimal } from 'lucide-react';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <header className="ag-topbar">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="ag-icon-button lg:hidden"
          title="Toggle Sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/dashboard" className="ag-brand">
          <span className="ag-brand-mark">
            <WalletMinimal className="h-4 w-4" />
          </span>
          <span className="ag-brand-name text-base">Personal Expense<span className="text-green-700">Tracker</span></span>
        </Link>
      </div>

      {user && (
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/profile"
            className="flex items-center gap-2 rounded-full border border-green-200 bg-white/70 py-1.5 pl-1.5 pr-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-green-400/60 hover:bg-green-50 sm:pr-4"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#15803d] to-[#22c55e] text-xs font-bold uppercase text-white">
              {user.name.charAt(0)}
            </span>
            <span className="hidden sm:inline">{user.name}</span>
          </Link>
          <button
            onClick={handleLogout}
            className="ag-btn ag-btn-outline ag-btn-icon text-rose-600 hover:border-rose-400/60 hover:text-rose-700 sm:w-auto sm:px-4"
            title="Log Out"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;

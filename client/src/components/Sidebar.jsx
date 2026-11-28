import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  BarChart3,
  Bot,
  User,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Income', path: '/income', icon: TrendingUp },
    { name: 'Expenses', path: '/expenses', icon: TrendingDown },
    { name: 'Budget Planner', path: '/budget', icon: PiggyBank },
    { name: 'Monthly Reports', path: '/reports', icon: BarChart3 },
    { name: 'AI Advisor', path: '/ai', icon: Bot },
    { name: 'Profile Settings', path: '/profile', icon: User },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-white/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 top-16 z-40 flex w-64 shrink-0 flex-col border-r border-green-200/70 bg-green-500/10 px-4 py-6 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="ag-stat-label">Navigation</span>
          <button
            onClick={onClose}
            className="ag-icon-button"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) => `ag-nav-link ${isActive ? 'is-active' : ''}`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="ag-divider pt-4 text-center">
          <p className="text-xs font-light text-green-900/50">AntiGravity Finance v1.0.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

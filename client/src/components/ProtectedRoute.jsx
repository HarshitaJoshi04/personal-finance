import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Protected Route wrapper component
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Show premium loading spinner while checking auth status
  if (loading) {
    return (
    <div className="ag-shell flex items-center justify-center">
      <div aria-hidden="true" className="ag-backdrop" />
      <div className="ag-loading ag-content gap-4 text-center">
        <div className="ag-spinner h-12 w-12" />
        <p className="animate-pulse text-sm font-semibold text-green-800/70">Loading secure session...</p>
      </div>
    </div>
    );
  }

  // Redirect to login if user is not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

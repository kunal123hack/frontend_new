import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredType?: 'student' | 'admin';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredType }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredType && user.type !== requiredType) {
    return <Navigate to={user.type === 'student' ? '/student/dashboard' : '/admin/dashboard'} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
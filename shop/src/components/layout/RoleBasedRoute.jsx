import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthorized } from '../../utils/auth';

const RoleBasedRoute = ({ children, requiredRoles }) => {
  if (!isAuthorized(requiredRoles)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
};

export default RoleBasedRoute;

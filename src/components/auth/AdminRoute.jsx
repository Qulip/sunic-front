import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAtom } from 'jotai';
import { isAdminAtom, isAuthenticatedAtom } from '../../store/atoms';
import { ROUTES } from '../../constants/routes';

const AdminRoute = ({ children }) => {
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);
  const [isAdmin] = useAtom(isAdminAtom);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LANDING} replace />;
  }

  if (!isAdmin) {
    return <Navigate to={ROUTES.CONTENT} replace />;
  }

  return children;
};

export default AdminRoute;
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/Auth/useAuth';

type Props = {
	children: React.ReactNode;
};

const AuthMiddleware: React.FC<Props> = ({ children }) => {
	const { token, loading } = useAuth();

	if (loading) return null;
	if (!token) return <Navigate to="/login" replace />;

	return <>{children}</>;
};

export default AuthMiddleware;

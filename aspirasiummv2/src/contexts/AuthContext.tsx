import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchProfile, login as loginApi, register as registerApi } from '../services/Auth';
import type { User } from '../services/Auth/types';

type AuthState = {
	user: User | null;
	token: string | null;
	loading: boolean;
	error: string | null;
};

type AuthContextType = AuthState & {
	login: (nim: string, password: string) => Promise<void>;
	register: (fullname: string, nim: string, password: string) => Promise<void>;
	logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [state, setState] = useState<AuthState>({
		user: null,
		token: null,
		loading: true,
		error: null,
	});

	useEffect(() => {
		const storedToken = localStorage.getItem('auth_token');
		if (storedToken) {
			fetchProfile(storedToken)
				.then((user) => setState({ user, token: storedToken, loading: false, error: null }))
				.catch(() => {
					localStorage.removeItem('auth_token');
					setState({ user: null, token: null, loading: false, error: null });
				});
		} else {
			setState((prev) => ({ ...prev, loading: false }));
		}
	}, []);

	const login = async (nim: string, password: string) => {
		setState((prev) => ({ ...prev, loading: true, error: null }));
		try {
			const res = await loginApi(nim, password);
			localStorage.setItem('auth_token', res.token);
			setState({ user: res.user, token: res.token, loading: false, error: null });
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Login failed';
			setState((prev) => ({ ...prev, loading: false, error: message }));
			throw error;
		}
	};

	const register = async (fullname: string, nim: string, password: string) => {
		setState((prev) => ({ ...prev, loading: true, error: null }));
		try {
			const res = await registerApi(fullname, nim, password);
			localStorage.setItem('auth_token', res.token);
			setState({ user: res.user, token: res.token, loading: false, error: null });
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Register failed';
			setState((prev) => ({ ...prev, loading: false, error: message }));
			throw error;
		}
	};

	const logout = () => {
		localStorage.removeItem('auth_token');
		setState({ user: null, token: null, loading: false, error: null });
	};

	return (
		<AuthContext.Provider
			value={{
				...state,
				login,
				register,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error('useAuth must be used within AuthProvider');
	}
	return context;
};

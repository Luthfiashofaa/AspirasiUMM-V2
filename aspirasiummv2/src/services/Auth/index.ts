import type { AuthResponse, User } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
	const response = await fetch(url, {
		...options,
		headers: {
			'Content-Type': 'application/json',
			...(options.headers || {}),
		},
	});

	if (!response.ok) {
		const errorBody = await response.json().catch(() => ({}));
		throw new Error(errorBody.message || 'Request failed');
	}

	return response.json() as Promise<T>;
}

export async function login(nim: string, password: string): Promise<AuthResponse> {
	return request<AuthResponse>(`${API_BASE}/api/login`, {
		method: 'POST',
		body: JSON.stringify({ nim, password }),
	});
}

export async function register(fullname: string, nim: string, password: string): Promise<AuthResponse> {
	return request<AuthResponse>(`${API_BASE}/api/register`, {
		method: 'POST',
		body: JSON.stringify({ name: fullname, nim, password }),
	});
}

export async function fetchProfile(token: string): Promise<User> {
	return request<User>(`${API_BASE}/api/user`, {
		method: 'GET',
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});
}

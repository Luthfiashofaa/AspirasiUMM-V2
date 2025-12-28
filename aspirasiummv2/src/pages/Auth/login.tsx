import React, { useState } from 'react';
import Input from '../../components/UI/Input';
import { useAuth } from '../../hooks/Auth/useAuth';
import { useNavigate } from 'react-router-dom';

const avatarUrl =
	'/user.png';

const Login: React.FC = () => {
	const [form, setForm] = useState({
		nim: '',
		password: '',
	});
	const { login, loading } = useAuth();
	const navigate = useNavigate();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		try {
			await login(form.nim, form.password);
			navigate('/');
		} catch {
			// error handled in hook state
		}
	};

	return (
		<div className="min-h-screen bg-brand-blue flex items-center justify-center px-4 py-10">
			<div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8 md:p-10 flex flex-col items-center gap-8">
				<div className="w-24 h-24 rounded-full border-4 border-gray-300 flex items-center justify-center bg-white shadow">
					<img src={avatarUrl} alt="Avatar" className="w-full h-full object-contain" />
				</div>
				<h1 className="text-3xl font-bold text-brand-red">Sign in here</h1>

				<form onSubmit={handleSubmit} className="w-full space-y-4">
					<Input
						label="NIM"
						name="nim"
						placeholder="NIM"
						value={form.nim}
						onChange={handleChange}
					/>
					<Input
						label="Password"
						name="password"
						type="password"
						placeholder="Password"
						value={form.password}
						onChange={handleChange}
					/>

					<button
						type="submit"
						className="w-full bg-brand-red text-white font-semibold py-3 rounded-full shadow-md hover:bg-red-700 transition disabled:opacity-60"
						disabled={loading}
					>
						{loading ? 'Loading...' : 'Login'}
					</button>
				</form>

				<p className="text-sm text-gray-700">
					Belum punya akun?{' '}
					<a href="/register" className="text-blue-700 font-semibold">
						Sign up
					</a>
				</p>
			</div>
		</div>
	);
};

export default Login;

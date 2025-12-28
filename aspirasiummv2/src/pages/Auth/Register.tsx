import React, { useState } from 'react';
import Input from '../../components/UI/Input';
import { useAuth } from '../../hooks/Auth/useAuth';
import { useNavigate } from 'react-router-dom';

const avatarUrl =
	'/user.png';

const Register: React.FC = () => {
	const [form, setForm] = useState({
		fullname: '',
		nim: '',
		password: '',
	});
	const { register, loading } = useAuth();
	const navigate = useNavigate();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		try {
			await register(form.fullname, form.nim, form.password);
			navigate('/');
		} catch {
			// error handled in hook state
		}
	};

	return (
		<div className="min-h-screen bg-brand-blue flex items-center justify-center px-4 py-10">
			<div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8 md:p-10 flex flex-col items-center gap-6">
				<div className="relative">
					<div className="w-28 h-28 rounded-full border-[6px] border-brand-red flex items-center justify-center bg-white shadow">
						<img src={avatarUrl} alt="Avatar" className="w-full h-full object-contain" />
					</div>
					<button
						type="button"
						className="absolute -right-3 bottom-3 bg-brand-red text-white rounded-full p-2 text-xs shadow"
					>
						+
					</button>
				</div>

				<p className="text-gray-600 text-sm">Click to upload profile photo</p>
				<h1 className="text-3xl font-bold text-gray-800">Sign up here</h1>

				<form onSubmit={handleSubmit} className="w-full space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<Input
							label="Full Name"
							name="fullname"
							placeholder="Full Name"
							value={form.fullname}
							onChange={handleChange}
						/>
						<Input
							label="NIM"
							name="nim"
							placeholder="NIM"
							value={form.nim}
							onChange={handleChange}
						/>
					</div>

					<Input
						label="Password (min 6 characters)"
						name="password"
						type="password"
						placeholder="Password (min 6 characters)"
						value={form.password}
						onChange={handleChange}
					/>

					<button
						type="submit"
						className="w-full bg-brand-red text-white font-semibold py-3 rounded-full shadow-md hover:bg-red-700 transition disabled:opacity-60"
						disabled={loading}
					>
						{loading ? 'Loading...' : 'Register'}
					</button>
				</form>

				<p className="text-sm text-gray-700">
					Already have an account?{' '}
					<a href="/login" className="text-blue-700 font-semibold">
						Sign in
					</a>
				</p>
			</div>
		</div>
	);
};

export default Register;

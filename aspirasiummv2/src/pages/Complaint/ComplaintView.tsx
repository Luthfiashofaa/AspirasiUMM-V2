import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/Auth/useAuth';

const categories = [
	{ title: 'Fasilitas', desc: 'Pengaduan terkait sarana prasarana kampus.', path: '/pengaduan/fasilitas' },
	{ title: 'Layanan', desc: 'Masukan tentang kualitas pelayanan akademik maupun non-akademik.', path: '/pengaduan/layanan' },
	{ title: 'Akademik', desc: 'Isu perkuliahan, kurikulum, atau administrasi akademik.', path: '/pengaduan/akademik' },
	{ title: 'Kebersihan', desc: 'Kebersihan lingkungan kampus, gedung, dan fasilitas umum.', path: '/pengaduan/kebersihan' },
];

const ComplaintView: React.FC = () => {
	const navigate = useNavigate();
	const { token } = useAuth();

	const handleForm = () => {
		if (!token) {
			navigate('/login');
			return;
		}
		navigate('/form-pengaduan');
	};

	return (
		<div className="min-h-screen bg-white">
			{/* Hero */}
			<section className="relative overflow-hidden bg-[#f6f8fb]">
				<div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-brand-red/5 blur-3xl" />
				<div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />

				<div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
					<div className="space-y-6 text-left">
						<p className="text-brand-red text-xl font-semibold">Pengaduan</p>
						<h1 className="text-4xl md:text-5xl font-bold leading-tight text-brand-red">
							Pengaduan
							<br />
							Anda
						</h1>
						<p className="max-w-2xl text-base md:text-lg text-gray-700">
							Sampaikan keluhan atau masukan Anda untuk layanan yang lebih baik. Kami siap membantu Anda!
						</p>
						<button
							onClick={handleForm}
							className="inline-flex items-center justify-center rounded-md bg-brand-red px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-red-700"
						>
							FORMULIR PENGADUAN
						</button>
					</div>

					<div className="relative flex justify-center lg:justify-end">
						<img
							src="/suaraa.png"
							alt="Megaphone illustration"
							className="max-h-[320px] w-auto object-contain drop-shadow-sm"
						/>
					</div>
				</div>
			</section>

			{/* Categories */}
			<section className="bg-white py-16 px-6">
				<div className="mx-auto max-w-5xl text-center space-y-4">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900">Kategori Pengaduan</h2>
					<p className="text-gray-600 max-w-2xl mx-auto">
						Pilih kategori pengaduan yang Anda ingin lihat. Setiap kategori berisikan pengaduan semua orang sesuai dengan permasalahannya.
					</p>
				</div>

				<div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{categories.map((cat) => (
						<button
							key={cat.title}
							onClick={() => navigate(cat.path)}
							className="rounded-lg border-2 border-brand-red/70 bg-white px-4 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:border-brand-red"
						>
							<p className="text-lg font-semibold text-brand-red">{cat.title}</p>
							<p className="mt-2 text-sm text-gray-600">{cat.desc}</p>
						</button>
					))}
				</div>
			</section>
		</div>
	);
};

export default ComplaintView;


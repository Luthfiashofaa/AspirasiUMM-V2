import React, { useEffect, useMemo, useState } from 'react';
import Navbar from '../../components/LandingPage/Navbar';
import Footer from '../../components/LandingPage/Footer';
import { fetchComplaints, computeStatsFromComplaints } from '../../services/Admin-dashboard';
import type { ComplaintItem } from '../../services/Admin-dashboard/types';

const Statistik: React.FC = () => {
	const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			setError(null);
			try {
				const res = await fetchComplaints();
				const payload = res.data as unknown;
				const list = Array.isArray(payload)
					? payload
					: Array.isArray((payload as { data?: ComplaintItem[] })?.data)
						? (payload as { data: ComplaintItem[] }).data
						: [];
				setComplaints(list);
			} catch (e) {
				const message = e instanceof Error ? e.message : 'Gagal memuat data';
				setError(message);
			} finally {
				setLoading(false);
			}
		};

		load();
	}, []);

	const stats = useMemo(() => computeStatsFromComplaints(complaints), [complaints]);
	const total = complaints.length;

	const cards = [
		{ title: 'Layanan', value: stats.layanan, color: 'bg-sky-700' },
		{ title: 'Kebersihan', value: stats.kebersihan, color: 'bg-rose-400' },
		{ title: 'Fasilitas', value: stats.fasilitas, color: 'bg-rose-700' },
		{ title: 'Akademik', value: stats.akademik, color: 'bg-slate-900' },
	];

	return (
		<div className="min-h-screen flex flex-col bg-slate-50">
			<Navbar />

			<main className="flex-1">
				<section className="bg-[#0d1a46] text-white py-16 px-4 md:px-8">
					<div className="max-w-5xl mx-auto text-center">
						<h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Jumlah Pengaduan Sekarang</h1>
						<p className="mt-4 text-6xl md:text-7xl font-black">{loading ? '…' : total}</p>
						{error && <p className="mt-4 text-sm text-rose-200">{error}</p>}
					</div>
				</section>

				<section className="py-14 px-4 md:px-8 bg-white">
					<div className="max-w-6xl mx-auto">
						<h2 className="text-center text-2xl md:text-3xl font-extrabold text-rose-700 mb-10">
							Total Pengaduan Setiap Kategori
						</h2>
						{loading ? (
							<div className="flex justify-center py-10 text-slate-500">Memuat data…</div>
						) : (
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
								{cards.map((card) => (
									<div
										key={card.title}
										className={`${card.color} text-white rounded-xl shadow-lg p-8 text-center flex flex-col gap-3`}
									>
										<div className="text-4xl font-extrabold">{card.value}</div>
										<div className="text-sm uppercase tracking-wide">{card.title}</div>
									</div>
								))}
							</div>
						)}
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
};

export default Statistik;

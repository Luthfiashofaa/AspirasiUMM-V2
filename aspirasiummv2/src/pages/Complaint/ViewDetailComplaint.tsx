import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/LandingPage/Navbar';
import Footer from '../../components/LandingPage/Footer';
import type { ComplaintItem } from '../../components/Complaints/DetailComplaints';
import { useComment } from '../../hooks/Comments/useComment';
import { useAuth } from '../../hooks/Auth/useAuth';

const categoryMeta: Record<ComplaintItem['category'], { label: string; pill: string }> = {
	fasilitas: { label: 'Fasilitas', pill: 'text-brand-red' },
	layanan: { label: 'Layanan', pill: 'text-orange-600' },
	akademik: { label: 'Akademik', pill: 'text-pink-600' },
	kebersihan: { label: 'Kebersihan', pill: 'text-green-600' },
};

const ViewDetailComplaint: React.FC = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const location = useLocation();
	const complaintFromState = location.state?.complaint as ComplaintItem | undefined;
	const { user } = useAuth();

	const [complaint, setComplaint] = useState<ComplaintItem | undefined>(complaintFromState);
	const [isLoading, setIsLoading] = useState(!complaintFromState);
	const [error, setError] = useState<string | null>(null);
	const [commentText, setCommentText] = useState('');
	const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
	const [editText, setEditText] = useState('');

	const complaintId = complaint?.id || parseInt(id || '0');
	const {
		comments,
		isLoading: commentsLoading,
		error: commentsError,
		isSubmitting,
		addComment,
		editComment,
		removeComment,
	} = useComment(complaintId);

	const meta = complaint ? categoryMeta[complaint.category] : null;

	const buildUrl = useCallback((path?: string) => {
		if (!path) return undefined;
		if (/^https?:\/\//.test(path)) return path;
		const backendHost = import.meta.env.VITE_API_URL || 'http://localhost:8000';
		const useProxy = import.meta.env.DEV && !import.meta.env.VITE_API_URL;
		const normalizedPath = path.startsWith('/') ? path : `/${path}`;
		return useProxy ? normalizedPath : new URL(normalizedPath, backendHost).href;
	}, []);

	useEffect(() => {
		if (complaint) return;
		if (!id) return;

		const fetchComplaint = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const backendHost = import.meta.env.VITE_API_URL || 'http://localhost:8000';
				const useProxy = import.meta.env.DEV && !import.meta.env.VITE_API_URL;
				const fetchUrl = `${useProxy ? '' : backendHost}/api/complaint/${id}`;
				
				console.debug('[ViewDetailComplaint] Fetch detail from:', fetchUrl);
				const res = await fetch(fetchUrl);
				if (!res.ok) throw new Error('Gagal memuat detail pengaduan');

				const payload = await res.json();
				const item = payload.data;

				const fotoBuktiPath = item?.foto_bukti ? `/storage/${encodeURI(item.foto_bukti)}` : undefined;
				const evidenceUrl = buildUrl(item?.foto_bukti_url) ?? buildUrl(fotoBuktiPath);
				const avatarUrl = buildUrl(item?.user?.avatar) ?? '/user.png';

				const mapped: ComplaintItem = {
					id: item.id,
					title: item.judul || 'Untitled',
					description: item.deskripsi || '',
					category: (item.kategori?.toLowerCase?.() || 'fasilitas') as ComplaintItem['category'],
					status: (item.status?.toLowerCase?.() || 'unanswered') === 'answered' ? 'answered' : 'unanswered',
					author: item.user?.name || 'Anonymous',
					nim: item.user?.nim || 'N/A',
					avatar: avatarUrl,
					evidence: evidenceUrl,
					date: item.created_at,
					location: item.lokasi,
				};

				setComplaint(mapped);
			} catch (err) {
				const message = err instanceof Error ? err.message : 'Terjadi kesalahan';
				setError(message);
			} finally {
				setIsLoading(false);
			}
		};

		fetchComplaint();
	}, [complaint, id, buildUrl]);

	const formattedDate = useMemo(() => {
		if (!complaint?.date) return '';
		const d = new Date(complaint.date);
		return d.toLocaleString('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	}, [complaint?.date]);

	const handleSubmitComment = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!commentText.trim() || isSubmitting) return;

		try {
			await addComment(commentText.trim());
			setCommentText('');
		} catch (err) {
			console.error('Failed to submit comment:', err);
		}
	};

	const handleStartEdit = (commentId: number, currentText: string) => {
		setEditingCommentId(commentId);
		setEditText(currentText);
	};

	const handleCancelEdit = () => {
		setEditingCommentId(null);
		setEditText('');
	};

	const handleSaveEdit = async (commentId: number) => {
		if (!editText.trim() || isSubmitting) return;

		try {
			await editComment(commentId, editText.trim());
			setEditingCommentId(null);
			setEditText('');
		} catch (err) {
			console.error('Failed to edit comment:', err);
		}
	};

	const handleDeleteComment = async (commentId: number) => {
		if (!window.confirm('Hapus komentar ini?')) return;

		try {
			await removeComment(commentId);
		} catch (err) {
			console.error('Failed to delete comment:', err);
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50">
				<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
				<div className="max-w-md w-full rounded-lg bg-white p-6 shadow">
					<p className="text-center text-red-600 font-semibold mb-4">{error}</p>
					<button
						onClick={() => navigate(-1)}
						className="w-full rounded-lg bg-brand-red py-2 text-white font-semibold"
					>
						Kembali
					</button>
				</div>
			</div>
		);
	}

	if (!complaint) return null;

	return (
		<div className="min-h-screen flex flex-col bg-gray-50">
			<Navbar />

			<main className="flex-1 pt-32 pb-16 px-4 md:px-8">
				<div className="mx-auto max-w-5xl space-y-8">
					<div className="rounded-xl bg-white shadow p-6 md:p-8">
						<div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4">
							<span className={`font-semibold ${meta?.pill ?? 'text-brand-red'}`}>
								{meta?.label ?? complaint.category}
							</span>
							{formattedDate && <span>• {formattedDate}</span>}
							{complaint.location && <span>• {complaint.location}</span>}
						</div>

						<h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
							{complaint.title}
						</h1>

						{complaint.evidence && (
							<div className="mb-6 overflow-hidden rounded-lg border border-gray-100">
								<img
									src={complaint.evidence}
									alt={complaint.title}
									className="w-full h-72 object-cover"
									onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
								/>
							</div>
						)}

						<p className="text-gray-700 leading-relaxed whitespace-pre-line">
							{complaint.description}
						</p>
					</div>

					<div className="rounded-xl bg-white shadow p-6 md:p-8">
						<h2 className="text-xl font-semibold text-gray-900 mb-6">Komentar</h2>

						{commentsError && (
							<div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
								{commentsError}
							</div>
						)}

						{commentsLoading ? (
							<div className="flex justify-center py-8">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-red"></div>
							</div>
						) : comments.length === 0 ? (
							<p className="text-blue-700 mb-6">Belum ada komentar.</p>
						) : (
							<ul className="space-y-4 mb-6">
								{comments.map((c) => {
									const isEditing = editingCommentId === c.id;
									const isOwner = user?.nim === c.user_id;
									const commentAvatar = buildUrl(c.user?.avatar) ?? '/user.png';

									return (
										<li key={c.id} className="flex gap-3">
											<img
												src={commentAvatar}
												alt={c.user?.name || 'User'}
												className="h-10 w-10 rounded-full object-cover"
												onError={(e) => {
													(e.target as HTMLImageElement).src = '/user.png';
												}}
											/>
											<div className="flex-1">
												<div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
													{c.is_admin ? (
														<span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-semibold">
															Admin
														</span>
													) : (
														<span className="font-semibold text-gray-900">
															{c.user?.name || 'Anonymous'}
														</span>
													)}
													<span>•</span>
													<span>{new Date(c.created_at).toLocaleString('id-ID')}</span>
												</div>

												{isEditing ? (
													<div>
														<textarea
															value={editText}
															onChange={(e) => setEditText(e.target.value)}
															className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-red focus:ring-1 focus:ring-brand-red mb-2"
															rows={3}
														/>
														<div className="flex gap-2">
															<button
																onClick={() => handleSaveEdit(c.id)}
																disabled={isSubmitting || !editText.trim()}
																className="rounded-lg bg-brand-red px-3 py-1 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
															>
																{isSubmitting ? 'Menyimpan...' : 'Simpan'}
															</button>
															<button
																onClick={handleCancelEdit}
																disabled={isSubmitting}
																className="rounded-lg bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-300"
															>
																Batal
															</button>
														</div>
													</div>
												) : (
													<>
														<p className="text-gray-800 whitespace-pre-line">{c.isi_komentar}</p>
														{isOwner && (
															<div className="flex gap-3 mt-2">
																<button
																	onClick={() => handleStartEdit(c.id, c.isi_komentar)}
																	className="text-xs text-blue-600 hover:text-blue-800"
																>
																	Edit
																</button>
																<button
																	onClick={() => handleDeleteComment(c.id)}
																	className="text-xs text-red-600 hover:text-red-800"
																>
																	Hapus
																</button>
															</div>
														)}
													</>
												)}
											</div>
										</li>
									);
								})}
							</ul>
						)}

						{user ? (
							<form onSubmit={handleSubmitComment} className="flex items-start gap-3">
								<img
									src={buildUrl(user.avatar) || '/user.png'}
									alt={user.name}
									className="h-10 w-10 rounded-full object-cover border border-gray-200"
									onError={(e) => {
										(e.target as HTMLImageElement).src = '/user.png';
									}}
								/>
								<div className="flex-1">
									<textarea
										value={commentText}
										onChange={(e) => setCommentText(e.target.value)}
										className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm focus:border-brand-red focus:ring-1 focus:ring-brand-red"
										placeholder="Tulis komentar Anda..."
										rows={3}
										disabled={isSubmitting}
									/>
									<div className="mt-3 flex justify-end">
										<button
											type="submit"
											disabled={isSubmitting || !commentText.trim()}
											className="rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
										>
											{isSubmitting ? 'Mengirim...' : 'Kirim Komentar'}
										</button>
									</div>
								</div>
							</form>
						) : (
							<div className="rounded-lg bg-gray-50 p-4 text-center">
								<p className="text-sm text-gray-600 mb-3">Silakan login untuk menambahkan komentar</p>
								<button
									onClick={() => navigate('/login')}
									className="rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
								>
									Login
								</button>
							</div>
						)}
					</div>
				</div>
			</main>

			<Footer />
		</div>
	);
};

export default ViewDetailComplaint;

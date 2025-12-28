import { useState, useCallback } from 'react';
import {
	computeStatsFromComplaints,
	deleteComplaint,
	fetchComplaint,
	fetchComplaints,
	updateComplaintStatus,
} from '../../services/Admin-dashboard';
import type {
	ComplaintItem,
	ComplaintResponse,
	DashboardStats,
	UpdateComplaintStatusInput,
} from '../../services/Admin-dashboard/types';

interface DashboardState {
	complaints: ComplaintItem[];
	stats: DashboardStats;
	loading: boolean;
	error: string | null;
}

const initialStats: DashboardStats = {
	akademik: 0,
	fasilitas: 0,
	kebersihan: 0,
	layanan: 0,
};

export const useAdminDashboard = (token?: string) => {
	const [state, setState] = useState<DashboardState>({
		complaints: [],
		stats: initialStats,
		loading: true,
		error: null,
	});

	const loadComplaints = useCallback(async () => {
		setState((prev) => ({ ...prev, loading: true, error: null }));
		try {
			const response = await fetchComplaints(token);
			const complaintsPayload = response.data as unknown;
			const complaints = Array.isArray(complaintsPayload)
				? complaintsPayload
				: Array.isArray((complaintsPayload as { data?: ComplaintItem[] })?.data)
					? ((complaintsPayload as { data: ComplaintItem[] }).data)
					: [];
			const stats = computeStatsFromComplaints(complaints);
			setState({ complaints, stats, loading: false, error: null });
		} catch (err) {
			const message = err instanceof Error ? err.message : 'Gagal memuat pengaduan';
			setState((prev) => ({ ...prev, loading: false, error: message }));
		}
	}, [token]);

	const getComplaint = useCallback(
		async (id: number): Promise<ComplaintResponse> => {
			try {
				return await fetchComplaint(id, token);
			} catch (err) {
				const message = err instanceof Error ? err.message : 'Gagal memuat detail pengaduan';
				setState((prev) => ({ ...prev, error: message }));
				throw err;
			}
		},
		[token],
	);

	const changeStatus = useCallback(
		async (id: number, input: UpdateComplaintStatusInput) => {
			// Do not toggle global loading to avoid table spinner; keep UX smooth
			setState((prev) => ({ ...prev, error: null }));
			try {
				const updated = await updateComplaintStatus(id, input, token);
				setState((prev) => {
					const complaints = prev.complaints.map((item) =>
						item.id === id ? { ...item, status: updated.data.status } : item,
					);
					return {
						...prev,
						complaints,
						stats: computeStatsFromComplaints(complaints),
					};
				});
				return updated;
			} catch (err) {
				const message = err instanceof Error ? err.message : 'Gagal memperbarui status';
				setState((prev) => ({ ...prev, error: message }));
				throw err;
			}
		},
		[token],
	);

	const removeComplaint = useCallback(
		async (id: number) => {
			setState((prev) => ({ ...prev, loading: true, error: null }));
			try {
				await deleteComplaint(id, token);
				setState((prev) => {
					const complaints = prev.complaints.filter((item) => item.id !== id);
					return {
						...prev,
						complaints,
						stats: computeStatsFromComplaints(complaints),
						loading: false,
					};
				});
			} catch (err) {
				const message = err instanceof Error ? err.message : 'Gagal menghapus pengaduan';
				setState((prev) => ({ ...prev, loading: false, error: message }));
				throw err;
			}
		},
		[token],
	);

	return {
		complaints: state.complaints,
		stats: state.stats,
		loading: state.loading,
		error: state.error,
		loadComplaints,
		getComplaint,
		changeStatus,
		removeComplaint,
	};
};

export default useAdminDashboard;


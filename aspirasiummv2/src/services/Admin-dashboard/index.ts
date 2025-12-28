import type {
	ComplaintItem,
	ComplaintResponse,
	ComplaintsResponse,
	DashboardStats,
	UpdateComplaintStatusInput,
} from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const authHeaders = (token?: string): Record<string, string> =>
	token
		? {
				Authorization: `Bearer ${token}`,
			}
		: {};

export const fetchComplaints = async (token?: string): Promise<ComplaintsResponse> => {
	const response = await fetch(`${API_BASE}/api/complaint`, {
		headers: {
			'Content-Type': 'application/json',
			...authHeaders(token),
		},
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.message || 'Gagal memuat data pengaduan');
	}

	return (await response.json()) as ComplaintsResponse;
};

export const fetchComplaint = async (id: number, token?: string): Promise<ComplaintResponse> => {
	const response = await fetch(`${API_BASE}/api/complaint/${id}`, {
		headers: {
			'Content-Type': 'application/json',
			...authHeaders(token),
		},
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.message || 'Gagal memuat detail pengaduan');
	}

	return (await response.json()) as ComplaintResponse;
};

export const updateComplaintStatus = async (
	id: number,
	input: UpdateComplaintStatusInput,
	token?: string,
): Promise<ComplaintResponse> => {
	const response = await fetch(`${API_BASE}/api/complaint/${id}`, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json',
			...authHeaders(token),
		},
		body: JSON.stringify(input),
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.message || 'Gagal memperbarui status pengaduan');
	}

	return (await response.json()) as ComplaintResponse;
};

export const deleteComplaint = async (id: number, token?: string): Promise<void> => {
	const response = await fetch(`${API_BASE}/api/complaint/${id}`, {
		method: 'DELETE',
		headers: {
			...authHeaders(token),
		},
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.message || 'Gagal menghapus pengaduan');
	}
};

export const computeStatsFromComplaints = (complaints: ComplaintItem[]): DashboardStats => {
	const base: DashboardStats = {
		akademik: 0,
		fasilitas: 0,
		kebersihan: 0,
		layanan: 0,
	};

	complaints.forEach((complaint) => {
		const kategori = (complaint.kategori || '').toLowerCase();
		if (kategori in base) {
			// @ts-expect-error dynamic key is safe after check
			base[kategori] += 1;
		}
	});

	return base;
};


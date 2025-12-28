export type ComplaintStatus = 'unanswered' | 'pending' | 'in_progress' | 'resolved' | string;

export interface DashboardStats {
	akademik: number;
	fasilitas: number;
	kebersihan: number;
	layanan: number;
}

export interface ComplaintUser {
	nim?: string;
	name?: string;
}

export interface ComplaintItem {
	id: number;
	judul: string;
	deskripsi?: string;
	kategori?: string;
	status?: ComplaintStatus;
	lokasi?: string;
	tanggal_kejadian?: string;
	created_at?: string;
	updated_at?: string;
	user?: ComplaintUser;
	foto_bukti_url?: string | null;
}

export interface PaginatedMeta {
	current_page: number;
	per_page: number;
	total: number;
	last_page: number;
}

export interface ComplaintsResponse {
	success: boolean;
	message?: string;
	data: ComplaintItem[];
	meta?: PaginatedMeta;
}

export interface ComplaintResponse {
	success: boolean;
	message?: string;
	data: ComplaintItem;
}

export interface UpdateComplaintStatusInput {
	status: ComplaintStatus;
}


export interface BackendComplaint {
  id: number;
  judul: string;
  deskripsi: string;
  kategori: string;
  status: string;
  foto_bukti?: string;
  created_at?: string;
  lokasi?: string;
  user?: {
    name: string;
    nim: string;
    avatar?: string;
  };
}

export interface ComplaintFormData {
  judul: string;
  deskripsi: string;
  kategori: string;
  tanggal: string;
  lokasi: string;
}

export interface SubmitComplaintPayload {
  judul: string;
  deskripsi: string;
  kategori: string;
  tanggal_kejadian: string;
  status: string;
  user_id: string;
  lokasi?: string;
  foto_bukti?: File;
}

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface AlertState {
  show: boolean;
  message: string;
  type: AlertType;
}

export interface ValidationResult {
  valid: boolean;
  message: string;
  type: AlertType;
}

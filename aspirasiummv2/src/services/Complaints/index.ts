import { type ValidationResult, type SubmitComplaintPayload } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Validate date format (DD/MM/YYYY)
 */
export const validateTanggal = (dateString: string): ValidationResult => {
  if (!dateString || dateString.trim() === '') {
    return { valid: false, message: '📅 Tanggal kejadian harus diisi', type: 'warning' };
  }

  const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = dateString.match(regex);

  if (!match) {
    return { valid: false, message: '⚠️ Format tanggal salah. Contoh yang benar: 22/10/2025', type: 'error' };
  }

  const day = parseInt(match[1]);
  const month = parseInt(match[2]);
  const year = parseInt(match[3]);

  if (day < 1 || day > 31) {
    return { valid: false, message: '❌ Tanggal tidak valid. Hari harus antara 1-31', type: 'error' };
  }

  if (month < 1 || month > 12) {
    return { valid: false, message: '❌ Bulan tidak valid. Bulan harus antara 1-12', type: 'error' };
  }

  const currentYear = new Date().getFullYear();
  if (year < currentYear - 1 || year > currentYear + 1) {
    return { valid: false, message: `❌ Tahun harus antara ${currentYear - 1} - ${currentYear + 1}`, type: 'error' };
  }

  const inputDate = new Date(year, month - 1, day);
  if (inputDate.getFullYear() !== year || inputDate.getMonth() !== month - 1 || inputDate.getDate() !== day) {
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return { valid: false, message: `❌ Tanggal ${day} tidak ada di bulan ${monthNames[month - 1]} ${year}`, type: 'error' };
  }

  const today = new Date();
  today.setHours(23, 59, 59, 999);
  inputDate.setHours(0, 0, 0, 0);

  if (inputDate > today) {
    const todayStr = today.toLocaleDateString('id-ID');
    return { valid: false, message: `Tanggal yang dimasukkan tidak dapat melebihi tanggal saat ini (${todayStr})`, type: 'warning' };
  }

  const minDate = new Date();
  minDate.setDate(minDate.getDate() - 7);
  minDate.setHours(0, 0, 0, 0);

  if (inputDate < minDate) {
    const minDateStr = minDate.toLocaleDateString('id-ID');
    return { valid: false, message: `Tanggal terlalu lampau. Minimal: ${minDateStr} (1 minggu yang lalu)`, type: 'warning' };
  }

  return { valid: true, message: '✅ Tanggal valid', type: 'success' };
};

/**
 * Validate file upload (image types and size)
 */
export const validateFileUpload = (file: File): { valid: boolean; message: string } => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, message: 'Format file tidak didukung. Gunakan format JPEG, PNG, JPG, atau GIF.' };
  }

  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return { valid: false, message: 'Ukuran file terlalu besar. Maksimal 5MB.' };
  }

  return { valid: true, message: '' };
};

/**
 * Submit complaint to API
 */
export const submitComplaint = async (payload: SubmitComplaintPayload, token: string): Promise<Response> => {
  const formData = new FormData();
  formData.append('judul', payload.judul.trim());
  formData.append('deskripsi', payload.deskripsi.trim());
  formData.append('kategori', payload.kategori);
  formData.append('tanggal_kejadian', payload.tanggal_kejadian);
  formData.append('status', payload.status);
  formData.append('user_id', payload.user_id);
  
  if (payload.lokasi) {
    formData.append('lokasi', payload.lokasi);
  }

  if (payload.foto_bukti) {
    formData.append('foto_bukti', payload.foto_bukti);
  }

  return fetch(`${API_BASE}/api/complaint`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
};

/**
 * Get geolocation
 */
export const getGeolocation = (): Promise<{ latitude: number; longitude: number } | null> => {
  return new Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => {
          resolve(null);
        },
        {
          timeout: 10000,
          enableHighAccuracy: false,
        }
      );
    } else {
      resolve(null);
    }
  });
};

/**
 * Format tanggal input (DD/MM/YYYY)
 */
export const formatTanggalInput = (value: string): string => {
  let formatted = value.replace(/\D/g, '');

  if (formatted.length >= 2) {
    formatted = formatted.substring(0, 2) + '/' + formatted.substring(2);
  }
  if (formatted.length >= 5) {
    formatted = formatted.substring(0, 5) + '/' + formatted.substring(5, 9);
  }

  return formatted;
};

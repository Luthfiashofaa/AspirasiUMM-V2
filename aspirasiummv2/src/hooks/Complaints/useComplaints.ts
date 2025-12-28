import { useState, useEffect, useCallback } from 'react';
import {
  validateTanggal,
  validateFileUpload,
  submitComplaint,
  getGeolocation,
  formatTanggalInput,
} from '../../services/Complaints';
import { type ComplaintFormData, type AlertState, type SubmitComplaintPayload, type AlertType } from '../../services/Complaints/types';

interface UseComplaintFormReturn {
  form: ComplaintFormData;
  fotoBukti: File | null;
  previewImage: string;
  isSubmitting: boolean;
  alert: AlertState;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  formatTanggal: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  removeImage: () => void;
  displayAlert: (message: string, type?: AlertType, duration?: number) => void;
  validateForm: () => boolean;
  handleSubmit: (e: React.FormEvent, token: string, userId: string) => Promise<void>;
}

export const useComplaintForm = (): UseComplaintFormReturn => {
  const [form, setForm] = useState<ComplaintFormData>({
    judul: '',
    deskripsi: '',
    kategori: '',
    tanggal: '',
    lokasi: '',
  });

  const [fotoBukti, setFotoBukti] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState>({
    show: false,
    message: '',
    type: 'info',
  });

  // Auto-capture geolocation on mount
  useEffect(() => {
    const captureLocation = async () => {
      const location = await getGeolocation();
      if (location) {
        const lokasi = `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`;
        setForm((prev) => ({ ...prev, lokasi }));
      }
    };

    captureLocation();
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleFormatTanggal = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatTanggalInput(e.target.value);
    setForm((prev) => ({ ...prev, tanggal: formatted }));
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFileUpload(file);
    if (!validation.valid) {
      displayAlert(validation.message, 'error');
      e.target.value = '';
      return;
    }

    setFotoBukti(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreviewImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const removeImage = useCallback(() => {
    setFotoBukti(null);
    setPreviewImage('');
    const fileInput = document.getElementById('fotoBukti') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  }, []);

  const displayAlert = useCallback((message: string, type: AlertType = 'info', duration = 5000) => {
    setAlert({ show: true, message, type });
    setTimeout(() => {
      setAlert((prev) => ({ ...prev, show: false }));
    }, duration);
  }, []);

  const validateForm = useCallback((): boolean => {
    if (!form.judul.trim()) {
      displayAlert('Judul pengaduan harus diisi', 'error', 6000);
      return false;
    }
    if (!form.deskripsi.trim()) {
      displayAlert('Deskripsi pengaduan harus diisi', 'error', 6000);
      return false;
    }
    if (!form.kategori) {
      displayAlert('Kategori aduan harus dipilih', 'error', 6000);
      return false;
    }
    if (!form.tanggal.trim()) {
      displayAlert('Tanggal kejadian harus diisi', 'error', 6000);
      return false;
    }

    const dateValidation = validateTanggal(form.tanggal);
    if (!dateValidation.valid) {
      displayAlert(dateValidation.message, dateValidation.type, 6000);
      return false;
    }

    return true;
  }, [form, displayAlert]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent, token: string, userId: string) => {
      e.preventDefault();

      if (!validateForm()) return;

      setIsSubmitting(true);
      displayAlert('📤 Mengirim pengaduan...', 'info', 2000);

      try {
        const payload: SubmitComplaintPayload = {
          judul: form.judul,
          deskripsi: form.deskripsi,
          kategori: form.kategori,
          tanggal_kejadian: form.tanggal,
          status: 'unanswered',
          user_id: userId,
          lokasi: form.lokasi,
          foto_bukti: fotoBukti || undefined,
        };

        const response = await submitComplaint(payload, token);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          if (response.status === 422 && errorData.errors) {
            const firstField = Object.keys(errorData.errors)[0];
            if (firstField && errorData.errors[firstField][0]) {
              displayAlert(`❌ ${errorData.errors[firstField][0]}`, 'error', 6000);
            } else {
              displayAlert('❌ Data yang dimasukkan tidak valid', 'error', 5000);
            }
          } else if (response.status === 401) {
            displayAlert('🔐 Sesi login telah berakhir. Silakan login kembali.', 'error', 5000);
          } else if (response.status === 413) {
            displayAlert('📷 Ukuran file terlalu besar. Maksimal 5MB.', 'error', 5000);
          } else {
            displayAlert(`❌ Terjadi kesalahan: ${errorData.message || 'Server error'}`, 'error', 5000);
          }
          return;
        }

        displayAlert(
          `✅ Pengaduan berhasil dikirim!\n\n📋 Judul: ${form.judul}\n📂 Kategori: ${form.kategori}\n📅 Tanggal: ${form.tanggal}\n📍 Lokasi: ${form.lokasi || 'Tidak tertangkap'}\n${fotoBukti ? '📷 Dengan foto bukti' : ''}\n\nPengaduan Anda akan segera ditinjau oleh tim kami.`,
          'success',
          6000
        );

        setForm({ judul: '', deskripsi: '', kategori: '', tanggal: '', lokasi: '' });
        removeImage();
      } catch (error) {
        console.error('Submit error:', error);
        displayAlert(`❌ Kesalahan jaringan: ${error instanceof Error ? error.message : 'Unknown error'}`, 'error', 5000);
      } finally {
        setIsSubmitting(false);
      }
    },
    [form, fotoBukti, validateForm, displayAlert, removeImage]
  );

  return {
    form,
    fotoBukti,
    previewImage,
    isSubmitting,
    alert,
    handleChange,
    formatTanggal: handleFormatTanggal,
    handleFileUpload,
    removeImage,
    displayAlert,
    validateForm,
    handleSubmit,
  };
};

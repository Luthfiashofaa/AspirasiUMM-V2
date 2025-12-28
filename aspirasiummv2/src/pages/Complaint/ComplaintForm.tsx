import React, { useState, useEffect } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/UI/Input';
import { useAuth } from '../../hooks/Auth/useAuth';
import AuthMiddleware from '../../middleware/authMiddleware';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

type AlertType = 'success' | 'error' | 'warning' | 'info';

type ValidationResult = {
  valid: boolean;
  message: string;
  type: AlertType;
};

const ComplaintForm: React.FC = () => {
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const [form, setForm] = useState({
    judul: '',
    deskripsi: '',
    kategori: '',
    tanggal: '',
    lokasi: '',
  });

  const [fotoBukti, setFotoBukti] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<AlertType>('info');

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  // Auto-capture geolocation when component mounts
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const lokasi = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          setForm((prev) => ({ ...prev, lokasi }));
        },
        () => {
          // Jika gagal, field lokasi akan kosong saat submit
        },
        {
          timeout: 10000,
          enableHighAccuracy: false,
        }
      );
    }
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const formatTanggal = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2);
    }
    if (value.length >= 5) {
      value = value.substring(0, 5) + '/' + value.substring(5, 9);
    }

    setForm((prev) => ({ ...prev, tanggal: value }));
  };

  const validateTanggal = (dateString: string): ValidationResult => {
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

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      displayAlert('Format file tidak didukung. Gunakan format JPEG, PNG, JPG, atau GIF.', 'error');
      e.target.value = '';
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      displayAlert('Ukuran file terlalu besar. Maksimal 5MB.', 'error');
      e.target.value = '';
      return;
    }

    setFotoBukti(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreviewImage(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setFotoBukti(null);
    setPreviewImage('');
    const fileInput = document.getElementById('fotoBukti') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const displayAlert = (message: string, type: AlertType = 'info', duration = 5000) => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, duration);
  };

  const validateForm = (): boolean => {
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

    if (!user) {
      displayAlert('🔐 Sesi login telah berakhir. Silakan login kembali', 'error', 6000);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    displayAlert('📤 Mengirim pengaduan...', 'info', 2000);

    try {
      const formData = new FormData();
      formData.append('judul', form.judul.trim());
      formData.append('deskripsi', form.deskripsi.trim());
      formData.append('kategori', form.kategori);
      formData.append('tanggal_kejadian', form.tanggal);
      formData.append('status', 'unanswered');
      formData.append('user_id', user?.nim || user?.id?.toString() || '');
      if (form.lokasi) {
        formData.append('lokasi', form.lokasi);
      }

      if (fotoBukti) {
        formData.append('foto_bukti', fotoBukti);
      }

      const response = await fetch(`${API_BASE}/api/complaint`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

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
          setTimeout(() => navigate('/login'), 2000);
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

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Submit error:', error);
      displayAlert(`❌ Kesalahan jaringan: ${error instanceof Error ? error.message : 'Unknown error'}`, 'error', 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthMiddleware>
      <section className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-xl shadow-2xl p-8 md:p-12 transition-all hover:shadow-3xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Formulir Pengaduan</h1>
              <p className="text-gray-600 mt-2">Isi formulir berikut untuk menyampaikan pengaduan Anda kepada kami.</p>
            </div>

            {/* Alert */}
            {showAlert && (
              <div
                className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md bg-white rounded-lg shadow-xl border-l-4 overflow-hidden transition-all ${
                  alertType === 'success'
                    ? 'border-green-500'
                    : alertType === 'error'
                    ? 'border-red-500'
                    : alertType === 'warning'
                    ? 'border-yellow-500'
                    : 'border-blue-500'
                } ${showAlert ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}`}
                onClick={() => setShowAlert(false)}
              >
                <div className="flex items-center gap-3 p-4">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-sm ${
                      alertType === 'success'
                        ? 'bg-green-500'
                        : alertType === 'error'
                        ? 'bg-red-500'
                        : alertType === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-blue-500'
                    }`}
                  >
                    {alertType === 'success' ? '✓' : alertType === 'error' ? '✕' : alertType === 'warning' ? '⚠' : 'ℹ'}
                  </div>
                  <div className="flex-1 text-sm font-medium text-gray-800 whitespace-pre-line">{alertMessage}</div>
                  <button type="button" className="text-gray-400 hover:text-gray-600" onClick={() => setShowAlert(false)}>
                    ✕
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input label="Judul Pengaduan" name="judul" placeholder="Masukkan judul pengaduan" value={form.judul} onChange={handleChange} />

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Deskripsi Pengaduan</label>
                <textarea
                  name="deskripsi"
                  rows={5}
                  value={form.deskripsi}
                  onChange={handleChange}
                  placeholder="Jelaskan masalah atau keluhan Anda secara detail..."
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red resize-none"
                  required
                />
              </div>

              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold text-gray-700 whitespace-nowrap">Kategori Aduan</label>
                <select
                  name="kategori"
                  value={form.kategori}
                  onChange={handleChange}
                  className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red"
                  required
                >
                  <option value="" disabled>
                    Pilih kategori
                  </option>
                  <option value="Layanan">Layanan</option>
                  <option value="Kebersihan">Kebersihan</option>
                  <option value="Fasilitas">Fasilitas</option>
                  <option value="Akademik">Akademik</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Kejadian <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="tanggal"
                    value={form.tanggal}
                    onChange={formatTanggal}
                    placeholder="dd/mm/yyyy"
                    maxLength={10}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-base focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red"
                    required
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">📅</div>
                </div>
                <p className="text-xs text-gray-500 mt-1">Format: dd/mm/yyyy (contoh: 27/10/2025). Tanggal minimal 1 minggu yang lalu dan maksimal hari ini.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Foto Bukti</label>
                <input
                  type="file"
                  id="fotoBukti"
                  accept="image/jpeg,image/png,image/jpg,image/gif"
                  onChange={handleFileUpload}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red"
                />
                <p className="text-xs text-gray-500 mt-1">Format yang didukung: JPEG, PNG, JPG, GIF. Maksimal 5MB.</p>

                {previewImage && (
                  <div className="mt-4 relative inline-block">
                    <img src={previewImage} alt="Preview" className="max-w-xs rounded-lg shadow-md" />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-600"
                      title="Hapus foto"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>

              <div className="text-center pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-brand-blue text-white font-semibold px-8 py-3 rounded-md shadow-md hover:bg-blue-900 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                      Mengirim...
                    </>
                  ) : (
                    '📨 Submit Pengaduan'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </AuthMiddleware>
  );
};

export default ComplaintForm;

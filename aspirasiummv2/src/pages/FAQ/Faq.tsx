import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Plus, Edit2, Trash2 } from 'lucide-react';
import Navbar from '../../components/LandingPage/Navbar';
import Footer from '../../components/LandingPage/Footer';
import Modal from '../../components/UI/Modal';
import { useAuth } from '../../hooks/Auth/useAuth';
import { useNavigate } from 'react-router-dom';
import { useFaq } from '../../hooks/FAQ/useFaq';

interface FAQFormProps {
  initialData?: { question: string; answer: string };
  onSubmit: (data: { question: string; answer: string }) => Promise<void>;
  onClose: () => void;
  isSubmitting?: boolean;
}

const FAQForm: React.FC<FAQFormProps> = ({
  initialData,
  onSubmit,
  onClose,
  isSubmitting = false,
}) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setQuestion(initialData.question);
      setAnswer(initialData.answer);
    } else {
      setQuestion('');
      setAnswer('');
    }
    setError(null);
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!question.trim()) {
      setError('Pertanyaan tidak boleh kosong');
      return;
    }
    if (!answer.trim()) {
      setError('Jawaban tidak boleh kosong');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        question: question.trim(),
        answer: answer.trim(),
      });
      setQuestion('');
      setAnswer('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm">
          {error}
        </div>
      )}

      {/* Question Input */}
      <div>
        <label htmlFor="question" className="block text-sm font-semibold text-gray-700 mb-1">
          Pertanyaan <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Masukkan pertanyaan FAQ"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={submitting || isSubmitting}
        />
      </div>

      {/* Answer Input */}
      <div>
        <label htmlFor="answer" className="block text-sm font-semibold text-gray-700 mb-1">
          Jawaban <span className="text-red-500">*</span>
        </label>
        <textarea
          id="answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Masukkan jawaban FAQ"
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          disabled={submitting || isSubmitting}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onClose}
          disabled={submitting || isSubmitting}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold disabled:opacity-50"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={submitting || isSubmitting}
          className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold disabled:bg-gray-400"
        >
          {submitting || isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </button>
      </div>
    </form>
  );
};

const Faq: React.FC = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [openId, setOpenId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedFAQ, setSelectedFAQ] = useState<{ id: number; question: string; answer: string } | null>(null);
  const { faqs, loading, error, fetchFAQs, addFAQ, editFAQ, removeFAQ } = useFaq(token);

  useEffect(() => {
    fetchFAQs();
  }, [fetchFAQs]);

  const handleOpenCreateModal = () => {
    setModalMode('create');
    setSelectedFAQ(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (faq: typeof selectedFAQ) => {
    setModalMode('edit');
    setSelectedFAQ(faq);
    setIsModalOpen(true);
    setOpenId(null);
  };

  const handleModalSubmit = async (data: { question: string; answer: string }) => {
    if (modalMode === 'create') {
      await addFAQ(data);
      alert('FAQ berhasil ditambahkan');
    } else if (modalMode === 'edit' && selectedFAQ) {
      await editFAQ(selectedFAQ.id, data);
      alert('FAQ berhasil diperbarui');
    }
  };

  const handleDeleteFAQ = async (id: number) => {
    if (!confirm('Yakin ingin menghapus FAQ ini?')) return;
    try {
      await removeFAQ(id);
      alert('FAQ berhasil dihapus');
    } catch (error) {
      alert('Gagal menghapus FAQ: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-red to-red-700 text-white py-20 px-4 mt-28 md:mt-16">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Punya pertanyaan? Kami punya jawabannya!
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6">
            Kami di sini untuk mempermudah pengalaman Anda. Temukan solusi dari pertanyaan Anda disini
          </p>
          
          {/* Admin only button */}
          {user?.role === 'admin' && (
            <button
              onClick={handleOpenCreateModal}
              className="inline-flex items-center gap-2 bg-white text-brand-red px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 transition-all hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              Tambah FAQ Baru
            </button>
          )}
        </div>
      </section>

      {/* FAQ List Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-16">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red mx-auto mb-4"></div>
                <p className="text-gray-600">Memuat FAQ...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              Error: {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && faqs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Belum ada FAQ tersedia</p>
            </div>
          )}

          {/* FAQ List */}
          {!loading && !error && faqs.length > 0 && (
            <div className="space-y-4">
              {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openId === faq.id ? (
                      <ChevronUp className="w-6 h-6 text-brand-red" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                
                {openId === faq.id && (
                  <div className="px-6 pb-5 pt-2 border-t border-gray-100">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                    
                    {/* Admin edit/delete buttons */}
                    {user?.role === 'admin' && (
                      <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => handleOpenEditModal({ id: faq.id, question: faq.question, answer: faq.answer })}
                          className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFAQ(faq.id)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 size={16} />
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            </div>
          )}

          {/* Contact Support Section */}
          <div className="mt-12 bg-brand-blue text-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">
              Tidak menemukan jawaban yang Anda cari?
            </h2>
            <p className="text-white/90 mb-6">
              Hubungi tim dukungan kami untuk bantuan yang lebih spesifik
            </p>
            <button
              onClick={() => navigate('/form-pengaduan')}
              className="bg-white text-brand-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalMode === 'create' ? 'Tambah FAQ Baru' : 'Edit FAQ'}
        size="md"
      >
        <FAQForm
          initialData={selectedFAQ ? { question: selectedFAQ.question, answer: selectedFAQ.answer } : undefined}
          onSubmit={handleModalSubmit}
          onClose={() => setIsModalOpen(false)}
          isSubmitting={false}
        />
      </Modal>
    </div>
  );
};

export default Faq;

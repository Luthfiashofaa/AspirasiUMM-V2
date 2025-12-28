import React, { useEffect, useState } from 'react';
import { BarChart3, Building2, Trash2, Gift } from 'lucide-react';
import Navbar from '../../components/LandingPage/Navbar';
import Footer from '../../components/LandingPage/Footer';
import { useAuth } from '../../hooks/Auth/useAuth';
import { useNavigate } from 'react-router-dom';
import useAdminDashboard from '../../hooks/Admin-dashboard/useAdminDashboard';
import type { ComplaintItem } from '../../services/Admin-dashboard/types';

interface StatsCard {
  title: string;
  value: number;
  icon: React.ReactNode;
  percentage: number;
  isPositive: boolean;
}

const AdminDashboard: React.FC = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const { complaints, stats, loading, error, loadComplaints, changeStatus } = useAdminDashboard(token || undefined);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const normalizeStatus = (value?: string) => {
    const v = (value || '').toLowerCase();
    if (v === 'unswared') return 'unanswered';
    return v;
  };


  const buildMapLink = (location?: string) =>
    location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}` : null;

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/');
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadComplaints();
    }
  }, [user, loadComplaints]);

  const getStatusColor = (status: string | undefined) => {
    if (!status) return 'bg-gray-100 text-gray-800';
    
    switch (normalizeStatus(status)) {
      case 'pending':
      case 'unanswered':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
      case 'answered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const statCards: StatsCard[] = [
    {
      title: 'Akademik',
      value: stats.akademik,
      icon: <BarChart3 className="w-8 h-8" />,
      percentage: 20,
      isPositive: true,
    },
    {
      title: 'Fasilitas',
      value: stats.fasilitas,
      icon: <Building2 className="w-8 h-8" />,
      percentage: 30,
      isPositive: true,
    },
    {
      title: 'Kebersihan',
      value: stats.kebersihan,
      icon: <Trash2 className="w-8 h-8" />,
      percentage: 10,
      isPositive: false,
    },
    {
      title: 'Layanan',
      value: stats.layanan,
      icon: <Gift className="w-8 h-8" />,
      percentage: 5,
      isPositive: true,
    },
  ];

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((card) => (
              <div key={card.title} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{card.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                    <p className={`text-sm mt-2 ${card.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {card.isPositive ? '+' : ''}{card.percentage}% Last month
                    </p>
                  </div>
                  <div className="text-gray-400">{card.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Complaints Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Pengaduan</h2>
            </div>

            {error && (
              <div className="px-6 py-3 text-sm text-red-600 bg-red-50 border-b border-red-100">
                {error}
              </div>
            )}

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : complaints.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Tidak ada pengaduan</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Pengaduan</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Mahasiswa</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Lokasi</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Kategori</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tanggal</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((complaint: ComplaintItem, index) => (
                      <tr
                        key={complaint.id ?? `complaint-${index}`}
                        className="border-b border-gray-200 hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                          {complaint.judul}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {complaint.user?.name || 'Unknown'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {complaint.lokasi ? (
                            <a
                              href={buildMapLink(complaint.lokasi) || '#'}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center px-3 py-1 text-xs font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 transition"
                            >
                              Buka peta
                            </a>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            {complaint.kategori || '-'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {(() => {
                            const current = normalizeStatus(complaint.status) || 'unanswered';
                            const isToggleable = current === 'unanswered' || current === 'answered';
                            const badgeClasses = `${getStatusColor(current)} px-3 py-1 rounded-full text-xs font-medium ${
                              isToggleable ? 'cursor-pointer' : ''
                            } ${updatingId === complaint.id ? 'opacity-60 pointer-events-none' : ''}`;
                            const title = isToggleable ? 'Klik untuk ubah status' : undefined;
                            return (
                              <span
                                className={badgeClasses}
                                title={title}
                                onClick={async () => {
                                  if (!isToggleable || updatingId === complaint.id) return;
                                  const next = current === 'answered' ? 'unanswered' : 'answered';
                                  try {
                                    setUpdatingId(complaint.id);
                                    await changeStatus(complaint.id, { status: next });
                                  } finally {
                                    setUpdatingId(null);
                                  }
                                }}
                              >
                                {current || 'Unknown'}
                              </span>
                            );
                          })()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {complaint.tanggal_kejadian
                            ? new Date(complaint.tanggal_kejadian).toLocaleDateString('id-ID')
                            : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button 
                            onClick={() => navigate(`/comment/${complaint.id}`)}
                            className="px-3 py-1 bg-green-600 text-white rounded font-medium text-xs hover:bg-green-700 transition"
                          >
                            Detail
                          </button>
                        </td>
                        
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;

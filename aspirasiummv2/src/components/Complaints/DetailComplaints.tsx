import React, { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';

export interface ComplaintItem {
  id: number;
  title: string;
  description: string;
  category: 'fasilitas' | 'layanan' | 'akademik' | 'kebersihan';
  status: 'answered' | 'unanswered';
  author: string;
  nim: string;
  avatar: string;
  evidence?: string;
  date?: string;
  location?: string;
}

interface DetailComplaintsProps {
  category: 'fasilitas' | 'layanan' | 'akademik' | 'kebersihan';
  complaints: ComplaintItem[];
  isLoading?: boolean;
  onViewDetails?: (complaint: ComplaintItem) => void;
}

const categoryConfig = {
  fasilitas: {
    label: 'Fasilitas',
    color: 'from-purple-400 to-purple-600',
    bgLight: 'bg-purple-50',
    badge: 'bg-blue-900 text-white',
  },
  layanan: {
    label: 'Layanan',
    color: 'from-orange-400 to-orange-600',
    bgLight: 'bg-orange-50',
    badge: 'bg-blue-900 text-white',
  },
  akademik: {
    label: 'Akademik',
    color: 'from-pink-400 to-pink-600',
    bgLight: 'bg-pink-50',
    badge: 'bg-blue-900 text-white',
  },
  kebersihan: {
    label: 'Kebersihan',
    color: 'from-green-400 to-green-600',
    bgLight: 'bg-green-50',
    badge: 'bg-blue-900 text-white',
  },
};

const DetailComplaints: React.FC<DetailComplaintsProps> = ({
  category,
  complaints,
  isLoading = false,
  onViewDetails,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'answered' | 'unanswered'>('all');

  const config = categoryConfig[category];

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const matchesSearch =
        complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        complaint.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' || complaint.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [complaints, searchQuery, statusFilter]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Daftar Pengaduan <span className="text-brand-red">{config.label}</span>
        </h2>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
            />
          </div>
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="appearance-none rounded-lg border border-gray-300 bg-white py-2 pl-4 pr-10 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All status</option>
            <option value="answered">Answered</option>
            <option value="unanswered">Unanswered</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600" />
        </div>
      </div>

      {/* Complaints Grid */}
      {filteredComplaints.length === 0 ? (
        <div className="flex items-center justify-center py-12 text-center">
          <div>
            <p className="text-lg font-medium text-gray-900">Tidak ada pengaduan</p>
            <p className="text-sm text-gray-600">Coba ubah filter atau cari dengan kata kunci lain</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredComplaints.map((complaint) => (
            <div
              key={complaint.id}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-md transition hover:shadow-lg flex flex-col"
            >
              {/* Evidence Image */}
              {complaint.evidence && (
                <div className={`h-32 w-full bg-gradient-to-r ${config.color} relative overflow-hidden`}>
                  <img
                    src={complaint.evidence}
                    alt={complaint.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      console.error('[DetailComplaints] Evidence image failed:', { src: img.src, title: complaint.title });
                      // Hide broken images; gradient remains as visual fallback
                      img.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              )}
              {!complaint.evidence && (
                <div className={`h-32 w-full bg-gradient-to-r ${config.color}`} />
              )}

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                {/* Author Info */}
                <div className="mb-4 flex items-center gap-3">
                  <img
                    src={complaint.avatar}
                    alt={complaint.author}
                    className="h-10 w-10 rounded-full border-2 border-brand-red object-cover"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      console.error('[DetailComplaints] Avatar failed to load:', { src: img.src, author: complaint.author });
                      img.style.display = 'none';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{complaint.author}</p>
                    <p className="text-xs text-gray-500">{complaint.nim}</p>
                  </div>
                </div>

                {/* Title */}
                <h3 className="mb-2 text-sm font-semibold text-gray-900 line-clamp-2">
                  {complaint.title}
                </h3>

                {/* Description */}
                <p className="mb-4 text-xs text-gray-600 line-clamp-2 flex-1">{complaint.description}</p>

                {/* Badges */}
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className={`${config.badge} inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase`}>
                    {config.label}
                  </span>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                      complaint.status === 'answered'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {complaint.status === 'answered' ? 'Answered' : 'Unanswered'}
                  </span>
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => onViewDetails?.(complaint)}
                  className="w-full rounded-full bg-brand-red py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DetailComplaints;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/Auth/useAuth';
import { HeroSectionShimmer } from '../UI/Shimmer';

type HeroSectionProps = {
	loading?: boolean;
};

const HeroSection: React.FC<HeroSectionProps> = ({ loading = false }) => {
  const { token } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <HeroSectionShimmer />;
  }

  const handleComplaint = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    navigate('/form-pengaduan');
  };

  const handleStatistik = () => {
    navigate('/statistik');
  };

  const handleViewComplaints = () => {
    navigate('/pengaduan');
  };

  return (
    <section className="relative bg-cream-bg px-4 py-5 md:py-1 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-brand-red/5 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Main Hero Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-0">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-6 flex flex-col justify-center py-8 md:py-0 pr-0 md:pr-8 px-10">
            <div className="space-y-2 md:space-y-3">
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold leading-tight text-blue-700">
                Layanan
                <br />
                Pengaduan
                <br />
                Mahasiswa
              </h1>
            </div>

            <p className="text-sm md:text-base text-gray-700 leading-relaxed max-w-lg">
              Platform bagi mahasiswa untuk mengajukan pengaduan terkait berbagai masalah di kampus. Setiap pengaduan akan ditangani dengan serius untuk menciptakan lingkungan kampus yang lebih baik.
            </p>

            <div>
              <button
                onClick={handleComplaint}
                className="inline-block bg-brand-red px-8 py-3 font-bold text-white rounded shadow-lg shadow-brand-red/30 hover:bg-red-700 transition-colors"
              >
                KIRIM PENGADUAN
              </button>
            </div>
          </div>

          {/* Right Content - Student Image Full Height */}
          <div className="relative w-full h-96 md:h-[600px] flex items-end justify-end">
            <img src="/student.png" alt="student" className="h-full w-auto object-contain object-right" />
          </div>
        </div>

        {/* Feature Cards - Floating/Overlapping */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 -mt-24 md:-mt-16 relative z-20 px-4 md:px-12">
          {/* Card 1: Pengaduan - White Background */}
          <button
            className="bg-white rounded-lg shadow-xl hover:shadow-2xl transition-shadow p-10 md:p-12 flex flex-col items-center text-center border border-gray-100"
            type="button"
            onClick={handleViewComplaints}
          >
            <div className="mb-6">
              <img src="/complain.png" alt="complain" className="h-16 md:h-20 w-auto object-contain" />
            </div>
            <h3 className="text-2xl md:text-2xl font-semibold text-brand-blue">PENGADUAN</h3>
          </button>

          {/* Card 2: Laporan Statistik - White Background */}
          <button
            type="button"
            onClick={handleStatistik}
            className="bg-white rounded-lg shadow-xl hover:shadow-2xl transition-shadow p-10 md:p-12 flex flex-col items-center text-center border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-red/50"
          >
            <div className="mb-6">
              <img src="/statistik.png" alt="statistik" className="h-16 md:h-20 w-auto object-contain" />
            </div>
            <h3 className="text-2xl md:text-2xl font-semibold text-brand-blue">LAPORAN STATISTIK PENGADUAN</h3>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

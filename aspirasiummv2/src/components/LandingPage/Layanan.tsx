import React from 'react';
import { LayananShimmer } from '../UI/Shimmer';

type LayananProps = {
  loading?: boolean;
};

const Layanan: React.FC<LayananProps> = ({ loading = false }) => {
  if (loading) {
    return <LayananShimmer />;
  }

  return (
    <section className="bg-cream-bg px-14 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
          {/* Left Content - Image */}
          <div className="flex justify-start">
             <img 
                src="/home2.png" 
                alt="Layanan Pengaduan Mahasiswa" 
                className="w-full h-full object-cover"
              />
          </div>

          {/* Right Content - Text */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl md:text-4xl font-bold text-blue-700 leading-tight">
                KAMI MENYEDIAKAN<br />
                LAYANAN PENGADUAN<br />
                MAHASISWA
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Kami hadir untuk membantu mahasiswa dalam menyampaikan keluhan terkait lingkungan kampus. Layanan ini dirancang untuk memudahkan Anda menyuarakan masalah yang dihadapi dengan cepat dan transparan. Jika Anda ingin melaporkan fasilitas yang bermasalah, layanan kurang memadai, atau isu lainnya, sistem kami siap mendukung Anda.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Layanan;

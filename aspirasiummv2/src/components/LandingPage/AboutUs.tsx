import React from 'react';
import { AboutUsShimmer } from '../UI/Shimmer';

type AboutUsProps = {
  loading?: boolean;
};

const AboutUs: React.FC<AboutUsProps> = ({ loading = false }) => {
  if (loading) {
    return <AboutUsShimmer />;
  }

  return (
    <section className="bg-white px-14 py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight">
                TENTANG KAMI
              </h2>
            </div>

            <p className="text-base md:text-md text-gray-700 leading-relaxed">
              Kami adalah platform pengaduan mahasiswa yang berkomitmen untuk memberikan wadah bagi mahasiswa dalam menyampaikan berbagai keluhan, masukan, dan masalah yang dihadapi di kampus. Tujuan utama kami adalah menciptakan lingkungan kampus yang lebih baik melalui transparansi dan responsifitas terhadap setiap pengaduan yang diajukan. Kami menyediakan sistem pengaduan yang mudah digunakan dan dapat diakses kapan saja oleh seluruh mahasiswa. Setiap pengaduan yang diterima akan ditangani oleh pihak yang berwenang dengan profesional dan cepat, untuk memastikan solusi yang tepat dan efektif. Kami percaya bahwa suara mahasiswa sangat penting untuk kemajuan dan kenyamanan bersama di kampus.</p>
          </div>

          {/* Right Content - Image */}
          <div className="relative flex justify-center">
            <div className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              {/* Placeholder for team image - replace with actual image */}
            <div className="w-full h-full flex items-center justify-center">
                <img 
                  src="/home.jpeg" 
                  alt="Tim Aspirasi Kita" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-red/10 rounded-2xl blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

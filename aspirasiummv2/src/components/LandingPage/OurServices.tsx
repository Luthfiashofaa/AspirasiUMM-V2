import React from 'react';
import { FileText, Users, BarChart3 } from 'lucide-react';
import { OurServicesShimmer } from '../UI/Shimmer';

type OurServicesProps = {
  loading?: boolean;
};

const OurServices: React.FC<OurServicesProps> = ({ loading = false }) => {
  if (loading) {
    return <OurServicesShimmer />;
  }
  const services = [
    {
      id: 1,
      icon: FileText,
      title: "Formulir Pengaduan Online",
      description: "Formulir dapat mencakup pilihan kategori masalah dan deskripsi pengaduan,serta status pengaduan"
    },
    {
      id: 2,
      icon: Users,
      title: "Integrasi dengan Semua Unit Kampus",
      description: "Pengaduan dapat langsung diteruskan ke unit yang bertanggung jawab jawab"
    },
    {
      id: 3,
      icon: BarChart3,
      title: "Statistik dan Laporan",
      description: "Layanan pengaduan yang transparan. Setiap laporan yang masuk akan diproses dan dapat dipantau statusnya secara real-time."
    }
  ];

  return (
    <section className="bg-white px-14 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-3xl font-bold text-gray-900">
            OUR SERVICES
          </h2>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-12">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white border border-gray-200 rounded-lg p-8 shadow-xl hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                {/* Icon */}
                <div className="mb-6">
                  <IconComponent size={48} className="text-gray-900 mx-auto" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurServices;

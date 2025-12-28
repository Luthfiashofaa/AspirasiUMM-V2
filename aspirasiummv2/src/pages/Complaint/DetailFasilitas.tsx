import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/LandingPage/Navbar';
import Footer from '../../components/LandingPage/Footer';
import DetailComplaints, { type ComplaintItem } from '../../components/Complaints/DetailComplaints';

const DetailFasilitas: React.FC = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadComplaints = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Resolve backend host and proxy preference for API + asset URLs
        const backendHost = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const useProxy = import.meta.env.DEV && !import.meta.env.VITE_API_URL; // prefer Vite proxy when no explicit host is set

        const buildUrl = (path?: string) => {
          if (!path) return undefined;
          if (/^https?:\/\//.test(path)) return path;
          const normalizedPath = path.startsWith('/') ? path : `/${path}`;
          return useProxy ? normalizedPath : new URL(normalizedPath, backendHost).href;
        };

        // Fetch complaints from API
        const fetchUrl = `${useProxy ? '' : backendHost}/api/complaint`;
        console.debug('[DetailFasilitas] Fetching complaints from:', fetchUrl);
        const response = await fetch(fetchUrl);
        
        if (!response.ok) {
          console.error('[DetailFasilitas] Fetch complaints failed:', response.status, response.statusText);
          throw new Error('Failed to fetch complaints');
        }

        const payload = await response.json();

        // Handle paginated response structure: { data: { data: [...] } }
        const list = payload.data?.data || payload.data || [];

        const mappedComplaints: ComplaintItem[] = list
          .filter((item: BackendComplaint) => item.kategori?.toLowerCase() === 'fasilitas')
          .map((item: BackendComplaint) => {
            // Build evidence image URL (supports absolute or backend-relative paths)
            const fotoBuktiPath = item.foto_bukti ? `/storage/${encodeURI(item.foto_bukti)}` : undefined;
            const evidenceUrl = buildUrl(item.foto_bukti_url) ?? buildUrl(fotoBuktiPath);

            // Build avatar URL (supports absolute URLs or backend-relative paths)
            const avatarPath = item.user?.avatar;
            const avatarUrl = buildUrl(avatarPath) ?? '/user.png';

            console.debug(
              `[DetailFasilitas] Mapped complaint ${item.id}:`,
              {
                evidenceUrl,
                avatarUrl,
                kategori: item.kategori,
                status: item.status,
              }
            );

            return {
              id: item.id,
              title: item.judul || 'Untitled',
              description: item.deskripsi || '',
              category: 'fasilitas' as const,
              status: (item.status?.toLowerCase() || 'unanswered') === 'answered' ? 'answered' : 'unanswered',
              author: item.user?.name || 'Anonymous',
              nim: item.user?.nim || 'N/A',
              avatar: avatarUrl,
              evidence: evidenceUrl,
              date: item.created_at,
              location: item.lokasi,
            };
          });

        
        setComplaints(mappedComplaints);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An error occurred';
        setError(message);
        console.error('Error loading complaints:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadComplaints();
  }, []);

  const handleViewDetails = (complaint: ComplaintItem) => {
    navigate(`/comment/${complaint.id}`, { state: { complaint } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          {error && (
            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
              Error: {error}
            </div>
          )}

          <DetailComplaints
            category="fasilitas"
            complaints={complaints}
            isLoading={isLoading}
            onViewDetails={handleViewDetails}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

interface BackendComplaint {
  id: number;
  judul: string;
  deskripsi: string;
  kategori: string;
  status: string;
  foto_bukti?: string;
  foto_bukti_url?: string;
  created_at?: string;
  lokasi?: string;
  user?: {
    name: string;
    nim: string;
    avatar?: string;
  };
}

export default DetailFasilitas;

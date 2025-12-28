import React, { useState } from 'react';
import { Menu, X, PhoneCall, Mail } from 'lucide-react';
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from '../../hooks/Auth/useAuth';

type NavbarProps = { loading?: boolean };

const navItems = [
  { label: 'Home', section: 'home', isPage: false },
  { label: 'About', section: 'about', isPage: false },
  { label: 'Service', section: 'service', isPage: false },
  { label: 'Contact Us', section: 'contact', isPage: false },
  { label: 'FAQ', section: 'faq', isPage: true },
];

const Navbar: React.FC<NavbarProps> = ({ loading = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { token, logout, user } = useAuth();

  const [activeSection, setActiveSection] = useState('home');

  const handleNav = (section: string, isPage: boolean) => {
    if (isPage) {
      navigate(`/${section}`);
      setIsMenuOpen(false);
      return;
    }
    
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToSection(section);
      }, 100);
    } else {
      scrollToSection(section);
    }
    setIsMenuOpen(false);
  };

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(section);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsDropdownOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[1000] shadow-md">
      {/* Top contact bar */}
      <div className="bg-brand-blue text-white text-xs md:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 md:px-5 lg:px-5 py-2">
          <div className="flex items-center gap-2 font-medium">
            <PhoneCall className="h-4 w-4 text-amber-400" />
            <span className="truncate">Call : 0341-712899</span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Mail className="h-4 w-4 text-amber-400" />
            <span className="truncate">Email : aspirasikita.umm@webmail.umm.ac.id</span>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <nav className="bg-brand-red text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 md:px-8 lg:px-6 py-3">
          {/* Logo */}
          <div className="flex items-center gap-3">
            {loading ? (
              <div className="h-10 w-24 rounded-full bg-white/30 animate-pulse" />
            ) : (
              <button 
                onClick={() => handleNav('home', false)}
                className="flex items-center gap-3 transition-transform hover:scale-105"
              >
                <img src="/logo.png" alt="Aspirasi Logo" className="h-12 w-auto object-contain" />
              </button>
            )}
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => handleNav(item.section, item.isPage)}
                className={`rounded-full px-3 py-2 transition-colors duration-150 ${
                  (item.isPage && location.pathname === `/${item.section}`) || (!item.isPage && activeSection === item.section)
                    ? 'bg-white/15 text-white border border-white/20 shadow-sm'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {token && user?.role === 'admin' && (
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-amber-500/30 transition-transform duration-150 hover:-translate-y-[1px] hover:bg-amber-600"
              >
                Admin Dashboard
              </button>
            )}
            {token ? (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition-transform duration-150 hover:-translate-y-[1px] hover:bg-blue-700 flex items-center gap-2"
                >
                  {user?.name || 'User'}
                  <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 transition-transform duration-150 hover:-translate-y-[1px] hover:bg-blue-700"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-md border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden bg-brand-red/98 border-t border-white/10 transition-[max-height,opacity] duration-200 ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-4 pb-4 pt-2 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => handleNav(item.section, item.isPage)}
                className={`w-full rounded-lg px-3 py-2 text-left font-medium transition-colors ${
                  (item.isPage && location.pathname === `/${item.section}`) || (!item.isPage && activeSection === item.section)
                    ? 'bg-white/15 text-white border border-white/15'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            {token && user?.role === 'admin' && (
              <button
                onClick={() => { navigate('/admin/dashboard'); setIsMenuOpen(false); }}
                className="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-amber-500/30 hover:bg-amber-600"
              >
                Admin Dashboard
              </button>
            )}
            {token ? (
              <>
                <div className="w-full px-3 py-2 text-sm font-semibold text-white bg-white/10 rounded-lg border border-white/20">
                  {user?.name || 'User'}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-red-700 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 hover:bg-blue-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

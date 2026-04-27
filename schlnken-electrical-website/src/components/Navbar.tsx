import { useState, useEffect } from 'react';
import { Menu, X, Zap, Phone } from 'lucide-react';
import type { Page } from '../App';

interface NavbarProps {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

export default function Navbar({ currentPage, navigateTo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'Projects', page: 'projects' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 group"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              isScrolled ? 'bg-blue-700' : 'bg-amber-500'
            }`}>
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`text-base lg:text-lg font-bold leading-tight transition-colors ${
                isScrolled ? 'text-blue-900' : 'text-white'
              }`}>
                Schlünken
              </span>
              <span className={`text-[10px] lg:text-xs font-medium leading-tight transition-colors ${
                isScrolled ? 'text-gray-500' : 'text-white/70'
              }`}>
                Electrical Installations
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.page
                    ? isScrolled
                      ? 'text-blue-700 bg-blue-50'
                      : 'text-amber-400 bg-white/10'
                    : isScrolled
                    ? 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+4326318080"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-600 hover:text-blue-700' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">+43 2631 8080</span>
            </a>
            <button
              onClick={() => navigateTo('contact')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-gray-100 shadow-xl px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => {
                navigateTo(item.page);
                setIsMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                currentPage === item.page
                  ? 'text-blue-700 bg-blue-50'
                  : 'text-gray-600 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <a
              href="tel:+4326318080"
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600"
            >
              <Phone className="w-4 h-4" />
              +43 2631 8080
            </a>
            <button
              onClick={() => {
                navigateTo('contact');
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white px-4 py-3 rounded-lg text-sm font-semibold transition-colors"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

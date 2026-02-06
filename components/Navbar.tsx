
import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/experience', label: 'Experience' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        {/* Mobile Header Bar with Blurry Background - Active on small devices */}
        <div className="absolute inset-x-0 top-0 h-20 md:hidden pointer-events-none bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 shadow-sm"></div>

        {/* Desktop Header with Blurry Background - Active on large devices */}
        <div className={`absolute inset-x-0 top-0 h-24 hidden md:block pointer-events-none transition-all duration-500 ${isScrolled
          ? 'bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 shadow-sm'
          : 'bg-transparent backdrop-blur-none border-transparent shadow-none'
          }`}></div>
      </div>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex justify-center items-center pointer-events-none ${isScrolled ? 'pt-2 md:pt-4' : 'pt-4 md:pt-6'
          }`}
      >
        {/* Mobile Header Bar with Blurry Background - Active on small devices */}
        <div className="absolute inset-x-0 top-0 h-20 md:hidden pointer-events-none bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 shadow-sm"></div>

        <div className="w-full max-w-7xl px-4 md:px-8 flex items-center justify-between pointer-events-auto">
          {/* Brand/Logo Section */}
          <Link to="/" className="z-[120] text-xl md:text-2xl font-display font-black tracking-tighter text-slate-900 dark:text-white group flex items-center gap-1.5 bg-white/40 dark:bg-white/5 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-3 py-1.5 rounded-2xl md:p-0">
            <span className="bg-primary-500 w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs mr-0.5 shadow-lg shadow-primary-500/30 group-hover:rotate-12 transition-transform">A</span>
            MARIMUTHU
          </Link>

          {/* Desktop Nav Pill */}
          <nav
            className={`hidden md:flex items-center transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] border shadow-xl px-2 py-1.5 ${isScrolled
              ? 'rounded-full bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-2xl border-slate-200/50 dark:border-white/10'
              : 'bg-transparent border-transparent shadow-none'
              }`}
          >
            <ul className="flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `px-5 py-2.5 text-xs lg:text-sm font-bold uppercase tracking-widest transition-all rounded-full ${isActive
                        ? 'text-primary-500 bg-primary-500/10'
                        : 'text-slate-600 dark:text-slate-400 hover:text-primary-500 hover:bg-slate-100/50 dark:hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions: Theme & Menu */}
          <div className="flex items-center gap-2 md:gap-4 z-[120]">
            <button
              onClick={toggleTheme}
              className="p-3 rounded-2xl bg-white/50 dark:bg-white/10 md:bg-transparent backdrop-blur-md md:backdrop-blur-none hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5 md:border-transparent"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-3 md:hidden rounded-2xl transition-all active:scale-90 border border-slate-200 dark:border-white/5 backdrop-blur-md ${isMobileMenuOpen
                ? 'bg-primary-500 text-white'
                : 'bg-white/50 dark:bg-white/10 text-slate-900 dark:text-white'
                }`}
              aria-label="Toggle mobile menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <div
        className={`fixed inset-0 z-[110] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${isMobileMenuOpen ? 'visible opacity-100 pointer-events-auto translate-y-0' : 'invisible opacity-0 pointer-events-none -translate-y-full'
          }`}
      >
        {/* Heavy Blur Backdrop for Mobile Menu */}
        <div
          className="absolute inset-0 bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-[60px]"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div className="relative h-full flex flex-col items-center justify-center p-6 pt-20">
          <ul className="space-y-8 text-center">
            {navLinks.map((link, index) => (
              <li
                key={link.path}
                className={`transition-all duration-700 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
                  }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <NavLink
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block text-5xl font-display font-black tracking-tighter transition-all hover:scale-105 active:scale-95 ${isActive
                      ? 'text-primary-500'
                      : 'text-slate-900 dark:text-white/40 hover:text-primary-400 dark:hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Practice', path: '/' },
    { label: 'Nourish', path: '/nutrition' },
    { label: 'Mind', path: '/dashboard' },
    { label: 'Journal', path: '/journal' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-16 py-4 transition-all duration-300 ${
        scrolled ? 'aura-glass shadow-sm' : 'bg-transparent'
      }`}
    >
      {/* Brand */}
      <Link to="/" className="font-headline-md tracking-widest text-primary no-underline">
        AURA AI
      </Link>

      {/* Desktop Nav Links */}
      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body-md no-underline transition-colors duration-300 ${
                isActive
                  ? 'text-primary font-bold border-b-2 border-primary pb-1'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button className="text-on-surface-variant hover:text-primary transition-all p-1">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <Link
          to="/dashboard"
          className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md no-underline hover:opacity-90 active:scale-95 transition-all"
        >
          Start Session
        </Link>
      </div>
    </header>
  );
};

export default Navbar;

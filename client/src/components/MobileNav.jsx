import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: 'dashboard', label: 'Home', path: '/dashboard' },
  { icon: 'fitness_center', label: 'Workouts', path: '/analyzer' },
  { icon: 'edit_note', label: 'Journal', path: '/journal' },
  { icon: 'person', label: 'Profile', path: '/profile' },
];

const MobileNav = () => {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface/95 backdrop-blur-md border-t border-surface-container-high z-50 flex justify-around items-center py-4 px-4">
      {navItems.slice(0, 2).map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center no-underline ${
              isActive ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-label-md uppercase tracking-tighter mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}

      {/* Center FAB */}
      <Link
        to="/nutrition"
        className="-mt-12 bg-primary text-on-primary w-14 h-14 rounded-full flex items-center justify-center shadow-lg no-underline"
        style={{ boxShadow: '0 4px 20px rgba(153, 70, 42, 0.4)' }}
      >
        <span className="material-symbols-outlined">add</span>
      </Link>

      {navItems.slice(2).map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center no-underline ${
              isActive ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-label-md uppercase tracking-tighter mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default MobileNav;

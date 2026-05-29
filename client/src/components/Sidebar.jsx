import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { icon: 'dashboard', label: 'Overview', path: '/dashboard' },
  { icon: 'fitness_center', label: 'Workouts', path: '/analyzer' },
  { icon: 'restaurant', label: 'Nutrition', path: '/nutrition' },
  { icon: 'edit_note', label: 'Journal', path: '/journal' },
  { icon: 'analytics', label: 'Insights', path: '/insights' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface border-r border-surface-container-high z-40 p-6">
      {/* Brand */}
      <div className="mb-10 px-2">
        <Link to="/" className="font-headline-md tracking-widest text-primary no-underline">
          AURA AI
        </Link>
      </div>

      {/* Nav Items */}
      <div className="space-y-2 flex-grow">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all no-underline ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container scale-[0.98]'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-label-md">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Upgrade CTA */}
      <div className="mt-auto p-4 bg-surface-container-low rounded-xl">
        <p className="font-label-md text-on-surface mb-2">Upgrade to Pro</p>
        <p className="font-caption text-on-surface-variant mb-4">
          Unlock personalized AI coaching.
        </p>
        <button className="w-full py-2 bg-primary text-on-primary font-label-md rounded-lg transition-all hover:opacity-90">
          Upgrade
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;

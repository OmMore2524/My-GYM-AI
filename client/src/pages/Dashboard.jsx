import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import MobileNav from '../components/MobileNav';

const Dashboard = () => {
  // Card hover micro-interaction
  useEffect(() => {
    const cards = document.querySelectorAll('.card-hover');
    const handlers = [];

    cards.forEach((card) => {
      const enter = () => {
        card.style.transform = 'translateY(-4px)';
        card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      };
      const leave = () => {
        card.style.transform = 'translateY(0)';
      };
      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      handlers.push({ card, enter, leave });
    });

    return () => {
      handlers.forEach(({ card, enter, leave }) => {
        card.removeEventListener('mouseenter', enter);
        card.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <div className="flex bg-background text-on-background min-h-screen">
      <Sidebar />

      <main className="md:ml-64 flex-1 min-h-screen">
        {/* ───── Top App Bar ───── */}
        <header className="sticky top-0 w-full z-30 aura-glass flex justify-between items-center px-5 md:px-16 py-4">
          <div>
            <h1 className="font-headline-md text-on-surface">Command Center</h1>
            <p className="font-body-md text-on-surface-variant hidden md:block">
              Welcome back, Your wellness journey continues.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-outline-variant">
              <img
                alt="User Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-primary-fixed"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFn9Ssj8Tfmbb6EU_9ehbi3XUfbsA_rK2-OLTqoOgAHwxgf56TLnPQcN6_UhTTV5UAxwvq7otOo5w4KXwE1ZubUsa1QOhO6SU0q583XJsi3AiP8g9CKkRhSqpGKhs7S1ybsIBF8U0dP92K6BcItNOUtf6pF5K89UnfrusPQlNFUWwZDMwu3SV1fQ0jF-QVlMO3JEG_HLSE75Ks20gzF2jVVadBP1SZSouGeo2CkwBKoYT4Q-Rfl8YIiOeFDdVyY-EV7o5vOw-5IEQ"
              />
              <div className="hidden lg:block">
                <p className="font-label-md text-on-surface leading-none">Elena Rossi</p>
                <p className="font-caption text-on-surface-variant">Premium Member</p>
              </div>
            </div>
          </div>
        </header>

        {/* ───── Dashboard Canvas ───── */}
        <div className="px-5 md:px-16 py-8 max-w-7xl mx-auto">
          <div className="flex flex-col gap-8">

            {/* ── Section: Daily Equilibrium ── */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-lg text-on-surface">Daily Equilibrium</h2>
                <Link to="/journal" className="text-primary font-label-md hover:underline no-underline">View Journal</Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Focus Card */}
                <div className="lg:col-span-2 bg-white rounded-xl p-8 organic-shadow flex flex-col md:flex-row gap-8 items-center card-hover">
                  {/* Radial Progress */}
                  <div className="relative w-48 h-48">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        className="text-surface-container-high"
                        cx="96" cy="96" r="88"
                        fill="transparent" stroke="currentColor" strokeWidth="8"
                      />
                      <circle
                        className="text-primary"
                        cx="96" cy="96" r="88"
                        fill="transparent" stroke="currentColor" strokeWidth="8"
                        strokeDasharray="552.92" strokeDashoffset="138.23"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display-lg text-on-surface">75%</span>
                      <span className="font-caption text-on-surface-variant uppercase tracking-wider">
                        Overall Balance
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-grow space-y-6">
                    <div>
                      <h3 className="font-headline-md text-on-surface mb-2">Steady Progress</h3>
                      <p className="font-body-md text-on-surface-variant italic">
                        "Your heart rate variability indicates a strong recovery state today.
                        Aim for moderate intensity."
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-surface-container-low rounded-lg">
                        <p className="font-caption text-on-surface-variant mb-1">MIND</p>
                        <p className="font-label-md text-on-surface">High Focus</p>
                      </div>
                      <div className="p-4 bg-surface-container-low rounded-lg">
                        <p className="font-caption text-on-surface-variant mb-1">ENERGY</p>
                        <p className="font-label-md text-on-surface">Sustainable</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions Card */}
                <div className="bg-surface-container-high rounded-xl p-8 organic-shadow flex flex-col justify-between border border-white/50 card-hover">
                  <div>
                    <h3 className="font-label-md text-on-surface mb-4">SUGGESTED FOR YOU</h3>
                    <div className="space-y-4">
                      <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg hover:bg-primary-fixed transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">self_improvement</span>
                          <span className="font-body-md text-on-surface">15m Breathwork</span>
                        </div>
                        <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">
                          chevron_right
                        </span>
                      </button>
                      <Link to="/journal" className="w-full flex items-center justify-between p-4 bg-white rounded-lg hover:bg-primary-fixed transition-colors group no-underline">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">edit_note</span>
                          <span className="font-body-md text-on-surface">Evening Reflection</span>
                        </div>
                        <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">
                          chevron_right
                        </span>
                      </Link>
                    </div>
                  </div>
                  <button
                    className="mt-6 py-3 bg-primary text-on-primary font-label-md rounded-lg flex items-center justify-center gap-2"
                    style={{ boxShadow: '0 4px 16px rgba(153, 70, 42, 0.2)' }}
                  >
                    <span className="material-symbols-outlined">play_arrow</span>
                    Start Session
                  </button>
                </div>
              </div>
            </section>

            {/* ── Section: Movement History ── */}
            <div className="flex flex-col gap-8">
              {/* Movement Summary */}
              <section>
                <h2 className="font-headline-lg text-on-surface mb-6">Movement Summary</h2>
                <div className="bg-white rounded-xl p-8 organic-shadow space-y-8 card-hover">
                  <div className="flex justify-between items-end">
                    <div className="space-y-2">
                      <p className="font-caption text-on-surface-variant uppercase tracking-widest">
                        Active Burn
                      </p>
                      <p className="font-headline-lg text-on-surface">
                        482 <span className="text-base font-normal text-on-surface-variant">kcal</span>
                      </p>
                    </div>
                    {/* Mini bar chart */}
                    <div className="flex gap-2 h-32 items-end">
                      {[40, 60, 55, 85, 30, 50, 65, 45, 70, 60].map((h, i) => (
                        <div
                          key={i}
                          className={`w-8 rounded-full ${
                            i === 3 ? 'bg-primary-container' : 'bg-surface-container-high'
                          }`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-label-md text-on-surface">Mobility</span>
                        <span className="font-caption text-on-surface-variant">80%</span>
                      </div>
                      <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-secondary w-[80%] rounded-full" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-label-md text-on-surface">Strength</span>
                        <span className="font-caption text-on-surface-variant">45%</span>
                      </div>
                      <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-primary-container w-[45%] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* ── Movement History Table ── */}
            <section className="mb-8">
              <h2 className="font-headline-lg text-on-surface mb-6">Movement History</h2>
              <div className="bg-white rounded-xl organic-shadow overflow-hidden card-hover">
                <div className="overflow-x-auto scrollbar-hide">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container-low">
                      <tr>
                        {['Activity', 'Duration', 'Intensity', 'Status'].map((h) => (
                          <th key={h} className="px-8 py-4 font-label-md text-on-surface-variant uppercase tracking-wider">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container">
                      {[
                        { icon: 'self_improvement', name: 'Morning Vinyasa Flow', dur: '45 mins', int: 'Moderate', bgIcon: 'bg-secondary-container text-on-secondary-container' },
                        { icon: 'directions_walk', name: 'Nature Trail Walk', dur: '32 mins', int: 'Light', bgIcon: 'bg-primary-fixed text-on-primary-fixed-variant' },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-surface-container-low transition-colors">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full ${row.bgIcon} flex items-center justify-center`}>
                                <span className="material-symbols-outlined">{row.icon}</span>
                              </div>
                              <span className="font-body-md text-on-surface">{row.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-body-md text-on-surface-variant">{row.dur}</td>
                          <td className="px-8 py-5">
                            <span className="px-3 py-1 bg-surface-container-high rounded-full font-caption text-on-surface-variant">
                              {row.int}
                            </span>
                          </td>
                          <td className="px-8 py-5">
                            <span className="flex items-center gap-2 font-label-md text-primary">
                              <span className="w-2 h-2 bg-primary rounded-full" />
                              Completed
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ───── Footer ───── */}
        <footer className="bg-surface-container py-12 px-5 md:px-16 border-t border-outline-variant">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <span className="font-headline-md text-on-surface">AURA AI</span>
              <p className="font-caption text-on-surface-variant mt-2">
                The Human Element. Personalized Wellness.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {['Philosophy', 'Privacy', 'Terms', 'Support'].map((link) => (
                <a key={link} href="#" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                  {link}
                </a>
              ))}
            </div>
            <p className="font-caption text-on-surface-variant">© 2024 AURA AI. All rights reserved.</p>
          </div>
        </footer>
      </main>

      <MobileNav />
    </div>
  );
};

export default Dashboard;

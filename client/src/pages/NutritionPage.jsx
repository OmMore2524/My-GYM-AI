import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import MobileNav from '../components/MobileNav';

/* ── SVG Radial Progress Ring ── */
const RadialProgress = ({ percent, color, label, displayValue }) => {
  const r = 40;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 mb-3">
        <svg className="w-full h-full radial-progress">
          <circle cx="48" cy="48" r={r} fill="none" stroke="#ede0d4" strokeWidth="8" />
          <circle
            cx="48" cy="48" r={r}
            fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-label-md text-on-surface">
          {displayValue || `${percent}%`}
        </div>
      </div>
      <span className="font-label-md text-on-surface-variant uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
};

/* ── Meal Card ── */
const MealCard = ({ time, title, desc, stats, imgSrc }) => (
  <div className="group cursor-pointer">
    <div className="overflow-hidden rounded-xl mb-4 h-64 relative bg-surface-container-high">
      <img
        alt={title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        src={imgSrc}
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-label-md text-on-surface">
        {time}
      </div>
    </div>
    <div className="flex justify-between items-start">
      <div>
        <h3 className="font-headline-md">{title}</h3>
        <p className="font-body-md text-on-surface-variant">{desc}</p>
      </div>
      <span className="material-symbols-outlined text-outline">arrow_outward</span>
    </div>
    <div className="mt-4 flex gap-4 text-on-surface-variant/60 font-caption">
      <span>{stats.kcal} Kcal</span>
      <span>•</span>
      <span>{stats.protein}g Protein</span>
    </div>
  </div>
);

/* ── Supplement Row ── */
const SupplementRow = ({ icon, name, schedule, checked }) => {
  const [isChecked, setIsChecked] = useState(checked);

  return (
    <div className="flex items-center justify-between p-6 bg-white rounded-lg border-b border-surface-container-high">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
          <span className="material-symbols-outlined text-primary">{icon}</span>
        </div>
        <div>
          <h4 className="font-body-lg font-bold">{name}</h4>
          <p className="font-caption text-on-surface-variant">{schedule}</p>
        </div>
      </div>
      <button
        onClick={() => setIsChecked(!isChecked)}
        className={`transition-colors ${isChecked ? 'text-primary' : 'text-outline hover:text-primary'}`}
      >
        <span
          className="material-symbols-outlined"
          style={isChecked ? { fontVariationSettings: "'FILL' 1" } : {}}
        >
          check_circle
        </span>
      </button>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   NUTRITION PAGE — The Nourishment Protocol
   ═══════════════════════════════════════════════ */

const NutritionPage = () => {
  const [waterLogged, setWaterLogged] = useState(false);

  const handleLogWater = () => {
    setWaterLogged(true);
    setTimeout(() => setWaterLogged(false), 1200);
  };

  return (
    <div className="flex bg-background text-on-background min-h-screen">
      <Sidebar />

      <main className="md:ml-64 flex-1 min-h-screen">
        {/* ───── Top Nav Bar ───── */}
        <nav className="sticky top-0 w-full z-30 aura-glass flex justify-between items-center px-5 md:px-16 py-4">
          <div className="font-headline-md tracking-widest text-primary">AURA AI</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md no-underline">Practice</a>
            <a href="#" className="text-primary font-bold border-b-2 border-primary pb-1 font-body-md no-underline">Nourish</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md no-underline">Mind</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md no-underline">Journal</a>
          </div>
          <div className="flex items-center gap-6">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-all">
              notifications
            </span>
            <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md active:opacity-80 active:scale-95 transition-all">
              Start Session
            </button>
          </div>
        </nav>

        {/* ───── Content ───── */}
        <div className="pt-8 pb-24 max-w-7xl mx-auto px-5 md:px-16">
          {/* Header */}
          <header className="mb-12 text-center md:text-left">
            <h1 className="font-display-lg text-on-surface mb-2">The Nourishment Plan</h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl">
              A curated protocol designed to align your physiology with the natural rhythms of
              the day. Intentional, whole, and restorative.
            </p>
          </header>

          {/* ── Bento: Macros + Hydration ── */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12">
            {/* Daily Macros Card */}
            <div className="md:col-span-8 bg-white rounded-xl organic-shadow p-8 flex flex-col justify-between card-hover">
              <div>
                <h2 className="font-headline-md mb-6">Metabolic Pulse</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <RadialProgress percent={70} color="#99462a" label="Protein" />
                  <RadialProgress percent={50} color="#c8c6c2" label="Carbs" />
                  <RadialProgress percent={25} color="#88726c" label="Fats" />
                  <RadialProgress percent={82} color="#99462a" label="Kcal" displayValue="1.8k" />
                </div>
              </div>
              <div className="mt-12 flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined">trending_up</span>
                <span className="font-label-md">Optimized for your morning training session.</span>
              </div>
            </div>

            {/* Hydration Card */}
            <div className="md:col-span-4 bg-surface-container-low rounded-xl organic-shadow p-8 flex flex-col items-center text-center card-hover">
              <h2 className="font-headline-md mb-4">Hydration Ritual</h2>
              <div className="relative w-full aspect-square max-w-[160px] flex items-center justify-center mb-6">
                <div className="w-full h-full border-2 border-outline-variant rounded-full p-4 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-primary/20 rounded-b-full transition-all duration-700"
                    style={{ height: '65%' }}
                  />
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display-lg text-primary">1.6</span>
                  <span className="font-label-md text-on-surface-variant">LITERS</span>
                </div>
              </div>
              <p className="font-caption text-on-surface-variant mb-6">Target: 2.5L / 8 Glasses</p>
              <button
                onClick={handleLogWater}
                className={`w-full py-3 border rounded-lg font-label-md transition-all duration-300 ${
                  waterLogged
                    ? 'bg-primary text-on-primary border-primary'
                    : 'border-outline hover:bg-surface-container-high'
                }`}
              >
                {waterLogged ? 'Logged +250ml' : 'Log 250ml Glass'}
              </button>
            </div>
          </div>

          {/* ── Meal Recommendations ── */}
          <section className="mb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
              <div>
                <h2 className="font-headline-lg">Daily Sustenance</h2>
                <p className="font-body-md text-on-surface-variant">
                  High-fidelity fuel for your cellular health.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container font-label-md">
                  Anti-Inflammatory
                </span>
                <span className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-md">
                  High Protein
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <MealCard
                time="07:30 AM"
                title="Berry & Hemp Grain Bowl"
                desc="Ancient grains, local honey, activated seeds."
                stats={{ kcal: 420, protein: 18 }}
                imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBugxsG07qh3sjC5K2r58EvG3nI9Ox7Og64uw5tlTFpHQXYFWLzZG3U8FaMU8x-XjA4qGytaVjf0enGS5jMnODUUvQeN270j-RcZV3C6mGvZhYiBpzzK0dFAG2nrS-wjsRCbxChCSkJEa1Mw8x_hogbU5F_ZR6DQRbS2CBoSU57R7JNjkUvLWe7Kt0U7AUCZ8JqW_kOr3_XPOqKDe3Q30Zcmmg_91xDHRr1qf6SptVynvmIpyTFD8y5Wsn5h_Trm4e789kxTyITA7Y"
              />
              <MealCard
                time="01:00 PM"
                title="Wild Salmon & Greens"
                desc="Pan-seared fillet, lemon-tahini, spring greens."
                stats={{ kcal: 650, protein: 42 }}
                imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuB8hLuUUAZdMazlxF2EgD6yJh5fsl5v0SEZOtX2TELQkD2z_x7eIvcGhMiIk6d13FBkLoFBPUI2lQfmGt3pp4RAagyWPUiNV47QHqtftzh2D4FyXQUJ0M1uqt55-_Hi7wNq4ZjVwT5Bd-pl8CnI7Ktw620WEjcRNU-yYAiKMQbiOyD9kHFe8bhQif6WttVZ4XJcUtFC7siDK0IEpRlEUVafKjPiEotZ97-qbM1DuZYfmBFrO4vIhOyvHKeyC1jwE986o9HNworZgto"
              />
              <MealCard
                time="07:00 PM"
                title="Heirloom Harvest Plate"
                desc="Roasted root vegetables, pumpkin seeds, miso."
                stats={{ kcal: 380, protein: 12 }}
                imgSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuD9KOykW57oJCAMKsSTcJp7Fxi7IhXzxKwcsv1Fhrwa87SnKDV1pzDhER0HW_uKicqZMX1IhdAByb3XPWYifmC0MzTzEwDksn5Dk0PJhJJxWr1ImOyaoawaA0uKlBku2wxptS820K7uHE3bIeBa8kRzjMwKgU-8bKwqbNb7rmIbDdxu2usdyUtFDGRXYUh2D9-ry2fuep5XhPKmBcYjS16Iu1Fjqr2bArGX-f2X-rQNMj9stkDUym-GY3rp37JEnUaRwYE6puvqu38"
              />
            </div>
          </section>

          {/* ── Supplement Protocol ── */}
          <section className="max-w-3xl">
            <h2 className="font-headline-md mb-6">Micronutrient Protocol</h2>
            <div className="space-y-4">
              <SupplementRow
                icon="pill"
                name="Omega-3 Algal Oil"
                schedule="Daily • Post-Breakfast"
                checked={false}
              />
              <SupplementRow
                icon="science"
                name="Magnesium Glycinate"
                schedule="400mg • Before Rest"
                checked={true}
              />
            </div>
          </section>
        </div>

        {/* ───── Footer ───── */}
        <footer className="w-full border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-center py-12 px-5 md:px-16 max-w-7xl mx-auto gap-8">
            <div className="font-headline-md text-on-surface">AURA AI</div>
            <div className="flex flex-wrap justify-center gap-8">
              {['Philosophy', 'Privacy', 'Terms', 'Support', 'Careers'].map((link) => (
                <a key={link} href="#" className="text-on-surface-variant hover:text-primary transition-colors font-body-md no-underline">
                  {link}
                </a>
              ))}
            </div>
            <div className="font-caption text-on-surface-variant">
              © 2024 AURA AI. The Human Element.
            </div>
          </div>
        </footer>
      </main>

      <MobileNav />
    </div>
  );
};

export default NutritionPage;

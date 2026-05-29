import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import MobileNav from '../components/MobileNav';

const MindJournal = () => {
  const [entries, setEntries] = useState([
    { id: 1, date: 'Today, 8:45 AM', title: 'Morning Clarity', content: 'Felt very energized after the vinyasa flow. Ready to tackle the day with focus.', mood: 'High Focus' },
    { id: 2, date: 'Yesterday, 9:30 PM', title: 'Evening Reflection', content: 'Grateful for the calm nature trail walk. Heart rate is steady and recovery looks optimal.', mood: 'Sustainable' },
  ]);
  const [newEntry, setNewEntry] = useState({ title: '', content: '' });

  const handleSave = () => {
    if (newEntry.title && newEntry.content) {
      const entry = {
        id: Date.now(),
        date: new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
        title: newEntry.title,
        content: newEntry.content,
        mood: 'Balanced',
      };
      setEntries([entry, ...entries]);
      setNewEntry({ title: '', content: '' });
    }
  };

  return (
    <div className="flex bg-background text-on-background min-h-screen">
      <Sidebar />

      <main className="md:ml-64 flex-1 min-h-screen">
        {/* ───── Top App Bar ───── */}
        <header className="sticky top-0 w-full z-30 aura-glass flex justify-between items-center px-5 md:px-16 py-4 border-b border-outline-variant">
          <div>
            <h1 className="font-headline-md text-on-surface">Mind Journal</h1>
            <p className="font-body-md text-on-surface-variant hidden md:block">
              Reflect on your journey and maintain equilibrium.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </header>

        {/* ───── Journal Canvas ───── */}
        <div className="px-5 md:px-16 py-8 max-w-5xl mx-auto">
          <div className="flex flex-col gap-10">

            {/* ── New Entry Section ── */}
            <section className="bg-white rounded-xl p-8 organic-shadow border border-outline-variant/30 reveal active">
              <h2 className="font-headline-lg text-on-surface mb-6">New Reflection</h2>
              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Title of your reflection..."
                  className="w-full font-headline-md text-on-surface bg-transparent border-none focus:ring-0 placeholder:text-outline/50"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                />
                <textarea
                  placeholder="How are you feeling today?"
                  rows="4"
                  className="w-full font-body-md text-on-surface bg-transparent border-none focus:ring-0 placeholder:text-outline/50 resize-none"
                  value={newEntry.content}
                  onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                />
                <div className="flex justify-between items-center pt-4 border-t border-outline-variant/30">
                  <div className="flex gap-4">
                    <button className="text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors">
                      <span className="material-symbols-outlined text-[20px]">mood</span>
                      <span className="font-label-md">Mood</span>
                    </button>
                    <button className="text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors">
                      <span className="material-symbols-outlined text-[20px]">attach_file</span>
                      <span className="font-label-md">Attach</span>
                    </button>
                  </div>
                  <button
                    onClick={handleSave}
                    className="px-8 py-2.5 bg-primary text-on-primary font-label-md rounded-lg organic-shadow hover:opacity-90 active:scale-95 transition-all"
                  >
                    Save Reflection
                  </button>
                </div>
              </div>
            </section>

            {/* ── Previous Entries ── */}
            <section className="space-y-6">
              <h2 className="font-headline-lg text-on-surface">Recent Entries</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {entries.map((entry) => (
                  <div key={entry.id} className="bg-white rounded-xl p-6 organic-shadow border border-outline-variant/20 card-hover flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-caption text-on-surface-variant uppercase tracking-widest">{entry.date}</span>
                        <span className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-label-md text-on-surface-variant uppercase">
                          {entry.mood}
                        </span>
                      </div>
                      <h3 className="font-headline-md text-on-surface mb-3">{entry.title}</h3>
                      <p className="font-body-md text-on-surface-variant line-clamp-3 mb-6">
                        {entry.content}
                      </p>
                    </div>
                    <button className="text-primary font-label-md hover:underline flex items-center gap-1 mt-auto">
                      Read Full Entry
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* ───── Footer ───── */}
        <footer className="bg-surface-container py-12 px-5 md:px-16 border-t border-outline-variant mt-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <div>
              <span className="font-headline-md text-on-surface">AURA AI</span>
              <p className="font-caption text-on-surface-variant mt-2">
                The Human Element. Personalized Wellness.
              </p>
            </div>
            <p className="font-caption text-on-surface-variant">© 2024 AURA AI. All rights reserved.</p>
          </div>
        </footer>
      </main>

      <MobileNav />
    </div>
  );
};

export default MindJournal;

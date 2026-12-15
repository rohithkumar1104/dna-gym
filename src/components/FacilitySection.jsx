import { useState } from 'react';
import { FACILITY_ZONES } from '../data/gymData';

const CATEGORIES = ['All', 'Strength', 'Hypertrophy', 'Conditioning', 'Coaching'];

export default function FacilitySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleZones =
    selectedCategory === 'All'
      ? FACILITY_ZONES
      : FACILITY_ZONES.filter((z) => z.category === selectedCategory);

  return (
    <section id="facility" className="bg-black py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9EC40A]">
              Training Environment
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl text-white leading-none tracking-wide">
              FLOOR ARCHITECTURE
            </h2>
          </div>

          {/* Minimal Underline Tab Navigation */}
          <div
            className="flex flex-wrap gap-6 border-b border-white/10"
            role="tablist"
            aria-label="Facility Zones"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`pb-3 text-xs font-medium uppercase tracking-[0.18em] border-b-2 transition-colors cursor-pointer -mb-px ${
                    active
                      ? 'border-[#9EC40A] text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/10">
          {visibleZones.map((zone) => (
            <div
              key={zone.id}
              className="p-7 sm:p-10 border-r border-b border-white/10 bg-[#050506] hover:bg-[#09090b] transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-xs text-[#9EC40A]/80">
                  {zone.code}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                  {zone.metric}
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white">
                {zone.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                {zone.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

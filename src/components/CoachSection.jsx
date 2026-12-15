import { ArrowUpRight } from 'lucide-react';
import { COACH_INFO } from '../data/gymData';

export default function CoachSection({ onBookClick }) {
  return (
    <section id="coach" className="bg-black py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait on Seamless Pure Black Backdrop */}
          <div className="lg:col-span-5">
            <div className="relative bg-black border border-white/10 overflow-hidden">
              <div className="relative bg-black pt-6 px-4">
                <img
                  src="/images/coach-zubair.jpg"
                  alt="Coach Zubair Ahammed - All India Powerlifter and Mr. Trichy TDPA Secretary"
                  className="w-full h-auto max-h-[520px] object-contain mx-auto block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black via-black/80 to-transparent"
                />
              </div>

              <div className="px-6 py-5 bg-black border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="font-display text-2xl tracking-wider text-white">
                    {COACH_INFO.name}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-zinc-400 mt-0.5">
                    {COACH_INFO.role}
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-[#9EC40A] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Editorial Bio & Pedigree */}
          <div className="lg:col-span-7 space-y-7">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9EC40A]">
                Leadership &amp; Coaching
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl text-white leading-[0.96] tracking-wide">
                ZUBAIR AHAMMED
              </h2>
            </div>

            {/* Restrained Inline Credentials */}
            <div className="flex flex-wrap items-center gap-2.5">
              {COACH_INFO.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3.5 py-1.5 border border-white/15 bg-zinc-950 text-zinc-200 text-xs uppercase tracking-[0.14em]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-light">
              {COACH_INFO.bio}
            </p>

            {/* Architectural Hairline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/10">
              {COACH_INFO.highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-5 border-r border-b border-white/10 bg-[#050506]"
                >
                  <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {item.label}
                  </div>
                  <div className="mt-1.5 font-heading text-base font-medium text-zinc-100">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm border border-[#9EC40A]/60 text-[#9EC40A] font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#9EC40A] hover:text-black transition-colors cursor-pointer"
              >
                Train Under Zubair Ahammed
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

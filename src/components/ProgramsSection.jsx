import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';

export default function ProgramsSection({ onSelectProgram }) {
  const [expandedId, setExpandedId] = useState(PROGRAMS[0].id);

  return (
    <section id="programs" className="bg-[#050506] py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9EC40A]">
              Training Disciplines
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl text-white leading-none tracking-wide">
              STRUCTURED PROGRAMS
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm sm:text-base text-zinc-400 max-w-lg font-light leading-relaxed">
              Every training block is built around measurable progression—whether you are targeting a TDPA meet total or disciplined body recomposition.
            </p>
          </div>
        </div>

        {/* Architectural Accordion Index */}
        <div className="border-t border-white/10">
          {PROGRAMS.map((program) => {
            const isOpen = expandedId === program.id;
            return (
              <div key={program.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : program.id)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-8 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                    <span className="font-mono text-xs text-[#9EC40A]/80 shrink-0">
                      {program.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl sm:text-4xl text-white tracking-wide group-hover:text-[#9EC40A] transition-colors">
                        {program.title}
                      </h3>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-1">
                        {program.subtitle}
                      </div>
                    </div>
                  </div>

                  <span className="w-9 h-9 rounded-sm border border-white/15 flex items-center justify-center text-zinc-400 group-hover:border-[#9EC40A]/60 group-hover:text-[#9EC40A] transition-colors shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8 pl-9 sm:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <p className="lg:col-span-6 text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                      {program.description}
                    </p>

                    <div className="lg:col-span-4 space-y-2">
                      {program.features.map((feat) => (
                        <div
                          key={feat}
                          className="text-xs sm:text-sm text-zinc-400 flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9EC40A] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <button
                        type="button"
                        onClick={() => onSelectProgram?.(program.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9EC40A] hover:text-white transition-colors cursor-pointer"
                      >
                        Inquire
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

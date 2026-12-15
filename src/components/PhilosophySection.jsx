import { ArrowUpRight } from 'lucide-react';

const METRICS = [
  { index: '01', label: 'National Platform', value: 'All India Powerlifter 🇮🇳' },
  { index: '02', label: 'Physique Title', value: 'Mr. Trichy Champion' },
  { index: '03', label: 'Association Leadership', value: 'TDPA Secretary' },
  { index: '04', label: 'Daily Schedule', value: '05:30 – 22:00 · Mon–Sat' },
];

export default function PhilosophySection({ onBookClick }) {
  const scrollToCoach = () => {
    const el = document.querySelector('#coach');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="philosophy"
      className="bg-[#050506] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.26em] text-[#9EC40A] font-medium mb-5">
              Tiruchirappalli · Strength &amp; Powerlifting House
            </div>

            <h2 className="font-display text-5xl sm:text-7xl leading-[0.94] tracking-wide text-white uppercase">
              Forged In Iron.
              <br />
              <span className="text-zinc-400">Built On Science.</span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed font-light">
              DNA ProFitness strips away noise and gimmicks. Under the direct mentorship of{' '}
              <span className="text-zinc-100 font-normal">Zubair Ahammed</span>, every lifter trains with calibrated intent, structured progression, and genuine district-to-national accountability.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#9EC40A] text-black font-semibold text-xs uppercase tracking-[0.16em] hover:bg-[#b2da16] transition-colors cursor-pointer"
              >
                Book Free Assessment
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToCoach}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm border border-white/20 text-zinc-200 font-medium text-xs uppercase tracking-[0.16em] hover:border-[#9EC40A] hover:text-white transition-colors cursor-pointer"
              >
                Meet Head Coach
              </button>
            </div>
          </div>

          {/* Right Architectural Ledger */}
          <div className="lg:col-span-5 border-t border-white/10">
            {METRICS.map((item) => (
              <div
                key={item.index}
                className="flex items-baseline justify-between gap-4 py-5 border-b border-white/10"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-[#9EC40A]/80 shrink-0">
                    {item.index}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-zinc-500 truncate">
                    {item.label}
                  </span>
                </div>
                <span className="font-heading text-sm sm:text-base font-medium text-zinc-100 text-right shrink-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

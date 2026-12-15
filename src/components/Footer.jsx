import { GYM_INFO, COACH_INFO } from '../data/gymData';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-black border border-white/15 p-1 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/images/dna-logo-clean.png"
              alt="DNA ProFitness Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="font-display text-xl tracking-wider text-white">
              DNA <span className="text-[#9EC40A]">PROFITNESS</span>
            </div>
            <div className="text-xs text-zinc-500">
              {COACH_INFO.name} · All India Powerlifter 🇮🇳 · Mr. Trichy · TDPA Secretary
            </div>
          </div>
        </div>

        <div className="text-xs text-zinc-500 max-w-md md:text-right leading-relaxed">
          <div>{GYM_INFO.address}</div>
          <div className="mt-1 text-zinc-600">
            © {new Date().getFullYear()} DNA ProFitness Tiruchirappalli.
          </div>
        </div>
      </div>
    </footer>
  );
}

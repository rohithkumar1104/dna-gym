import { TESTIMONIALS } from '../data/gymData';

export default function TestimonialsSection() {
  return (
    <section className="bg-[#050506] py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-14">
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9EC40A]">
            Member Outcomes
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl text-white leading-none tracking-wide">
            TRICHY ATHLETES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {TESTIMONIALS.map((item) => (
            <div key={item.name} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-8">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
                “{item.quote}”
              </p>

              <div>
                <div className="font-heading text-sm font-semibold text-white">
                  {item.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-zinc-500 mt-1">
                  {item.tag}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

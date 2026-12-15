import { useState, useEffect } from 'react';
import { MapPin, Check, Copy, ExternalLink, ArrowUpRight } from 'lucide-react';
import { GYM_INFO, PROGRAMS } from '../data/gymData';

export default function ContactSection({ preselectedGoal }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: PROGRAMS[0].title,
    slot: 'Morning (05:30 – 10:00)',
  });

  useEffect(() => {
    if (preselectedGoal) {
      setFormData((prev) => ({ ...prev, goal: preselectedGoal }));
      setSubmitted(false);
    }
  }, [preselectedGoal]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GYM_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-black py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Address & Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9EC40A]">
                Visit The Studio
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl text-white leading-none tracking-wide">
                NANCHIKURICHI, TRICHY
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                Schedule an in-person tour, movement evaluation, and strength goal consultation with Coach Zubair Ahammed.
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9EC40A] shrink-0 mt-1" />
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Address
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base text-zinc-200 leading-relaxed">
                    {GYM_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-white/15 text-xs uppercase tracking-[0.14em] text-zinc-300 hover:border-[#9EC40A] hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#9EC40A]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Address
                    </>
                  )}
                </button>

                <a
                  href={GYM_INFO.mapQueryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-white/15 text-xs uppercase tracking-[0.14em] text-zinc-300 hover:border-[#9EC40A] hover:text-[#9EC40A] transition-colors"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Training Hours
              </div>
              {GYM_INFO.hours.map((slot) => (
                <div
                  key={slot.days}
                  className="flex items-center justify-between gap-4 py-2 border-b border-white/5 text-sm"
                >
                  <span className="text-zinc-300">{slot.days}</span>
                  <span className="font-mono text-xs text-zinc-400">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Minimalist Consultation Form */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#050506] p-7 sm:p-10">
              {submitted ? (
                <div className="py-12 space-y-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-[#9EC40A]">
                    Request Logged
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl text-white tracking-wide">
                    TRIAL SESSION RESERVED
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
                    Thank you, <span className="text-white">{formData.name}</span>. Your{' '}
                    <span className="text-white">{formData.goal}</span> request for{' '}
                    <span className="text-white">{formData.slot}</span> has been recorded. Our desk will reach out at{' '}
                    <span className="text-white font-mono">{formData.phone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center px-5 py-2.5 rounded-sm border border-white/20 text-xs uppercase tracking-[0.16em] text-zinc-200 hover:border-[#9EC40A] transition-colors cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9EC40A]">
                      Private Consultation
                    </span>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl text-white tracking-wide">
                      BOOK A TRIAL SESSION
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="member-name"
                        className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="member-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-sm bg-black border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#9EC40A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="member-phone"
                        className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="member-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-sm bg-black border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#9EC40A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="member-goal"
                        className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2"
                      >
                        Training Discipline
                      </label>
                      <select
                        id="member-goal"
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        className="w-full rounded-sm bg-black border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#9EC40A] transition-colors"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title} className="bg-zinc-950 text-white">
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="member-slot"
                        className="block text-[11px] uppercase tracking-[0.18em] text-zinc-400 mb-2"
                      >
                        Preferred Window
                      </label>
                      <select
                        id="member-slot"
                        value={formData.slot}
                        onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
                        className="w-full rounded-sm bg-black border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#9EC40A] transition-colors"
                      >
                        <option value="Morning (05:30 – 10:00)" className="bg-zinc-950 text-white">
                          Morning (05:30 – 10:00)
                        </option>
                        <option value="Midday (10:00 – 16:00)" className="bg-zinc-950 text-white">
                          Midday (10:00 – 16:00)
                        </option>
                        <option value="Evening (16:00 – 22:00)" className="bg-zinc-950 text-white">
                          Evening (16:00 – 22:00)
                        </option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-[#9EC40A] text-black font-semibold text-xs uppercase tracking-[0.18em] hover:bg-[#b2da16] transition-colors cursor-pointer"
                  >
                    Confirm Trial Request
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

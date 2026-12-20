import { GraduationCap, Calendar } from 'lucide-react';
import FadeIn from './FadeIn';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>05 / Academic Journey</span>
            <span>Foundations</span>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <FadeIn>
              <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-7xl">
                Educa
                <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                  tion
                </span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
                Academic progression in Computer Science and Engineering in Nagpur,
                Maharashtra.
              </p>
            </FadeIn>
          </div>

          {/* Vertical Timeline */}
          <div className="relative pl-7 sm:pl-10">
            {/* Vertical gradient line */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-violet-400 via-indigo-400/50 to-white/10 sm:left-3"
            />

            <div className="space-y-8">
              {EDUCATION.map((item, index) => (
                <FadeIn key={item.degree} delay={index * 0.1}>
                  <div className="relative rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-md transition-colors duration-300 hover:border-violet-400/35 hover:bg-white/[0.04] sm:p-7">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[34px] ${
                        index === 0
                          ? 'border-violet-300 bg-violet-500 shadow-[0_0_14px_rgba(139,92,246,0.8)]'
                          : 'border-white/30 bg-[#14151B]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-violet-200">
                        <Calendar className="h-3 w-3" />
                        {item.period}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#929AA5]">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 flex items-start gap-2.5 text-xl font-bold tracking-tight text-[#D7E2EA] sm:text-2xl">
                      <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-sky-400" />
                      <span>{item.degree}</span>
                    </h3>

                    <p className="mt-2 text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
                      {item.institution}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

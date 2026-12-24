import { GraduationCap, Calendar } from 'lucide-react';
import FadeIn from './FadeIn';
import { TiltCard } from './MotionPrimitives';
import { EDUCATION } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.08] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span>04 / Academic Timeline</span>
            <span>Education</span>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <FadeIn>
              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.6rem]">
                Educa
                <span className="bg-gradient-to-r from-violet-300 via-cyan-300 to-white bg-clip-text text-transparent">
                  tion.
                </span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-slate-300/80 sm:text-base">
                Computer Science and Engineering education timeline in Nagpur,
                Maharashtra, India.
              </p>
            </FadeIn>
          </div>

          <div className="relative pl-7 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-cyan-400 via-violet-400/60 to-white/10 sm:left-3"
            />

            <div className="space-y-6">
              {EDUCATION.map((item, index) => (
                <FadeIn key={item.degree} delay={index * 0.1}>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-8 z-20 flex h-4 w-4 items-center justify-center rounded-full border sm:-left-[34px] ${
                        index === 0
                          ? 'border-cyan-200 bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)]'
                          : 'border-violet-300/40 bg-[#121024]'
                      }`}
                    />

                    <TiltCard
                      maxTilt={4.5}
                      className="rounded-3xl border border-white/[0.1] bg-[#0D101E]/80 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/40 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200">
                          <Calendar className="h-3 w-3" />
                          {item.period}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
                          {item.stage}
                        </span>
                      </div>

                      <h3 className="mt-4 flex items-start gap-2.5 text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                        <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-violet-300" />
                        <span>{item.degree}</span>
                      </h3>

                      <p className="mt-2 text-sm font-light leading-relaxed text-slate-300/80 sm:text-base">
                        {item.institution}
                      </p>
                    </TiltCard>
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

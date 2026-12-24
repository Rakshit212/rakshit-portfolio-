import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MapPin, Sparkles, Cpu } from 'lucide-react';
import FadeIn from './FadeIn';
import { ScrollTextReveal } from './MotionPrimitives';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolio';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span>01 / Identity &amp; Vision</span>
            <span>About</span>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-10">
            <div>
              <FadeIn>
                <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.85rem]">
                  Beyond The{' '}
                  <span className="bg-gradient-to-r from-violet-300 via-cyan-300 to-white bg-clip-text text-transparent">
                    Code.
                  </span>
                </h2>
              </FadeIn>

              <FadeIn delay={0.12}>
                <motion.div
                  style={prefersReduced ? undefined : { y: parallaxY }}
                  className="mt-10 flex items-center gap-5 rounded-3xl border border-white/[0.1] bg-white/[0.03] p-4 pr-6 backdrop-blur-xl"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/35 bg-[#090812]">
                    <img
                      src={PERSONAL_INFO.portraitImage}
                      alt={`${PERSONAL_INFO.name} portrait`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-base font-bold uppercase tracking-[0.06em] text-[#F5F5F5]">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-cyan-300">
                      B.Tech CSE · 2023 – Present
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-300/80">
                      <MapPin className="h-3.5 w-3.5 text-violet-300" />
                      <span>{PERSONAL_INFO.location}</span>
                    </p>
                  </div>
                </motion.div>
              </FadeIn>
            </div>

            <FadeIn delay={0.2}>
              <div className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.08] to-cyan-500/[0.04] p-5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Internship Objective</span>
                </div>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#F5F5F5] sm:text-base">
                  Seeking an entry-level Software Developer, Data Science, or
                  AI/ML internship focused on practical, real-world solutions.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <ScrollTextReveal>
                <p className="text-2xl font-normal leading-[1.35] tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-[2rem]">
                  {ABOUT_CONTENT.lead}
                </p>
              </ScrollTextReveal>

              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <ScrollTextReveal key={idx} delay={0.08 * (idx + 1)}>
                  <p className="text-base font-light leading-relaxed text-slate-300/85 sm:text-lg">
                    {paragraph}
                  </p>
                </ScrollTextReveal>
              ))}
            </div>

            <FadeIn delay={0.24}>
              <div className="border-t border-white/[0.08] pt-8">
                <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Technology Highlights</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {ABOUT_CONTENT.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#F5F5F5] backdrop-blur-md transition-colors duration-200 hover:border-cyan-400/50 hover:bg-cyan-400/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

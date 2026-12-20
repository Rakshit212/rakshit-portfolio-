import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-violet-600/[0.12] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-1/3 h-[420px] w-[420px] rounded-full bg-sky-500/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          {/* Left Content Column */}
          <div className="order-2 flex flex-col items-start lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-violet-200 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                {PERSONAL_INFO.heroSubtitle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#929AA5]">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-kanit text-[clamp(3.35rem,9vw,7.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]"
            >
              <span className="block bg-gradient-to-b from-white via-[#D7E2EA] to-[#929AA5] bg-clip-text text-transparent">
                {PERSONAL_INFO.heroHeadingLine1}
              </span>
              <span className="mt-1 block bg-gradient-to-r from-[#D7E2EA] via-violet-300 to-sky-300 bg-clip-text text-transparent">
                {PERSONAL_INFO.heroHeadingLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#929AA5] sm:text-lg lg:text-xl"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_12px_36px_-10px_rgba(139,92,246,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-10px_rgba(56,189,248,0.6)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#D7E2EA] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Quick metadata bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 text-xs uppercase tracking-[0.16em] text-[#929AA5]"
            >
              <div>
                <span className="block text-[10px] text-[#929AA5]/70">Degree</span>
                <span className="mt-0.5 block font-medium text-[#D7E2EA]">
                  B.Tech CSE (2023 – Present)
                </span>
              </div>
              <div className="hidden h-7 w-px bg-white/[0.08] sm:block" />
              <div>
                <span className="block text-[10px] text-[#929AA5]/70">Focus</span>
                <span className="mt-0.5 block font-medium text-[#D7E2EA]">
                  Python · AI/ML · Data Science
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <motion.div
              style={{ y: imageY }}
              className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[420px]"
            >
              {/* Subtle gradient glow behind photograph */}
              <motion.div
                style={{ scale: glowScale }}
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2.6rem] bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-sky-400/30 blur-2xl"
              />

              {/* Glassmorphic frame */}
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/[0.14] bg-white/[0.03] p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-[#14151B]">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`}
                    className="h-full w-full object-cover object-[50%_24%]"
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/75 via-transparent to-transparent"
                  />

                  {/* Subtle identity caption on portrait */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/[0.12] bg-[#0C0C0C]/70 px-4 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                        {PERSONAL_INFO.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#929AA5]">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <div
        aria-hidden="true"
        className="mt-16 border-y border-white/[0.07] bg-white/[0.015] py-4 overflow-hidden"
      >
        <div className="ticker-track text-sm font-semibold uppercase tracking-[0.22em] text-[#929AA5] sm:text-base">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Python Development</span>
              <span className="text-violet-400">✦</span>
              <span>Machine Learning</span>
              <span className="text-sky-400">✦</span>
              <span>Data Science</span>
              <span className="text-violet-400">✦</span>
              <span>Generative AI &amp; RAG</span>
              <span className="text-sky-400">✦</span>
              <span>Federated Learning</span>
              <span className="text-violet-400">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

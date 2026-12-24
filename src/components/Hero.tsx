import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileDown, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { CharacterReveal, MagneticButton } from './MotionPrimitives';

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Subtle animated ambient studio lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.16, 0.24, 0.16],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 left-[12%] h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[150px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: [1, 1.1, 1],
                opacity: [0.12, 0.18, 0.12],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="pointer-events-none absolute right-[4%] top-[20%] h-[460px] w-[460px] rounded-full bg-sky-500/15 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="studio-grid pointer-events-none absolute inset-0 opacity-45"
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 lg:px-14 lg:py-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
          {/* Left Content Column */}
          <div className="order-2 flex flex-col items-start lg:order-1">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F5]">
                {PERSONAL_INFO.availability}
              </span>
            </motion.div>

            {/* Name & Role Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="text-lg font-extrabold uppercase tracking-[0.12em] text-[#F5F5F5] sm:text-xl">
                {PERSONAL_INFO.heroGreeting}
              </span>
              <span className="hidden h-4 w-px bg-white/20 sm:inline-block" />
              <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-[#F5F5F5] bg-clip-text text-xs font-semibold uppercase tracking-[0.2em] text-transparent sm:text-sm">
                {PERSONAL_INFO.heroSubtitle}
              </span>
            </motion.div>

            {/* Character-by-character Display Heading */}
            <CharacterReveal
              text={PERSONAL_INFO.heroHeading}
              delay={0.14}
              stagger={0.016}
              highlightWords={['INTELLIGENT', 'EXPERIENCES']}
              highlightClassName="bg-gradient-to-r from-violet-300 via-sky-300 to-[#F5F5F5] bg-clip-text text-transparent"
              className="font-kanit text-[clamp(2.85rem,6.4vw,6.15rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5]"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#A0A0A0] sm:text-lg lg:text-xl"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Magnetic CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.58,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_40px_-10px_rgba(139,92,246,0.65)] transition-shadow duration-300 hover:shadow-[0_18px_46px_-8px_rgba(56,189,248,0.6)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/[0.15] bg-white/[0.03] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] backdrop-blur-md transition-colors duration-300 hover:border-violet-400/50 hover:bg-white/[0.07]"
              >
                <FileDown className="h-4 w-4 text-violet-300 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -9, 0] }}
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[410px]"
            >
              {/* Purple / Blue Ambient Studio Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-sky-400/30 opacity-85 blur-3xl"
              />

              {/* Rounded Rectangular Studio Portrait Container */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.14] bg-[#111116] p-2 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.55rem] bg-[#0D0E13]">
                  <img
                    src={PERSONAL_INFO.portraitImage}
                    alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.heroSubtitle}`}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle edge vignette to melt into dark studio canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/65 via-transparent to-transparent"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue + Editorial Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A0A0A0] sm:px-8 lg:px-14">
        <span>{PERSONAL_INFO.location}</span>
        <a
          href="#about"
          className="group inline-flex items-center gap-2 text-[#F5F5F5] transition-colors hover:text-violet-300"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}

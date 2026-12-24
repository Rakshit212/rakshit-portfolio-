import { useRef, type MouseEvent as ReactMouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, FileDown, ArrowDown, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { CharacterReveal, MagneticButton } from './MotionPrimitives';

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);

  const smoothRotateX = useSpring(tiltX, { stiffness: 160, damping: 22 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 160, damping: 22 });
  const smoothOffsetX = useSpring(parallaxX, { stiffness: 160, damping: 24 });
  const smoothOffsetY = useSpring(parallaxY, { stiffness: 160, damping: 24 });

  const handleStageMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 14);
    tiltY.set(nx * 14);
    parallaxX.set(nx * 18);
    parallaxY.set(ny * 18);
  };

  const handleStageLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    parallaxX.set(0);
    parallaxY.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-6 sm:px-8 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Left Side: Typography, Role & Magnetic CTAs */}
          <div className="order-2 flex flex-col items-start lg:order-1">
            {/* Availability Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-[#120E24]/70 px-4 py-2 backdrop-blur-xl"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F5]">
                {PERSONAL_INFO.availability}
              </span>
            </motion.div>

            {/* Massive Animated Name Heading */}
            <CharacterReveal
              text={PERSONAL_INFO.heroMainHeading}
              delay={0.08}
              stagger={0.022}
              highlightWords={['RAKSHIT']}
              highlightClassName="bg-gradient-to-r from-violet-300 via-cyan-300 to-white bg-clip-text text-transparent"
              className="font-kanit text-[clamp(3.1rem,7.2vw,6.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-[#F5F5F5]"
            />

            {/* Secondary Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-2xl text-xl font-bold uppercase leading-[1.08] tracking-tight text-slate-100 sm:text-3xl lg:text-[2.15rem]"
            >
              {PERSONAL_INFO.heroSecondaryHeading}
            </motion.h2>

            {/* Professional Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              <span>{PERSONAL_INFO.heroSubtitle}</span>
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.46,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-base font-light leading-relaxed text-slate-300/85 sm:text-lg"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Two Interactive Magnetic Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                className="group inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_45px_-8px_rgba(34,211,238,0.5)] transition-shadow duration-300 hover:shadow-[0_18px_52px_-6px_rgba(139,92,246,0.7)]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="group inline-flex min-h-[54px] items-center gap-2.5 rounded-full border border-white/[0.16] bg-white/[0.04] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/55 hover:bg-white/[0.09]"
              >
                <FileDown className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>DOWNLOAD RESUME</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Side: Interactive 3D Floating Portrait Stage */}
          <motion.div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="perspective-1000 order-1 relative flex items-center justify-center py-6 lg:order-2"
          >
            {/* Glowing Animated Circular Orbital Rings Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="animate-orbit-slow relative h-[320px] w-[320px] rounded-full border border-violet-400/30 shadow-[0_0_80px_-10px_rgba(139,92,246,0.45)] sm:h-[420px] sm:w-[420px]">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_#22d3ee]" />
                <span className="absolute bottom-6 right-8 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_14px_#a78bfa]" />
              </div>

              <div className="animate-orbit-reverse absolute h-[260px] w-[260px] rounded-full border border-dashed border-cyan-400/25 sm:h-[345px] sm:w-[345px]">
                <span className="absolute left-3 top-1/3 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
              </div>

              {/* Volumetric Rim Aura */}
              <div className="absolute h-[290px] w-[290px] rounded-full bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-cyan-400/35 blur-3xl sm:h-[380px] sm:w-[380px]" />
            </div>

            {/* Mouse-Responsive 3D Floating Portrait Frame */}
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: smoothRotateX,
                      rotateY: smoothRotateY,
                      x: smoothOffsetX,
                      y: smoothOffsetY,
                    }
              }
              className="preserve-3d relative w-full max-w-[295px] sm:max-w-[355px] lg:max-w-[395px]"
            >
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative rounded-[2.2rem] border border-white/[0.16] bg-gradient-to-b from-white/[0.1] to-white/[0.02] p-2 shadow-[0_36px_100px_-20px_rgba(0,0,0,0.92)] backdrop-blur-xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] bg-[#0B0A14]">
                  <img
                    src={PERSONAL_INFO.portraitImage}
                    alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.heroSubtitle}`}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090812]/65 via-transparent to-cyan-400/[0.04]"
                  />
                </div>

                {/* Floating 3D Glass Badges around the frame */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.4,
                  }}
                  style={{ transform: 'translateZ(36px)' }}
                  className="absolute -left-5 top-10 hidden rounded-2xl border border-cyan-400/30 bg-[#0D1022]/85 px-3.5 py-2 shadow-xl backdrop-blur-xl sm:block"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    Python · AI/ML
                  </p>
                </motion.div>

                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.9,
                  }}
                  style={{ transform: 'translateZ(42px)' }}
                  className="absolute -right-4 bottom-12 hidden rounded-2xl border border-violet-400/35 bg-[#120D28]/85 px-3.5 py-2 shadow-xl backdrop-blur-xl sm:block"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-violet-200">
                    {PERSONAL_INFO.location}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400 sm:px-8 lg:px-14">
        <span>{PERSONAL_INFO.location}</span>
        <a
          href="#about"
          className="group inline-flex items-center gap-2 text-[#F5F5F5] transition-colors hover:text-cyan-300"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-cyan-300" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}

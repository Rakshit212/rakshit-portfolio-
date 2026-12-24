import { motion, useReducedMotion } from 'framer-motion';
import { SECTION_THEMES, type SectionId } from '../data/portfolio';

interface BackgroundAtmosphereProps {
  activeSection: SectionId;
}

export default function BackgroundAtmosphere({
  activeSection,
}: BackgroundAtmosphereProps) {
  const theme = SECTION_THEMES[activeSection];
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden transition-colors duration-1000"
      style={{
        background: `radial-gradient(ellipse 85% 65% at 20% 18%, ${theme.bgVia}, transparent 70%), radial-gradient(ellipse 80% 70% at 85% 80%, ${theme.bgTo}, transparent 72%), linear-gradient(160deg, ${theme.bgFrom} 0%, #090812 55%, ${theme.bgTo} 100%)`,
      }}
    >
      {/* Dynamic primary volumetric glow */}
      <motion.div
        animate={{
          backgroundColor: theme.lightPrimary,
          x: prefersReduced ? 0 : [-20, 25, -20],
          y: prefersReduced ? 0 : [-15, 20, -15],
        }}
        transition={{
          backgroundColor: { duration: 1.2, ease: 'easeInOut' },
          x: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 13, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -left-32 top-[8%] h-[460px] w-[460px] rounded-full opacity-[0.16] blur-[150px]"
      />

      {/* Dynamic secondary volumetric glow */}
      <motion.div
        animate={{
          backgroundColor: theme.lightSecondary,
          x: prefersReduced ? 0 : [25, -25, 25],
          y: prefersReduced ? 0 : [20, -15, 20],
        }}
        transition={{
          backgroundColor: { duration: 1.2, ease: 'easeInOut' },
          x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute -right-28 bottom-[10%] h-[480px] w-[480px] rounded-full opacity-[0.14] blur-[160px]"
      />

      {/* Subtle perspective grid */}
      <div className="cyber-grid absolute inset-0 opacity-45" />
    </div>
  );
}

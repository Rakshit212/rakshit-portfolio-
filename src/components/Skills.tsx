import { motion, useReducedMotion } from 'framer-motion';
import {
  Terminal,
  Layout,
  Boxes,
  Database,
  Wrench,
  BrainCircuit,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FadeIn from './FadeIn';
import { TiltCard } from './MotionPrimitives';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  PROGRAMMING: Terminal,
  FRONTEND: Layout,
  LIBRARIES: Boxes,
  DATABASE: Database,
  TOOLS: Wrench,
  'CORE CONCEPTS': BrainCircuit,
};

export default function Skills() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.08] py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span>02 / Technical Matrix</span>
            <span>Skills</span>
          </div>
        </FadeIn>

        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.85rem]">
              My Digital{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">
                Toolkit.
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-slate-300/80 sm:text-base">
              Core languages, frontend frameworks, data science libraries,
              databases, and tools powering my projects.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.title] ?? Terminal;
            return (
              <FadeIn key={category.title} delay={index * 0.06}>
                <TiltCard
                  maxTilt={8}
                  className="group h-full rounded-3xl border border-white/[0.1] bg-[#0D101B]/75 p-7 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/45 hover:shadow-[0_20px_60px_-20px_rgba(34,211,238,0.3)]"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <motion.div
                          animate={
                            prefersReduced
                              ? undefined
                              : { y: [0, -4, 0] }
                          }
                          transition={{
                            duration: 3.8 + index * 0.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-violet-500/15 text-cyan-300 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]"
                        >
                          <Icon className="h-5 w-5" />
                        </motion.div>
                        <span className="text-xs font-semibold tracking-[0.2em] text-slate-500">
                          {category.code}
                        </span>
                      </div>

                      <h3 className="mt-7 text-xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs tracking-[0.06em] text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors duration-200 group-hover:border-cyan-400/35 group-hover:bg-cyan-400/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

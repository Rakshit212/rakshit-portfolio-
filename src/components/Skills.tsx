import { motion } from 'framer-motion';
import {
  Terminal,
  Layout,
  LineChart,
  Database,
  Wrench,
  Cpu,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FadeIn from './FadeIn';
import { TiltCard } from './MotionPrimitives';
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  PROGRAMMING: Terminal,
  FRONTEND: Layout,
  'DATA SCIENCE': LineChart,
  DATABASE: Database,
  TOOLS: Wrench,
  'CORE CONCEPTS': Cpu,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.07] bg-[#0C0C10] py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-violet-600/[0.08] blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
            <span>02 / Technical Stack</span>
            <span>Skills &amp; Tooling</span>
          </div>
        </FadeIn>

        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.75rem]">
              Technical{' '}
              <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-[#F5F5F5] bg-clip-text text-transparent">
                Capabilities.
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#A0A0A0] sm:text-base">
              A focused toolkit across programming, data science libraries,
              databases, and software engineering workflows.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.title] ?? Terminal;
            return (
              <FadeIn key={category.title} delay={index * 0.06}>
                <TiltCard className="h-full rounded-3xl border border-white/[0.08] bg-[#111116]/90 p-7 transition-colors duration-300 hover:border-violet-400/40">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.08 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-sky-500/10 text-violet-300"
                        >
                          <Icon className="h-5 w-5" />
                        </motion.div>
                        <span className="text-xs font-semibold tracking-[0.2em] text-[#A0A0A0]/60">
                          {category.code}
                        </span>
                      </div>

                      <h3 className="mt-7 text-xl font-bold uppercase tracking-tight text-[#F5F5F5]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs tracking-[0.06em] text-[#A0A0A0]">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                      {category.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.1] bg-[#090909] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors duration-200 hover:border-violet-400/45 hover:text-violet-200"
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

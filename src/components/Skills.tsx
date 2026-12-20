import { motion } from 'framer-motion';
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
import { SKILL_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Programming: Terminal,
  Frontend: Layout,
  'Libraries & Frameworks': Boxes,
  Database: Database,
  Tools: Wrench,
  'Core Concepts': BrainCircuit,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.07] bg-[#0F1014] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-violet-600/[0.08] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>02 / Technical Arsenal</span>
            <span>Languages · Frameworks · Concepts</span>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-7xl">
              Tech{' '}
              <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                Stack
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
              Technologies, libraries, tools, and foundational concepts I use to build
              software, data workflows, and machine learning applications.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.title] ?? Terminal;
            return (
              <FadeIn key={category.title} delay={index * 0.06}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-md transition-colors duration-300 hover:border-violet-400/40 hover:bg-white/[0.045] sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-sky-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#929AA5]/70">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#929AA5]">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.1] bg-[#0C0C0C]/70 px-3.5 py-1.5 text-xs font-medium text-[#D7E2EA] transition-colors duration-200 group-hover:border-violet-400/30 group-hover:text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

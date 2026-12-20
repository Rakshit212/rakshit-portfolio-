import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  BarChart3,
  Sparkles,
  MonitorSmartphone,
  ArrowUpRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import FadeIn from './FadeIn';
import { SERVICES } from '../data/portfolio';

const SERVICE_ICONS: LucideIcon[] = [
  Code2,
  Brain,
  BarChart3,
  Sparkles,
  MonitorSmartphone,
];

export default function Services() {
  return (
    <section className="relative border-t border-white/[0.07] py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>03 / Areas of Practice</span>
            <span>Capabilities</span>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-7xl">
              What I{' '}
              <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                Do
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
              Focused engineering areas where I apply Python, data analytics, machine
              learning, and modern frontend development.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            const isWide = index === 3 || index === 4;
            return (
              <FadeIn
                key={service.number}
                delay={index * 0.07}
                className={isWide ? 'lg:col-span-1' : ''}
              >
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.045]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-kanit text-3xl font-black tracking-tight text-white/25 transition-colors group-hover:text-violet-300">
                        {service.number}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-sky-300 transition-colors group-hover:border-violet-400/35 group-hover:text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-7 text-xl font-bold uppercase tracking-tight text-[#D7E2EA] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-4 text-[11px] uppercase tracking-[0.15em] text-[#929AA5]">
                    <span>{service.focus}</span>
                    <ArrowUpRight className="h-4 w-4 text-violet-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

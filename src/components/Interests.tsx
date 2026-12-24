import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';
import { PROFESSIONAL_INTERESTS } from '../data/portfolio';

export default function Interests() {
  return (
    <section
      id="interests"
      className="relative border-t border-white/[0.07] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
            <span>03 / Professional Interests</span>
            <span>Engineering Focus</span>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <FadeIn>
              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.5rem]">
                Areas Of{' '}
                <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-[#F5F5F5] bg-clip-text text-transparent">
                  Interest.
                </span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#A0A0A0] sm:text-base">
                Core domains from my resume where I actively build projects,
                explore algorithms, and sharpen software engineering skills.
              </p>
            </FadeIn>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PROFESSIONAL_INTERESTS.map((item, idx) => (
              <FadeIn key={item.number} delay={idx * 0.07}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group grid grid-cols-[52px_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[72px_220px_1fr_auto] sm:items-center sm:gap-6"
                >
                  <span className="font-kanit text-2xl font-black text-white/25 transition-colors group-hover:text-violet-300 sm:text-3xl">
                    {item.number}
                  </span>

                  <h3 className="text-lg font-bold uppercase tracking-tight text-[#F5F5F5] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="col-span-2 text-sm font-light leading-relaxed text-[#A0A0A0] sm:col-span-1">
                    {item.description}
                  </p>

                  <ArrowUpRight className="hidden h-5 w-5 text-white/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300 sm:block" />
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

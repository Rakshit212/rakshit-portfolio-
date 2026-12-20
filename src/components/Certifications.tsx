import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.07] bg-[#0F1014] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>06 / Credentials</span>
            <span>Verified Learning</span>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl">
              Certifi
              <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                cations
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
              Completed courses and technical certifications supporting Python,
              Data Science, and Generative AI foundations.
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <FadeIn key={cert.title} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                className="group flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-md transition-colors duration-300 hover:border-violet-400/40 hover:bg-white/[0.045] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-sky-400/80" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#D7E2EA] sm:text-2xl">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-300">
                    {cert.issuer}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/[0.07] pt-4 text-sm font-light text-[#929AA5]">
                  {cert.focus}
                </p>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

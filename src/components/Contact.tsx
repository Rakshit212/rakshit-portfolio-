import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';
import FadeIn from './FadeIn';
import { MagneticButton, CharacterReveal } from './MotionPrimitives';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] py-28 sm:py-36"
    >
      {/* Futuristic closing atmosphere */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.16, 0.28, 0.16] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/35 via-indigo-500/20 to-cyan-400/30 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span>06 / Initiate Connection</span>
            <span>Contact</span>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-16">
          <div>
            <CharacterReveal
              as="h2"
              text="LET'S CREATE THE FUTURE."
              highlightWords={['THE', 'FUTURE']}
              highlightClassName="bg-gradient-to-r from-violet-300 via-cyan-300 to-white bg-clip-text text-transparent"
              className="font-kanit text-[clamp(2.85rem,6.4vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5]"
            />

            <FadeIn delay={0.14}>
              <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-slate-300/85 sm:text-xl">
                Open to Software Developer, Python, Data Science, and AI/ML
                internships and meaningful collaborations.
              </p>
            </FadeIn>

            {/* Glowing 3D Contact Button */}
            <FadeIn delay={0.22}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <div className="relative inline-block">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 opacity-60 blur-lg"
                  />
                  <MagneticButton
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="group relative inline-flex min-h-[56px] items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_44px_-8px_rgba(34,211,238,0.6)] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Connect Via Email</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticButton>
                </div>

                <MagneticButton
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[56px] items-center gap-2.5 rounded-full border border-white/[0.16] bg-white/[0.04] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F5F5] backdrop-blur-xl transition-colors hover:border-cyan-400/50 hover:bg-white/[0.09]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-300" />
                      <span>Copy Email</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </FadeIn>
          </div>

          {/* Direct Channels Card */}
          <FadeIn delay={0.18}>
            <div className="rounded-3xl border border-white/[0.12] bg-[#0B0D1C]/80 p-6 backdrop-blur-2xl sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Direct Channels
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/45"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-[#F5F5F5]">
                        {PERSONAL_INFO.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </a>

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/45"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-400">
                        Phone
                      </span>
                      <span className="block text-sm font-medium text-[#F5F5F5]">
                        {PERSONAL_INFO.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </a>

                <div className="grid grid-cols-2 gap-3.5 pt-1">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/45"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-cyan-300" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
                        LinkedIn
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/45"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-violet-300" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                <span>{PERSONAL_INFO.fullLocation}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

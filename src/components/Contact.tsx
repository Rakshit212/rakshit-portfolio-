import { useState } from 'react';
import { motion } from 'framer-motion';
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
import { PERSONAL_INFO } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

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
      className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[580px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-600/[0.14] to-sky-500/[0.1] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>07 / Get In Touch</span>
            <span>Open To Opportunities</span>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
          <div>
            <FadeIn>
              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-8xl">
                Let&apos;s Build{' '}
                <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
                  Something Great.
                </span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#929AA5] sm:text-xl">
                Have an opportunity, project idea or collaboration in mind? I&apos;d
                love to connect.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_14px_40px_-10px_rgba(139,92,246,0.7)] transition-shadow hover:shadow-[0_18px_46px_-8px_rgba(56,189,248,0.65)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#D7E2EA] backdrop-blur-md transition-colors hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-violet-300" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Right Contact Card */}
          <FadeIn delay={0.18}>
            <div className="rounded-3xl border border-white/[0.1] bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                Direct Channels
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0C]/70 p-4 transition-colors hover:border-violet-400/40"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-[#929AA5]">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-[#D7E2EA] group-hover:text-white">
                        {PERSONAL_INFO.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#929AA5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
                </a>

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0C]/70 p-4 transition-colors hover:border-violet-400/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-[#929AA5]">
                        Phone
                      </span>
                      <span className="block text-sm font-medium text-[#D7E2EA] group-hover:text-white">
                        {PERSONAL_INFO.phone}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#929AA5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0C]/70 p-4 transition-colors hover:border-violet-400/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-sky-300" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7E2EA] group-hover:text-white">
                        LinkedIn
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#929AA5] group-hover:text-white" />
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0C0C0C]/70 p-4 transition-colors hover:border-violet-400/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-violet-300" />
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D7E2EA] group-hover:text-white">
                        GitHub
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#929AA5] group-hover:text-white" />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs text-[#929AA5]">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                <span>{PERSONAL_INFO.fullLocation}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0C] py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row lg:px-12">
        <div className="text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7E2EA]">
            DESIGNED &amp; DEVELOPED BY RAKSHIT PESHNE
          </p>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#929AA5]">
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#D7E2EA] transition-all hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#D7E2EA] transition-all hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#D7E2EA] transition-all hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7E2EA] transition-all hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-violet-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}

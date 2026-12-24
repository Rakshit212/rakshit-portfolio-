import { Github, Linkedin, Mail, FileDown, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07060E]/85 py-12 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row lg:px-14">
        <div className="text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
            DESIGNED &amp; DEVELOPED BY RAKSHIT PESHNE
          </p>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-slate-400">
            &copy; {year} {PERSONAL_INFO.name} · {PERSONAL_INFO.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download={PERSONAL_INFO.resumeFileName}
            aria-label="Download Resume"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-violet-500/15"
          >
            <FileDown className="h-3.5 w-3.5 text-cyan-300" />
            <span>Resume</span>
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-violet-500/15"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-violet-500/15"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-violet-500/15"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.05] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-white/[0.09]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}

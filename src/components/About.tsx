import { MapPin, ShieldCheck, Sparkles, Cpu, Code2 } from 'lucide-react';
import FadeIn from './FadeIn';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolio';

const HIGHLIGHT_ICONS = [ShieldCheck, Sparkles, Cpu, Code2];

export default function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.07] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>01 / Introduction</span>
            <span>Developer Profile</span>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Column: Heading & Thumbnail */}
          <div>
            <FadeIn>
              <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-7xl">
                About{' '}
                <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                  Me
                </span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.03] p-3.5 pr-6 backdrop-blur-md">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-violet-400/35">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} thumbnail`}
                    loading="lazy"
                    className="h-full w-full object-cover object-[52%_20%]"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#D7E2EA]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#929AA5]">
                    {PERSONAL_INFO.title}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-sky-300">
                    <MapPin className="h-3.5 w-3.5" />
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.18}>
              <div className="mt-6 rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.08] to-sky-500/[0.04] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                  Career Objective
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D7E2EA]">
                  {PERSONAL_INFO.careerObjective}
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <div className="flex flex-col justify-between gap-8">
            <div className="space-y-5">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <FadeIn key={index} delay={0.08 * (index + 1)}>
                  <p
                    className={
                      index === 0
                        ? 'text-xl font-normal leading-relaxed text-[#D7E2EA] sm:text-2xl'
                        : 'text-base font-light leading-relaxed text-[#929AA5] sm:text-lg'
                    }
                  >
                    {paragraph}
                  </p>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.28}>
              <div>
                <p className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#929AA5]">
                  Technical Interest Highlights
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {ABOUT_CONTENT.highlights.map((highlight, idx) => {
                    const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                    return (
                      <div
                        key={highlight}
                        className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 transition-all duration-300 hover:border-violet-400/35 hover:bg-white/[0.05]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300 transition-colors group-hover:bg-violet-500/25">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium text-[#D7E2EA]">
                          {highlight}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Award, CheckCircle2 } from 'lucide-react';
import FadeIn from './FadeIn';
import { TiltCard } from './MotionPrimitives';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative border-t border-white/[0.07] bg-[#0C0C10] py-28 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
            <span>06 / Credentials</span>
            <span>Certifications</span>
          </div>
        </FadeIn>

        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-4xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.5rem]">
              Certifi
              <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-[#F5F5F5] bg-clip-text text-transparent">
                cations.
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#A0A0A0] sm:text-base">
              Verified certifications in Data Science, Generative AI, and Python
              programming.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <FadeIn key={cert.title} delay={index * 0.08}>
              <TiltCard className="h-full rounded-3xl border border-white/[0.08] bg-[#111116]/90 p-7 transition-colors duration-300 hover:border-violet-400/40">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                        <Award className="h-5 w-5" />
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-sky-400/80" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                      {cert.issuer}
                    </p>
                  </div>

                  <p className="mt-7 border-t border-white/[0.07] pt-4 text-sm font-light text-[#A0A0A0]">
                    {cert.domain}
                  </p>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

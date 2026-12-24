import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { Github, ArrowUpRight, ExternalLink, X, Maximize2 } from 'lucide-react';
import FadeIn from './FadeIn';
import { MagneticButton, TiltCard } from './MotionPrimitives';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onInspect: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  total,
  onInspect,
}: StickyProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0.35, 1], [1, targetScale]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className="lg:sticky"
      style={{ top: `${92 + index * 24}px` }}
    >
      <motion.div
        style={prefersReduced ? undefined : { scale }}
        className="origin-top"
      >
        <TiltCard
          maxTilt={3.5}
          className="group rounded-[2rem] border border-white/[0.12] bg-[#0B0E1D]/85 p-6 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-colors duration-300 hover:border-cyan-400/45 sm:p-8 lg:p-10"
        >
          <article className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text font-kanit text-4xl font-black tracking-tight text-transparent sm:text-5xl">
                    {project.number}
                  </span>
                  <span className="h-5 w-px bg-white/[0.16]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300/80">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold uppercase leading-[1.05] tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
                  {project.name}
                </h3>

                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-cyan-300 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-sm font-light leading-relaxed text-slate-300/85 sm:text-base">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 border-l border-cyan-400/35 pl-4">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-xs font-light leading-relaxed text-slate-300/80 sm:text-sm"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-white/[0.09] pt-6">
                <MagneticButton
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_30px_-8px_rgba(34,211,238,0.5)] transition-shadow hover:shadow-[0_14px_36px_-6px_rgba(139,92,246,0.65)]"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>

                {project.demoUrl && (
                  <MagneticButton
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08]"
                  >
                    <ExternalLink className="h-4 w-4 text-cyan-300" />
                    <span>Live Demo</span>
                  </MagneticButton>
                )}
              </div>
            </div>

            {/* Right Visual Column with Parallax */}
            <button
              type="button"
              onClick={() => onInspect(project)}
              data-cursor="view"
              aria-label={`Inspect ${project.name} architecture preview`}
              className="relative block w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#080915] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <motion.img
                  style={prefersReduced ? undefined : { y: imageY, scale: 1.07 }}
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.1]"
                />
              </div>

              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-[#080915]/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F5F5] backdrop-blur-md">
                <Maximize2 className="h-3 w-3 text-cyan-300" />
                <span>Inspect</span>
              </span>
            </button>
          </article>
        </TiltCard>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.08] py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
            <span>03 / Engineering Showcase</span>
            <span>Projects</span>
          </div>
        </FadeIn>

        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#F5F5F5] sm:text-6xl lg:text-[4.85rem]">
              Selected{' '}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                Work.
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-slate-300/80 sm:text-base">
              Real-world AI, Federated Learning, Retrieval-Augmented Generation,
              and Machine Learning platforms from my resume.
            </p>
          </FadeIn>
        </div>

        <div className="mt-16 space-y-10 lg:space-y-16 lg:pb-12">
          {PROJECTS.map((project, index) => (
            <StickyProjectCard
              key={project.number}
              project={project}
              index={index}
              total={PROJECTS.length}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/[0.15] bg-[#0B0E1D] p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    {selectedProject.number} · {selectedProject.category}
                  </span>
                  <h3
                    id="project-lightbox-title"
                    className="mt-1 text-xl font-bold uppercase text-[#F5F5F5] sm:text-2xl"
                  >
                    {selectedProject.name} — {selectedProject.subtitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-[#F5F5F5] transition-colors hover:border-cyan-400/50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080915]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-xl text-sm font-light text-slate-300">
                  {selectedProject.description}
                </p>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Eye, X, ArrowUpRight } from 'lucide-react';
import FadeIn from './FadeIn';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.07] bg-[#0F1014] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-sky-500/[0.07] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <FadeIn>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
            <span>04 / Selected Work</span>
            <span>AI · ML · Privacy Engineering</span>
          </div>
        </FadeIn>

        <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeIn>
            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#D7E2EA] sm:text-6xl lg:text-7xl">
              Featured{' '}
              <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-md text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
              Real-world engineering projects spanning privacy-preserving healthcare
              AI, Retrieval-Augmented Generation, and interactive machine learning.
            </p>
          </FadeIn>
        </div>

        <div className="mt-14 space-y-8">
          {PROJECTS.map((project, index) => (
            <FadeIn key={project.number} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="group overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#13151B]/90 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-violet-400/40 sm:p-8 lg:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                  {/* Left: Project Copy */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-kanit text-3xl font-black tracking-tight text-violet-400 sm:text-4xl">
                          {project.number}
                        </span>
                        <span className="h-4 w-px bg-white/[0.14]" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#929AA5]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-bold uppercase leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {project.name}
                      </h3>

                      {project.fullTitle !== project.name && (
                        <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-sky-300/90 sm:text-sm">
                          {project.fullTitle}
                        </p>
                      )}

                      <p className="mt-5 text-sm font-light leading-relaxed text-[#929AA5] sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#D7E2EA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5 border-t border-white/[0.08] pt-6">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0C0C0C] transition-all duration-200 hover:bg-violet-200"
                      >
                        <Github className="h-4 w-4" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D7E2EA] transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                      >
                        <Eye className="h-4 w-4 text-violet-300" />
                        <span>{project.demoLabel ?? 'Preview'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Project Visual Preview */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0C10]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/[0.14] bg-[#12131A] p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
                    Project {selectedProject.number} · {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-xl font-bold uppercase text-white sm:text-2xl"
                  >
                    {selectedProject.fullTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#D7E2EA] transition-colors hover:border-violet-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0C10]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm font-light leading-relaxed text-[#929AA5]">
                {selectedProject.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#929AA5]">
                  Live deployment link: Available via GitHub profile
                </span>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>Open GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO, type SectionId } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

interface NavbarProps {
  activeSection: SectionId;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10"
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-[1440px] items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-7 ${
            isScrolled
              ? 'border border-white/[0.14] bg-[#0B0A18]/75 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Logo: RP. */}
          <a
            href="#home"
            className="group inline-flex items-center text-2xl font-black tracking-tight text-[#F5F5F5]"
          >
            <span>RP</span>
            <span className="bg-gradient-to-tr from-violet-400 to-cyan-400 bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 backdrop-blur-xl lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/75 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-capsule"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/35 bg-gradient-to-r from-violet-500/25 to-cyan-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.55)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-violet-500/15"
              >
                <FileDown className="h-3.5 w-3.5 text-cyan-300" />
                <span>Resume</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-cyan-400/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-40 bg-[#090814]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <div className="flex flex-col">
                <span className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300/80">
                  Navigation
                </span>
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.32 }}
                      className={`flex items-center justify-between border-b border-white/[0.08] py-4 text-3xl font-bold uppercase tracking-tight transition-colors ${
                        isActive ? 'text-cyan-300' : 'text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-normal tracking-[0.2em] text-slate-400">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="space-y-4 border-t border-white/[0.08] pt-6">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
                <p className="text-center text-xs tracking-[0.14em] text-slate-400">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

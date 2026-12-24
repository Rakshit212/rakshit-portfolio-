import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileDown } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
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
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/[0.08] bg-[#090909]/80 py-3.5 backdrop-blur-2xl'
            : 'bg-transparent py-5'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14"
        >
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 text-lg font-black uppercase tracking-[0.06em] text-[#F5F5F5] sm:text-xl"
          >
            <span className="transition-colors duration-200 group-hover:text-white">
              {PERSONAL_INFO.brand}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gradient-to-tr from-violet-400 to-sky-400 transition-transform duration-300 group-hover:scale-125"
            />
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1.5 backdrop-blur-md md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F5F5]'
                      : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-violet-400/35 bg-gradient-to-r from-violet-500/20 to-sky-500/15"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors duration-200 hover:border-violet-400/50 hover:bg-violet-500/15"
              >
                <FileDown className="h-3.5 w-3.5 text-violet-300" />
                <span>Resume</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#F5F5F5] transition-colors hover:border-violet-400/50 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#090909]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <div className="flex flex-col">
                <span className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
                  Menu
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
                      transition={{ delay: 0.05 * idx, duration: 0.35 }}
                      className={`flex items-center justify-between border-b border-white/[0.08] py-5 text-3xl font-bold uppercase tracking-tight transition-colors ${
                        isActive ? 'text-violet-300' : 'text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-normal tracking-[0.2em] text-[#A0A0A0]">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
                <p className="text-center text-xs tracking-[0.14em] text-[#A0A0A0]">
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

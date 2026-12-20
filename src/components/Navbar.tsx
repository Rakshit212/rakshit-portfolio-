import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/[0.08] bg-[#0C0C0C]/80 backdrop-blur-xl py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 text-xl font-black tracking-tight text-[#D7E2EA] sm:text-2xl"
          >
            <span className="transition-colors duration-200 group-hover:text-white">
              {PERSONAL_INFO.wordmark}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gradient-to-tr from-violet-400 to-sky-400 transition-transform duration-300 group-hover:scale-125"
            />
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 backdrop-blur-md md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#929AA5] hover:text-[#D7E2EA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-500/25 to-sky-500/20 border border-violet-400/30"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#D7E2EA] transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white lg:inline-flex"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-violet-300" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-[#D7E2EA] transition-colors hover:border-violet-400/40 hover:text-white md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#0C0C0C]/95 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between px-6 pb-10 pt-28"
            >
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#929AA5]">
                  Navigation
                </span>
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between border-b border-white/[0.08] py-4 text-3xl font-bold uppercase tracking-tight transition-colors ${
                        isActive ? 'text-violet-300' : 'text-[#D7E2EA] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-normal tracking-[0.18em] text-[#929AA5]">
                        0{idx + 1}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="space-y-3 border-t border-white/[0.08] pt-6">
                <p className="text-xs uppercase tracking-[0.16em] text-[#929AA5]">
                  {PERSONAL_INFO.fullLocation}
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={handleNavClick}
                  className="inline-flex items-center gap-2 text-base font-medium text-[#D7E2EA] hover:text-violet-300"
                >
                  {PERSONAL_INFO.email}
                  <ArrowUpRight className="h-4 w-4 text-violet-400" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

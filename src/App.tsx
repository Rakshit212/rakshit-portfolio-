import { lazy, Suspense, useState, useEffect } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import BackgroundAtmosphere from './components/BackgroundAtmosphere';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import type { SectionId } from './data/portfolio';

const Scene3D = lazy(() => import('./components/Scene3D'));

const TRACKED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
];

export default function App() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const check3DSupport = () => {
      const isDesktop = window.innerWidth >= 768;
      setEnable3D(isDesktop && !prefersReduced);
    };
    check3DSupport();
    window.addEventListener('resize', check3DSupport);
    return () => window.removeEventListener('resize', check3DSupport);
  }, [prefersReduced]);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const shouldShow = latest > 0.12;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.55],
      },
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F5F5F5]">
        {/* Dynamic evolving background palette */}
        <BackgroundAtmosphere activeSection={activeSection} />

        {/* Lazy-loaded Three.js WebGL interactive 3D backdrop (desktop + motion enabled) */}
        {enable3D && (
          <Suspense fallback={null}>
            <Scene3D
              activeSection={activeSection}
              scrollYProgress={scrollYProgress}
            />
          </Suspense>
        )}

        {/* Desktop spring custom cursor */}
        <CustomCursor />

        {/* Animated top page progress indicator */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-violet-500 via-blue-400 to-cyan-400"
        />

        <Navbar activeSection={activeSection} />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </motion.main>

        <Footer />

        {/* Floating Back-to-Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.16] bg-[#0B0D1C]/90 text-[#F5F5F5] shadow-2xl backdrop-blur-xl transition-colors hover:border-cyan-400/60 hover:bg-violet-500/25"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

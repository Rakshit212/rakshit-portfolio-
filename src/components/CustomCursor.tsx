import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

type CursorVariant = 'default' | 'interactive' | 'view';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view');
      } else if (target.closest('a, button, [data-cursor="magnetic"]')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [prefersReduced, cursorX, cursorY, visible]);

  if (!enabled || prefersReduced) return null;

  const ringSize = variant === 'view' ? 76 : variant === 'interactive' ? 46 : 30;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      {/* Outer spring ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          borderColor:
            variant === 'default'
              ? 'rgba(245, 245, 245, 0.28)'
              : 'rgba(139, 92, 246, 0.75)',
          backgroundColor:
            variant === 'view'
              ? 'rgba(139, 92, 246, 0.18)'
              : variant === 'interactive'
                ? 'rgba(139, 92, 246, 0.08)'
                : 'transparent',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {variant === 'view' && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5F5F5]">
            VIEW
          </span>
        )}
      </motion.div>

      {/* Inner precision dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && variant !== 'view' ? 1 : 0,
          scale: variant === 'interactive' ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-violet-400 to-sky-400"
      />
    </div>
  );
}

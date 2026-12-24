import {
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

interface CharacterRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  highlightWords?: string[];
  highlightClassName?: string;
}

/**
 * Character-by-character reveal that wraps by word so lines never break mid-word.
 */
export function CharacterReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.018,
  as = 'h1',
  highlightWords = [],
  highlightClassName = 'bg-gradient-to-r from-[#F5F5F5] via-violet-300 to-sky-300 bg-clip-text text-transparent',
}: CharacterRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Component = motion[as];

  if (prefersReduced) {
    return (
      <Component className={className}>
        {words.map((word, wIdx) => {
          const clean = word.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
          const isHighlighted = highlightWords.includes(clean);
          return (
            <span
              key={`${word}-${wIdx}`}
              className={`inline-block mr-[0.26em] last:mr-0 ${
                isHighlighted ? highlightClassName : ''
              }`}
            >
              {word}
            </span>
          );
        })}
      </Component>
    );
  }

  let charCounter = 0;

  return (
    <Component className={className} aria-label={text}>
      {words.map((word, wordIndex) => {
        const clean = word.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
        const isHighlighted = highlightWords.includes(clean);
        const chars = Array.from(word);

        return (
          <span
            key={`${word}-${wordIndex}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
          >
            {chars.map((char, charIndex) => {
              const currentDelay = delay + charCounter * stagger;
              charCounter += 1;

              return (
                <span
                  key={`${char}-${charIndex}`}
                  className="inline-block overflow-hidden align-bottom pb-[0.04em]"
                >
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: currentDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      isHighlighted ? highlightClassName : ''
                    }`}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Component>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  onClick?: () => void;
  ariaLabel?: string;
  strength?: number;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Spring-based magnetic attraction wrapper for links and buttons.
 */
export function MagneticButton({
  children,
  className = '',
  href,
  download,
  target,
  rel,
  onClick,
  ariaLabel,
  strength = 0.28,
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
          data-cursor="magnetic"
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
          data-cursor="magnetic"
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Subtle 3D perspective tilt card with cursor-tracked radial spotlight.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({ x: px * 100, y: py * 100, active: true });

    if (!prefersReduced) {
      rotateX.set((0.5 - py) * maxTilt * 2);
      rotateY.set((px - 0.5) * maxTilt * 2);
    }
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 1000,
              rotateX: springRotateX,
              rotateY: springRotateY,
            }
      }
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(139, 92, 246, 0.14), rgba(56, 189, 248, 0.05) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

interface ScrollTextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollTextReveal({
  children,
  className = '',
  delay = 0,
}: ScrollTextRevealProps) {
  const prefersReduced = useReducedMotion();

  const variants: Variants = prefersReduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.75,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-70px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

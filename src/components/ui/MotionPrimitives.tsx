import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Ultra-thin copper scroll reading progress rail mounted at the bottom of the Header.
 */
export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#B86A28] via-[#E3A86C] to-[#B86A28] origin-left pointer-events-none"
    />
  );
};

/**
 * Masked editorial reveal — text glides upward out of a crisp clipping frame,
 * evoking freshly typeset legal print without bouncy overshoot.
 */
interface CurtainRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export const CurtainReveal: React.FC<CurtainRevealProps> = ({
  children,
  delay = 0,
  className = '',
  immediate = false
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.25 }}
        {...(immediate
          ? { animate: { y: '0%', opacity: 1 } }
          : {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.2 }
            })}
        transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Self-drawing architectural hairline rule (like a fountain pen ruling a legal brief).
 */
interface HairlineRuleProps {
  className?: string;
  delay?: number;
  immediate?: boolean;
  origin?: 'left' | 'center';
}

export const HairlineRule: React.FC<HairlineRuleProps> = ({
  className = 'h-[1px] bg-[#E2DDD4]',
  delay = 0,
  immediate = false,
  origin = 'left'
}) => {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      {...(immediate
        ? { animate: { scaleX: 1 } }
        : {
            whileInView: { scaleX: 1 },
            viewport: { once: true, amount: 0.2 }
          })}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={`${origin === 'center' ? 'origin-center' : 'origin-left'} ${className}`}
    />
  );
};

/**
 * Tactile card with a restrained cursor-following copper sheen and subtle lift.
 */
interface BrassFocusCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
}

export const BrassFocusCard: React.FC<BrassFocusCardProps> = ({
  children,
  className = '',
  delay = 0,
  onClick
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      whileHover={{ y: -3, transition: { duration: 0.22, ease: EDITORIAL_EASE } }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`brass-focus-card ${className}`}
    >
      {children}
    </motion.div>
  );
};

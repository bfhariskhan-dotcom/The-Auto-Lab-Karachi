import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  className?: string;
}

export function MotionReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    direction === 'up'
      ? { y: 20, x: 0 }
      : direction === 'down'
        ? { y: -20, x: 0 }
        : direction === 'left'
          ? { x: 24, y: 0 }
          : direction === 'right'
            ? { x: -24, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

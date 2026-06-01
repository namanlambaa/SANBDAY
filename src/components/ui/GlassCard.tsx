import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  strong?: boolean;
}

export function GlassCard({ children, strong, className = '', ...props }: GlassCardProps) {
  return (
    <motion.div
      className={`rounded-2xl p-6 md:p-8 ${strong ? 'glass-strong' : 'glass'} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

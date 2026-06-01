import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlowButtonProps extends HTMLMotionProps<'button'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export function GlowButton({
  children,
  variant = 'primary',
  fullWidth,
  className = '',
  ...props
}: GlowButtonProps) {
  const variants = {
    primary:
      'btn-glow bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-600 text-white font-medium',
    secondary:
      'glass-strong hover:bg-white/10 text-white font-medium border-pink-500/30 hover:border-pink-400/50',
    ghost: 'text-blush-300 hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative rounded-2xl px-8 py-4 text-base md:text-lg
        transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950
        disabled:opacity-50 disabled:pointer-events-none
        ${variants[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
        />
      )}
    </motion.button>
  );
}

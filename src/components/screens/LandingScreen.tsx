import { motion } from 'framer-motion';
import { GlowButton } from '../ui/GlowButton';

interface LandingScreenProps {
  onProceed: () => void;
  onTitleClick: () => void;
}

export function LandingScreen({ onProceed, onTitleClick }: LandingScreenProps) {
  return (
    <motion.section
      className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center safe-pt safe-pb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="max-w-2xl"
      >
        <motion.h1
          className="font-serif text-3xl leading-tight md:text-5xl lg:text-6xl text-white/95 cursor-default select-none"
          onClick={onTitleClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Great things happen to people with{' '}
          <span className="text-gradient italic">patience</span>.
        </motion.h1>

        <motion.p
          className="mt-8 font-sans text-lg text-white/50 md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Proceed at your own caution.
        </motion.p>

        <motion.div
          className="mt-14"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
        >
          <GlowButton onClick={onProceed} aria-label="Continue to next screen">
            Let&apos;s See What Happens
          </GlowButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 text-white/20 text-xs tracking-widest uppercase"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        scroll if you dare
      </motion.div>
    </motion.section>
  );
}

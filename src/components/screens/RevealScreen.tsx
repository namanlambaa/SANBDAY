import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BIRTHDAY_LETTER } from '../../constants/letter';
import { useConfetti } from '../../hooks/useConfetti';
import { MemoryWall } from '../MemoryWall';
import { GlassCard } from '../ui/GlassCard';
import { Typewriter } from '../ui/Typewriter';

export function RevealScreen() {
  const { burst, hearts } = useConfetti();
  const [phase, setPhase] = useState<'intro' | 'always' | 'full'>('intro');
  const [showTypewriter, setShowTypewriter] = useState(false);

  useEffect(() => {
    burst('medium');
    hearts();
    const t1 = setTimeout(() => setPhase('always'), 3500);
    const t2 = setTimeout(() => setPhase('full'), 6500);
    const t3 = setTimeout(() => setShowTypewriter(true), 9000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [burst, hearts]);

  const paragraphs = BIRTHDAY_LETTER.split('\n\n').filter(Boolean);

  return (
    <motion.section
      className="relative z-10 min-h-[100dvh] px-4 py-16 md:px-8 safe-pt safe-pb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1
          className="font-serif text-4xl md:text-6xl lg:text-7xl shimmer-text"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 1.2 }}
        >
          Happy Birthday Sansyyy ❤️
        </motion.h1>

        <motion.p
          className="mt-8 font-sans text-lg md:text-xl text-white/55 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Turns out the reward was never at the end.
        </motion.p>

        {phase !== 'intro' && (
          <motion.p
            className="mt-6 font-serif text-2xl md:text-4xl text-gradient italic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            It was always this.
          </motion.p>
        )}

        {phase === 'full' && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-14"
          >
            <GlassCard strong className="text-left border-pink-500/20 shadow-glow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 text-xs font-medium uppercase tracking-widest">
                Your letter
              </div>
              <div className="mt-4 space-y-5 max-h-[50vh] overflow-y-auto pr-1">
                {paragraphs.map((p, i) => (
                  <p key={i} className="font-sans text-sm md:text-base text-white/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {phase === 'full' && (
          <motion.div
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <MemoryWall />
          </motion.div>
        )}

        {phase === 'full' && (
          <motion.div
            className="mt-16 space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p className="font-serif text-xl text-white/70">From Naman</p>
            <p className="font-serif text-2xl md:text-3xl text-blush-300">
              I love you, idiot.
            </p>
          </motion.div>
        )}

        {showTypewriter && (
          <div className="mt-12 max-w-xl mx-auto">
            <Typewriter
              text="Now go have the kind of day future-you will remember."
              className="font-sans text-base md:text-lg text-white/60 italic"
              speed={35}
            />
          </div>
        )}
      </div>
    </motion.section>
  );
}

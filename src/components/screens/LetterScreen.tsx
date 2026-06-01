import { motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../../constants/letter';
import { GlowButton } from '../ui/GlowButton';
import { GlassCard } from '../ui/GlassCard';

interface LetterScreenProps {
  onContinue: () => void;
}

export function LetterScreen({ onContinue }: LetterScreenProps) {
  const paragraphs = BIRTHDAY_LETTER.split('\n\n').filter(Boolean);

  return (
    <motion.section
      className="relative z-10 min-h-[100dvh] px-4 py-12 md:px-8 safe-pt safe-pb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto max-w-2xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Heart className="mx-auto text-blush-400 mb-4" size={32} fill="currentColor" />
          <h2 className="font-serif text-3xl md:text-4xl text-gradient">For you, Sansyyy</h2>
          <p className="mt-2 font-sans text-sm text-white/40">Take your time. This matters.</p>
        </motion.div>

        <GlassCard strong className="relative overflow-hidden">
          <div
            className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-pink-500/20 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl"
            aria-hidden
          />

          <div className="relative space-y-6 max-h-[55vh] md:max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin">
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                className="font-sans text-base md:text-lg leading-relaxed text-white/80 first:font-medium first:text-white/95"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </GlassCard>

        <motion.div
          className="mt-10 flex flex-col items-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/30"
            aria-hidden
          >
            <ChevronDown size={28} />
          </motion.div>

          <GlowButton onClick={onContinue} fullWidth className="max-w-md">
            Move Ahead ❤️
          </GlowButton>
        </motion.div>
      </div>
    </motion.section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { GlowButton } from '../ui/GlowButton';
import { GlassCard } from '../ui/GlassCard';

interface ChoiceScreenProps {
  onDirectReward: () => void;
  onEarnReward: () => void;
  showModal: boolean;
  onCloseModal: () => void;
}

export function ChoiceScreen({
  onDirectReward,
  onEarnReward,
  showModal,
  onCloseModal,
}: ChoiceScreenProps) {
  return (
    <motion.section
      className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-6 safe-pt safe-pb"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-xl w-full text-center">
        <motion.h2
          className="font-serif text-3xl md:text-5xl text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Every reward has two paths.
        </motion.h2>

        <motion.p
          className="mt-6 font-sans text-base md:text-lg text-white/55 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          You can either claim your reward immediately...
          <br className="hidden sm:block" />
          or earn it like a true warrior.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col gap-4 sm:gap-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <GlowButton variant="secondary" fullWidth onClick={onDirectReward}>
            Get Reward Directly
          </GlowButton>
          <GlowButton fullWidth onClick={onEarnReward}>
            Earn My Reward
          </GlowButton>
        </motion.div>
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <GlassCard strong className="max-w-md text-center">
                <motion.div
                  initial={{ rotate: -5 }}
                  animate={{ rotate: [0, -3, 3, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl mb-4"
                  aria-hidden
                >
                  😏
                </motion.div>
                <h3 id="modal-title" className="font-serif text-2xl md:text-3xl text-gradient">
                  Life ain&apos;t that easy, babes.
                </h3>
                <p className="mt-4 font-sans text-white/60">
                  You really thought I&apos;d make this easy?
                </p>
                <div className="mt-8">
                  <GlowButton fullWidth onClick={onCloseModal}>
                    Fine. I&apos;ll Earn It.
                  </GlowButton>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

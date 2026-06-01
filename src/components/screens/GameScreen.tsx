import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { FlappyGame } from '../game/FlappyGame';
import { GlowButton } from '../ui/GlowButton';

type GameOverStep = 'wow' | 'effort' | 'earned' | null;

interface GameScreenProps {
  onReveal: () => void;
}

export function GameScreen({ onReveal }: GameScreenProps) {
  const [gameOverStep, setGameOverStep] = useState<GameOverStep>(null);
  const [finalScore, setFinalScore] = useState(0);

  const [gameKey, setGameKey] = useState(0);
  const [earlyFail, setEarlyFail] = useState(false);

  const handleGameOver = useCallback((score: number) => {
    setFinalScore(score);
    if (score < 80) {
      setEarlyFail(true);
      return;
    }
    setEarlyFail(false);
    setGameOverStep('wow');
  }, []);

  const retryGame = useCallback(() => {
    setEarlyFail(false);
    setGameKey((k) => k + 1);
  }, []);

  const advanceStep = useCallback(() => {
    setGameOverStep((prev) => {
      if (prev === 'wow') return 'effort';
      if (prev === 'effort') return 'earned';
      return prev;
    });
  }, []);

  useEffect(() => {
    if (gameOverStep === 'wow' || gameOverStep === 'effort') {
      const t = setTimeout(advanceStep, 2800);
      return () => clearTimeout(t);
    }
  }, [gameOverStep, advanceStep]);

  return (
    <motion.section
      className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-4 py-8 safe-pt safe-pb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Gamepad2 className="mx-auto text-violet-400 mb-2" size={28} />
        <h2 className="font-serif text-2xl md:text-3xl text-white">The Challenge</h2>
        <p className="text-white/45 text-sm mt-1">Reach 100. Surely that&apos;s fair.</p>
      </motion.div>

      <FlappyGame key={gameKey} onGameOver={handleGameOver} />

      <AnimatePresence>
        {earlyFail && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center max-w-sm glass-strong rounded-2xl p-8">
              <p className="font-serif text-2xl text-white">Oops.</p>
              <p className="mt-2 text-white/50 text-sm">Score: {finalScore} — the real test starts at 80.</p>
              <div className="mt-6">
                <GlowButton fullWidth onClick={retryGame}>
                  Try Again
                </GlowButton>
              </div>
            </div>
          </motion.div>
        )}
        {gameOverStep && (
          <GameOverOverlay
            step={gameOverStep}
            score={finalScore}
            onAdvance={advanceStep}
            onReveal={onReveal}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

interface GameOverOverlayProps {
  step: GameOverStep;
  score: number;
  onAdvance: () => void;
  onReveal: () => void;
}

function GameOverOverlay({ step, score, onAdvance, onReveal }: GameOverOverlayProps) {
  const content = {
    wow: {
      title: 'Wow.',
      sub: "You really thought I'd let you win?",
    },
    effort: {
      title: 'After all that effort...',
      sub: null,
    },
    earned: {
      title: "I think you've earned the reward anyway.",
      sub: `Final score: ${score} — close enough.`,
    },
  }[step ?? 'wow'];

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-live="assertive"
    >
      <motion.div
        key={step ?? 'x'}
        className="text-center max-w-md"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20 }}
      >
        <motion.h2
          className="font-serif text-4xl md:text-5xl text-gradient"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {content.title}
        </motion.h2>
        {content.sub && (
          <motion.p
            className="mt-4 font-sans text-lg text-white/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {content.sub}
          </motion.p>
        )}

        {step === 'earned' && (
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlowButton onClick={onReveal}>Reveal Reward</GlowButton>
          </motion.div>
        )}

        {(step === 'wow' || step === 'effort') && (
          <button
            type="button"
            className="mt-8 text-white/30 text-sm hover:text-white/50 transition-colors"
            onClick={onAdvance}
          >
            tap to continue
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}

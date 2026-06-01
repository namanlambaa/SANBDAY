import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { FloatingBlobs } from './components/ambient/FloatingBlobs';
import { FloatingHearts } from './components/ambient/FloatingHearts';
import { ParticleField } from './components/ambient/ParticleField';
import { ChoiceScreen } from './components/screens/ChoiceScreen';
import { GameScreen } from './components/screens/GameScreen';
import { LandingScreen } from './components/screens/LandingScreen';
import { LetterScreen } from './components/screens/LetterScreen';
import { RevealScreen } from './components/screens/RevealScreen';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { MusicToggle } from './components/ui/MusicToggle';
import { Toast } from './components/ui/Toast';
import { useAmbientMusic } from './hooks/useAmbientMusic';
import { useConfetti } from './hooks/useConfetti';
import { useEasterEggs } from './hooks/useEasterEggs';
import type { Screen } from './types';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState<Screen>('landing');
  const [showEasyModal, setShowEasyModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showAchievementToast, setShowAchievementToast] = useState(false);

  const { enabled: musicOn, toggle: toggleMusic } = useAmbientMusic();
  const { burst } = useConfetti();

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const { handleTitleClick } = useEasterEggs(showToast);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (screen === 'reveal') {
      const t = setTimeout(() => {
        setShowAchievementToast(true);
        burst('heavy');
      }, 10000);
      return () => clearTimeout(t);
    }
  }, [screen, burst]);

  const goTo = useCallback((next: Screen) => {
    setScreen(next);
  }, []);

  const showHearts = screen === 'letter' || screen === 'reveal';
  const showParticles = screen !== 'game';

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="load" />}
      </AnimatePresence>

      {!loading && (
        <>
          <FloatingBlobs />
          {showParticles && <ParticleField density={screen === 'reveal' ? 55 : 35} />}
          {showHearts && <FloatingHearts />}

          <MusicToggle enabled={musicOn} onToggle={toggleMusic} />

          <Toast message={toast ?? ''} visible={!!toast} />
          <Toast
            message="Achievement Unlocked: Best Friend."
            visible={showAchievementToast}
          />

          <main className="relative min-h-[100dvh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {screen === 'landing' && (
                  <LandingScreen
                    onProceed={() => goTo('choice')}
                    onTitleClick={handleTitleClick}
                  />
                )}
                {screen === 'choice' && (
                  <ChoiceScreen
                    showModal={showEasyModal}
                    onDirectReward={() => setShowEasyModal(true)}
                    onCloseModal={() => setShowEasyModal(false)}
                    onEarnReward={() => goTo('letter')}
                  />
                )}
                {screen === 'letter' && (
                  <LetterScreen onContinue={() => goTo('game')} />
                )}
                {screen === 'game' && (
                  <GameScreen onReveal={() => goTo('reveal')} />
                )}
                {screen === 'reveal' && <RevealScreen />}
              </motion.div>
            </AnimatePresence>
          </main>
        </>
      )}
    </>
  );
}

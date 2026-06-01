import { useCallback } from 'react';
import confetti from 'canvas-confetti';

export function useConfetti() {
  const burst = useCallback((intensity: 'light' | 'medium' | 'heavy' = 'medium') => {
    const count = intensity === 'light' ? 80 : intensity === 'medium' ? 150 : 250;
    const defaults = {
      origin: { y: 0.6 },
      colors: ['#ec4899', '#f472b6', '#a78bfa', '#8b5cf6', '#fda4af', '#ffffff'],
      disableForReducedMotion: true,
    };

    confetti({
      ...defaults,
      particleCount: count * 0.4,
      spread: 60,
      startVelocity: 35,
    });

    confetti({
      ...defaults,
      particleCount: count * 0.3,
      spread: 100,
      origin: { x: 0.2, y: 0.5 },
    });

    confetti({
      ...defaults,
      particleCount: count * 0.3,
      spread: 100,
      origin: { x: 0.8, y: 0.5 },
    });
  }, []);

  const hearts = useCallback(() => {
    const scalar = 2;
    const heart = confetti.shapeFromText({ text: '❤️', scalar });

    confetti({
      shapes: [heart],
      particleCount: 12,
      spread: 100,
      startVelocity: 25,
      origin: { y: 0.5 },
      colors: ['#ec4899'],
      disableForReducedMotion: true,
    });
  }, []);

  return { burst, hearts };
}

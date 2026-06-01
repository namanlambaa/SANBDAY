import { useCallback, useEffect, useRef } from 'react';
import { useConfetti } from './useConfetti';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function useEasterEggs(onSecret: (message: string) => void) {
  const { burst, hearts } = useConfetti();
  const sequenceRef = useRef<string[]>([]);
  const titleClicksRef = useRef(0);
  const titleTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const handleTitleClick = useCallback(() => {
    titleClicksRef.current += 1;
    clearTimeout(titleTimerRef.current);
    titleTimerRef.current = setTimeout(() => {
      titleClicksRef.current = 0;
    }, 800);

    if (titleClicksRef.current >= 5) {
      titleClicksRef.current = 0;
      hearts();
      onSecret('Secret unlocked: You really are patient. ❤️');
    }
  }, [hearts, onSecret]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 's' && e.shiftKey && e.ctrlKey) {
        burst('heavy');
        onSecret('Ctrl+Shift+S: Sansyyy supremacy confirmed.');
        return;
      }

      sequenceRef.current = [...sequenceRef.current, e.key].slice(-KONAMI.length);
      if (sequenceRef.current.join(',') === KONAMI.join(',')) {
        burst('heavy');
        hearts();
        onSecret('Konami code?! Okay, you win this one. (Not the game though.)');
        sequenceRef.current = [];
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [burst, hearts, onSecret]);

  return { handleTitleClick };
}

import { useCallback, useEffect, useRef, useState } from 'react';

/** Soft ambient pad via Web Audio — no external files needed */
export function useAmbientMusic() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);

  const stop = useCallback(() => {
    nodesRef.current.forEach((o) => {
      try {
        o.stop();
      } catch {
        /* already stopped */
      }
    });
    nodesRef.current = [];
    void ctxRef.current?.close();
    ctxRef.current = null;
    gainRef.current = null;
  }, []);

  const start = useCallback(async () => {
    if (ctxRef.current) return;

    const ctx = new AudioContext();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    gainRef.current = master;

    const freqs = [220, 277.18, 329.63, 440];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.03 + i * 0.005;
      osc.connect(g);
      g.connect(master);
      osc.start();
      nodesRef.current.push(osc);
    });

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    lfo.start();

    master.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2);
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) void start();
      else stop();
      return next;
    });
  }, [start, stop]);

  useEffect(() => () => stop(), [stop]);

  return { enabled, toggle };
}

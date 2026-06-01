import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_CONFIG, MOTIVATION_MESSAGES } from './gameConfig';

interface FlappyGameProps {
  onGameOver: (score: number) => void;
}

interface Pipe {
  x: number;
  topHeight: number;
  passed: boolean;
  rigged?: boolean;
}

interface Cloud {
  x: number;
  y: number;
  scale: number;
  speed: number;
}

export function FlappyGame({ onGameOver }: FlappyGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [motivation, setMotivation] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const gameStateRef = useRef({
    running: false,
    over: false,
    birdY: 0,
    birdVy: 0,
    pipes: [] as Pipe[],
    clouds: [] as Cloud[],
    frame: 0,
    rigMode: false,
    rigCollisionFrame: -1,
    shownMotivations: new Set<number>(),
  });

  const showMotivation = useCallback((currentScore: number) => {
    const msg = MOTIVATION_MESSAGES.find(
      (m) => currentScore >= m.score && !gameStateRef.current.shownMotivations.has(m.score)
    );
    if (msg) {
      gameStateRef.current.shownMotivations.add(msg.score);
      setMotivation(msg.message);
      setTimeout(() => setMotivation(null), 2500);
    }
  }, []);

  const jump = useCallback(() => {
    const gs = gameStateRef.current;
    if (!gs.running && !gs.over) {
      gs.running = true;
      setStarted(true);
    }
    if (gs.running && !gs.over) {
      gs.birdVy = GAME_CONFIG.jumpForce;
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const gs = gameStateRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initGame = () => {
      const h = canvas.getBoundingClientRect().height;
      gs.birdY = h / 2;
      gs.birdVy = 0;
      gs.pipes = [];
      gs.clouds = Array.from({ length: 5 }, (_, i) => ({
        x: i * 180,
        y: 40 + Math.random() * (h * 0.35),
        scale: 0.6 + Math.random() * 0.6,
        speed: 0.3 + Math.random() * 0.4,
      }));
      gs.frame = 0;
      gs.rigMode = false;
      gs.rigCollisionFrame = -1;
      gs.running = false;
      gs.over = false;
      gs.shownMotivations = new Set();
    };

    const spawnPipe = (rigged = false) => {
      const h = canvas.getBoundingClientRect().height;
      const w = canvas.getBoundingClientRect().width;
      const minTop = 60;
      const maxTop = h - GAME_CONFIG.pipeGap - 80;
      let topHeight = minTop + Math.random() * (maxTop - minTop);

      if (rigged) {
        const birdY = gs.birdY;
        const gap = 42;
        if (birdY < h / 2) {
          topHeight = Math.max(minTop, birdY + 20);
        } else {
          topHeight = Math.min(maxTop, birdY - gap - 20);
        }
      }

      gs.pipes.push({
        x: w + 20,
        topHeight,
        passed: false,
        rigged,
      });
    };

    const drawHeartBird = (x: number, y: number) => {
      ctx.save();
      ctx.translate(x, y);
      const rot = Math.min(Math.max(gs.birdVy * 0.04, -0.5), 0.5);
      ctx.rotate(rot);

      ctx.shadowColor = 'rgba(236, 72, 153, 0.6)';
      ctx.shadowBlur = 16;

      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      const s = GAME_CONFIG.birdSize / 2;
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.4, s * 0.2, 0, s * 1.1);
      ctx.bezierCurveTo(s * 1.4, s * 0.2, s, -s * 0.5, 0, s * 0.3);
      ctx.fill();

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-5, -2, 4, 0, Math.PI * 2);
      ctx.arc(5, -2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#831843';
      ctx.beginPath();
      ctx.arc(-5, -2, 2, 0, Math.PI * 2);
      ctx.arc(5, -2, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawCloud = (c: Cloud) => {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      const r = 25 * c.scale;
      ctx.beginPath();
      ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
      ctx.arc(c.x + r * 0.8, c.y - r * 0.3, r * 0.7, 0, Math.PI * 2);
      ctx.arc(c.x + r * 1.5, c.y, r * 0.85, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawPipe = (pipe: Pipe) => {
      const h = canvas.getBoundingClientRect().height;
      const gradient = ctx.createLinearGradient(pipe.x, 0, pipe.x + GAME_CONFIG.pipeWidth, 0);
      gradient.addColorStop(0, 'rgba(167, 139, 250, 0.5)');
      gradient.addColorStop(1, 'rgba(236, 72, 153, 0.5)');
      ctx.fillStyle = gradient;
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2;

      const drawCol = (y: number, height: number) => {
        ctx.fillRect(pipe.x, y, GAME_CONFIG.pipeWidth, height);
        ctx.strokeRect(pipe.x, y, GAME_CONFIG.pipeWidth, height);
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fillRect(pipe.x + 8, y + 8, 12, Math.min(height - 16, 40));
        ctx.fillStyle = gradient;
      };

      drawCol(0, pipe.topHeight);
      const bottomY = pipe.topHeight + GAME_CONFIG.pipeGap;
      drawCol(bottomY, h - bottomY);
    };

    const checkCollision = (birdX: number, birdY: number, pipe: Pipe): boolean => {
      const h = canvas.getBoundingClientRect().height;
      const r = GAME_CONFIG.birdSize * 0.35;
      const bx = birdX;
      const by = birdY;

      if (by - r < 0 || by + r > h) return true;

      const inPipeX = bx + r > pipe.x && bx - r < pipe.x + GAME_CONFIG.pipeWidth;
      if (!inPipeX) return false;

      const hitTop = by - r < pipe.topHeight;
      const hitBottom = by + r > pipe.topHeight + GAME_CONFIG.pipeGap;
      return hitTop || hitBottom;
    };

    let currentScore = 0;

    const loop = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#0f1729');
      skyGrad.addColorStop(0.5, '#12102a');
      skyGrad.addColorStop(1, '#1a0f24');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      gs.clouds.forEach((c) => {
        if (gs.running) c.x -= c.speed;
        if (c.x < -100) c.x = w + 50;
        drawCloud(c);
      });

      if (gs.running && !gs.over) {
        gs.birdVy += GAME_CONFIG.gravity;
        gs.birdY += gs.birdVy;
        gs.frame++;

        if (gs.frame % 95 === 0) {
          const shouldRig =
            gs.rigMode ||
            (currentScore >= GAME_CONFIG.rigThreshold &&
              currentScore < GAME_CONFIG.maxScoreBeforeForceLoss);
          if (currentScore >= GAME_CONFIG.rigThreshold && !gs.rigMode) {
            gs.rigMode = true;
          }
          spawnPipe(shouldRig && gs.rigMode);
        }

        const speed = GAME_CONFIG.baseSpeed + Math.min(currentScore * 0.008, 1.5);

        gs.pipes.forEach((pipe) => {
          pipe.x -= speed;

          if (
            gs.rigMode &&
            pipe.rigged &&
            gs.rigCollisionFrame < 0 &&
            currentScore >= GAME_CONFIG.rigThreshold
          ) {
            const birdX = w * 0.28;
            const dist = pipe.x - birdX;
            if (dist > 0 && dist < 90) {
              const targetTop =
                gs.birdY < h / 2
                  ? gs.birdY + 15
                  : gs.birdY - GAME_CONFIG.pipeGap + 15;
              pipe.topHeight += (targetTop - pipe.topHeight) * 0.12;
            }
            if (dist > 0 && dist < 55 && gs.rigCollisionFrame < 0) {
              gs.rigCollisionFrame = gs.frame + 8 + Math.floor(Math.random() * 12);
            }
          }

          if (!pipe.passed && pipe.x + GAME_CONFIG.pipeWidth < w * 0.28) {
            pipe.passed = true;
            if (!pipe.rigged || currentScore < GAME_CONFIG.rigThreshold) {
              currentScore = Math.min(
                currentScore + GAME_CONFIG.pointsPerPipe,
                GAME_CONFIG.maxScoreBeforeForceLoss
              );
              setScore(currentScore);
              showMotivation(currentScore);
            }
          }
        });

        gs.pipes = gs.pipes.filter((p) => p.x > -GAME_CONFIG.pipeWidth - 20);

        const birdX = w * 0.28;

        if (gs.rigCollisionFrame > 0 && gs.frame >= gs.rigCollisionFrame) {
          gs.over = true;
          gs.running = false;
          setTimeout(() => onGameOver(currentScore), 400);
        }

        for (const pipe of gs.pipes) {
          if (checkCollision(birdX, gs.birdY, pipe)) {
            if (
              gs.rigMode &&
              currentScore >= GAME_CONFIG.rigThreshold &&
              currentScore <= GAME_CONFIG.maxScoreBeforeForceLoss
            ) {
              gs.over = true;
              gs.running = false;
              setTimeout(() => onGameOver(currentScore), 400);
              break;
            }
            if (!gs.rigMode) {
              gs.over = true;
              gs.running = false;
              setTimeout(() => onGameOver(currentScore), 400);
              break;
            }
          }
        }

        if (currentScore >= GAME_CONFIG.maxScoreBeforeForceLoss) {
          gs.over = true;
          gs.running = false;
          setTimeout(() => onGameOver(currentScore), 400);
        }
      }

      gs.pipes.forEach(drawPipe);
      drawHeartBird(w * 0.28, gs.birdY);

      if (!gs.running && !gs.over) {
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.font = '16px "DM Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Tap or press Space to fly', w / 2, h / 2 + 60);
      }

      animId = requestAnimationFrame(loop);
    };

    resize();
    initGame();
    loop();

    window.addEventListener('resize', () => {
      resize();
      initGame();
      currentScore = 0;
      setScore(0);
      setStarted(false);
    });

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [onGameOver, showMotivation]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [jump]);

  return (
    <div className="relative w-full max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="glass rounded-xl px-4 py-2">
          <span className="text-xs text-white/50 uppercase tracking-wider">Score</span>
          <p className="font-serif text-2xl text-blush-300">{score}</p>
        </div>
        <div className="glass rounded-xl px-4 py-2 text-right">
          <span className="text-xs text-white/50 uppercase tracking-wider">Target</span>
          <p className="font-serif text-2xl text-violet-400">{GAME_CONFIG.targetScore}</p>
        </div>
      </div>

      {motivation && (
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 z-20 glass-strong px-4 py-2 rounded-full text-sm text-white/90 animate-pulse"
          role="status"
        >
          {motivation}
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="w-full aspect-[3/4] max-h-[70vh] rounded-2xl border border-white/10 shadow-glow cursor-pointer touch-none"
        onClick={jump}
        onTouchStart={(e) => {
          e.preventDefault();
          jump();
        }}
        role="img"
        aria-label={`Heart bird flappy game. Current score ${score}. Target ${GAME_CONFIG.targetScore}. Tap to jump.`}
      />

      {!started && (
        <p className="text-center text-white/40 text-sm mt-3">
          Each gate = 4 points · Good luck, warrior
        </p>
      )}
    </div>
  );
}

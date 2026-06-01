export const GAME_CONFIG = {
  targetScore: 100,
  pointsPerPipe: 4,
  gravity: 0.45,
  jumpForce: -8.5,
  birdSize: 28,
  pipeWidth: 64,
  pipeGap: 168,
  pipeSpacing: 280,
  baseSpeed: 3.2,
  rigThreshold: 80,
  maxScoreBeforeForceLoss: 96,
} as const;

export const MOTIVATION_MESSAGES: { score: number; message: string }[] = [
  { score: 20, message: 'Not bad.' },
  { score: 40, message: "Okay you're actually trying." },
  { score: 60, message: "I'm impressed." },
  { score: 80, message: "You're getting suspiciously close." },
];

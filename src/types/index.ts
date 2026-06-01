export type Screen =
  | 'landing'
  | 'choice'
  | 'letter'
  | 'game'
  | 'game-over'
  | 'reveal';

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export interface GameMotivation {
  score: number;
  message: string;
}

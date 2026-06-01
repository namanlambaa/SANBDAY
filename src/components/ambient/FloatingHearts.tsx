import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const hearts = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 5) % 95}%`,
  delay: i * 0.4,
  size: 12 + (i % 4) * 6,
  duration: 8 + (i % 5) * 2,
}));

export function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-blush-400/40"
          style={{ left: h.left, bottom: '-5%' }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -1200],
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 15, -10, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'linear',
          }}
        >
          <Heart size={h.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

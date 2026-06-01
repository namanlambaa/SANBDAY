import { motion } from 'framer-motion';

const blobs = [
  { className: 'left-[10%] top-[15%] h-72 w-72 bg-pink-500/25', delay: 0 },
  { className: 'right-[5%] top-[40%] h-96 w-96 bg-violet-600/20', delay: 1 },
  { className: 'left-[30%] bottom-[10%] h-80 w-80 bg-fuchsia-500/15', delay: 2 },
  { className: 'right-[25%] top-[5%] h-64 w-64 bg-rose-400/20', delay: 0.5 },
];

export function FloatingBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[100px] ${blob.className}`}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: blob.delay,
          }}
        />
      ))}
    </div>
  );
}

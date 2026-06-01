import { motion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function MusicToggle({ enabled, onToggle }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full glass focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 safe-pb"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label={enabled ? 'Turn music off' : 'Turn ambient music on'}
      title={enabled ? 'Music on' : 'Music off'}
    >
      {enabled ? (
        <Music className="text-blush-400" size={20} />
      ) : (
        <VolumeX className="text-white/50" size={20} />
      )}
    </motion.button>
  );
}

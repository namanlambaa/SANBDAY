import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-2xl glass-strong px-6 py-4 shadow-glow">
            <Sparkles className="text-amber-300 shrink-0" size={22} />
            <span className="font-sans text-sm md:text-base text-white/90">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

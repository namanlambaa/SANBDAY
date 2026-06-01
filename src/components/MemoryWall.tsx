import { motion } from 'framer-motion';
import { Camera, ImagePlus } from 'lucide-react';
import { MEMORY_PHOTOS } from '../constants/letter';

export function MemoryWall() {
  return (
    <div className="w-full">
      <motion.h3
        className="font-serif text-2xl md:text-3xl text-center text-white/90 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Memory Wall
      </motion.h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {MEMORY_PHOTOS.map((photo, i) => (
          <motion.div
            key={photo.id}
            className="group relative aspect-square rounded-2xl overflow-hidden glass border border-white/10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ scale: 1.03, y: -4 }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${photo.gradient}`}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <div className="rounded-full bg-white/10 p-3 mb-3 group-hover:scale-110 transition-transform">
                {i === 0 ? (
                  <Camera className="text-white/60" size={24} />
                ) : (
                  <ImagePlus className="text-white/60" size={24} />
                )}
              </div>
              <p className="font-sans text-xs md:text-sm text-white/70">{photo.caption}</p>
              <p className="mt-2 text-[10px] uppercase tracking-widest text-white/30">
                Add photo here
              </p>
            </div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

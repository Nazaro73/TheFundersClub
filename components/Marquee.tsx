import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, speed = 20, direction = 'left', className = "" }) => {
  return (
    <div className={`w-full overflow-hidden flex whitespace-nowrap border-y border-neutral-200 bg-white py-4 ${className}`}>
      <motion.div
        className="flex gap-8 items-center"
        initial={{ x: direction === 'left' ? 0 : '-50%' }}
        animate={{ x: direction === 'left' ? '-50%' : 0 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="text-4xl md:text-6xl font-bold uppercase tracking-tight text-neutral-900 flex items-center gap-8">
            {text} <span className="w-4 h-4 rounded-full bg-vibrant-orange inline-block" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};
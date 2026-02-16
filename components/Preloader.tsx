import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increment for organic feel
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (count === 100) {
      setTimeout(onComplete, 800);
    }
  }, [count, onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-neutral-900 flex flex-col justify-between p-8 md:p-12 text-off-white"
    >
      <div className="flex justify-between items-start">
        <span className="font-serif italic text-xl">The Founders Club</span>
        <span className="text-xs uppercase tracking-widest animate-pulse">Loading Assets</span>
      </div>

      <div className="flex flex-col items-center">
         {/* Animated Bar */}
         <div className="w-full max-w-md h-[1px] bg-neutral-800 mb-8 overflow-hidden">
            <motion.div 
                className="h-full bg-vibrant-orange"
                initial={{ width: "0%" }}
                animate={{ width: `${count}%` }}
            />
         </div>
      </div>

      <div className="flex justify-between items-end">
        <h1 className="text-[15vw] md:text-[12vw] leading-none font-bold tracking-tighter">
          {count}%
        </h1>
        <div className="hidden md:block text-right">
             <p className="text-sm text-neutral-400">Paris — 2026</p>
             <p className="text-sm text-neutral-400">Est. MMXIV</p>
        </div>
      </div>
    </motion.div>
  );
};
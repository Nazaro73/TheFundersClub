import React, { useRef, useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  className = "", 
  onClick,
  variant = 'primary'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    // Magnetic strength
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  const baseStyles = "relative px-8 py-4 rounded-full font-semibold text-lg uppercase tracking-tight overflow-hidden group transition-colors duration-300";
  const variants = {
    primary: "bg-neutral-900 text-white hover:bg-vibrant-orange",
    outline: "border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white",
    ghost: "text-neutral-900 hover:text-vibrant-orange"
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`inline-block cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className={`${baseStyles} ${variants[variant]}`}>
        {/* Fill effect on hover for outline/ghost could go here, sticking to simple color swaps for now */}
        <span className="relative z-10 flex items-center gap-2">
            {children}
        </span>
      </div>
    </motion.div>
  );
};
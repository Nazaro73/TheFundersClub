import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { TechStack } from './TechStack';

const textVariant: Variants = {
  hidden: { y: 100, opacity: 0, filter: 'blur(20px)' },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      delay: 0.2 + i * 0.15,
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom heavy ease
    },
  }),
};

// Shimmer class for text
const shimmerClass = "bg-clip-text text-transparent bg-[linear-gradient(110deg,#171717,45%,#666,55%,#171717)] bg-[length:250%_100%] animate-shimmer";

export const Hero: React.FC = () => {
  const handleContactClick = () => {
    window.open('https://cal.com/tfc-lwewnt/15min?user=tfc-lwewnt&overlayCalendar=true', '_blank');
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center px-4 md:px-10 pt-24 pb-12 max-w-screen-2xl mx-auto overflow-hidden">
      
      {/* Semantic H1 for SEO bots (Hidden visually but available for crawlers) */}
      <h1 className="sr-only">
        Nous bâtissons la vision des fondateurs.
      </h1>

      <div className="flex flex-col w-full relative z-10 select-none" aria-hidden="true">
        {/* Line 1: Top Left */}
        <div className="w-full flex justify-start mb-6 md:mb-8">
          <motion.div 
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariant}
            className={`text-[10vw] md:text-[8vw] lg:text-[7vw] font-bold leading-[0.85] tracking-tighter uppercase pr-2 md:pr-4 ${shimmerClass}`}
          >
            Nous bâtissons
          </motion.div>
        </div>

        {/* Line 2: Center Mobile / Center Desktop with indent */}
        <div className="w-full flex justify-center md:justify-center md:pl-32 mb-6 md:mb-8">
           <motion.div 
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariant}
            className="text-[10vw] md:text-[8vw] lg:text-[7vw] leading-[0.85] tracking-tighter"
          >
            <span className="font-serif italic font-normal text-[11vw] md:text-[8.5vw] mr-2 md:mr-4 text-neutral-500">la vision</span>
          </motion.div>
        </div>

        {/* Line 3: Right Aligned Mobile & Desktop */}
        <div className="w-full flex justify-end">
           <motion.div 
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariant}
            className={`text-[10vw] md:text-[8vw] lg:text-[7vw] font-bold leading-[0.85] tracking-tighter uppercase text-right pr-2 md:pr-4 ${shimmerClass}`}
          >
            des fondateurs<span className="text-vibrant-orange">.</span>
          </motion.div>
        </div>
      </div>
      
      {/* Tech Stack Marquee - Inserted before Manifesto */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 1.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 mb-4 w-full"
      >
        <TechStack />
      </motion.div>

      <div className="mt-4 md:mt-8 lg:mt-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-end relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 lg:col-span-6 flex flex-col gap-5"
        >
          <div className="flex items-center gap-3 opacity-60">
             <div className="w-8 h-[1px] bg-neutral-900"></div>
             <span className="text-xs font-bold uppercase tracking-widest text-neutral-900">Manifesto</span>
          </div>
          
          <div className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] text-neutral-900 mt-2">
             <p>De votre idée</p>
             <p><span className="font-serif italic text-vibrant-orange">au produit fini.</span></p>
          </div>
          
          <div className="text-lg md:text-xl leading-relaxed max-w-lg mt-4">
            <span className="text-neutral-500">The Founders Club accompagne les entrepreneurs dans la création et le lancement de leurs projets digitaux.</span>
            <span className="block text-neutral-900 mt-4 font-medium">
              Nous combinons design, technique et visibilité pour <span className="font-serif italic text-2xl relative inline-block decoration-vibrant-orange/30 underline decoration-2 underline-offset-4">
                transformer votre vision en réalité.
              </span>
            </span>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
           animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
           transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
           className="md:col-span-5 lg:col-span-6 w-full flex justify-center md:justify-end"
        >
          <MagneticButton onClick={handleContactClick}>
            Réserver 15 min <ArrowDownRight className="w-5 h-5" />
          </MagneticButton>
        </motion.div>
      </div>

      {/* Floating Elements / Decoration */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/4 right-[5%] md:right-[10%] w-20 h-20 md:w-32 md:h-32 border border-neutral-200 rounded-full opacity-50 pointer-events-none -z-10"
      />
    </section>
  );
};
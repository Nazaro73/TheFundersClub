import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const ContractSection: React.FC = () => {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xMove = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section id="accompagnement" ref={containerRef} className="w-full bg-neutral-900 text-off-white py-32 md:py-48 px-4 overflow-hidden relative flex flex-col items-center justify-center">
      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
        
        {/* Floating Label */}
        <motion.div 
          style={{ opacity: opacityFade }}
          className="mb-12 flex items-center gap-4 justify-center"
        >
           <span className="w-12 h-[1px] bg-vibrant-orange"></span>
           <span className="uppercase tracking-widest text-xs text-neutral-400">L'Accompagnement</span>
           <span className="w-12 h-[1px] bg-vibrant-orange"></span>
        </motion.div>

        {/* Main Title Area - Centered Statement */}
        <motion.div
           initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
           whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
           viewport={{ once: true }}
           transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-[10vw] md:text-[6vw] leading-[0.9] font-bold tracking-tighter mb-10">
            Plus qu'une agence.<br />
            <span className="text-neutral-500 font-serif italic font-light block mt-2">Votre partenaire de lancement.</span>
          </h2>
          
          <p className="text-lg md:text-2xl text-neutral-400 leading-relaxed max-w-2xl mx-auto mb-12">
             Nous savons qu'aboutir un projet est un défi. C'est pourquoi nous ne nous contentons pas de livrer du code ou du design.
             <br/><br/>
             Nous vous conseillons sur les meilleurs choix <span className="text-white font-semibold">techniques</span> et <span className="text-white font-semibold">stratégiques</span> pour que votre projet domine son marché.
           </p>

           <div className="flex justify-center">
             <div 
                onClick={() => window.open('https://cal.com/tfc-lwewnt/15min?user=tfc-lwewnt&overlayCalendar=true', '_blank')}
                className="flex items-center gap-3 text-vibrant-orange font-bold uppercase tracking-widest text-sm md:text-base group cursor-pointer border border-vibrant-orange/30 px-8 py-4 rounded-full hover:bg-vibrant-orange hover:text-white transition-all duration-300"
             >
                <span>Réserver un audit</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
           </div>
        </motion.div>
      </div>

      {/* Dynamic moving text background */}
      <motion.div 
        style={{ x: xMove }}
        className="absolute -bottom-16 md:-bottom-24 left-0 w-[200%] opacity-[0.05] pointer-events-none select-none whitespace-nowrap"
      >
        <span className="text-[25vw] md:text-[15vw] font-black uppercase leading-none">
          Vision Stratégie Impact Vision Stratégie Impact
        </span>
      </motion.div>
    </section>
  );
};
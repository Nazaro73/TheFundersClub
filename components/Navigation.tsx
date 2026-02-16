import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const handleContactClick = () => {
    window.open('https://cal.com/tfc-lwewnt/15min?user=tfc-lwewnt&overlayCalendar=true', '_blank');
    setIsOpen(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const menuVariants: Variants = {
    closed: {
      y: "-100%",
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number]
      }
    },
    open: {
      y: "0%",
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number]
      }
    }
  };

  const linkVariants: Variants = {
      closed: { y: 20, opacity: 0 },
      open: (i: number) => ({
          y: 0,
          opacity: 1,
          transition: {
              delay: 0.1 * i + 0.4,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
          }
      })
  };

  const navItems = [
    { label: "L'Accompagnement", id: 'accompagnement' },
    { label: "Nos Services", id: 'services' }
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex md:grid md:grid-cols-3 justify-between items-center mix-blend-difference text-white pointer-events-none"
      >
        <div className="pointer-events-auto md:justify-self-start">
          <span className="font-bold text-xl md:text-2xl tracking-tighter font-serif italic relative z-50">
            The Founders Club
          </span>
        </div>
        
        {/* Centered Navigation for Desktop */}
        <div className="pointer-events-auto hidden md:flex gap-12 justify-self-center items-center">
          <button 
            onClick={() => scrollToSection('accompagnement')}
            className="uppercase text-xs font-bold tracking-widest hover:text-neutral-300 transition-colors"
          >
            L'Accompagnement
          </button>
          <button 
            onClick={() => scrollToSection('services')}
            className="uppercase text-xs font-bold tracking-widest hover:text-neutral-300 transition-colors"
          >
            Nos Services
          </button>
          <button 
            onClick={handleContactClick}
            className="uppercase text-xs font-bold tracking-widest text-vibrant-orange hover:text-white transition-colors"
          >
            Contact
          </button>
        </div>

         {/* Mobile Menu Button */}
        <div className="pointer-events-auto md:hidden flex items-center relative z-50">
           <button 
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 uppercase text-xs font-bold tracking-widest hover:text-neutral-300 transition-colors"
           >
              <span>{isOpen ? 'Fermer' : 'Menu'}</span>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
           </button>
        </div>

        {/* Empty div for grid balance on desktop to ensure center alignment is true center */}
        <div className="hidden md:block" />
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
            <motion.div
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed inset-0 bg-neutral-900 z-40 flex flex-col justify-center items-center md:hidden"
            >
               <div className="flex flex-col gap-10 text-center">
                   {navItems.map((item, i) => (
                       <motion.button 
                            key={item.label}
                            custom={i}
                            variants={linkVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                            className="text-4xl font-bold tracking-tighter text-white hover:text-vibrant-orange transition-colors"
                            onClick={() => scrollToSection(item.id)}
                       >
                           {item.label}
                       </motion.button>
                   ))}
                   <motion.button
                        custom={2}
                        variants={linkVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        onClick={handleContactClick}
                        className="text-4xl font-bold tracking-tighter text-vibrant-orange hover:text-white transition-colors font-serif italic"
                   >
                       Contact
                   </motion.button>
               </div>
               
               <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { delay: 0.6 } }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-12 text-neutral-500 text-xs uppercase tracking-widest"
               >
                   The Founders Club — 2026
               </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
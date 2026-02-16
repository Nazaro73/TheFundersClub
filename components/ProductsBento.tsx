import React, { useRef, useState, MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Smartphone, Palette, Globe, MoveRight, ArrowUpRight, Layout, ScanFace, MousePointer2 } from 'lucide-react';

interface ProductCardProps {
  title: string;
  subtitle: string;
  description?: string;
  icon: React.ReactNode;
  delay: number;
  className?: string;
  variant?: 'dark' | 'light' | 'orange' | 'blue';
  pattern?: 'grid' | 'dots' | 'waves' | 'none';
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  title, 
  subtitle, 
  description,
  icon, 
  delay, 
  className = "", 
  variant = 'light',
  pattern = 'none'
}) => {
  const isDark = variant === 'dark';
  const isColored = variant === 'orange' || variant === 'blue';
  
  const bgClasses = {
    dark: 'bg-neutral-900 text-white',
    light: 'bg-white text-neutral-900 border border-neutral-200',
    orange: 'bg-vibrant-orange text-white',
    blue: 'bg-electric-blue text-white'
  };

  const iconBgClasses = {
    dark: 'bg-neutral-800 text-white',
    light: 'bg-neutral-100 text-neutral-900',
    orange: 'bg-white/20 text-white',
    blue: 'bg-white/20 text-white'
  };

  // 3D Tilt Logic
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
    
    // For Glow Effect
    mouseXVal.set(mouseX);
    mouseYVal.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Glow Logic
  const mouseXVal = useMotionValue(0);
  const mouseYVal = useMotionValue(0);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
          duration: 1.2, 
          delay, 
          ease: [0.16, 1, 0.3, 1] // Apple ease
      }}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className={`relative group p-8 md:p-10 rounded-[2rem] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:shadow-2xl ${bgClasses[variant]} ${className}`}
    >
      {/* Glow Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseXVal}px ${mouseYVal}px,
              rgba(255,255,255,0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* Abstract Background Patterns */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-700">
        {pattern === 'grid' && (
           <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
             <defs>
               <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                 <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#smallGrid)" />
           </svg>
        )}
        {pattern === 'dots' && (
          <div className="w-full h-full bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:20px_20px]" />
        )}
        {pattern === 'waves' && (
           <svg className="w-full h-full opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 50 Q 25 25 50 50 T 100 50 V 100 H 0 Z" fill="currentColor" fillOpacity="0.1" />
              <path d="M0 70 Q 25 45 50 70 T 100 70 V 100 H 0 Z" fill="currentColor" fillOpacity="0.1" />
           </svg>
        )}
      </div>
      
      {/* Content Layer with 3D Pop */}
      <div className="relative z-10 flex justify-between items-start" style={{ transform: "translateZ(20px)" }}>
        <div className={`p-3 rounded-2xl ${iconBgClasses[variant]} backdrop-blur-sm group-hover:scale-110 transition-transform duration-500`}>
          {icon}
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${isDark || isColored ? 'border-white/20' : 'border-neutral-200'} opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 translate-x-2 group-hover:translate-x-0 transition-all duration-500`}>
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>

      <div className="relative z-10 mt-12 md:mt-20 group-hover:-translate-y-2 transition-transform duration-500" style={{ transform: "translateZ(30px)" }}>
        {/* SEO Optimized Titles in H3 */}
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-3 leading-[0.9]">{title}</h3>
        <div className="h-[2px] w-12 bg-current my-4 opacity-50 group-hover:w-20 transition-all duration-500" />
        <p className={`text-lg md:text-xl font-serif italic leading-tight ${isDark || isColored ? 'text-white/80' : 'text-neutral-500'}`}>
          {subtitle}
        </p>
        {description && (
          <p className={`mt-4 text-sm md:text-base max-w-[95%] ${isDark || isColored ? 'text-white/70' : 'text-neutral-400'} opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0`}>
            {description}
          </p>
        )}
      </div>

      {/* Shine Flash Effect on Hover */}
      <div className={`absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent z-20 opacity-0 group-hover:animate-shine pointer-events-none transform rotate-45`} />
    </motion.div>
  );
};

export const ProductsBento: React.FC = () => {
  const handleContactClick = () => {
    window.open('https://cal.com/tfc-lwewnt/15min?user=tfc-lwewnt&overlayCalendar=true', '_blank');
  };

  return (
    <section id="services" className="w-full py-24 md:py-32 px-4 max-w-screen-2xl mx-auto bg-off-white perspective-[2000px]">
      <div className="mb-20 md:mb-32 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
             <div className="w-12 h-[1px] bg-neutral-900" />
             <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Nos Services</span>
          </motion.div>
          
          <motion.h2
             initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
             whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
             viewport={{ once: true }}
             transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
             className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9]"
          >
            L'Art de <br/>
            <span className="font-serif italic font-light text-neutral-400">l'Hyper-Croissance.</span>
          </motion.h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 lg:grid-rows-2 gap-6 h-auto lg:h-[900px]">
        
        {/* COL 1: Keyword 'Développement Mobile & SaaS' */}
        <ProductCard 
          title="Développement App"
          subtitle="Mobile & SaaS React."
          description="Votre équipe technique à Paris. Développement d'applications natives et web apps (React / Next.js) haute performance."
          icon={<Smartphone className="w-8 h-8" />}
          delay={0}
          className="lg:col-span-2 lg:row-span-2"
          variant="dark"
          pattern="grid"
        />

        {/* COL 2 Top: Keyword 'Branding Startup' */}
        <ProductCard 
          title="Branding"
          subtitle="Identité Startup."
          description="Création de logos et chartes graphiques pour marques ambitieuses."
          icon={<Palette className="w-8 h-8" />}
          delay={0.1}
          className="lg:col-span-2 lg:row-span-1"
          variant="light"
          pattern="dots"
        />
        
        {/* COL 3 Top: Keyword 'UX/UI Design' */}
         <ProductCard 
          title="Web Design"
          subtitle="UI/UX Mobile First."
          description="Interfaces utilisateurs fluides optimisées pour la conversion."
          icon={<Layout className="w-8 h-8" />}
          delay={0.2}
          className="lg:col-span-2 lg:row-span-1"
          variant="light"
          pattern="none"
        />

        {/* COL 2 Bottom: Keyword 'Agence SEO Local' */}
        <ProductCard 
          title="SEO Local"
          subtitle="Visible à Paris."
          description="Agence SEO Local garantissant votre visibilité sur Google Maps et Search en 30 jours."
          icon={<Globe className="w-8 h-8" />}
          delay={0.3}
          className="lg:col-span-2 lg:row-span-1"
          variant="blue"
          pattern="waves"
        />
        
        {/* COL 3 Bottom: CTA */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
           whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
           viewport={{ once: true }}
           transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
           onClick={handleContactClick}
           className="lg:col-span-2 lg:row-span-1 bg-vibrant-orange rounded-[2rem] p-8 md:p-10 flex flex-col justify-center items-start text-white relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-500"
        >
           {/* Noise texture */}
           <div className="absolute inset-0 opacity-10 bg-noise mix-blend-overlay" />
           
           <div className="relative z-10 w-full h-full flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-2">Assez parlé.</h3>
                <p className="text-orange-100 text-lg opacity-80">Lancez votre MVP.</p>
              </div>
              
              <div className="self-end mt-4 bg-white text-vibrant-orange rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300">
                <MoveRight className="w-6 h-6" />
              </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
};
import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  theme: 'dark' | 'light';
}

const projects: Project[] = [
  {
    id: 1,
    title: "App Fintech",
    category: "Finance",
    year: "2025",
    // Abstract dark liquid/metallic fluid
    image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1600&auto=format&fit=crop",
    theme: "dark"
  },
  {
    id: 2,
    title: "App Immo",
    category: "Immobilier",
    year: "2024",
    // Dark abstract architectural/geometric texture
    image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=1600&auto=format&fit=crop",
    theme: "dark"
  },
  {
    id: 3,
    title: "E-commerce",
    category: "E-commerce",
    year: "2024",
    // Updated to a sleek dark abstract fluid texture
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?q=80&w=1600&auto=format&fit=crop",
    theme: "dark"
  },
  {
    id: 4,
    title: "Dashboard IA",
    category: "SaaS",
    year: "2025",
    // Dark abstract 3D shape/network
    image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=1600&auto=format&fit=crop",
    theme: "dark"
  }
];

const PortfolioCard: React.FC<{ project: Project; className?: string }> = ({ project, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top } = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group overflow-hidden rounded-[1.5rem] h-[320px] min-w-[70vw] md:min-w-[360px] snap-center cursor-pointer shrink-0 ${className}`}
    >
      {/* Background Image with Scale Effect */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        {/* Overlay Tint */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${project.theme === 'dark' ? 'bg-black/40 group-hover:bg-black/20' : 'bg-black/20 group-hover:bg-black/10'}`} />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-20 bg-noise mix-blend-overlay pointer-events-none" />
      </div>

      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between text-white">
        <div className="flex justify-between items-start">
          <span className="px-3 py-1.5 rounded-full border border-white/30 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest bg-black/20">
            {project.category}
          </span>
          <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
           <div className="overflow-hidden mb-1">
             <motion.h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter leading-[0.9] break-words">
               {project.title}
             </motion.h3>
           </div>
           <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
             <span className="text-xs font-serif italic text-white/80">Projet {project.year}</span>
             <div className="h-[1px] w-6 bg-white/50" />
             <span className="text-[10px] font-bold uppercase tracking-widest">Voir le cas</span>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export const PortfolioBento: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Triple the projects for infinite scrolling buffer (Left Buffer | Main | Right Buffer)
  const extendedProjects = [...projects, ...projects, ...projects];
  const originalLength = projects.length;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 384; // Approximate card width (360) + gap (24)
      const targetScroll = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  // Handle Infinite Scroll Snap Logic
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    
    // We assume the first 3 * originalLength children are our cards.
    const cards = (Array.from(container.children) as HTMLElement[]).filter(c => c.tagName === 'DIV' && c.classList.contains('portfolio-card'));
    
    if (cards.length < originalLength * 3) return;

    const firstCard = cards[0] as HTMLElement;
    const secondSetStartCard = cards[originalLength] as HTMLElement;
    
    // Calculate the width of one full set (Start of Set 2 - Start of Set 1)
    const setWidth = secondSetStartCard.offsetLeft - firstCard.offsetLeft;
    
    // Infinite Loop Thresholds
    const thirdSetStartOffset = setWidth * 2;
    
    if (container.scrollLeft >= thirdSetStartOffset) {
        // Snap back to 2nd set
        container.scrollLeft -= setWidth;
    } 
    else if (container.scrollLeft <= 50) { 
         // Snap forward to 2nd set
         container.scrollLeft += setWidth;
    }
  };

  // Initial centering to the Middle Set (Set 2)
  useEffect(() => {
    const timer = setTimeout(() => {
        if (scrollContainerRef.current && !isInitialized) {
           const container = scrollContainerRef.current;
           const cards = (Array.from(container.children) as HTMLElement[]).filter(c => c.tagName === 'DIV' && c.classList.contains('portfolio-card'));
           
           if (cards.length > originalLength) {
               const firstCard = cards[0] as HTMLElement;
               const secondSetStartCard = cards[originalLength] as HTMLElement;
               const setWidth = secondSetStartCard.offsetLeft - firstCard.offsetLeft;
               
               container.scrollLeft = setWidth;
               setIsInitialized(true);
           }
        }
    }, 100);
    return () => clearTimeout(timer);
  }, [originalLength, isInitialized]);

  // Auto-scroll logic
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollContainerRef.current) {
        const clientWidth = scrollContainerRef.current.clientWidth;
        const scrollAmount = clientWidth < 768 ? window.innerWidth * 0.7 : 384;
        
        scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="w-full py-24 max-w-[100vw] mx-auto overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
        <div className="flex flex-col items-start text-left w-full md:w-auto">
          <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="flex items-center gap-3 mb-6 justify-start"
          >
             <div className="w-12 h-[1px] bg-neutral-900" />
             <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">Selected Work</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9]"
          >
            Nos dernières <br />
            <span className="font-serif italic font-light text-neutral-400">réalisations.</span>
          </motion.h2>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 md:mt-0">
            <button 
                onClick={() => scroll('left')}
                className="w-14 h-14 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>
            <button 
                onClick={() => scroll('right')}
                className="w-14 h-14 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
            >
                <ArrowRight className="w-6 h-6" />
            </button>
        </div>
      </div>

      {/* Horizontal Slider */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setTimeout(() => setIsPaused(false), 2000)}
        className="flex gap-6 overflow-x-auto pb-12 px-4 md:px-10 snap-x snap-mandatory scrollbar-hide"
        style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
        }}
      >
        <style>{`
            .scrollbar-hide::-webkit-scrollbar {
                display: none;
            }
        `}</style>
        
        {extendedProjects.map((project, index) => (
          <PortfolioCard 
            key={`${project.id}-${index}`} 
            project={project} 
            className="portfolio-card"
          />
        ))}
        
        {/* Spacer for right padding visual */}
        <div className="min-w-[4rem] md:min-w-[10vw]" />
      </div>
      
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 mt-4 w-full flex justify-center md:justify-end">
          <button className="group flex items-center gap-2 text-neutral-900 font-bold uppercase tracking-widest text-sm hover:text-vibrant-orange transition-colors">
            <span>Voir tous les projets</span>
            <span className="block w-8 h-[1px] bg-neutral-900 group-hover:w-16 group-hover:bg-vibrant-orange transition-all duration-300" />
          </button>
      </div>
    </section>
  );
};
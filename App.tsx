import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { ContractSection } from './components/ContractSection';
import { ProductsBento } from './components/ProductsBento';
import { PortfolioBento } from './components/PortfolioBento';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { Preloader } from './components/Preloader';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const GrainOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay bg-noise bg-repeat"></div>
);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Parallax background elements
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);

  // Lock body scroll during loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen w-full">
      <GrainOverlay />
      
      <AnimatePresence mode='wait'>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
          {/* Abstract Background Shapes */}
          <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
            <motion.div 
              style={{ y: y1 }}
              className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-neutral-200 to-transparent blur-3xl opacity-60" 
            />
            <motion.div 
              style={{ y: y2 }}
              className="absolute bottom-[20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-neutral-200 to-transparent blur-3xl opacity-40" 
            />
          </div>

          <Navigation />
          
          <main className="flex flex-col items-center w-full">
            <Hero />
            <ContractSection />
            <PortfolioBento />
            <ProductsBento />
            <Footer />
          </main>
        </motion.div>
      )}
    </div>
  );
};

export default App;
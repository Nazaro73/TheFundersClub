import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-off-white py-12 px-4 border-t border-neutral-200 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
        
        {/* Brand & Copyright */}
        <div className="text-center md:text-left md:w-1/3">
          <h4 className="font-bold text-xl tracking-tighter">The Founders Club</h4>
          <p className="text-sm text-neutral-500 mt-2">© 2026. Tous droits réservés.</p>
          <p className="text-sm text-neutral-400 mt-4 max-w-xs leading-relaxed">
            Agence digitale pour startups et PME ambitieuses. Nous transformons vos idées en produits.
          </p>
        </div>
        
        {/* SEO Columns: Expertises & Links */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 md:w-2/3 md:justify-end">
          
          {/* Column 1: Expertises (Target Keywords) */}
          <div className="flex flex-col gap-3">
             <h5 className="font-bold text-sm uppercase tracking-widest mb-2 text-neutral-900">Expertises</h5>
             <span className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors cursor-default">Développement React Native</span>
             <span className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors cursor-default">Création MVP Startup</span>
             <span className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors cursor-default">Agence SEO Local Paris</span>
             <span className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors cursor-default">Growth Engineering</span>
             <span className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors cursor-default">Design System & UI/UX</span>
          </div>

          {/* Column 2: Socials */}
          <div className="flex flex-col gap-3">
            <h5 className="font-bold text-sm uppercase tracking-widest mb-2 text-neutral-900">Réseaux</h5>
            <a href="https://www.instagram.com/thefoundersclub_fr/" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors">Instagram</a>
            <a href="https://www.linkedin.com/company/the-founders-club-fr/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors">LinkedIn</a>
            <a href="https://x.com/TheFounderzclub" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-500 hover:text-vibrant-orange transition-colors">X (Twitter)</a>
          </div>

        </div>
      </div>
      
      <div className="mt-12 md:mt-24 w-full flex justify-center text-center">
        <p className="text-[14vw] md:text-[10vw] leading-none font-bold text-neutral-200 select-none uppercase tracking-tighter whitespace-nowrap">
          The Founders Club
        </p>
      </div>
    </footer>
  );
};
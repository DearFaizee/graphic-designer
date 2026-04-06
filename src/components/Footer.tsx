import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-16 px-8 bg-surface-low">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-[1920px] mx-auto">
        <div className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-primary">
          © 2024 THE CURATOR. ALL RIGHTS RESERVED.
        </div>
        
        <div className="flex gap-12">
          <a href="#" className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-on-surface-variant hover:text-on-surface transition-colors">INSTAGRAM</a>
          <a href="#" className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-on-surface-variant hover:text-on-surface transition-colors">LINKEDIN</a>
          <a href="#" className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-on-surface-variant hover:text-on-surface transition-colors">BEHANCE</a>
        </div>
        
        <div className="flex items-center gap-2 font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-primary">
          <MapPin size={14} /> LONDON / REMOTE
        </div>
      </div>
    </footer>
  );
}

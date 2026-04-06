import { motion } from 'motion/react';
import { Type, LayoutGrid, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-8 max-w-[1920px] mx-auto"
    >
      <section className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-0 items-start mb-48">
        <div className="md:col-span-7 pr-0 md:pr-16 order-2 md:order-1">
          <p className="font-sans text-[0.6875rem] tracking-[0.15em] uppercase text-on-surface-variant mb-6">About the designer</p>
          <h1 className="text-6xl md:text-[5rem] lg:text-[7rem] leading-[0.9] tracking-tighter mb-12 -ml-1">
            Intentional design <br />for modern <br />narratives.
          </h1>
          <div className="max-w-xl">
            <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed mb-8">
              I am a multi-disciplinary graphic designer focused on building visual identities that resonate. My practice sits at the intersection of structural precision and expressive minimalism, helping brands articulate their essence through sophisticated visual language.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              With over eight years of experience working with global fashion houses and boutique cultural institutions, I approach every project as a curator—selecting only what is necessary to tell the most compelling story.
            </p>
          </div>
        </div>
        <div className="md:col-span-5 order-1 md:order-2">
          <div className="aspect-[4/5] bg-surface-low overflow-hidden">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAX1abhUkOHX9j9LaysgN6rZ0_beMtkLkZyrNHuhBCjVar_BfW5L4oLlv3vSoNiOW8wiVhThevksHrlPVzDnBPVwr6xDfanDYAFNsAWj4lN3UrohwlXfDUsIhsBrGEzLD-_WyAqwg2snsI9gaKRhrCKQlzWQP1Z_j1T68dc6rVggzX0EAdGrI5aCfCTRtBjaXG3KZ8RVmHGn1bZwMnrgJyrZfDFlCdYMVuypkiko6Of2paxnGtSaYKz7g8mjTFIjsT2T-0FmjHPEOaP"
              alt="Professional headshot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-low -mx-8 px-8 py-32 mb-48">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-sans text-[0.6875rem] tracking-[0.15em] uppercase text-on-surface-variant mb-8">Design Philosophy</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl tracking-tight mb-12 leading-tight font-serif italic">
            "A design is not finished when there is nothing left to add, but when there is nothing left to take away."
          </h2>
          <div className="w-16 h-px bg-outline mx-auto opacity-30"></div>
        </div>
      </section>

      <section className="mb-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-outline-variant/20 border-y border-outline-variant/20">
          {/* Typography */}
          <div className="md:col-span-4 bg-surface py-20 pr-12">
            <Type className="text-primary mb-8" size={32} />
            <h3 className="text-3xl mb-6 tracking-tight font-serif">Typography</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Type is the voice of design. I specialize in bespoke editorial layouts, custom font pairings, and hierarchy systems that prioritize both legibility and personality.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Editorial</span>
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Custom Type</span>
            </div>
          </div>
          {/* Branding */}
          <div className="md:col-span-4 bg-surface py-20 px-0 md:px-12 border-y md:border-y-0 md:border-x border-outline-variant/20">
            <Briefcase className="text-primary mb-8" size={32} />
            <h3 className="text-3xl mb-6 tracking-tight font-serif">Branding</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Creating cohesive ecosystems. From logo development to full-scale brand guidelines, I build identities that remain consistent across every touchpoint.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Identity</span>
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Strategy</span>
            </div>
          </div>
          {/* UI/UX */}
          <div className="md:col-span-4 bg-surface py-20 pl-0 md:pl-12">
            <LayoutGrid className="text-primary mb-8" size={32} />
            <h3 className="text-3xl mb-6 tracking-tight font-serif">UI/UX</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Functional beauty. I translate complex brand stories into intuitive digital experiences, ensuring that aesthetic elegance is matched by seamless usability.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Interface</span>
              <span className="bg-surface-high px-3 py-1 font-sans text-[0.6875rem] uppercase tracking-wider">Prototype</span>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center text-center pb-24">
        <h2 className="text-5xl md:text-7xl tracking-tighter mb-12 font-serif">Let's build <br />something lasting.</h2>
        <button className="bg-primary text-on-primary px-12 py-5 font-sans text-[0.6875rem] tracking-[0.2em] uppercase hover:bg-primary-dim hover:-translate-y-0.5 transition-all duration-300">
          Inquire for 2024
        </button>
      </section>
    </motion.div>
  );
}

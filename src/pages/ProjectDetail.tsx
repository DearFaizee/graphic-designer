import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';

const projectData = {
  'aetherium': {
    title: 'Aetherium: Reimagining Digital Ethereality.',
    category: 'BRANDING & IDENTITY — 2024',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmYL46wmHtm0YaLvboHwkbMrYWc5kVClUbNKN2pbYqDJQescTVbtsBsf43wNnrdlQ1hAu03YPFRdS09wjWFJjRpPlwTc3DFjMgA36SSvrhBSAdxUOyDu9Hsr0xMBE7yilsVReIwPiY5IrijdiMxAqoSOF9jPAm99rxxd404EL-yekBZnDplgkfpnipltA-vzvpzH7Ac3b1kG55MdehpVzIf4ThPkSRFnBX923DZ6rAaBn9LcT0RNq9En9urKkiklGAJVZSQ-HMwRbq',
    client: 'Aetherium Labs',
    role: ['Lead Designer', 'Creative Director'],
    disciplines: ['TYPOGRAPHY', '3D MOTION', 'WEB DESIGN'],
    challenge: 'Aetherium sought to bridge the gap between hard tech infrastructure and human-centric design. The goal was to create a brand language that felt both infinitely scalable and intimately tactile—avoiding the cold, sterile tropes of contemporary SaaS platforms.',
    solution: "We developed a dynamic visual system based on the concept of 'Vaporous Geometry.' By blending rigid grid structures with fluid, light-refracting textures, the identity communicates stability through movement. A custom serif typeface was crafted to ground the digital experience in historical elegance.",
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD7zbipjleNPrBWxxQRHrVMJS37l74nqcx8FiYN_vFwjObY4vqlestD1T0MHwABu5QnuRMWzndnCHPAhZFu8hcl4ARzUozyy5TUhj1d99KcbdOVA-5kpzbJRVS1_9gRAJ1995RjGctvIfqirayY_bMB0Wlerz00gnwYgT7kBvex8EqpRmDrMG9odZhJIyRSYM6TsLpHyMO-T0fN0EL8Y8t2K2R7WaIWSFbALYwC1BHsifTYrN9R-1irOOvOclgUGPRuaGJD2tDa1UOO',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9IMDcWn5Cn4ApanmWjKUn4kWa3oxdu1X49S5O0-lBtPSiObRNYrG3Q8zvCLYlvr1OxoB3UQVwqCVgGDSeV-_uBljJVQ4Z9jz_bPw0O19Fugp_YMfXK4JNk4g5_lpPoKurDVeFilbkIJ0vFMozS5Y5qhXyfvUNI_FMrPYA-oaxYSIZTO_-gvmtPar6J5KTC6xHBRyeBvOJeT17fqqngRFYB7lZxVPz-6Xhcjwp-x8B-llPOrEAGYdJKQu6oEF_z6K6qxMkXnhu7e5O',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMISU-eu_f6IHIxhZbL2i06Jij-F34NgUU8MqvseR-tdd4EGfKWRawl4SrE6zpWgMumuGP9zWEYd_i_VQ3PYjYEWPQ6s2TZlT25dxALz6rLlNmn_AUUd09eIvAaxLSz3iqO5MfpZOrdbnRqU3vVhP5runz69icnb8Wp5H-JalIFsRvKXswj9hpExugWTtL_vnIKCYf6gCX9X-_h7N4Y1_FXFbwShorWdVIMwubeVdieFbUS5YgBAHBiOJxgRAHBHpnC3L-Gq3vt4Jw'
    ],
    fullWidthImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFG_eymPwss6O4XWkJL0gTMyJdGvL3_Fl42x_XV252e5sv-52mgndUusUcbUGzUc0KgFKrcKUocfBnaygEaBh6EJgg4jJUNqBqXTbqtZB1pXFs6ai7ylsB-TRCaAnBrxCa4vPSPT_o130HuO4S5ynuaZprJMpJTC_RFTsEZJ8IQk0xNUe2HBpDDvNnQAv3f19wBTWCxnZZs51GBxJSEITDFGeMubopYPjRM20A4iYlUtJb9Op6RO8eVvNVDFIhBbr9Tk_ujVuRqkJm',
    impact: {
      retention: '+40%',
      awards: '02',
      summary: "The new identity helped Aetherium secure $12M in Series A funding, with investors specifically citing the brand's maturity and clarity as a key differentiator in the market."
    },
    nextProject: {
      id: 'chronos-system',
      title: 'Chronos System'
    }
  }
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectData[id as keyof typeof projectData] || projectData['aetherium'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 lg:pt-32"
    >
      <header className="w-full px-8 mb-24 lg:mb-40">
        <div className="max-w-[1760px] mx-auto">
          <div className="mb-12">
            <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-on-surface-variant block mb-4">{project.category}</span>
            <h1 className="font-serif text-[3.5rem] lg:text-[6rem] leading-[0.95] tracking-tighter text-on-background max-w-4xl italic">{project.title}</h1>
          </div>
          <div className="w-full aspect-[21/9] overflow-hidden bg-surface-low">
            <img
              src={project.heroImage}
              alt="Hero"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
            />
          </div>
        </div>
      </header>

      <section className="w-full px-8 mb-32 lg:mb-56">
        <div className="max-w-[1760px] mx-auto">
          <div className="editorial-grid">
            <div className="col-span-12 lg:col-span-3 mb-16 lg:mb-0">
              <div className="sticky top-40 space-y-12">
                <div>
                  <h4 className="font-sans text-[0.6875rem] tracking-[0.15em] uppercase text-outline mb-4">CLIENT</h4>
                  <p className="text-on-surface font-medium">{project.client}</p>
                </div>
                <div>
                  <h4 className="font-sans text-[0.6875rem] tracking-[0.15em] uppercase text-outline mb-4">ROLE</h4>
                  {project.role.map(r => <p key={r} className="text-on-surface font-medium">{r}</p>)}
                </div>
                <div>
                  <h4 className="font-sans text-[0.6875rem] tracking-[0.15em] uppercase text-outline mb-4">DISCIPLINES</h4>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.disciplines.map(d => (
                      <span key={d} className="px-3 py-1 bg-surface-high text-[0.6875rem] font-medium tracking-wide">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-start-5 lg:col-span-7 space-y-24">
              <div>
                <h2 className="font-serif text-3xl mb-8 border-b border-outline-variant/20 pb-4 italic">The Challenge</h2>
                <p className="font-sans text-lg lg:text-xl leading-[1.8] text-on-surface-variant max-w-2xl">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-3xl mb-8 border-b border-outline-variant/20 pb-4 italic">The Solution</h2>
                <p className="font-sans text-lg lg:text-xl leading-[1.8] text-on-surface-variant max-w-2xl">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full mb-32 lg:mb-56 space-y-8">
        <div className="w-full px-8">
          <div className="max-w-[1760px] mx-auto bg-surface-low p-12 lg:p-32 overflow-hidden">
            <img
              src={project.gallery[0]}
              alt="Project Detail 1"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover shadow-2xl scale-110 -rotate-2"
            />
          </div>
        </div>
        <div className="px-8">
          <div className="max-w-[1760px] mx-auto editorial-grid">
            <div className="col-span-12 lg:col-span-7 bg-surface-low aspect-square flex items-center justify-center p-16">
              <img
                src={project.gallery[1]}
                alt="Project Detail 2"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-12 lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="bg-surface-low aspect-[4/5] overflow-hidden">
                <img
                  src={project.gallery[2]}
                  alt="Project Detail 3"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-primary p-12 text-on-primary">
                <h3 className="font-serif text-2xl italic mb-4">A Study in Light</h3>
                <p className="font-sans text-sm leading-relaxed opacity-80">
                  The interaction of light and surface became our primary design tool, allowing the interface to feel alive under the user's cursor.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full px-8 pt-8">
          <div className="max-w-[1760px] mx-auto">
            <div className="w-full h-[614px] bg-surface-low overflow-hidden">
              <img
                src={project.fullWidthImage}
                alt="Full Width"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-8 mb-40 lg:mb-64">
        <div className="max-w-[1760px] mx-auto border-t border-outline-variant/30 pt-24">
          <div className="editorial-grid">
            <div className="col-span-12 lg:col-span-4 mb-12">
              <h2 className="font-serif text-5xl lg:text-6xl tracking-tighter italic">Results & Impact</h2>
            </div>
            <div className="col-span-12 lg:col-start-6 lg:col-span-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-4">
                  <span className="font-serif text-5xl text-primary">{project.impact.retention}</span>
                  <p className="text-on-surface-variant font-sans text-[0.6875rem] tracking-widest uppercase">Increase in User Retention</p>
                </div>
                <div className="space-y-4">
                  <span className="font-serif text-5xl text-primary">{project.impact.awards}</span>
                  <p className="text-on-surface-variant font-sans text-[0.6875rem] tracking-widest uppercase">International Design Awards</p>
                </div>
                <div className="col-span-1 md:col-span-2 pt-8">
                  <p className="font-sans text-lg leading-relaxed text-on-surface-variant">
                    {project.impact.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-surface-low py-32 lg:py-56 px-8 relative overflow-hidden group cursor-pointer transition-colors hover:bg-surface-highest">
        <Link to={`/project/${project.nextProject.id}`} className="max-w-[1760px] mx-auto flex flex-col items-center text-center">
          <span className="font-sans text-[0.6875rem] tracking-[0.3em] uppercase text-outline mb-12 block">UP NEXT</span>
          <h2 className="font-serif text-6xl lg:text-9xl tracking-tighter text-on-background italic group-hover:scale-105 transition-transform duration-700">
            {project.nextProject.title}
          </h2>
          <div className="mt-16 flex items-center space-x-4">
            <div className="h-[1px] w-12 bg-on-background/30 group-hover:w-24 transition-all duration-500"></div>
            <span className="font-sans text-[0.6875rem] tracking-widest uppercase text-on-surface-variant">View Project</span>
            <div className="h-[1px] w-12 bg-on-background/30 group-hover:w-24 transition-all duration-500"></div>
          </div>
        </Link>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[20vw] opacity-[0.02] pointer-events-none select-none whitespace-nowrap uppercase italic">
          Next Project
        </div>
      </section>
    </motion.div>
  );
}

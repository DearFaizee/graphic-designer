import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 'aetherium',
    title: 'Aurelius Fragrances',
    category: 'BRANDING — 2024',
    description: 'A complete visual identity for a luxury olfactory house, emphasizing architectural precision and timeless typography.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeFFcH6yFpVjKVsphjFO6g8bk-Yv5OBPJ1McQc4Vq3Xo6BDXqM2j3HvdsM3-N3ocDLZPPrX1bCdHHYJy1NIzIWSf0QEubYHe4AcIPhEARvCMw2L3uByjiPjZJ0W84Kuz2_-E8tniYCp4HtSFKv8Ledde20znC6bQoCjuqneUsxCuhEmLE8hQra96xvTGSOIRWA60Iunhy7jwJBS3fHHeT3DJc3ZXg0ppaJeqiIboz78-ST-1Hdn6ycWxUleopga_etyq72BuPfy3cf',
    layout: 'full'
  },
  {
    id: 'shift-journal',
    title: 'The Shift Journal',
    category: 'EDITORIAL',
    description: 'Avant-garde editorial magazine layout with bold serif typography.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlS0vcd8K2kZYq2eCbB8HqJq-NTnHUpU-lIj3yLwhUbaPzmpklxn-GT4wLY6YOEdJxEXd8Q5633gq0ayx9eKtJRcr1nseew6mBHdoADluNltdBKQgIWpXGzIQE38KNnJD1gWnurPg68K2kpfhtvFP-vbb80n0Rt-M4lKViOBp5zHtWxPR_KBLFk28sf7xhcoIeZmau_Metmk3PdRXFKZwXCbnTfN8yBDJlXAmfOEOnOnQlLFrCW-3JbfzbSLOIoGfc3COzMxdll5-h',
    layout: 'asymmetric-left'
  },
  {
    id: 'lumina-app',
    title: 'LUMINA App',
    category: 'DIGITAL EXPERIENCE',
    description: 'Digital interface design showcasing a minimal mobile app with clean lines.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUwKEaXXEU7KWyqF2BCY0AebKce_ENplqVNTv-jeP1lrui79SM1Zkl4033WqSXkoKIMm7wwSRAoFziYZ-VETZ-s5oBhaRHGkCTAy3Kz_SLU8PB1SyL0IusJXhfSWep2vq0-t7DweEpeurw1bOJB-OigFFI3jIzfTMVWGt8e4P-YeRrtzWnFfAeusGYz3uHQ_mOpBarQl9pqIZNsfHJAufZX8hzWgZheqZNhJM4PbhBrZ3ol9TEQohpImggYuGR5uvAuqVnVTd9aoFj',
    layout: 'asymmetric-right'
  },
  {
    id: 'monolith-studio',
    title: 'Monolith Studio',
    category: 'IDENTITY',
    description: 'Structural identity for a Tokyo-based architecture firm.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUoY34ryaZ5MaZFR3hEmHMxHq4ThoymJ6SMA1cM7gIguocdQBpeIoh9V7XM8GRqaBRZrQaACmMrbOXdwzgx50PbWEkdqaiNRB98-7anZhVg3Uh7IjZzqJgxT4KpP_M0Podp8xGGb433ZtMI3NXQJhtZF5qkx98gVUbEOLxkMa2afLXnwdifJaRxt8elhe09eUm9twisH2vSJxjjujjpDBVutEBVq07Pc_CivFioOTN2ugRWibh9W6_53bPvxC7-7AIkKGRIE4_GhhM',
    layout: 'grid-left'
  },
  {
    id: 'flora-skincare',
    title: 'Flora Skincare',
    category: 'PACKAGING',
    description: 'Premium packaging design for high-end skincare bottles.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXQEQ3jBvNKZPhf57MyzNLhkwWzdlgS_uWowt8O6e43wTTX6fTQMqb3YKlqzlNgU3p04NhlzxkXP_fQmsy52EER3vNwqcWdip6SCXaG16EwDCDSV7xJ_5uKXHlDyLHMrX22vCHaxvec-WjNBaX72XC_DoW0zDPCRYFoxsLMYx_HMjpZM-1WOCSDMBw9zMZl1qCRmGQzbr2wXhxwYnrDAMfLpLYyYwG0LD_kB_kqKTQtb6Pk79xzBS8UrdTKUavAgw6v6L7INnV7R0v',
    layout: 'grid-right'
  }
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-40 pb-20 px-8 max-w-[1920px] mx-auto"
    >
      <header className="mb-32">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-12 md:col-span-8">
            <h1 className="text-[clamp(3.5rem,10vw,7rem)] leading-[0.9] font-medium tracking-tighter text-on-surface">
              Elevating brands <br /> through <i className="font-serif">intentional</i> <br /> graphic systems.
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 pb-4">
            <p className="text-on-surface-variant text-lg max-w-sm leading-relaxed font-light">
              A multi-disciplinary design studio focused on high-end editorial layouts, minimalist branding, and digital clarity.
            </p>
            <div className="mt-8">
              <button className="bg-primary text-on-primary px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all hover:bg-primary-dim hover:-translate-y-0.5">
                VIEW SERVICES
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="space-y-40">
        {/* Project 01: Full Width */}
        <section className="group relative cursor-pointer">
          <Link to="/project/aetherium">
            <div className="aspect-[21/9] w-full overflow-hidden bg-surface-low">
              <img
                src={projects[0].image}
                alt={projects[0].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-8 flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="max-w-xl">
                <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline">{projects[0].category}</span>
                <h2 className="text-5xl mt-2 font-serif italic">{projects[0].title}</h2>
              </div>
              <p className="font-sans text-sm text-on-surface-variant max-w-xs leading-relaxed">
                {projects[0].description}
              </p>
            </div>
          </Link>
        </section>

        {/* Asymmetric Grid */}
        <section className="grid grid-cols-12 gap-x-8 gap-y-32">
          {/* Project 02 */}
          <div className="col-span-12 md:col-span-7 group">
            <Link to="/project/shift-journal">
              <div className="aspect-[4/5] bg-surface-low overflow-hidden">
                <img
                  src={projects[1].image}
                  alt={projects[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex justify-between items-baseline">
                <h3 className="text-3xl font-serif">{projects[1].title}</h3>
                <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline">{projects[1].category}</span>
              </div>
            </Link>
          </div>

          {/* Project 03 */}
          <div className="col-span-12 md:col-span-4 md:col-start-9 mt-0 md:mt-40 group">
            <Link to="/project/lumina-app">
              <div className="aspect-[3/4] bg-surface-high overflow-hidden">
                <img
                  src={projects[2].image}
                  alt={projects[2].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline">{projects[2].category}</span>
                <h3 className="text-3xl mt-2 font-serif italic">{projects[2].title}</h3>
              </div>
            </Link>
          </div>

          {/* Project 04 */}
          <div className="col-span-12 md:col-span-5 group">
            <Link to="/project/monolith-studio">
              <div className="aspect-square bg-surface-low overflow-hidden">
                <img
                  src={projects[3].image}
                  alt={projects[3].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:rotate-1 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-3xl font-serif">{projects[3].title}</h3>
                <p className="text-sm mt-2 text-on-surface-variant font-sans">{projects[3].description}</p>
              </div>
            </Link>
          </div>

          {/* Project 05 */}
          <div className="col-span-12 md:col-span-6 md:col-start-7 group">
            <Link to="/project/flora-skincare">
              <div className="aspect-[16/10] bg-surface-highest overflow-hidden">
                <img
                  src={projects[4].image}
                  alt={projects[4].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex justify-between items-baseline">
                <h3 className="text-3xl font-serif">{projects[4].title}</h3>
                <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline">{projects[4].category}</span>
              </div>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-surface-low py-32 px-12 text-center flex flex-col items-center -mx-8">
          <h2 className="text-5xl md:text-7xl font-serif max-w-4xl leading-tight">
            Interested in starting <br /> a <i className="italic">new project</i> together?
          </h2>
          <div className="mt-12 flex flex-col md:flex-row gap-6">
            <Link to="/contact" className="bg-primary text-on-primary px-12 py-5 font-bold tracking-[0.2em] uppercase text-xs hover:bg-primary-dim transition-all">
              GET IN TOUCH
            </Link>
            <button className="border border-outline-variant/20 px-12 py-5 font-bold tracking-[0.2em] uppercase text-xs hover:bg-surface-high transition-all">
              DOWNLOAD PDF FOLIO
            </button>
          </div>
        </section>
      </main>
    </motion.div>
  );
}

import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-8 max-w-[1920px] mx-auto"
    >
      <header className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
        <div className="md:col-span-8">
          <h1 className="text-[clamp(3.5rem,10vw,8rem)] leading-[0.9] tracking-tighter mb-8 font-serif">
            Let’s build <br />
            <span className="italic">something</span> lasting.
          </h1>
          <p className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Based in London, working globally. Currently accepting select commissions for brand identity, editorial design, and digital experiences for 2024 & 2025.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-32">
        {/* Left Side: Contact Information */}
        <div className="lg:col-span-4 space-y-16">
          <div>
            <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline mb-6 block">Direct Reach</span>
            <a className="font-serif text-3xl md:text-4xl text-on-surface hover:text-primary-dim transition-colors block mb-4" href="mailto:hello@thecurator.com">
              hello@thecurator.com
            </a>
            <p className="font-sans text-sm text-on-surface-variant">Expect a response within 48 hours.</p>
          </div>

          <div className="space-y-12">
            <div>
              <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline mb-6 block">Social Ecosystem</span>
              <div className="flex flex-col gap-4">
                <a className="font-serif text-2xl text-on-surface flex items-center gap-4 group transition-transform active:translate-y-[-2px]" href="#">
                  INSTAGRAM
                  <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                </a>
                <a className="font-serif text-2xl text-on-surface flex items-center gap-4 group transition-transform active:translate-y-[-2px]" href="#">
                  LINKEDIN
                  <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                </a>
                <a className="font-serif text-2xl text-on-surface flex items-center gap-4 group transition-transform active:translate-y-[-2px]" href="#">
                  BEHANCE
                  <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                </a>
              </div>
            </div>

            <div className="bg-surface-low p-8 space-y-4">
              <span className="font-sans text-[0.6875rem] tracking-[0.2em] uppercase text-outline block">Office Hours</span>
              <p className="font-sans text-on-surface">Mon — Fri <br /> 09:00 — 18:00 GMT</p>
            </div>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="lg:col-span-8 bg-surface-lowest p-8 md:p-16 lg:p-20">
          <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative">
                <label className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-outline block mb-2">Your Name</label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline/30 focus:ring-0 focus:border-primary transition-all py-3 px-0 font-sans text-lg text-on-surface placeholder:text-outline-variant/50"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-outline block mb-2">Email Address</label>
                <input
                  className="w-full bg-transparent border-0 border-b border-outline/30 focus:ring-0 focus:border-primary transition-all py-3 px-0 font-sans text-lg text-on-surface placeholder:text-outline-variant/50"
                  placeholder="john@example.com"
                  type="email"
                />
              </div>
            </div>

            <div className="relative">
              <label className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-outline block mb-2">Inquiry Type</label>
              <select className="w-full bg-transparent border-0 border-b border-outline/30 focus:ring-0 focus:border-primary transition-all py-3 px-0 font-sans text-lg text-on-surface appearance-none cursor-pointer">
                <option>Brand Identity</option>
                <option>Editorial Design</option>
                <option>Digital / Web Design</option>
                <option>Consultation</option>
                <option>Other</option>
              </select>
            </div>

            <div className="relative">
              <label className="font-sans text-[0.6875rem] tracking-[0.1em] uppercase text-outline block mb-2">Project Brief</label>
              <textarea
                className="w-full bg-transparent border-0 border-b border-outline/30 focus:ring-0 focus:border-primary transition-all py-3 px-0 font-sans text-lg text-on-surface placeholder:text-outline-variant/50 resize-none"
                placeholder="Tell me about your vision, goals, and timeline..."
                rows={5}
              ></textarea>
            </div>

            <div className="pt-6">
              <button className="group flex items-center justify-between w-full md:w-auto md:min-w-[280px] bg-primary text-on-primary px-10 py-6 font-sans tracking-[0.2em] uppercase text-xs hover:bg-primary-dim transition-all active:translate-y-[2px]" type="submit">
                <span>Send Message</span>
                <ArrowRight className="ml-8 group-hover:translate-x-2 transition-transform" size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <section className="mt-32 w-full aspect-[21/9] overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuALN5bonnlitEvFPOY_ij5UAwbv01qw7CDXHYg0Cs98GODg8drli-teog2NAwjmZH_FsZR5IpuUInBPZyMED6Tj9zgpYxcyQE-kLK-aSi2WYT3fNYT4uGXc_8gE0in1nPyv_VBpVQd3OGe2vfs4WTt8C5xlhrXlnBOsxgF-oaxZ37BxpShj2zN-kWE_Y7p5T_VApE_OmD2xXGAvm_yMghPzmCXePq2XZeYrSXjJZomDoEITMthXK_3jMVe30_3kJo8R7EFUtiyFoq_a"
          alt="Studio"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale opacity-80 hover:opacity-100 transition-opacity duration-700"
        />
      </section>
    </motion.div>
  );
}

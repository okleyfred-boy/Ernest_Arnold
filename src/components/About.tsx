import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0a0a0a] text-white overflow-hidden border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none text-zinc-300">
              A BIT ABOUT <span className="text-amber-500 italic font-black">ME</span>.
            </h2>
            <div className="space-y-8 text-zinc-400 text-xl font-medium leading-relaxed max-w-xl">
              <p>
                I am a multidisciplinary developer focused on creating digital products that are as functional as they are beautiful. I bridge the gap between complex engineering and elegant design.
              </p>
              <p>
                My philosophy is simple: <span className="text-white italic">Cut the noise.</span> I believe in minimalist interfaces that prioritize user experience and performance above all else.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-12">
              <div>
                <h3 className="text-amber-500 text-xs font-black uppercase tracking-widest mb-4 italic">Design Mastery</h3>
                <p className="text-white font-bold text-lg">UI/UX, Visual Branding</p>
                <p className="text-zinc-500 text-sm mt-1">Motion Design & Prototyping</p>
              </div>
              <div>
                <h3 className="text-amber-500 text-xs font-black uppercase tracking-widest mb-4 italic">Engineering</h3>
                <p className="text-white font-bold text-lg">React, Next.js, Node</p>
                <p className="text-zinc-500 text-sm mt-1">High Performance Systems</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img
                src="https://picsum.photos/seed/developer-profile/800/800"
                alt="Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-zinc-950/20 pointer-events-none" />
            </div>
            {/* Geometric accents */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-orange-500/30 rounded-full" />
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border border-white/10 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

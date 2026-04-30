import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#080808] pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Bold Text */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="text-amber-500 font-mono text-sm mb-6 tracking-[0.4em] uppercase italic block">
              Senior Creative Developer
            </span>
            <h1 className="text-5xl md:text-[80px] leading-[1] font-black tracking-tighter mb-4 text-zinc-300 uppercase">
              FRED OKLEY TETTEH
            </h1>
            <h2 className="text-7xl md:text-[120px] leading-[0.8] font-black tracking-tighter mb-10 text-zinc-500">
              CRAFTING <span className="text-zinc-700 italic">CODE.</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-10 font-medium leading-relaxed">
              Specializing in high-performance digital experiences that convert users into loyal customers.
            </p>
            
            <div className="flex flex-wrap items-center gap-8">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-amber-500 text-black px-10 py-5 rounded-full font-black uppercase tracking-widest text-xs shadow-2xl shadow-amber-500/20 transition-all hover:bg-white"
              >
                Selected Work
              </motion.a>
              
              <div className="flex gap-4">
                <div className="flex -space-x-3">
                  {['JS', 'TS', 'UX'].map((tech) => (
                    <div 
                      key={tech}
                      className="w-12 h-12 rounded-full border-2 border-[#080808] bg-zinc-900 flex items-center justify-center text-[10px] font-black text-white hover:z-10 cursor-default transition-transform hover:-translate-y-1"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
                <div className="text-[10px] text-zinc-500 flex flex-col justify-center font-mono leading-tight tracking-widest uppercase">
                  <span>STACK PREFERENCE</span>
                  <span className="text-amber-500/50">v2.0.4.READY</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visual Accent */}
        <div className="lg:col-span-5 hidden lg:block relative h-[600px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="absolute inset-0 bg-zinc-900 rounded-[4rem] border border-zinc-800 overflow-hidden shadow-3xl"
          >
            <img
              src="https://picsum.photos/seed/folio-accent/1200/1600?grayscale"
              alt="Design Accent"
              className="w-full h-full object-cover opacity-60 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent" />
          </motion.div>
          {/* Floating Element */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl text-black shadow-2xl z-20"
          >
            <div className="text-4xl font-black italic mb-2 tracking-tighter">05+</div>
            <div className="text-[10px] font-black uppercase tracking-widest leading-none">Years of Design<br/>Excellence</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

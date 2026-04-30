import { motion } from 'motion/react';
import { Heart, Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 bg-[#080808] border-t border-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div>
            <div className="text-3xl font-black tracking-tighter flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full"></div>
              FRED<span className="italic text-zinc-600">.OKLEY</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-xs font-medium">
              Transforming complex digital visions into high-performance, minimalist realities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-6 italic">Navigation</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><a href="#home" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">Home</a></li>
                <li><a href="#projects" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">Work</a></li>
                <li><a href="#contact" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">Connect</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-6 italic">Social</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">Twitter</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">LinkedIn</a></li>
                <li><a href="#" className="text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">Github</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-6 italic">Monetize</h4>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-black text-xs shadow-2xl hover:bg-amber-500 transition-colors uppercase tracking-widest"
              >
                <Coffee size={18} />
                Support My Work
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
            &copy; {new Date().getFullYear()} Fred Okley Tetteh. Handcrafted with <Heart size={14} className="text-amber-500 fill-amber-500" />
          </p>
          <div className="flex gap-8 text-zinc-600 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-amber-500 transition-colors italic">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors italic">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

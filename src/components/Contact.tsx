import { motion } from 'motion/react';
import { Mail, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
        >
          <span className="text-amber-500 font-mono text-sm mb-4 tracking-[0.3em] uppercase italic block">Get in touch</span>
          <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none text-zinc-300">
            LET'S BUILD <br /> <span className="text-zinc-800 italic">TOGETHER</span>.
          </h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-[3rem] p-12 h-full flex flex-col justify-between">
              <p className="text-zinc-400 text-2xl font-medium leading-relaxed italic">
                "The best way to predict the future is to create it."
              </p>
              
              <div className="space-y-8 mt-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 rounded-3xl bg-black flex items-center justify-center border border-zinc-800 group-hover:border-amber-500 transition-colors">
                    <Mail className="text-amber-500" size={28} />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-widest font-black italic">Email Me</p>
                    <p className="text-white font-black text-xl">fred@okley.digital</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-[3rem] p-8 md:p-16"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 px-1 italic">Your Name</label>
                  <input
                    type="text"
                    className="w-full bg-[#080808] border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white transition-all font-bold"
                    placeholder="Marcus Digital"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 px-1 italic">Your Email</label>
                  <input
                    type="email"
                    className="w-full bg-[#080808] border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white transition-all font-bold"
                    placeholder="marcus@digital.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4 px-1 italic">Project Brief</label>
                <textarea
                  className="w-full bg-[#080808] border border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:border-amber-500 text-white transition-all min-h-[180px] font-bold resize-none"
                  placeholder="Tell me about your unique vision..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-white text-black font-black uppercase tracking-[0.2em] py-6 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-2xl shadow-amber-500/10 text-xs"
              >
                Launch Conversation
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

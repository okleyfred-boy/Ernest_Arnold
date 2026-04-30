import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Redesign',
    category: 'Full Stack Development',
    image: 'https://picsum.photos/seed/project1/800/600',
    tags: ['React', 'Stripe', 'Node'],
  },
  {
    title: 'Health & Wellness App',
    category: 'UI/UX Design',
    image: 'https://picsum.photos/seed/project2/800/600',
    tags: ['Figma', 'React Native'],
  },
  {
    title: 'Real Estate Platform',
    category: 'Web Application',
    image: 'https://picsum.photos/seed/project3/800/600',
    tags: ['Next.js', 'Firebase'],
  },
  {
    title: 'AI Visual Analytics',
    category: 'Dashboard Design',
    image: 'https://picsum.photos/seed/project4/800/600',
    tags: ['D3.js', 'Tailwind'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#080808] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-zinc-800 pb-8 mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-4 italic text-zinc-300">SELECTED WORK</h2>
            <p className="text-zinc-500 text-sm font-mono tracking-widest uppercase">
              Displaying 04/12 Active Projects
            </p>
          </div>
          <a href="#" className="bg-white text-black px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-colors">
            All Projects
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 flex flex-col justify-between hover:border-amber-500 hover:scale-[1.02] transition-all cursor-default overflow-hidden relative"
            >
              <div className="w-full aspect-square bg-zinc-800 rounded-2xl mb-8 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-50 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent group-hover:opacity-0 transition-opacity" />
              </div>
              
              <div>
                <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] italic">
                  {project.category}
                </span>
                <h3 className="text-2xl font-black tracking-tighter mt-2 group-hover:text-amber-500 transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[8px] font-black uppercase tracking-widest text-zinc-600 border border-zinc-800 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Monetization / Store Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 bg-amber-500 rounded-[2rem] p-8 flex flex-col justify-between text-black relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-black/10 rounded-full blur-2xl group-hover:bg-black/20 transition-all" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                <ExternalLink size={24} />
              </div>
              <h3 className="text-4xl font-black italic leading-[0.9] tracking-tighter mb-4">
                PROJECT<br />TEMPLATES
              </h3>
              <p className="text-sm font-bold opacity-80 max-w-[200px]">
                Exclusive high-performance React and Figma assets for developers.
              </p>
            </div>

            <button className="relative z-10 w-full py-4 bg-black text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl">
              Visit Shop — $24.00
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

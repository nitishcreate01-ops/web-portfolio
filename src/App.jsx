import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { 
  ShoppingBag, Zap, CheckCircle2, ArrowRight, Star, Quote, 
  ChevronLeft, ChevronRight, Cpu, Globe2, Layout, Code2, 
  BarChart, Terminal, ArrowLeft 
} from 'lucide-react';

// --- SUB-COMPONENT: CASE STUDY VIEW ---
const ProjectDetail = ({ project, onBack }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto px-8 py-20 cursor-auto"
  >
    <div className="max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-12 uppercase tracking-widest font-mono text-xs">
        <ArrowLeft size={16} /> Close Case Study
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div className="text-left text-white">
          <span className="text-indigo-400 font-mono text-sm uppercase tracking-widest">{project.category}</span>
          <h1 className="text-6xl font-bold mt-4 mb-8 tracking-tighter italic uppercase leading-none">{project.title}</h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-8">{project.desc}</p>
          <button className="bg-white text-black px-10 py-4 rounded-2xl font-bold hover:bg-indigo-500 hover:text-white transition-all uppercase tracking-widest text-xs">Visit Live Site</button>
        </div>
        <div className="rounded-[3rem] overflow-hidden border border-white/10 h-[500px]">
          <img src={project.image} alt="" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // --- SMOOTH MAGNETIC CURSOR ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 35, stiffness: 300, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [mouseX, mouseY]);

  // --- DATA ---
  const techStack = ["WordPress", "Shopify", "WooCommerce", "React", "Tailwind", "Node.js", "Liquid", "PHP", "Framer Motion", "Next.js"];

  const stats = [
    { label: "Conversion Lift", value: "45%+", icon: <Zap className="text-emerald-400" /> },
    { label: "Page Speed", value: "99/100", icon: <Globe2 className="text-blue-400" /> },
    { label: "Revenue Generated", value: "$2M+", icon: <ShoppingBag className="text-indigo-400" /> },
  ];

  const projects = [
    { title: "The Artisan Market", category: "E-Commerce", stack: "Shopify / Liquid", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200", desc: "A bespoke headless Shopify experience for a luxury watch brand." },
    { title: "SaaS Launchpad", category: "Landing Pages", stack: "React / GSAP", image: "https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=1200", desc: "High-conversion landing page designed for maximum lead generation." },
    { title: "Global Supply", category: "Performance", stack: "WooCommerce / PHP", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200", desc: "Enterprise-level inventory optimization for global commerce." },
    { title: "Aura Skincare", category: "E-Commerce", stack: "Shopify / Tailwind", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=1200", desc: "Modern storefront with a focus on immersive product storytelling and speed." },
    { title: "Nebula AI", category: "Landing Pages", stack: "Next.js / Framer", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200", desc: "Futuristic dark-themed landing page for a silicon-valley AI startup." },
    { title: "Vanguard Realty", category: "Performance", stack: "WordPress / React", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200", desc: "Fast-loading real estate portal with custom interactive map integration." }
  ];

  const processSteps = [
    { title: "01 Discovery", desc: "Identifying conversion bottlenecks." },
    { title: "02 Strategy", desc: "Architecting the UX and choosing the stack." },
    { title: "03 Execution", desc: "High-performance coding and SEO focus." },
    { title: "04 Growth", desc: "Post-launch testing and optimization." }
  ];

  const testimonials = [
    { name: "Sarah Jenkins", role: "CEO, Aura Fashion", text: "Load speeds dropped by 60% and sales doubled instantly.", rating: 5 },
    { name: "Mark Thorne", role: "Founder, TechLaunch", text: "A 12% conversion rate. Simply world-class engineering.", rating: 5 }
  ];

  const filteredProjects = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <div className="bg-[#050505] text-white selection:bg-indigo-500/30 overflow-x-hidden font-sans cursor-none scroll-smooth">
      
      {/* MAGNETIC CURSOR */}
      <motion.div className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[999] mix-blend-difference" style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }} />

      <AnimatePresence>
        {selectedProject && <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />}
      </AnimatePresence>

      {/* 1. NAV */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-full flex gap-10 items-center">
        <span className="font-bold tracking-tighter text-indigo-400 uppercase">Architect</span>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-medium text-slate-400">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#process" className="hover:text-white transition-colors">Methodology</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      {/* 2. HERO */}
      <section className="relative min-h-screen flex items-center px-8 max-w-7xl mx-auto">
        <div className="absolute top-40 right-10 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px] -z-10 animate-pulse" />
        <div className="w-full text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }} 
            className="text-7xl md:text-[11rem] font-bold leading-[0.8] tracking-tighter mb-12 uppercase italic"
          >
            Visual <br /> <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 tracking-widest">Logic.</span>
          </motion.h1>
          <p className="max-w-md text-slate-400 text-xl leading-relaxed border-l-2 border-indigo-500 pl-8 font-light italic uppercase tracking-tighter">
            Engineering high-performance storefronts for the next generation of commerce.
          </p>
        </div>
      </section>

      {/* 3. TECH MARQUEE */}
      <div className="py-20 bg-white/[0.02] border-y border-white/5 overflow-hidden">
        <motion.div className="flex whitespace-nowrap gap-24" animate={{ x: [0, -1500] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="text-6xl font-black text-white/[0.03] uppercase italic tracking-tighter transition-colors hover:text-indigo-500/30">{tech}</span>
          ))}
        </motion.div>
      </div>

      {/* 4. STATS */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {stats.map((stat, i) => (
          <div key={i} className="p-12 rounded-[3rem] bg-white/5 border border-white/10 text-center hover:bg-white/[0.08] transition-all">
            <div className="flex justify-center mb-8">{stat.icon}</div>
            <div className="text-6xl font-bold mb-3 tracking-tighter">{stat.value}</div>
            <p className="text-slate-500 uppercase text-xs tracking-[0.3em] font-bold">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* 5. WORK GALLERY */}
      <section id="work" className="py-40 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <h2 className="text-6xl font-black italic tracking-tighter uppercase opacity-80">Portfolio</h2>
          <div className="flex bg-white/5 p-2 rounded-2xl border border-white/10">
            {['All', 'E-Commerce', 'Landing Pages'].map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-3 rounded-xl text-xs font-bold transition-all ${activeCategory === cat ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.title} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(project)}
                className="group relative h-[650px] rounded-[4rem] overflow-hidden bg-white/5 border border-white/10 cursor-none"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <motion.img 
                    src={project.image} 
                    className="w-full absolute top-0 object-cover grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100 transition-all duration-[3500ms] ease-[cubic-bezier(0.45,0,0.55,1)] group-hover:translate-y-[-50%]" 
                    alt="" 
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-16 text-left">
                  <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-4">{project.category}</span>
                  <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-4 text-white leading-none">{project.title}</h3>
                  <div className="flex items-center gap-4 text-white/50 font-bold uppercase tracking-widest text-[10px] mt-6 group-hover:text-white transition-colors">
                    Explore Details <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 6. METHODOLOGY */}
      <section id="process" className="py-40 px-8 max-w-7xl mx-auto bg-indigo-600/5 rounded-[5rem] border border-indigo-500/10 text-center">
        <h2 className="text-5xl font-bold mb-20 italic tracking-tight uppercase">Strategic Methodology</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {processSteps.map((step, i) => (
            <div key={i} className="relative p-10 group">
              <div className="text-8xl font-black text-white/[0.03] absolute -top-8 left-1/2 -translate-x-1/2 group-hover:text-indigo-500/10 transition-colors pointer-events-none">{i+1}</div>
              <h4 className="text-xl font-bold mb-6 relative z-10 uppercase tracking-tighter text-white">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed relative z-10">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-40 px-8 text-center max-w-5xl mx-auto">
        <Quote className="text-indigo-500/10 w-32 h-32 mx-auto mb-12" />
        <AnimatePresence mode="wait">
          <motion.div key={activeTestimonial} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
            <p className="text-4xl md:text-5xl font-medium italic mb-12 tracking-tight leading-tight uppercase">"{testimonials[activeTestimonial].text}"</p>
            <h4 className="text-2xl font-bold text-white uppercase italic">{testimonials[activeTestimonial].name}</h4>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-6 mt-16">
          <button onClick={() => setActiveTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length)} className="p-5 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"><ChevronLeft /></button>
          <button onClick={() => setActiveTestimonial(prev => (prev + 1) % testimonials.length)} className="p-5 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"><ChevronRight /></button>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer id="contact" className="py-60 text-center border-t border-white/5 relative">
        <h3 className="text-6xl md:text-9xl font-bold italic tracking-tighter uppercase mb-12 opacity-5">Contact</h3>
        <div className="relative z-10">
          <a href="mailto:hello@yourname.dev" className="text-4xl md:text-7xl font-black hover:text-indigo-400 transition-all duration-500 tracking-tighter underline underline-offset-[24px] decoration-white/10 uppercase italic">
            Let's Scale Together.
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
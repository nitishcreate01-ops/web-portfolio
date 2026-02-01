import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useInView, animate } from 'framer-motion';
import {
  ShoppingBag, Zap, CheckCircle2, ArrowRight, Star, Quote,
  ChevronLeft, ChevronRight, Globe2, BarChart, Terminal,
  ArrowLeft, ExternalLink, Download, FileText, X, Code2, Layout, Database
} from 'lucide-react';

/**
 * COMPONENT: Counter
 */
const Counter = ({ value, duration = 2 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      const numericValue = parseInt(value.replace(/\D/g, ''));
      const controls = animate(0, numericValue, {
        duration,
        onUpdate: (latest) => setDisplayValue(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [inView, value, duration]);

  return <span ref={ref}>{displayValue}{value.includes('%') ? '%' : value.includes('+') ? ' K+' : ''}</span>;
};

/**
 * COMPONENT: ResumeModal
 */
const ResumeModal = ({ isOpen, onClose }) => {
  const skills = [
    { icon: <Layout size={16} />, label: "Frontend", items: "React, GSAP, Tailwind" },
    { icon: <Database size={16} />, label: "Platforms", items: "Shopify, WordPress, Webflow" },
    { icon: <Code2 size={16} />, label: "Languages", items: "Liquid, PHP, JavaScript" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 backdrop-blur-2xl bg-black/60"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
            className="bg-[#0a0a0a] border border-white/10 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl relative"
          >
            <button onClick={onClose} className="absolute top-8 right-8 p-2 text-slate-400 hover:text-white transition-colors z-10">
              <X size={24} />
            </button>
           
            <div className="p-12">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/30">
                  <FileText className="text-indigo-400" size={32} />
                </div>
                <div className="text-left">
                  <h2 className="text-3xl font-bold italic tracking-tighter uppercase text-white leading-none">Professional Resume</h2>
                  <p className="text-slate-500 text-xs uppercase tracking-widest mt-2 font-mono">Nitish Jha — Senior Architect</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {skills.map((skill, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 text-left">
                    <div className="text-indigo-400 mb-3">{skill.icon}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">{skill.label}</div>
                    <div className="text-xs text-slate-200 font-medium">{skill.items}</div>
                  </div>
                ))}
              </div>
             
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-3 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 uppercase tracking-widest text-xs"
                >
                  <Download size={18} /> Download Full PDF
                </a>
                <button
                  onClick={onClose}
                  className="px-10 py-5 rounded-2xl font-bold text-slate-400 border border-white/10 hover:bg-white/5 transition-all uppercase tracking-widest text-xs"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * COMPONENT: ProjectDetail
 */
const ProjectDetail = ({ project, onBack }) => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto px-8 py-20 cursor-auto"
  >
    <div className="max-w-7xl mx-auto font-sans">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-12 uppercase tracking-widest font-mono text-xs transition-colors">
        <ArrowLeft size={16} /> Back to Gallery
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 text-left text-white">
        <div>
          <span className="text-indigo-400 font-mono text-sm uppercase tracking-widest">{project.category}</span>
          <h1 className="text-6xl font-bold mt-4 mb-8 tracking-tighter italic uppercase leading-none">{project.title}</h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-8">{project.desc || "High-performance digital solution optimized for conversions and speed."}</p>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.upwork.com/freelancers/nitishweb" target="_blank" rel="noreferrer" className="inline-block bg-[#14a800] text-white px-10 py-4 rounded-2xl font-bold hover:brightness-110 transition-all uppercase tracking-widest text-xs">
              Discuss on Upwork
            </a>
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-500 transition-all uppercase tracking-widest text-xs">
                Live Project <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
       
        {/* ENHANCED MANUAL SCROLL CONTAINER */}
        <div className="rounded-3xl border border-white/10 h-[700px] shadow-2xl bg-white/5 overflow-y-auto custom-project-scroll group/scroll relative">
          <style>{`
            .custom-project-scroll::-webkit-scrollbar { width: 4px; }
            .custom-project-scroll::-webkit-scrollbar-track { background: transparent; }
            .custom-project-scroll::-webkit-scrollbar-thumb { background: rgba(79, 70, 229, 0.4); border-radius: 10px; }
            .custom-project-scroll:hover::-webkit-scrollbar-thumb { background: rgba(79, 70, 229, 0.9); }
          `}</style>
          {/* Top Aligning Image */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-auto block align-top"
          />
        </div>
      </div>
     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-20 text-left text-white">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="flex items-center gap-3 text-xl font-bold mb-6"><BarChart className="text-indigo-400" size={20}/> Challenge</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Solving technical hurdles for {project.title} in the {project.sector} sector.</p>
        </div>
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
          <h3 className="flex items-center gap-3 text-xl font-bold mb-6"><Terminal className="text-indigo-400" size={20}/> Solution</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Leveraged {project.stack} for a performance-first solution.</p>
        </div>
        <div className="bg-indigo-600/10 p-8 rounded-3xl border border-indigo-500/20 flex flex-col justify-center items-center text-center">
          <div className="text-5xl font-black text-indigo-400 mb-2">99+</div>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Lighthouse Score</p>
        </div>
      </div>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeStep, setActiveStep] = useState(0);
  const [highlightedService, setHighlightedService] = useState(null);
  const [filterMode, setFilterMode] = useState('technology');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const projectsPerPage = 4;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorX = useSpring(mouseX, { damping: 35, stiffness: 300 });
  const cursorY = useSpring(mouseY, { damping: 35, stiffness: 300 });

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [mouseX, mouseY]);

  const servicesLine1 = ["Custom design", "Theme customization", "Redesign", "Performance optimization"];
  const servicesLine2 = ["Conversion optimization", "Shopify Expert", "WooCommerce", "WordPress Pro"];

  const filterDescriptions = {
    "All": "A comprehensive look at high-performance digital solutions across diverse industries.",
    "Landing Page": "Engineering high-conversion entry points focused on lead generation and rapid load speeds.",
    "Wordpress": "Building enterprise-level custom themes and complex content management systems using PHP.",
    "Woocommerce": "Developing robust, scalable stores with custom product logic and seamless payment.",
    "Shopify": "Architecting bespoke Liquid-based storefronts optimized for high-volume sales and identity.",
    "Webflow": "Creating immersive, animation-driven sites with clean CMS structures and visual polish.",
    "FinTech": "Architecting secure, high-integrity financial interfaces that prioritize data clarity.",
    "Real Estate": "Creating immersive property discovery experiences leveraging high-performance imagery.",
    "E-commerce": "Engineering scalable storefronts designed for speed and global conversion reach.",
    "Beauty": "Designing high-aesthetic, brand-first Shopify experiences for visual storytelling.",
    "Creative": "Building animation-heavy digital environments using Webflow and GSAP.",
    "Luxury Retail": "Developing exclusive digital storefronts focusing on technical 'quiet luxury'.",
    "Healthcare": "Developing HIPAA-compliant portals prioritizing patient UX and reliability."
  };

  const projects = [
  { 
    "title": "Shopmonauten", 
    "sector": "Marketing", 
    "category": "Landing Page", 
    "stack": "Next.js / Tailwind", 
    "image": "projects/shopmonauten-marketing-Advertisement.webp", 
    "desc": "A high-conversion marketing landing page optimized for Google Ads and e-commerce scaling.", 
    "liveLink": "https://shopmonauten.com/"
  },
  { 
    "title": "Silvia Ziolkowski", 
    "sector": "Podcast", 
    "category": "Wordpress", 
    "stack": "PHP / Elementor", 
    "image": "projects/silviaziolkowski-podcast.webp", 
    "desc": "A professional WordPress brand site for future-focused coaching, workshops, and podcast integration.", 
    "liveLink": "https://www.silvia-ziolkowski.de/"
  },
  { 
    "title": "ARS Travel", 
    "sector": "Travel", 
    "category": "Lovable", 
    "stack": "React / Vite / Tailwind", 
    "image": "projects/ARS-travel.webp", 
    "desc": "A modern travel platform built with Lovable featuring modular home showcases and room applications.", 
    "liveLink": "https://www.arsplaces.com/"
  },
  { 
    "title": "Balu München", 
    "sector": "Education", 
    "category": "Wordpress", 
    "stack": "PHP / WordPress CMS", 
    "image": "projects/balu-muenchen-teaching.webp", 
    "desc": "A WordPress-based community hub supporting youth development and educational mentoring in Munich.", 
    "liveLink": "https://www.balu-muenchen.de/"
  },
  { 
    "title": "CloudInfra IT", 
    "sector": "Agency", 
    "category": "Wordpress", 
    "stack": "PHP / Elementor", 
    "image": "projects/CloudInfraIT-agency.webp", 
    "desc": "A corporate WordPress site for an IT staffing agency highlighting cross-sector recruitment expertise.", 
    "liveLink": "https://cloudinfrait.com/"
  },
  { 
    "title": "Jugend Bildungs Stätte", 
    "sector": "Education", 
    "category": "Wordpress", 
    "stack": "PHP / WordPress CMS", 
    "image": "projects/Jugend-bildungs-statte-education.webp", 
    "desc": "An educational WordPress portal focused on sustainability and environmental learning for youth.", 
    "liveLink": "https://www.jugendbildungsstaette.org/"
  },
  { 
    "title": "Belleview", 
    "sector": "Healthcare", 
    "category": "Wordpress", 
    "stack": "PHP / GSAP", 
    "image": "projects/Belleview-healthcare.webp", 
    "desc": "A modern, animated WordPress healthcare portal designed for accessibility and patient performance.", 
    "liveLink": null 
  },
  { 
    "title": "Anna Training", 
    "sector": "Education", 
    "category": "Wordpress", 
    "stack": "PHP / Elementor", 
    "image": "projects/Anna Training-education.webp", 
    "desc": "A streamlined WordPress education platform built for seamless user onboarding and training management.", 
    "liveLink": null 
  },
  { 
    "title": "Borderline", 
    "sector": "Travel", 
    "category": "Wordpress", 
    "stack": "WooCommerce / PHP", 
    "image": "projects/Borderline-personal.webp", 
    "desc": "A travel-focused WordPress portfolio showcasing professional services with integrated e-commerce capabilities.", 
    "liveLink": null 
  },
  { 
    "title": "Cadence", 
    "sector": "Ecommerce", 
    "category": "Shopify", 
    "stack": "Liquid / Tailwind", 
    "image": "projects/Cadence-ecommerce.webp", 
    "desc": "A premium Shopify storefront for beauty brands, blending visual storytelling with high-speed performance.", 
    "liveLink": "https://usecadence.com"
  },
  { 
    "title": "Ertheo", 
    "sector": "Education", 
    "category": "Webflow", 
    "stack": "Webflow / CMS / GSAP", 
    "image": "projects/Ertheo-education.webp", 
    "desc": "An animation-heavy Webflow site for the education sector featuring complex CMS structures and GSAP.", 
    "liveLink": null 
  },
  { 
    "title": "Flashback", 
    "sector": "Photography", 
    "category": "Landing Page", 
    "stack": "Next.js / GSAP", 
    "image": "projects/Flashback-photography.webp", 
    "desc": "A 'quiet luxury' photography landing page focusing on smooth transitions and high-end visual aesthetics.", 
    "liveLink": null 
  },
  { 
    "title": "Dr.Frank", 
    "sector": "Healthcare", 
    "category": "Webflow", 
    "stack": "Webflow / CMS", 
    "image": "projects/Dr.Frank-healthcare.webp", 
    "desc": "A reliable Webflow healthcare site prioritizing patient UX and secure data presentation.", 
    "liveLink": null 
  },
  { 
    "title": "Mason Mint", 
    "sector": "Finance", 
    "category": "Wordpress", 
    "stack": "PHP / Custom Theme", 
    "image": "projects/MasonMint-finance.webp", 
    "desc": "A sophisticated WordPress financial interface designed for asset tracking and high-security branding.", 
    "liveLink": null 
  },
  { 
    "title": "Panty Drop", 
    "sector": "Ecommerce", 
    "category": "Woocommerce", 
    "stack": "PHP / WooCommerce", 
    "image": "projects/PantyDrop-Garments.webp", 
    "desc": "A custom WooCommerce apparel store providing a streamlined shopping experience and visual storytelling.", 
    "liveLink": null 
  },
  { 
    "title": "Perfect Breakfast", 
    "sector": "Food", 
    "category": "Webflow", 
    "stack": "Webflow / CMS", 
    "image": "projects/PerfectBreakfast-food.webp", 
    "desc": "A vibrant Webflow site built to drive conversions for food-based subscription services.", 
    "liveLink": null 
  },
  { 
    "title": "Runner Crate", 
    "sector": "Sports", 
    "category": "Landing Page", 
    "stack": "Next.js / Tailwind", 
    "image": "projects/RunnerCrate-sports.webp", 
    "desc": "A high-energy Next.js landing page for athletes, featuring performance metrics and dynamic layouts.", 
    "liveLink": null 
  },
  {
    "title": "Spacegoods",
    "sector": "Health & Wellness",
    "category": "eCommerce",
    "stack": "Shopify / React",
    "image": "projects/spacegoods-wellness.webp",
    "desc": "High-conversion D2C storefront for mushroom-based functional supplements.",
    "liveLink": "https://spacegoods.com/"
  },
  {
    "title": "The Azuree",
    "sector": "Home Decor",
    "category": "eCommerce",
    "stack": "Shopify / JavaScript",
    "image": "projects/azuree-decor.webp",
    "desc": "Luxury boutique experience featuring high-end interior textiles and cushions.",
    "liveLink": "https://theazuree.com/"
  },
  {
    "title": "Beyoung",
    "sector": "Fashion",
    "category": "eCommerce",
    "stack": "React / Node.js",
    "image": "projects/beyoung-fashion.webp",
    "desc": "Custom-built apparel platform optimized for high-volume retail traffic.",
    "liveLink": "https://www.beyoung.in/"
  },
  {
    "title": "Wild Deodorant",
    "sector": "Personal Care",
    "category": "eCommerce",
    "stack": "Shopify / Brightpearl",
    "image": "projects/wild-care.webp",
    "desc": "Sustainable refillable deodorant brand with a focus on subscription-based UX.",
    "liveLink": "https://wearewild.com/"
  },
  {
    "title": "Law Sharks",
    "sector": "Legal",
    "category": "Business Services",
    "stack": "WordPress / Elementor",
    "image": "projects/lawsharks-legal.webp",
    "desc": "Professional lead-generation site for specialized legal representation.",
    "liveLink": "https://www.lawsharks.com/"
  },
  {
    "title": "Nobero",
    "sector": "Apparel",
    "category": "eCommerce",
    "stack": "Shopify / React",
    "image": "projects/nobero-athleisure.webp",
    "desc": "Modern athleisure brand focusing on minimalist UI and mobile-first shopping.",
    "liveLink": "https://nobero.com/"
  },
  {
    "title": "Ocean Life Studios",
    "sector": "Creative Media",
    "category": "Portfolio",
    "stack": "Squarespace / JavaScript",
    "image": "projects/oceanlife-studio.webp",
    "desc": "Visual-heavy media portfolio showcasing high-definition creative production.",
    "liveLink": "https://oceanlifestudios.com/"
  },
  {
    "title": "Extendware",
    "sector": "Software",
    "category": "B2B SaaS",
    "stack": "Magento 2 / PHP",
    "image": "projects/extendware-saas.webp",
    "desc": "Technical marketplace for Magento extensions and eCommerce optimization tools.",
    "liveLink": "https://www.extendware.com/"
  },
  {
    "title": "Eat More Plants",
    "sector": "Nutrition",
    "category": "Landing Page",
    "stack": "WordPress / Oxygen",
    "image": "projects/eatmoreplants-health.webp",
    "desc": "Personalized health coaching platform built with custom lightweight builders.",
    "liveLink": "https://eatmoreplants.co.uk/"
  },
  {
    "title": "Snowfeet",
    "sector": "Sports",
    "category": "eCommerce",
    "stack": "Shopify / Klaviyo",
    "image": "projects/snowfeet-sports.webp",
    "desc": "Global retail site for innovative winter sports gear and accessories.",
    "liveLink": "https://www.snowfeetstore.com/"
  },
  {
    "title": "Regional Utilities",
    "sector": "Government",
    "category": "Service Portal",
    "stack": "ASP.NET / IIS",
    "image": "projects/regionalutilities-gov.webp",
    "desc": "Infrastructure service portal for Florida utility management and payments.",
    "liveLink": "https://regionalutilities.net/"
  },
  {
    "title": "Portland Tribune",
    "sector": "Media",
    "category": "News Portal",
    "stack": "TownNews BLOX / PHP",
    "image": "projects/portlandtribune-news.webp",
    "desc": "High-traffic regional news platform with complex advertising and editorial workflows.",
    "liveLink": "https://portlandtribune.com/"
  }

];

  const stats = [
    { label: "Conversion Lift", value: "45%", icon: <Zap className="text-emerald-400" /> },
    { label: "Page Speed", value: "99", icon: <Globe2 className="text-blue-400" /> },
    { label: "Revenue Generated", value: "200K+", icon: <ShoppingBag className="text-indigo-400" /> },
  ];

  const processSteps = [
    { title: "01 Discovery", desc: "Identifying conversion bottlenecks." },
    { title: "02 Strategy", desc: "Architecting the UX and choosing the stack." },
    { title: "03 Execution", desc: "High-performance coding and SEO focus." },
    { title: "04 Growth", desc: "Post-launch testing and optimization." }
  ];

  const testimonials = [
    { name: "Sarah Jenkins", role: "CEO, Aura Fashion", text: "Load speeds dropped by 60% and sales doubled instantly." },
    { name: "Mark Thorne", role: "Founder, TechLaunch", text: "A 12% conversion rate. Simply world-class engineering." }
  ];

  useEffect(() => {
    const testimonialInt = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000);
    const stepInt = setInterval(() => setActiveStep(p => (p + 1) % processSteps.length), 3000);
    const allServices = [...servicesLine1, ...servicesLine2];
    const marqueeInt = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * allServices.length);
      setHighlightedService(allServices[randomIndex]);
    }, 2000);
    return () => { clearInterval(testimonialInt); clearInterval(stepInt); clearInterval(marqueeInt); };
  }, []);

  const platforms = ['All', 'Landing Page', 'Wordpress', 'Woocommerce', 'Shopify', 'Webflow'];
  const sectors = ['All', ...new Set(projects.map(p => p.sector))];

  const filteredProjects = projects.filter(p => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory || p.sector === activeCategory;
  });

  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  useEffect(() => { setCurrentPage(1); setActiveCategory('All'); }, [filterMode]);

  const activeDescription = filterDescriptions[activeCategory] || "";

  return (
    <div className="bg-[#050505] text-white selection:bg-indigo-500/30 overflow-x-hidden font-sans cursor-none scroll-smooth">
      <style>{`
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050505; }
        ::-webkit-scrollbar-thumb { background: #4f46e5; border-radius: 10px; border: 2px solid #050505; }
        ::-webkit-scrollbar-thumb:hover { background: #6366f1; }
      `}</style>

      <motion.div className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[999] mix-blend-difference" style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }} />

      <AnimatePresence>
        {selectedProject && <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />}
      </AnimatePresence>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* NAV BAR */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-full flex gap-10 items-center shadow-2xl">
        <span className="font-bold tracking-tighter text-indigo-400 uppercase">NITISH JHA</span>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest font-medium text-slate-400">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#methodology" className="hover:text-white transition-colors">Methodology</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
        </div>
        <button
          onClick={() => setIsResumeOpen(true)}
          className="bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all ml-4"
        >
          CV
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center px-8 max-w-7xl mx-auto text-left">
        <div className="w-full">
          <div className="flex items-center gap-4 mb-8 text-left">
             <div className="h-[1px] w-12 bg-indigo-500/50"></div>
             <span className="text-indigo-400 font-mono text-sm uppercase tracking-[0.3em]">Senior Web Developer</span>
          </div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-7xl md:text-[11rem] font-bold leading-[0.8] tracking-tighter mb-12 uppercase italic text-white text-left">
            Digital <br /> <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 tracking-widest">Precision.</span>
          </motion.h1>
          <p className="max-w-md text-slate-400 text-xl leading-relaxed border-l-2 border-indigo-500 pl-8 font-light italic uppercase tracking-tighter">
             "Engineering high-performance websites that turn visitors into loyal customers."
          </p>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {stats.map((stat, i) => (
          <div key={i} className="p-12 rounded-3xl bg-white/5 border border-white/10 text-center hover:bg-white/[0.08] transition-all">
            <div className="flex justify-center mb-8">{stat.icon}</div>
            <div className="text-6xl font-bold mb-3 tracking-tighter text-white text-center">
              <Counter value={stat.value} />
            </div>
            <p className="text-slate-500 uppercase text-xs tracking-[0.3em] font-bold">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* PORTFOLIO SECTION */}
      <section id="work" className="py-40 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col mb-24 gap-12 text-left">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 text-left">
            <h2 className="text-6xl font-black italic tracking-tighter uppercase opacity-80 text-white leading-none">Portfolio</h2>
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <button onClick={() => setFilterMode('technology')} className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${filterMode === 'technology' ? 'bg-white/10 text-white' : 'text-slate-500'}`}>By Tech</button>
              <button onClick={() => setFilterMode('sector')} className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${filterMode === 'sector' ? 'bg-white/10 text-white' : 'text-slate-500'}`}>By Industry</button>
            </div>
          </div>
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 w-fit">
              {(filterMode === 'technology' ? platforms : sectors).map((item) => (
                <button key={item} onClick={() => setActiveCategory(item)} className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase transition-all ${activeCategory === item ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:text-white'}`}>{item}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {activeDescription && (
                <motion.p key={`${filterMode}-${activeCategory}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-2xl text-slate-400 text-sm font-light italic leading-relaxed border-l border-indigo-500/30 pl-6 uppercase tracking-tight">
                  {activeDescription}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20 text-left">
          <AnimatePresence mode="popLayout">
            {currentProjects.map((project) => (
              <motion.div
                key={project.title} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(project)}
                className="group relative h-[650px] rounded-3xl overflow-hidden bg-white/5 border border-white/10 cursor-none shadow-2xl transition-all duration-500 hover:border-indigo-500/50 hover:shadow-indigo-500/10"
              >
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <motion.img src={project.image} className="w-full absolute top-0 object-cover opacity-40 group-hover:opacity-100 transition-all duration-[3500ms] ease-[cubic-bezier(0.45,0,0.55,1)] group-hover:translate-y-[-50%]" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-16">
                  <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-4">{project.category}</span>
                  <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-1 text-white leading-none">{project.title}</h3>
                  <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-4">{project.sector}</p>
                  <div className="flex items-center gap-4 text-white/50 font-bold uppercase tracking-widest text-[10px] mt-6 group-hover:text-white transition-colors">
                    Explore Details <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {totalPages > 1 && (
          <div className="flex justify-center gap-4">
            {[...Array(totalPages)].map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-10 h-10 rounded-full font-bold transition-all ${currentPage === i + 1 ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>{i + 1}</button>
            ))}
          </div>
        )}
      </section>

      {/* METHODOLOGY SECTION */}
      <section id="methodology" className="py-40 px-8 max-w-7xl mx-auto bg-indigo-600/5 rounded-3xl border border-indigo-500/10 text-center">
        <h2 className="text-5xl font-bold mb-20 italic tracking-tight uppercase text-white">Strategic Methodology</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {processSteps.map((step, i) => (
            <div key={i} className="relative p-10 group transition-all duration-700">
              <div className={`text-8xl font-black absolute -top-8 left-1/2 -translate-x-1/2 transition-colors duration-700 pointer-events-none ${activeStep === i ? 'text-indigo-500/20' : 'text-white/5'}`}>{i + 1}</div>
              <h4 className={`text-xl font-bold mb-6 relative z-10 uppercase tracking-tighter transition-colors duration-700 ${activeStep === i ? 'text-indigo-400' : 'text-white'}`}>{step.title}</h4>
              <p className={`text-sm leading-relaxed relative z-10 transition-colors duration-700 ${activeStep === i ? 'text-slate-200' : 'text-slate-400'}`}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-40 px-8 text-center max-w-5xl mx-auto relative">
        <Quote className="text-indigo-500/10 w-32 h-32 mx-auto mb-12" />
        <div className="min-h-[300px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.6 }}>
              <p className="text-4xl md:text-5xl font-medium italic mb-12 tracking-tight leading-tight uppercase text-white">"{testimonials[activeTestimonial].text}"</p>
              <h4 className="text-2xl font-bold text-white uppercase italic tracking-tighter">{testimonials[activeTestimonial].name}</h4>
              <div className="text-indigo-400 font-mono text-xs uppercase tracking-[0.3em] mt-2">{testimonials[activeTestimonial].role}</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-6 mt-16">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActiveTestimonial(i)} className={`h-1 transition-all duration-500 ${activeTestimonial === i ? 'w-12 bg-indigo-500' : 'w-4 bg-white/10'}`} />
          ))}
        </div>
      </section>

      {/* MARQUEE SECTION */}
      <div className="py-20 bg-white/[0.02] border-y border-white/5 overflow-hidden flex flex-col gap-8" style={{ maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}>
        <motion.div className="flex whitespace-nowrap gap-24" animate={{ x: [0, -1500] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
          {[...servicesLine1, ...servicesLine1].map((service, i) => (
            <span key={i} className={`text-6xl font-black uppercase italic tracking-tighter transition-all duration-1000 cursor-default ${highlightedService === service ? 'text-indigo-400/80' : 'text-slate-500/30'} hover:text-indigo-300 hover:opacity-100`}>{service}</span>
          ))}
        </motion.div>
        <motion.div className="flex whitespace-nowrap gap-24" animate={{ x: [-1500, 0] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
          {[...servicesLine2, ...servicesLine2].map((service, i) => (
            <span key={i} className={`text-6xl font-black uppercase italic tracking-tighter transition-all duration-1000 cursor-default ${highlightedService === service ? 'text-indigo-400/80' : 'text-slate-500/30'} hover:text-indigo-300 hover:opacity-100`}>{service}</span>
          ))}
        </motion.div>
      </div>

      <footer id="contact" className="py-60 text-center border-t border-white/5 relative">
        <div className="relative z-10 max-w-4xl mx-auto px-8">
          <h2 className="text-5xl md:text-7xl font-bold mb-12 italic hover:text-indigo-400 transition-all duration-500 tracking-tighter underline underline-offset-[24px] decoration-white/10 uppercase leading-none text-white text-center">Ready to get started?</h2>
          <a href="https://www.upwork.com/freelancers/nitishweb" target="_blank" rel="noreferrer" className="inline-flex items-center gap-4 bg-[#14a800] text-white px-12 py-6 rounded-2xl font-black text-xl hover:brightness-110 transition-all shadow-2xl">
            Hire on Upwork <ExternalLink size={24} />
          </a>
        </div>
      </footer>

    </div>
  );
};

export default Portfolio;
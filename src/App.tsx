import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronDown, 
  Code, 
  Database, 
  Wrench, 
  GraduationCap,
  User,
  Briefcase,
  Send,
  Download
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
}

interface SkillGroup {
  category: string;
  skills: string[];
  icon: React.ReactNode;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Tripzy",
    description: "A comprehensive travel planning and booking platform built with modern web technologies.",
    image: "https://picsum.photos/seed/travel/600/400",
    tech: ["React", "Tailwind", "Node.js"],
    liveUrl: "https://tripzy-ten.vercel.app/",
  },
  {
    title: "E-Store",
    description: "A feature-rich e-commerce application with product management and secure checkout.",
    image: "https://picsum.photos/seed/shop/600/400",
    tech: ["React", "Redux", "Tailwind", "Node.js"],
    liveUrl: "https://e-store-self.vercel.app/",
  }
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    icon: <Code size={20} />,
    skills: ["HTML", "CSS", "Tailwind", "Bootstrap", "React", "Redux", "Next.js", "TypeScript"]
  },
  {
    category: "Backend",
    icon: <Database size={20} />,
    skills: ["Node.js", "Django", "Flask", "RDBMS"]
  },
  {
    category: "Tools",
    icon: <Wrench size={20} />,
    skills: ["Git", "Postman", "VSCode", "PyCharm", "Gen AI"]
  }
];

// --- Components ---

const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 75 : subIndex === words[index].length ? 1000 : 150, Math.floor(Math.random() * 100)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="typewriter text-brand-light font-mono font-bold">
      {words[index].substring(0, subIndex)}
    </span>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-white tracking-tighter">
          NA<span className="text-brand-light">.</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-white/90 hover:text-brand-light transition-colors font-medium text-sm uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-brand-light transition-colors text-lg"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Shapes */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-mid/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-light/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-brand-light font-mono mb-4 tracking-widest uppercase text-sm">Welcome to my portfolio</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <span className="text-brand-light">Nishana Moosan</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-10 h-16 md:h-8">
            Full-Stack Developer. I build web apps with <Typewriter words={["React", "Node.js", "Django", "TypeScript", "Python"]} />.
            <br className="hidden md:block" /> I love Gen AI and clean code.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-brand-light text-brand-dark hover:bg-brand-light/90 rounded-full font-semibold transition-all hover:scale-105 shadow-xl flex items-center gap-2"
            >
              View Projects <ChevronDown size={18} />
            </a>
            <button 
              className="px-8 py-4 border-2 border-brand-light/20 text-brand-light hover:bg-brand-light hover:text-brand-dark rounded-full font-semibold transition-all flex items-center gap-2"
            >
              Download Resume <Download size={18} />
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img 
                src="https://picsum.photos/seed/nishana/800/800" 
                alt="Nishana Moosan" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-light text-brand-dark p-8 rounded-2xl shadow-xl hidden lg:block">
              <p className="text-4xl font-bold">1+</p>
              <p className="text-sm uppercase tracking-widest opacity-80">Year Learning & Building</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 text-brand-light/60 mb-4">
              <User size={20} />
              <span className="uppercase tracking-widest font-bold text-sm">About Me</span>
            </div>
            <h2 className="text-4xl font-bold mb-6 text-white">Crafting Digital Experiences with Passion</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I am a dedicated Full-Stack Developer with a strong foundation in web technologies. My journey began after completing my <strong>Plus Two</strong> education, followed by intensive software training at <strong>Upcode Software, Kannur</strong>.
              </p>
              <p>
                I have since transitioned into professional web development, mastering tools like React, Node.js, and Django. I am particularly fascinated by the potential of <strong>Gen AI</strong> and how it can be integrated into modern applications to create smarter, more intuitive user experiences.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 uppercase font-bold mb-1">Location</p>
                <p className="font-semibold text-white">Kerala, India</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase font-bold mb-1">Education</p>
                <p className="font-semibold text-white">Plus Two</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-500 uppercase font-bold mb-1">Interests</p>
                <p className="font-semibold text-white">Web Dev, Gen AI, Python, UI/UX</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-brand-mid">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 text-brand-light/60 mb-4">
            <Briefcase size={20} />
            <span className="uppercase tracking-widest font-bold text-sm">My Expertise</span>
          </div>
          <h2 className="text-4xl font-bold text-white">Technical Skills</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div 
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-brand-dark p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-white/5 group"
            >
              <div className="w-12 h-12 bg-white/5 text-brand-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-light group-hover:text-brand-dark transition-colors">
                {group.icon}
              </div>
              <h3 className="text-xl font-bold mb-6 text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-sm font-medium hover:bg-brand-light hover:text-brand-dark transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-brand-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-2 text-brand-light/60 mb-4">
              <Code size={20} />
              <span className="uppercase tracking-widest font-bold text-sm">Portfolio</span>
            </div>
            <h2 className="text-4xl font-bold text-white">Featured Projects</h2>
          </div>
          <a href="https://github.com/Nishana786" target="_blank" rel="noopener noreferrer" className="text-brand-light font-bold hover:underline flex items-center gap-2">
            View all on GitHub <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative bg-[#0a0a0a] rounded-3xl overflow-hidden shadow-2xl border border-white/5"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] uppercase tracking-widest px-2 py-1 bg-white/5 text-white/60 rounded font-bold border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-white/40 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-brand-light text-brand-dark hover:bg-brand-light/90 py-3 rounded-xl font-bold text-center transition-colors flex items-center justify-center gap-2"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section className="py-24 bg-brand-dark text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex justify-center items-center gap-2 text-brand-light mb-4">
          <GraduationCap size={24} />
          <span className="uppercase tracking-widest font-bold text-sm">Education</span>
        </div>
        <h2 className="text-4xl font-bold mb-12">Academic Background</h2>
        
        <div className="relative space-y-8">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-white/20" />
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10 bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl max-w-md mx-auto lg:mr-[calc(50%+2rem)] lg:ml-auto"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 lg:left-auto lg:right-[-2.5rem] lg:top-1/2 lg:-translate-y-1/2 w-6 h-6 bg-brand-mid rounded-full border-4 border-brand-dark" />
            <p className="text-brand-light font-bold mb-2">Software Training</p>
            <h3 className="text-2xl font-bold mb-2">Upcode Software, Kannur</h3>
            <p className="text-white/60">Completed 1 year of intensive software development training, focusing on full-stack technologies and modern engineering practices.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative z-10 bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl max-w-md mx-auto lg:ml-[calc(50%+2rem)] lg:mr-auto"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 lg:right-auto lg:left-[-2.5rem] lg:top-1/2 lg:-translate-y-1/2 w-6 h-6 bg-brand-mid rounded-full border-4 border-brand-dark" />
            <p className="text-brand-light font-bold mb-2">High School</p>
            <h3 className="text-2xl font-bold mb-2">Plus Two</h3>
            <p className="text-white/60">Completed with a focus on foundational academics, paving the way for a career in technology and software engineering.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:nishanamoosan@gmail.com?subject=Portfolio Inquiry from ${formState.name}&body=${formState.message}%0D%0A%0D%0AFrom: ${formState.name} (${formState.email})`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-24 bg-brand-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex items-center gap-2 text-brand-light/60 mb-4">
              <Mail size={20} />
              <span className="uppercase tracking-widest font-bold text-sm">Get In Touch</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">Let's Build Something Amazing Together</h2>
            <p className="text-gray-400 mb-10 leading-relaxed">
              I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 text-brand-light rounded-full flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Email</p>
                  <a href="mailto:nishanamoosan@gmail.com" className="font-bold text-white hover:text-brand-light transition-colors">
                    nishanamoosan@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 text-brand-light rounded-full flex items-center justify-center">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/nishana-moosan-973311378/" target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-brand-light transition-colors">
                    Nishana Moosan
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 text-brand-light rounded-full flex items-center justify-center">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">GitHub</p>
                  <a href="https://github.com/Nishana786" target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-brand-light transition-colors">
                    Nishana786
                  </a>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-brand-mid p-10 rounded-3xl border border-white/5 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wide">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-brand-dark px-4 py-3 rounded-xl border border-white/10 text-white focus:border-brand-light focus:ring-2 focus:ring-brand-light/20 outline-none transition-all"
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wide">Email</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-brand-dark px-4 py-3 rounded-xl border border-white/10 text-white focus:border-brand-light focus:ring-2 focus:ring-brand-light/20 outline-none transition-all"
                  placeholder="your@email.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wide">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full bg-brand-dark px-4 py-3 rounded-xl border border-white/10 text-white focus:border-brand-light focus:ring-2 focus:ring-brand-light/20 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-brand-light text-brand-dark hover:bg-brand-light/90 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group shadow-lg"
              >
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <a href="#home" className="text-2xl font-bold text-white tracking-tighter">
            NA<span className="text-brand-light">.</span>
          </a>
          <p className="text-white/40 text-sm mt-2">© {new Date().getFullYear()} Nishana Moosan. All rights reserved.</p>
        </div>
        
        <div className="flex gap-6">
          <a href="https://github.com/Nishana786" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-brand-light transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/nishana-moosan-973311378/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-brand-light transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="mailto:nishanamoosan@gmail.com" className="text-white/60 hover:text-brand-light transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-mid selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

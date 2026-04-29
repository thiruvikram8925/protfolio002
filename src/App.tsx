/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  ShieldCheck, 
  BrainCircuit, 
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Sparkles
} from 'lucide-react';

// --- Custom Hooks ---

function useTypingEffect(words: string[], typingSpeed = 100, deletingSpeed = 50, delayBetweenWords = 2000) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), delayBetweenWords);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return words[index].substring(0, subIndex);
}

// --- Components ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.classList.contains('cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-cyan-400 pointer-events-none z-[100] hidden lg:block"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? 'rgba(0, 212, 255, 0.1)' : 'rgba(0, 212, 255, 0)',
        borderColor: isHovering ? 'rgba(0, 212, 255, 1)' : 'rgba(0, 212, 255, 0.5)',
      }}
      transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-cyan-400 rounded-full" />
    </motion.div>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-nav px-8 h-16 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold font-mono tracking-tighter"
        >
          <span className="text-cyan-400">TN</span>
          <span className="text-white">.AI</span>
        </motion.div>
        
        <div className="hidden md:flex gap-10 items-center text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
          {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: '#00d4ff', y: -1 }}
              className="hover:text-white transition-all"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.a 
          href="#contact"
          className="text-[10px] uppercase tracking-widest font-bold text-white border-b border-cyan-500 pb-1 hover:text-cyan-400 transition-colors"
        >
          Get in touch
        </motion.a>
      </div>
    </nav>
  );
};

const SocialRail = () => (
  <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-8 opacity-20 hover:opacity-50 transition-opacity z-40">
    <div className="flex flex-col gap-6 text-[9px] uppercase font-bold tracking-[0.4em]" style={{ writingMode: 'vertical-rl' }}>
      <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
      <div className="h-10 w-px bg-white mx-auto opacity-20" />
      <a href="#" className="hover:text-cyan-400 transition-colors">Github</a>
    </div>
  </div>
);

const SectionHeading = ({ children, micro }: { children: React.ReactNode, micro?: string }) => (
  <div className="mb-16">
    {micro && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="label-micro mb-4"
      >
        {micro}
      </motion.p>
    )}
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter leading-none"
    >
      {children}
    </motion.h2>
  </div>
);

// --- Main App ---

export default function App() {
  const typingText = useTypingEffect([
    "Aspiring AI Engineer",
    "AI & Data Science Student",
    "Cyber Security Enthusiast"
  ]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#080c10] bg-grid bg-fixed relative selection:bg-cyan-400/30 overflow-hidden">
      <CustomCursor />
      <SocialRail />
      
      {/* Background Orbs */}
      <div className="fixed top-0 right-0 w-1/2 h-1/2 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-1/2 h-1/2 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-cyan-500 origin-left z-[60]"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="max-w-7xl mx-auto px-8 md:px-12">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center relative pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <motion.div 
              className="label-micro border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 rounded-full inline-block mb-10"
            >
              Available for Internship
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-none mb-8"
            >
              THIRUVIKRAM<br/><span className="text-cyan-500 glow-cyan">N.</span>
            </motion.h1>
            
            <div className="flex items-center gap-4 text-xl md:text-3xl font-mono text-cyan-400">
              <span className="opacity-30">&gt;</span>
              <span className="tracking-tighter font-bold">{typingText}</span>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-4 h-8 md:w-6 md:h-12 bg-cyan-500 inline-block"
              />
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 flex flex-wrap gap-8"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Education</span>
                <span className="text-sm font-bold text-white">ACET | AI & Data Science</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-600">Location</span>
                <span className="text-sm font-bold text-white">Tamil Nadu, India</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Bio Preview Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-20 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:max-w-sm w-full"
          >
            <div className="card-editorial p-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500" />
              <h3 className="label-micro mb-4">Brief_Bio</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Second-year Artificial Intelligence and Data Science student with a strong interest in AI and Cyber Security. 
                Passionate about building intelligent systems and solving real-world problems.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Skills Section - High Density Grid */}
        <section id="skills" className="py-32">
          <SectionHeading micro="Capabilities">Core Expertise</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-editorial p-10 bg-[#111827]/40 backdrop-blur-sm">
              <h3 className="label-micro mb-10">Technical_Proficiency</h3>
              <div className="space-y-8">
                {[
                  { name: "Python & Machine Learning", level: 90 },
                  { name: "Artificial Intelligence", level: 85 },
                  { name: "Cyber Security", level: 80 }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold tracking-tight text-white">{skill.name}</span>
                      <span className="text-xs font-mono text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-cyan-500 shadow-[0_0_10px_#00d4ff]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-editorial p-10 bg-[#111827]/40 backdrop-blur-sm flex flex-col justify-between">
              <div>
                <h3 className="label-micro mb-10">Tools_&_Libraries</h3>
                <div className="flex flex-wrap gap-3">
                  {["TensorFlow", "PyTorch", "OpenCV", "Scikit-Learn", "Keras", "Linux", "React", "Tailwind"].map((tool) => (
                    <span key={tool} className="px-4 py-2 bg-[#080c10] border border-white/5 rounded-lg text-[10px] uppercase font-bold text-gray-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-12 flex items-center gap-4 text-gray-500 italic text-sm">
                <BrainCircuit className="w-5 h-5 text-cyan-500" />
                Continuously learning and evolving...
              </div>
            </div>
          </div>
        </section>

        {/* Featured Project - Large Display */}
        <section id="projects" className="py-32">
          <SectionHeading micro="Selected Works">Featured Projects</SectionHeading>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-editorial p-12 md:p-16 flex flex-col md:flex-row gap-16 group"
          >
            <div className="md:w-1/2 aspect-video bg-[#080c10] rounded-2xl border border-white/5 flex items-center justify-center relative overflow-hidden">
              <ShieldCheck className="w-24 h-24 text-cyan-500 opacity-20 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent" />
            </div>
            <div className="md:w-1/2 flex flex-col justify-center">
              <div className="flex gap-4 mb-8">
                <span className="label-micro bg-cyan-500/10 px-3 py-1 rounded">Project.01</span>
                <span className="label-micro bg-cyan-500/10 px-3 py-1 rounded">AI/ML</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-6 group-hover:text-cyan-400 transition-colors">AI Continuous Authentication</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-lg">
                A high-security system that continuously verifies user identity through neural-net based facial recognition. Prevents real-time session exploitation.
              </p>
              <div className="flex gap-8 items-center">
                <a href="#" className="bg-cyan-500 text-black px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-cyan-400 transition-all">
                  Case Study
                </a>
                <a href="#" className="text-white hover:text-cyan-400 transition-colors">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Contact Strip */}
        <section id="contact" className="py-32">
          <div className="card-editorial p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 bg-gradient-to-r from-[#111827] to-transparent">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">LET'S CONNECT</h2>
              <p className="text-gray-400 font-mono text-sm">&gt; Ready for the next big challenge.</p>
            </div>
            
            <div className="flex flex-col gap-6 w-full md:w-auto">
              <a href="mailto:thiruvikram8925@gmail.com" className="card-editorial px-10 py-6 text-center !rounded-3xl hover:bg-white hover:text-black transition-all group">
                <span className="text-lg font-bold">thiruvikram8925@gmail.com</span>
              </a>
              
              <div className="flex justify-center gap-4">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 hover:border-cyan-500 transition-all">gh</div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center opacity-40 hover:opacity-100 hover:border-cyan-500 transition-all">li</div>
                <div className="flex-1 bg-cyan-500 rounded-full flex items-center justify-center font-bold text-black text-xs uppercase tracking-widest px-8">
                  Get CV →
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="h-20 border-t border-white/5 flex items-center px-10">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center text-[10px] uppercase font-bold tracking-[0.3em] text-gray-600">
          <div>© 2024 Thiruvikram N</div>
          <div className="hidden md:block">AI/DS Student Division • ACET</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

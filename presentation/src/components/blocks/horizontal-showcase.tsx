'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Users, AlertCircle, Cpu, Lightbulb, Sparkles } from 'lucide-react';
import { InteractiveRobotSpline } from './interactive-3d-robot';

const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

interface SlideProps {
  title: string;
  subtitle: string;
  content: React.ReactNode;
  icon: React.ReactNode;
}

const slides: SlideProps[] = [
  {
    title: "The Collective",
    subtitle: "Innovation through collaboration",
    icon: <Users className="w-6 h-6" />,
    content: (
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-purple-400">Team Visionary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              <p className="text-sm text-zinc-500 uppercase tracking-widest mb-1">Lead Developer</p>
              <p className="text-lg font-medium">Vikas Chaudhary</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              <p className="text-sm text-zinc-500 uppercase tracking-widest mb-1">Creative Director</p>
              <p className="text-lg font-medium">Alex Rivera</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              <p className="text-sm text-zinc-500 uppercase tracking-widest mb-1">Architecture</p>
              <p className="text-lg font-medium">Sarah Chen</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
              <p className="text-sm text-zinc-500 uppercase tracking-widest mb-1">UX Research</p>
              <p className="text-lg font-medium">Jordan Smith</p>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Problem Space",
    subtitle: "Decoding the challenge",
    icon: <AlertCircle className="w-6 h-6" />,
    content: (
      <div className="space-y-6 max-w-xl">
        <p className="text-xl text-zinc-300 leading-relaxed font-light">
          Current AI interfaces lack <span className="text-white font-medium italic">emotional resonance</span> and intuitive spatial presence, leading to clinical and repetitive user experiences.
        </p>
        <div className="space-y-4">
          <div className="flex gap-4 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <p className="text-zinc-400">Disconnect between digital personality and visual form.</p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <p className="text-zinc-400">Static 2D interfaces fail to engage human spatial cognition.</p>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Technology Stack",
    subtitle: "Built on tomorrow's foundation",
    icon: <Cpu className="w-6 h-6" />,
    content: (
      <div className="grid grid-cols-2 gap-4">
        {[
          { name: "React 19", desc: "Core Logic" },
          { name: "Spline", desc: "3D Rendering" },
          { name: "Motion", desc: "Interactions" },
          { name: "Tailwind 4", desc: "Atomic Styling" },
          { name: "Lucide", desc: "Iconography" },
          { name: "Gemini", desc: "Intelligence" }
        ].map((tech) => (
          <div key={tech.name} className="p-5 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-colors group">
            <p className="text-white font-semibold mb-1 group-hover:text-purple-400 transition-colors uppercase tracking-tight">{tech.name}</p>
            <p className="text-xs text-zinc-500 tracking-wider uppercase">{tech.desc}</p>
          </div>
        ))}
      </div>
    )
  },
  {
    title: "Our Solution",
    subtitle: "The Nexora Framework",
    icon: <Lightbulb className="w-6 h-6" />,
    content: (
      <div className="space-y-6 max-w-xl">
        <p className="text-xl text-zinc-300 leading-relaxed font-light">
          Nexora bridges the gap with a <span className="text-white font-medium italic">spatially aware</span> agent that lives in a 3D environment, responding to your presence.
        </p>
        <div className="grid grid-cols-1 gap-4">
          <div className="flex gap-5 p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
            <Sparkles className="w-6 h-6 text-purple-400 shrink-0" />
            <div>
              <p className="font-medium text-white">Dynamic 3D Persona</p>
              <p className="text-sm text-zinc-400">Real-time reactive morphology based on intent.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
];

export function HorizontalShowcase() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
      rotateY: direction < 0 ? 45 : -45,
    }),
  };

  const dragThreshold = 50;
  const onDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = Math.abs(offset.x) > dragThreshold;
    if (swipe) {
      if (offset.x > 0) prevSlide();
      else nextSlide();
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] overflow-hidden text-white selection:bg-purple-500/30 font-sans">
      
      {/* Noise Overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.03] z-[100] pointer-events-none mix-blend-screen"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      {/* Persistent 3D Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40 lg:opacity-60">
        <motion.div 
          animate={{ rotate: index * 45 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <InteractiveRobotSpline 
            scene={ROBOT_SCENE_URL}
            className="w-full h-full scale-[1.2] lg:scale-[1.8] translate-x-[20%] lg:translate-x-[35%]"
          />
        </motion.div>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* UI Elements */}
      <div className="relative z-10 w-full h-screen flex flex-col">
        
        {/* Top Header */}
        <header className="p-8 lg:p-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 shadow-lg shadow-purple-500/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight">Nexora <span className="text-zinc-500 font-light ml-1">Showcase</span></span>
          </div>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 transition-all duration-500 rounded-full ${i === index ? 'w-8 bg-purple-400' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>
        </header>

        {/* Content Slider */}
        <div className="flex-1 relative perspective-1000">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 },
                rotateY: { duration: 0.6 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={onDragEnd}
              className="absolute inset-0 flex items-center px-8 lg:px-24 pointer-events-none"
            >
              <div className="w-full max-w-3xl pointer-events-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-purple-300 text-xs font-semibold tracking-wider uppercase mb-8 backdrop-blur-md"
                >
                  {slides[index].icon}
                  <span>{slides[index].subtitle}</span>
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl lg:text-8xl font-medium tracking-tighter mb-12"
                >
                  {slides[index].title}
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {slides[index].content}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <footer className="p-8 lg:p-12 flex items-center justify-between pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-6">
            <button 
              onClick={prevSlide}
              className="group p-4 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/50 hover:text-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="group p-4 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/50 hover:text-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          
          <div className="hidden lg:block text-zinc-500 font-mono text-xs tracking-widest uppercase">
            Drag cursor to navigate / Scroll through innovation
          </div>
        </footer>

      </div>

      {/* Global Transition Overlay */}
      <motion.div
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute inset-0 bg-black z-[1000] pointer-events-none"
      />

    </div>
  );
}

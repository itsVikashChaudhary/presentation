'use client';

import React from 'react';
import { motion } from 'motion/react';
import { InteractiveRobotSpline } from './interactive-3d-robot';
import { Play, Sparkles, ArrowRight, Activity } from 'lucide-react';

export function Section() { 
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

  return (
    <div className="relative min-h-screen lg:h-screen w-full bg-[#030303] overflow-x-hidden lg:overflow-hidden font-sans text-white selection:bg-purple-500/30 flex flex-col lg:block">
      
      {/* Noise Texture Overlay for Cinematic Depth */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.025] z-50 pointer-events-none mix-blend-screen"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      />

      {/* Floating Glass Navbar */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] lg:w-[calc(100%-3rem)] max-w-7xl h-16 bg-white/[0.02] backdrop-blur-2xl border border-white/[0.05] rounded-full flex items-center justify-between px-5 lg:px-6 z-50 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      >
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 via-indigo-500 to-blue-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
          <span className="font-semibold text-lg tracking-tight">Nexora.</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
          <a href="#" className="hover:text-white transition-colors">Platform</a>
          <a href="#" className="hover:text-white transition-colors">Intelligence</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <div>
          <button className="bg-white text-black px-5 lg:px-6 py-2 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Initialize
          </button>
        </div>
      </motion.nav>

      {/* Ambient Lighting (Asymmetrical) */}
      <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Floating Micro-Interaction Cards (Desktop Only) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] right-[8%] z-30 hidden lg:flex items-center gap-3 bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-4 pr-6 shadow-2xl pointer-events-none"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)] animate-pulse" />
        <span className="text-xs font-mono text-white/70 tracking-wider">CORE_ONLINE</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[25%] right-[15%] z-30 hidden lg:flex items-center gap-3 bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-4 pr-6 shadow-2xl pointer-events-none"
      >
        <Activity className="w-4 h-4 text-purple-400" />
        <span className="text-xs font-mono text-white/70 tracking-wider">LATENCY: 12ms</span>
      </motion.div>

      {/* Hero Content - Left Aligned */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 flex-1 flex flex-col justify-start lg:justify-center pointer-events-none pt-36 lg:pt-0 lg:h-full">
        <div className="w-full lg:w-[55%] pointer-events-auto mt-0 flex flex-col items-start text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-purple-300 mb-8 lg:mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Introducing Nexora OS v2.0</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-[2.75rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[7.5rem] leading-[1.1] lg:leading-[0.9] tracking-tighter font-medium mb-8 lg:mb-6"
          >
            Meet your <br />
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 pr-4">
              digital
            </span>
            self.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-[320px] sm:max-w-md font-light leading-relaxed mb-12 lg:mb-10"
          >
            Experience the next generation of artificial intelligence. A companion that learns, adapts, and evolves with you in real-time.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6 w-full sm:w-auto mb-12 lg:mb-0"
          >
            <button className="group relative overflow-hidden rounded-full bg-white text-black px-8 py-4 font-semibold text-sm transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 w-full max-w-[300px] sm:max-w-none sm:w-auto">
              <span className="relative z-10">Start Interaction</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="group hidden sm:flex items-center gap-3 text-sm font-medium text-white/60 hover:text-white transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/[0.05] transition-all">
                <Play className="w-4 h-4 ml-1 fill-white/60 group-hover:fill-white transition-colors" />
              </div>
              Watch the film
            </button>
          </motion.div>

        </div>
      </div>

      {/* 3D Robot - Right Aligned on Desktop, Below Content on Mobile */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative lg:absolute lg:bottom-0 lg:right-0 lg:top-0 w-full h-[400px] sm:h-[500px] lg:h-full lg:w-[65%] z-10 flex items-center justify-center pointer-events-auto pb-10 lg:pb-0"
      >
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="w-full h-full scale-[0.75] sm:scale-[0.85] lg:scale-[1.3] lg:translate-y-0 lg:translate-x-12 cursor-grab active:cursor-grabbing" 
        />
      </motion.div>

    </div> 
  );
}

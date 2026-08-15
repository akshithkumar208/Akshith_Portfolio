import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowRight, FiActivity, FiLayers, FiTerminal } from 'react-icons/fi';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';

export default function Hero() {
  const scrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center pt-28 pb-16 overflow-hidden bg-brand-black bg-grid-pattern">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full red-radial-glow opacity-40 pointer-events-none blur-3xl"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full red-radial-glow opacity-25 pointer-events-none blur-3xl"></div>

      {/* Thin red laser lines background styling */}
      <div className="absolute top-[30%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/10 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-[40%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-red/10 to-transparent pointer-events-none"></div>

      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[20%] left-[15%] w-1.5 h-1.5 rounded-full bg-brand-red animate-float-slow"></div>
        <div className="absolute top-[70%] left-[10%] w-1.5 h-1.5 rounded-full bg-brand-red animate-float-medium"></div>
        <div className="absolute top-[40%] right-[30%] w-1.5 h-1.5 rounded-full bg-brand-red animate-float-fast"></div>
        <div className="absolute bottom-[30%] right-[20%] w-1.5 h-1.5 rounded-full bg-brand-red animate-float-reverse"></div>
      </div>

      {/* Left Sidebar Social Icons */}
      <div className="hidden md:flex flex-col items-center space-y-4 absolute left-8 bottom-8 z-20">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-brand-border"></div>
        <a
          href="https://github.com/akshithkumar208"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-brand-red hover:scale-110 hover:shadow-red-glow transition-all p-2 rounded-full border border-transparent hover:border-brand-border/40 bg-brand-card/40"
          aria-label="GitHub"
        >
          <FiGithub size={18} />
        </a>
        <a
          href="https://www.linkedin.com/in/akshith-kumar-595772285/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-brand-red hover:scale-110 hover:shadow-red-glow transition-all p-2 rounded-full border border-transparent hover:border-brand-border/40 bg-brand-card/40"
          aria-label="LinkedIn"
        >
          <FiLinkedin size={18} />
        </a>
        <a
          href="https://www.hackerrank.com/akshithkumar2061"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-brand-red hover:scale-110 hover:shadow-red-glow transition-all p-2 rounded-full border border-transparent hover:border-brand-border/40 bg-brand-card/40"
          aria-label="HackerRank"
        >
          <SiHackerrank size={18} />
        </a>
        <a
          href="https://leetcode.com/u/akshithkumar20/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-brand-red hover:scale-110 hover:shadow-red-glow transition-all p-2 rounded-full border border-transparent hover:border-brand-border/40 bg-brand-card/40"
          aria-label="LeetCode"
        >
          <SiLeetcode size={18} />
        </a>
        <a
          href="mailto:Akshithkumar2062005@gmail.com"
          className="text-gray-400 hover:text-brand-red hover:scale-110 hover:shadow-red-glow transition-all p-2 rounded-full border border-transparent hover:border-brand-border/40 bg-brand-card/40"
          aria-label="Email"
        >
          <FiMail size={18} />
        </a>
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest vertical-text select-none pt-2">SOCIALS</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 border border-brand-red/30 px-4 py-1.5 rounded-full bg-brand-red/5 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
            <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
              AI & DATA SCIENCE STUDENT
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight font-sans"
          >
            I TURN DATA INTO<br />
            <span className="text-brand-red bg-gradient-to-r from-brand-red to-red-400 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(255,45,32,0.3)] font-sans">
              INTELLIGENT INSIGHTS
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl font-light">
              AI & Data Science student with a strong foundation in Data Analytics, Business Intelligence and decision-support systems. Skilled in Python, Java, R, SQL, Power BI and Advanced Excel, with a passion for transforming data into actionable business insights.
            </p>
            
            {/* Secondary line explicitly stating the BA positioning */}
            <div className="flex items-center space-x-2 text-brand-red font-bold tracking-widest text-sm font-sans uppercase">
              <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
              <span>ASPIRING BUSINESS ANALYST</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <button
              onClick={() => scrollToSection('#projects')}
              className="flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red/90 text-white font-bold tracking-widest text-xs uppercase px-8 py-4 rounded-xl shadow-red-glow hover:shadow-red-glow-strong hover:scale-102 transition-all cursor-pointer"
            >
              <span>VIEW MY WORK</span>
              <FiArrowRight size={14} />
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="flex items-center justify-center space-x-2 bg-transparent border border-brand-border hover:border-brand-red/60 text-gray-300 hover:text-white font-bold tracking-widest text-xs uppercase px-8 py-4 rounded-xl hover:scale-102 transition-all cursor-pointer"
            >
              <span>CONTACT ME</span>
            </button>
          </motion.div>
        </div>

        {/* Right Graphic Section: Completely image-free graphical element */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-[420px] aspect-square rounded-3xl p-6 glassmorphism border border-brand-border/20 flex flex-col justify-between relative overflow-hidden group select-none cursor-default"
          >
            {/* Glowing Corner Borders */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-red rounded-tl-3xl pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-red rounded-tr-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-red rounded-bl-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-red rounded-br-3xl pointer-events-none"></div>

            {/* Glowing background grid lines */}
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

            {/* Header elements */}
            <div className="flex justify-between items-center z-10 border-b border-brand-border/10 pb-4">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-gray-400">
                <FiTerminal className="text-brand-red" />
                <span>ANALYTICS_CORE_V1</span>
              </div>
              <span className="text-[10px] bg-brand-red/10 border border-brand-red/30 text-brand-red px-2 py-0.5 rounded font-mono font-bold">
                SYSTEM ACTIVE
              </span>
            </div>

            {/* Middle Typographical Metrics Panel */}
            <div className="space-y-4 z-10 text-left my-6 flex-grow flex flex-col justify-center">
              <div className="space-y-1">
                <span className="text-[10px] text-brand-red font-bold uppercase tracking-widest font-sans">TARGET PROFILE</span>
                <div className="text-xl sm:text-2xl font-black text-white leading-tight font-sans">
                  BUSINESS ANALYST
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border/10 font-mono text-xs">
                <div>
                  <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Background</span>
                  <span className="text-white font-semibold">AI & DATA SCIENCE</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Interest Areas</span>
                  <span className="text-white font-semibold">BI & DATA VIS</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Query Engines</span>
                  <span className="text-white font-semibold">SQL / POWER BI</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[9px] uppercase tracking-wider">Dev Languages</span>
                  <span className="text-white font-semibold">PYTHON / JAVA</span>
                </div>
              </div>
            </div>

            {/* Footer metrics / lines */}
            <div className="z-10 border-t border-brand-border/10 pt-4 flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <FiLayers size={14} className="text-brand-red" />
                <span className="text-[10px] text-gray-400 font-bold tracking-wider uppercase font-sans">Decision Support Mode</span>
              </div>
              <span className="text-xs font-mono text-white font-bold animate-pulse-glow">
                READY //
              </span>
            </div>

            {/* Premium decorative side lines */}
            <div className="absolute right-0 top-[40%] w-[1px] h-20 bg-brand-red shadow-red-glow"></div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

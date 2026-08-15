import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-black border-t border-brand-border/10 py-12 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-brand-red/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
        {/* Left text */}
        <div className="space-y-1.5 text-left">
          <div
            onClick={scrollToTop}
            className="text-white font-black tracking-widest text-sm uppercase cursor-pointer hover:text-brand-red transition-colors inline-block font-sans"
          >
            AK
          </div>
          <p className="text-white font-bold tracking-widest text-xs uppercase block font-sans">
            AKSHITH KUMAR V
          </p>
          <p className="text-gray-400 text-xs tracking-wider">
            Aspiring Business Analyst | AI & Data Science
          </p>
        </div>

        {/* Middle Copyright */}
        <div className="text-gray-500 text-xs font-mono">
          Copyright © 2026 Akshith Kumar V
        </div>

        {/* Right Links */}
        <div className="flex items-center space-x-6">
          <a
            href="https://github.com/akshithkumar208"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
            aria-label="GitHub Profile"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/akshith-kumar-595772285/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href="https://www.hackerrank.com/akshithkumar2061"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
            aria-label="HackerRank Profile"
          >
            <SiHackerrank size={18} />
          </a>
          <a
            href="https://leetcode.com/u/akshithkumar20/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-brand-red transition-colors"
            aria-label="LeetCode Profile"
          >
            <SiLeetcode size={18} />
          </a>
          <a
            href="mailto:Akshithkumar2062005@gmail.com"
            className="text-gray-400 hover:text-brand-red transition-colors"
            aria-label="Email Akshith"
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

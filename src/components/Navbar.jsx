import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';

const menuItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Publications', href: '#publications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-black/80 backdrop-blur-md border-b border-brand-border py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Name */}
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-lg bg-brand-red flex items-center justify-center font-bold text-white text-lg tracking-wider shadow-red-glow group-hover:scale-105 transition-all">
            AK
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-widest text-sm font-sans uppercase">
              AKSHITH KUMAR V
            </span>
            <span className="text-gray-400 text-[10px] sm:text-xs tracking-wider uppercase font-bold text-brand-red">
              ASPIRING BUSINESS ANALYST
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          <ul className="flex items-center space-x-6">
            {menuItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="text-gray-300 hover:text-brand-red font-medium text-sm tracking-wide transition-colors relative py-2 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-red transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/Akshith_Kumar_V_Resume.pdf"
            download="Akshith_Kumar_V_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-transparent border border-brand-red/60 hover:bg-brand-red hover:border-brand-red text-white hover:text-white px-5 py-2 rounded-full font-semibold text-xs tracking-wider transition-all duration-300 shadow-red-glow hover:shadow-red-glow-strong"
          >
            <FiDownload />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-brand-red transition-colors focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-brand-black/98 transition-all duration-500 flex flex-col justify-center px-8 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex justify-between items-center absolute top-6 left-6 right-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-brand-red flex items-center justify-center font-bold text-white text-lg tracking-wider">
              AK
            </div>
            <span className="text-white font-bold tracking-widest text-sm uppercase">
              AKSHITH KUMAR
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-brand-red transition-colors"
          >
            <FiX size={26} />
          </button>
        </div>

        <ul className="space-y-6 text-center my-auto">
          {menuItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-2xl text-gray-300 hover:text-brand-red font-bold tracking-wider transition-colors block py-2"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto mb-12 flex justify-center">
          <a
            href="/Akshith_Kumar_V_Resume.pdf"
            download="Akshith_Kumar_V_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 bg-brand-red hover:bg-brand-red/90 text-white w-full max-w-xs py-4 rounded-xl font-bold tracking-widest text-sm shadow-red-glow"
          >
            <FiDownload />
            <span>DOWNLOAD RESUME</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

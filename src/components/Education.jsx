import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBookOpen, FiMapPin, FiCalendar } from 'react-icons/fi';

export default function Education() {
  const [cgpa, setCgpa] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 8.29;
      const duration = 1500; // ms
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setCgpa(end);
        } else {
          setCgpa(parseFloat(start.toFixed(2)));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <section id="education" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      <div className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full red-radial-glow opacity-10 pointer-events-none blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={containerRef}>
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            ACADEMIC PATHWAY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            EDUCATION
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: B.Tech Major Card */}
          <div className="lg:col-span-7 flex">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="w-full rounded-3xl glassmorphism-strong p-8 flex flex-col justify-between border border-brand-border/30 relative overflow-hidden group text-left"
            >
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-red/5 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-red/10 transition-colors duration-500"></div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="bg-brand-red/10 border border-brand-red/30 text-brand-red px-4 py-1.5 rounded-full font-bold text-[10px] tracking-widest uppercase">
                    DEGREE PROGRAM
                  </span>
                  <div className="flex items-center space-x-2 text-gray-400 text-xs font-mono">
                    <FiCalendar className="text-brand-red" />
                    <span>2023 – 2027</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight font-sans">
                    B.Tech – Artificial Intelligence and Data Science
                  </h3>
                  <p className="text-lg text-gray-300 font-medium">
                    Panimalar Engineering College
                  </p>
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <FiMapPin className="text-brand-red" />
                    <span>Chennai, Tamil Nadu</span>
                  </div>
                </div>
              </div>

              {/* CGPA Stats Display */}
              <div className="mt-8 pt-8 border-t border-brand-border/10 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/5 border border-brand-red/15 flex items-center justify-center text-brand-red">
                    <FiBookOpen size={24} />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block font-sans">Course status</span>
                    <span className="text-white text-sm font-semibold">Undergraduate Program</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="text-xs text-brand-red font-bold uppercase tracking-widest block font-sans">CGPA</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-mono">SCALE 10.0</span>
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight filter drop-shadow-[0_0_10px_rgba(255,45,32,0.3)]">
                    {cgpa.toFixed(2)}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: High School Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            {/* Higher Secondary Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-6 rounded-2xl glassmorphism border border-brand-border/20 text-left flex flex-col space-y-4 hover:translate-x-2 transition-all duration-300 group"
            >
              <div className="flex justify-between items-center">
                <span className="bg-brand-card border border-brand-border/30 text-gray-300 px-3 py-1 rounded-lg font-bold text-[10px] tracking-wider uppercase">
                  HIGHER SECONDARY
                </span>
                <span className="text-brand-red text-xs font-mono font-bold">2021 – 2022</span>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-red transition-colors font-sans">
                  Sunbeam CBSE School
                </h4>
                <span className="text-xs text-gray-400 font-mono font-semibold">CBSE Board</span>
              </div>
            </motion.div>

            {/* Secondary School Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="p-6 rounded-2xl glassmorphism border border-brand-border/20 text-left flex flex-col space-y-4 hover:translate-x-2 transition-all duration-300 group"
            >
              <div className="flex justify-between items-center">
                <span className="bg-brand-card border border-brand-border/30 text-gray-300 px-3 py-1 rounded-lg font-bold text-[10px] tracking-wider uppercase">
                  SECONDARY SCHOOL
                </span>
                <span className="text-brand-red text-xs font-mono font-bold">2019 – 2020</span>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white group-hover:text-brand-red transition-colors font-sans">
                  Nag Vidhyasharm CBSE School
                </h4>
                <span className="text-xs text-gray-400 font-mono font-semibold">CBSE Board</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

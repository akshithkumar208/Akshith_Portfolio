import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode, FiDatabase, FiBarChart2, FiCpu, FiLayers } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'PROGRAMMING',
    icon: <FiCode className="text-brand-red" size={20} />,
    skills: ['Python', 'Java', 'R'],
  },
  {
    title: 'DATABASE',
    icon: <FiDatabase className="text-brand-red" size={20} />,
    skills: ['SQL'],
  },
  {
    title: 'BUSINESS INTELLIGENCE & ANALYTICS',
    icon: <FiBarChart2 className="text-brand-red" size={20} />,
    skills: [
      'Power BI',
      'Advanced Excel',
      'Data Cleaning',
      'Data Visualization',
      'KPI Reporting',
      'Forecasting',
    ],
  },
  {
    title: 'MACHINE LEARNING',
    icon: <FiCpu className="text-brand-red" size={20} />,
    skills: ['CNN', 'LSTM', 'ARIMA'],
  },
  {
    title: 'WEB TECHNOLOGIES',
    icon: <FiLayers className="text-brand-red" size={20} />,
    skills: ['HTML', 'CSS'],
  },
];

export default function Skills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      {/* Background elements */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] rounded-full red-radial-glow opacity-15 pointer-events-none blur-3xl"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full red-radial-glow opacity-15 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={containerRef}>
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            TECH STACK & CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            SKILLS & TOOLSETS
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="p-6 rounded-2xl glassmorphism border border-brand-border/20 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 relative group text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>

              <div>
                {/* Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
                    {category.icon}
                  </div>
                  <h3 className="text-white font-bold text-base sm:text-lg font-sans tracking-wide">{category.title}</h3>
                </div>

                {/* Skills Tags Chips Container */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => {
                    const isJava = skill === 'Java';
                    return (
                      <span
                        key={skill}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium tracking-wide border transition-all duration-300 ${
                          isJava
                            ? 'bg-brand-red/10 border-brand-red text-white shadow-red-glow font-extrabold scale-105 relative'
                            : 'bg-brand-card/60 border-brand-border/20 text-gray-300 hover:border-brand-red/40 hover:text-white'
                        }`}
                      >
                        {skill}
                        {isJava && (
                          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-brand-red animate-ping"></span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const internships = [
  {
    company: 'Vulture Lines Tech Management Pvt. Ltd., Chennai',
    date: 'June 2025',
    points: [
      'Analyzed application workflows and business requirements to improve project execution and reporting processes.',
      'Collaborated with teams to enhance problem-solving and optimize task delivery in real-time environments.',
    ],
  },
  {
    company: 'Curious Wings Innovations Pvt. Ltd.',
    date: 'December 2025',
    points: [
      'Enhanced analytical model implementation by cleaning, preparing and organizing real-world datasets.',
      'Performed data processing and pattern analysis to support AI-driven solutions and decision-making systems.',
    ],
  },
];

export default function Internships() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] rounded-full red-radial-glow opacity-10 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={containerRef}>
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            PROFESSIONAL EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            INTERNSHIPS
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="space-y-12 max-w-4xl mx-auto text-left">
          {internships.map((intern, index) => (
            <motion.div
              key={intern.company}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="p-8 rounded-3xl glassmorphism border border-brand-border/20 relative group overflow-hidden"
            >
              {/* Decorative side accent */}
              <div className="absolute top-0 left-0 w-[4px] h-full bg-brand-red shadow-red-glow"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-brand-red transition-colors font-sans">
                    {intern.company}
                  </h3>
                  <div className="flex items-center space-x-2 text-brand-red font-semibold text-xs tracking-wider uppercase mt-1 font-mono">
                    <FiCalendar size={12} />
                    <span>{intern.date}</span>
                  </div>
                </div>
                
                <span className="bg-brand-card/60 border border-brand-border/20 text-gray-400 px-4 py-1.5 rounded-full text-xs font-mono font-bold w-fit">
                  INTERNSHIP
                </span>
              </div>

              {/* Task points */}
              <ul className="space-y-4">
                {intern.points.map((point, pIndex) => (
                  <li key={pIndex} className="flex items-start space-x-3 text-gray-300 text-sm sm:text-base leading-relaxed">
                    <FiCheckCircle className="text-brand-red mt-1 shrink-0" size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

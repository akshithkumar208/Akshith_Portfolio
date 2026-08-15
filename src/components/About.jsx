import React from 'react';
import { motion } from 'framer-motion';
import { FiDatabase, FiBriefcase, FiCpu, FiAward, FiPlus } from 'react-icons/fi';

const features = [
  {
    icon: <FiDatabase size={24} className="text-brand-red" />,
    title: 'DATA DRIVEN',
    description: 'Transforming raw data into meaningful insights.',
  },
  {
    icon: <FiBriefcase size={24} className="text-brand-red" />,
    title: 'BUSINESS MINDED',
    description: 'Understanding business requirements and supporting better decisions.',
  },
  {
    icon: <FiCpu size={24} className="text-brand-red" />,
    title: 'PROBLEM SOLVER',
    description: 'Analyzing problems and developing practical solutions.',
  },
  {
    icon: <FiAward size={24} className="text-brand-red" />,
    title: 'CONTINUOUS LEARNER',
    description: 'Exploring analytics, programming, AI and emerging technologies.',
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 bg-brand-black border-y border-brand-border/10 relative">
      {/* Background glow */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full red-radial-glow opacity-20 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
              ABOUT ME
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
              WHO AM I?
            </h2>
            <div className="w-12 h-1 bg-brand-red rounded-full mb-2"></div>
            <p className="text-gray-300 text-base leading-relaxed font-light">
              I am an Artificial Intelligence and Data Science student with a strong interest in Business Analysis, Data Analytics and Business Intelligence. I enjoy working with data, identifying patterns, creating meaningful visualizations and supporting business decision-making.
            </p>
            <p className="text-gray-300 text-base leading-relaxed font-light">
              My technical background includes Python, Java, R, SQL, Power BI and Advanced Excel, along with foundational knowledge of Machine Learning.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              I aim to bridge the gap between technical data solutions and business requirements.
            </p>
            
            <div className="pt-4">
              <a
                href="#skills"
                className="inline-flex items-center space-x-2 border border-brand-red/40 hover:border-brand-red text-white hover:bg-brand-red/5 px-6 py-3 rounded-xl font-bold tracking-wider text-xs transition-all duration-300 hover:shadow-red-glow"
              >
                <span>Explore More About Me</span>
                <FiPlus size={14} />
              </a>
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={cardVariants}
                  className="p-6 rounded-2xl glassmorphism flex flex-col items-start space-y-4 hover:-translate-y-2 transition-all duration-300 relative group cursor-default"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                  
                  <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shadow-red-glow/20 group-hover:bg-brand-red/20 transition-colors">
                    {feature.icon}
                  </div>
                  
                  <h3 className="text-white font-bold text-lg tracking-wide group-hover:text-brand-red transition-colors font-sans">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

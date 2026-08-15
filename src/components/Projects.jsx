import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiArrowRight } from 'react-icons/fi';

// ==================================================
// GITHUB REPOSITORY CONFIGURATION
// Replace the placeholders below with your actual repository URLs.
// ==================================================
const PROJECT_1_GITHUB_URL = "https://github.com/akshithkumar208/smart-agri-platform.git"; // AI-Based Crop Recommendation System
const PROJECT_2_GITHUB_URL = "https://github.com/akshithkumar208/Dynamic-inventory-system.git"; // Dynamic Inventory Reallocating System

const projects = [
  {
    title: 'AI-Based Crop Recommendation System',
    badge: 'SMART INDIA HACKATHON',
    description: 'Implemented CNN and LSTM models to forecast weather trends and recommend suitable crops. Integrated soil, climate and market datasets to generate actionable insights for sustainable agriculture. Improved decision-support accuracy through analytics-based recommendations.',
    tags: ['Python', 'SQL', 'Machine Learning', 'Data Analytics', 'CNN', 'LSTM'],
    githubUrl: PROJECT_1_GITHUB_URL,
  },
  {
    title: 'Dynamic Inventory Reallocating System',
    badge: null,
    description: 'Designed an inventory optimization model using demand forecasting to improve stock distribution efficiency. Reduced overstock and shortage risks, increasing operational performance by 20–25%. Created KPI-driven reports to support cost optimization and business planning.',
    tags: ['Python', 'Excel', 'Power BI', 'SQL', 'Forecasting', 'KPI Reporting'],
    githubUrl: PROJECT_2_GITHUB_URL,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      {/* Background radial glow */}
      <div className="absolute top-[50%] right-[10%] w-[500px] h-[500px] rounded-full red-radial-glow opacity-15 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            TECHNICAL PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            FEATURED WORK
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="p-8 rounded-3xl glassmorphism border border-brand-border/20 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 relative group text-left min-h-[380px]"
            >
              {/* Corner tech line decoration */}
              <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden rounded-tr-3xl">
                <div className="absolute top-[-8px] right-[-8px] w-20 h-20 border-r border-t border-brand-red/10 group-hover:border-brand-red/40 transition-colors duration-500 rounded-tr-3xl"></div>
              </div>

              <div>
                {/* Badge and Tags */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  {project.badge && (
                    <span className="bg-brand-red border border-brand-red text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-red-glow">
                      {project.badge}
                    </span>
                  )}
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-brand-card border border-brand-border/20 text-gray-300 px-3 py-1 rounded-full text-xs font-mono font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-black text-white group-hover:text-brand-red transition-all duration-300 font-sans mb-4">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mb-8">
                  {project.description}
                </p>
              </div>

              {/* Action buttons - Clean GitHub Link */}
              <div className="pt-6 border-t border-brand-border/10 flex items-center">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-brand-red/10 border border-brand-red/35 hover:bg-brand-red text-white hover:text-white px-6 py-3 rounded-xl font-bold tracking-widest text-[10px] uppercase shadow-red-glow hover:shadow-red-glow-strong transition-all duration-300"
                >
                  <FiGithub size={14} />
                  <span>GITHUB REPOSITORY →</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

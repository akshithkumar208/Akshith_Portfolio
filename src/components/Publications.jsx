import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';

const publications = [
  {
    title: 'Hybrid Model for Bitcoin Price Prediction',
    type: 'Research Publication',
    description: 'Implemented CNN–LSTM, XGBoost, ARIMA and BERT sentiment analysis achieving up to 85% accuracy.',
    tags: ['CNN–LSTM', 'XGBoost', 'ARIMA', 'BERT Sentiment Analysis'],
  },
  {
    title: 'The Future of Urban Sanitization – AGI Robots in Drainage Cleaning',
    type: 'Scopus-Indexed Research',
    description: 'Scopus-indexed research on AI-driven automation and smart infrastructure.',
    tags: ['AGI Robots', 'Automation', 'Smart Infrastructure', 'Scopus-indexed'],
  },
  {
    title: 'AI-Based Crop Recommendation and Multilingual Agricultural Advisory System',
    type: 'Research Publication',
    description: 'Research on AI-powered decision support for precision agriculture.',
    tags: ['Decision Support', 'Precision Agriculture', 'Agricultural AI'],
  },
];

export default function Publications() {
  return (
    <section id="publications" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      {/* Background radial glow */}
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full red-radial-glow opacity-10 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            SCHOLARLY WORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            PUBLICATIONS
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="space-y-8 max-w-4xl mx-auto text-left">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="p-8 rounded-3xl glassmorphism border border-brand-border/15 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300 relative group"
            >
              {/* Card top badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="flex items-center space-x-2 text-brand-red text-xs font-bold uppercase tracking-wider">
                  <FiBookOpen size={14} />
                  <span>{pub.type}</span>
                </span>
                <span className="text-gray-500 text-xs font-mono font-semibold">Author: Akshith Kumar V</span>
              </div>

              {/* Title and synopsis */}
              <div className="space-y-4 mb-6">
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-brand-red transition-all duration-300 font-sans leading-tight">
                  {pub.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                  {pub.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-brand-border/10">
                {pub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-brand-card border border-brand-border/10 text-gray-400 px-3 py-1 rounded-lg text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

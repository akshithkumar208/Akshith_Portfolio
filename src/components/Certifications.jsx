import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCheckCircle } from 'react-icons/fi';

const certifications = [
  { name: 'British Council Certification', issuer: 'British Council' },
  { name: 'Oracle Cloud Infrastructure 2024 – Generative AI Certified', issuer: 'Oracle' },
  { name: 'NASSCOM Certification: Data Science', issuer: 'NASSCOM' },
  { name: 'NASSCOM Certification: Deep Learning', issuer: 'NASSCOM' },
  { name: 'NASSCOM Certification: Acquiring Data', issuer: 'NASSCOM' },
  { name: 'NASSCOM Certification: Fundamentals of Data Analytics', issuer: 'NASSCOM' },
  { name: 'Python for Data Science', issuer: 'NPTEL' },
  { name: 'Java Programming', issuer: 'Udemy' },
  { name: 'Python Programming', issuer: 'Udemy' },
  { name: 'Introduction to Artificial Intelligence', issuer: 'Infosys' },
  { name: 'Introduction to Deep Learning', issuer: 'Infosys' },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      {/* Background neon glows */}
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full red-radial-glow opacity-10 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            CREDENTIAL VERIFICATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            CERTIFICATIONS
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 rounded-2xl glassmorphism border border-brand-border/10 flex items-start space-x-4 hover:border-brand-red/35 transition-all duration-300 relative group cursor-default text-left"
            >
              {/* Overlay highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-red/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>

              {/* Glowing Badge Icon */}
              <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red shrink-0 group-hover:bg-brand-red/20 transition-colors">
                <FiAward size={22} className="group-hover:rotate-12 transition-transform" />
              </div>

              {/* Certification Details */}
              <div className="space-y-1.5 flex-grow">
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
                  {cert.issuer}
                </span>
                <h3 className="text-white font-bold text-sm tracking-wide group-hover:text-brand-red transition-colors font-sans leading-tight">
                  {cert.name}
                </h3>
                <div className="flex items-center space-x-1.5 text-gray-400 text-[10px] font-mono font-semibold pt-1">
                  <FiCheckCircle className="text-brand-red" size={12} />
                  <span>VERIFIED CREDENTIAL</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

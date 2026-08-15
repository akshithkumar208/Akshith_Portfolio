import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error');
      return;
    }
    // Simulate API request
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-black relative border-t border-brand-border/10">
      {/* Background neon elements */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full red-radial-glow opacity-20 pointer-events-none blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold text-xs tracking-widest uppercase font-sans">
            CONNECT WITH ME
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2 font-sans">
            GET IN TOUCH
          </h2>
          <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Left Column: Coordinates / Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-white font-sans">
                LET'S TALK ABOUT<br />
                <span className="text-brand-red">ANALYTICS</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Whether you have an upcoming project, business requirements to analyze, or want to discuss business intelligence and data visualization, drop a line.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              {/* Email */}
              <a
                href="mailto:Akshithkumar2062005@gmail.com"
                className="flex items-center space-x-4 p-4 rounded-xl glassmorphism border border-brand-border/10 hover:border-brand-red/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red group-hover:bg-brand-red/20 transition-colors shrink-0">
                  <FiMail size={18} />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">EMAIL ADDRESS</span>
                  <span className="text-white text-sm font-semibold block truncate">Akshithkumar2062005@gmail.com</span>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:7904333423"
                className="flex items-center space-x-4 p-4 rounded-xl glassmorphism border border-brand-border/10 hover:border-brand-red/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red group-hover:bg-brand-red/20 transition-colors shrink-0">
                  <FiPhone size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">CONTACT NUMBER</span>
                  <span className="text-white text-sm font-semibold block">7904333423</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 rounded-xl glassmorphism border border-brand-border/10 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red shrink-0">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">LOCATION</span>
                  <span className="text-white text-sm font-semibold block">Chennai, Tamil Nadu</span>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center space-x-4 pt-4">
              <a
                href="https://github.com/akshithkumar208"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-brand-border/30 hover:border-brand-red/55 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-red/5 transition-all shadow-red-glow"
                aria-label="GitHub Profile"
              >
                <FiGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/akshith-kumar-595772285/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-brand-border/30 hover:border-brand-red/55 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-red/5 transition-all shadow-red-glow"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href="https://www.hackerrank.com/akshithkumar2061"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-brand-border/30 hover:border-brand-red/55 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-red/5 transition-all shadow-red-glow"
                aria-label="HackerRank Profile"
              >
                <SiHackerrank size={18} />
              </a>
              <a
                href="https://leetcode.com/u/akshithkumar20/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-brand-border/30 hover:border-brand-red/55 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-red/5 transition-all shadow-red-glow"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-3xl glassmorphism-strong p-8 border border-brand-border/30 flex flex-col justify-between text-left"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-bold uppercase tracking-widest block">FULL NAME</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-brand-black border border-brand-border/40 focus:border-brand-red focus:outline-none rounded-xl px-4 py-3 text-white text-sm font-medium transition-all focus:shadow-red-glow"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-bold uppercase tracking-widest block">EMAIL ADDRESS</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="Enter your email"
                    className="w-full bg-brand-black border border-brand-border/40 focus:border-brand-red focus:outline-none rounded-xl px-4 py-3 text-white text-sm font-medium transition-all focus:shadow-red-glow"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-bold uppercase tracking-widest block">MESSAGE CONTENT</label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    rows={5}
                    placeholder="Leave a message describing your inquiry..."
                    className="w-full bg-brand-black border border-brand-border/40 focus:border-brand-red focus:outline-none rounded-xl px-4 py-3 text-white text-sm font-medium transition-all focus:shadow-red-glow resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-brand-red hover:bg-brand-red/90 disabled:bg-brand-red/50 text-white font-bold tracking-widest text-xs uppercase py-4 rounded-xl flex items-center justify-center space-x-2 shadow-red-glow hover:shadow-red-glow-strong hover:scale-[1.01] transition-all cursor-pointer"
                >
                  {status === 'sending' ? (
                    <span>DISPATCHING...</span>
                  ) : (
                    <>
                      <span>TRANSMIT MESSAGE</span>
                      <FiSend size={14} />
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl text-center font-bold tracking-wide uppercase">
                    Message transmitted successfully!
                  </div>
                )}
                {status === 'error' && (
                  <div className="p-4 bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs rounded-xl text-center font-bold tracking-wide uppercase">
                    Please fill out all fields.
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
  return (
    <section id='experience' className='py-10 md:py-20 bg-navy-900'>
      <div className='container-custom'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='mb-16'
        >
          <h2 className='section-title justify-center w-full text-center'>
            My Journey
          </h2>
          <h3 className='text-4xl md:text-5xl font-display font-bold text-slate-100'>
            Work Experience
          </h3>
        </motion.div>

        <div className='relative pl-6 md:pl-10'>
          {/* Left Line */}
          <div className='absolute left-0 top-0 bottom-0 w-px bg-slate-700 ml-2'></div>

          <div className='space-y-12'>
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className='relative'
              >
                {/* Timeline Dot */}
                <div className='absolute -left-6 md:-left-10 top-0 w-4 h-4 flex items-center justify-center transform translate-y-1.5 z-10'>
                  <div className='w-full h-full bg-accent-teal rounded-full shadow-[0_0_10px_rgba(100,255,218,0.5)]'></div>
                  <div className='absolute w-2 h-2 bg-navy-900 rounded-full'></div>
                </div>

                {/* Content Card */}
                <div className='bg-navy-800/50 p-4 pr-0 md:p-8 rounded-2xl border border-white/5 hover:border-accent-teal/30 transition-all duration-300 group'>
                  <h4 className='text-2xl font-bold text-slate-100 mb-1 group-hover:text-accent-teal transition-colors'>
                    {exp.role}
                  </h4>
                  {/* Mobile View: Company | Duration horizontally */}
                  <div className='flex sm:hidden items-center w-fit max-w-full bg-navy-900 border border-navy-700 rounded-full px-3.5 py-1.5 mb-5 text-xs text-slate-300 font-display whitespace-nowrap overflow-x-auto'>
                    <span className='font-semibold text-slate-200'>
                      {exp.company}
                    </span>
                    <span className='text-slate-400 mx-2.5 font-bold'>|</span>
                    <span className='text-slate-200'>{exp.duration}</span>
                  </div>

                  {/* Desktop / Tablet View: Company left, Duration right */}
                  <div className='hidden sm:flex items-center justify-between mb-6'>
                    <h5 className='text-slate-300 font-display text-sm tracking-wider rounded-full border border-navy-700 px-3 py-1 bg-navy-900'>
                      {exp.company}
                    </h5>
                    <span className='inline-block px-3 py-1 bg-navy-900 text-slate-400 text-sm rounded-full border border-navy-700 font-display whitespace-nowrap'>
                      {exp.duration}
                    </span>
                  </div>
                  <ul className='space-y-2 text-slate-300 leading-relaxed list-none text-xs md:text-base'>
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className='flex gap-4'>
                        <span className='text-accent-teal mt-0.5 text-xl leading-none'>
                          •
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

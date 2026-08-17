import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolio';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section
      id='hero'
      className='min-h-screen flex items-center pt-20 bg-navy-900 overflow-hidden relative'
    >
      {/* Background elements */}
      <div className='absolute top-20 right-0 w-96 h-96 bg-accent-teal/10 rounded-full blur-3xl -z-10'></div>
      <div className='absolute bottom-20 left-0 w-72 h-72 bg-accent-teal/5 rounded-full blur-3xl -z-10'></div>

      <div className='container-custom grid md:grid-cols-2 items-center gap-8 md:gap-12'>
        {/* Text Content - Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className='flex flex-col order-2 md:order-1'
        >
          <p className='text-slate-300 font-outfit font-bold mb-4 text-lg order-2 md:order-1'>
            Hi, I'm
          </p>
          <h1 className='text-5xl sm:text-5xl lg:text-7xl font-display font-bold text-slate-100 mb-4 leading-tight tracking-wide order-3 md:order-2'>
            {portfolioData.personal.name}
          </h1>
          <h2 className='text-4xl sm:text-xl md:text-[26px] font-display font-extrabold md:font-bold text-white md:text-slate-400 mb-6 leading-tight tracking-wide md:tracking-normal text-center md:text-left order-1 md:order-3'>
            Building digital experiences that matter
          </h2>
          <p className='text-slate-300 text-lg mb-10 leading-relaxed font-display text-left md:text-justify pr-12 order-4 hidden sm:block'>
            Results-driven{' '}
            <span className='text-accent-teal font-bold'>
              Frontend Engineer
            </span>{' '}
            specializing in building responsive, user-friendly web applications.
            Enthusiastic about advancing skills in AI/ML.
          </p>
          <p className='text-slate-300 text-lg mb-10 leading-relaxed font-display text-left pr-12 order-4 sm:hidden'>
            <span className='text-accent-teal font-bold'>
              Frontend Engineer
            </span>{' '}
            specializing in building responsive, user-friendly web applications.
          </p>
          <div className='flex gap-6 sm:gap-6 order-5 w-full'>
            <Link
              to='projects'
              smooth={true}
              duration={500}
              offset={-80}
              aria-label='View Projects section'
              className='btn btn-primary flex-1 px-2 sm:px-10 text-sm sm:text-base whitespace-nowrap'
            >
              <span className='sm:hidden'>My Work</span>
              <span className='hidden sm:inline'>Projects</span>
            </Link>
            <a
              href='https://drive.google.com/file/d/1JrnhgaB68QhQFLwVA7MgIjrAm-OzPOsn/view?usp=sharing'
              target='_blank'
              rel='noopener noreferrer'
              aria-label="View or download Suhail Ahmad's resume (opens in new tab)"
              className='btn btn-secondary flex-1 px-2 sm:px-10 text-sm sm:text-base whitespace-nowrap'
            >
              My Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className='flex justify-center md:justify-end items-center order-1 md:order-2 pt-4 md:pt-0'
        >
          <div className='relative w-full max-w-[232px] md:max-w-[400px] aspect-square mx-auto md:mx-0'>
            <div className='relative z-10 w-full h-full bg-navy-800 rounded-full overflow-hidden shadow-2xl border-4 border-blue-300'>
              <img
                src={profileImg}
                alt={portfolioData.personal.name}
                className='w-full h-full object-cover object-top filter hover:brightness-110 transition-all duration-300'
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

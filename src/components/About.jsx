import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolio';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDatabase,
  FaBootstrap,
  FaWordpress,
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSlack,
  FaMicrosoft,
  FaGoogle,
  FaHeadset,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiChakraui,
  SiMantine,
  SiMongodb,
  SiPostgresql,
  SiNextdotjs,
  SiReactquery,
  SiLinear,
} from 'react-icons/si';
import { GiArtificialIntelligence } from 'react-icons/gi';

const About = () => {
  // Map skills to icons for visual representation
  const skillIcons = {
    HTML: <FaHtml5 className='text-orange-500' />,
    CSS: <FaCss3Alt className='text-blue-500' />,
    JavaScript: <FaJs className='text-yellow-400' />,
    TypeScript: <SiTypescript className='text-blue-600' />,
    ReactJS: <FaReact className='text-cyan-400' />,
    Bootstrap: <FaBootstrap className='text-purple-600' />,
    'Tailwind CSS': <SiTailwindcss className='text-cyan-400' />,
    'Chakra UI': <SiChakraui className='text-teal-500' />,
    'Mantine UI': <SiMantine className='text-blue-500' />,
    'React Query': <SiReactquery className='text-red-500' />,
    MongoDB: <SiMongodb className='text-green-500' />,
    'Git/GitHub': <FaGitAlt className='text-red-500' />,
    Python: <FaPython className='text-blue-400' />,
    WordPress: <FaWordpress className='text-blue-600' />,
    'AI Tools': <GiArtificialIntelligence className='text-yellow-400' />,
    'React Native': <FaReact className='text-cyan-400' />,
    NativeWind: <SiTailwindcss className='text-cyan-400' />,
    Linear: <SiLinear className='text-indigo-400' />,
    Slack: <FaSlack className='text-red-400' />,
    'MS Office Suite': <FaMicrosoft className='text-blue-500' />,
    'Google Workspace': <FaGoogle className='text-yellow-500' />,
    'Remote Support Tools': <FaHeadset className='text-green-400' />,
  };

  const allSkills = [
    ...portfolioData.skills.base,
    ...portfolioData.skills.frameworks,
    ...portfolioData.skills.styling,
    ...portfolioData.skills.stateManagement,
    ...portfolioData.skills.database,
    ...portfolioData.skills.tools,
    ...portfolioData.skills.builder,
    ...portfolioData.skills.backend,
    ...portfolioData.skills.aiml,
  ];

  return (
    <section id='about' className='py-20 pb-6 md:py-20 bg-navy-900'>
      <div className='container-custom'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='grid md:grid-cols-2 gap-16'
        >
          {/* Left Column: Text */}
          <div className='text-justify'>
            <h2 className='section-title justify-center md:justify-start text-center md:text-left'>
              About Me
            </h2>
            <h3 className='text-2xl font-display font-bold text-slate-100 mb-8 md:mb-12'>
              Driven by curiosity, <br />
              <span className='text-accent-teal'>powered by code.</span>
            </h3>
            <p className='text-slate-400 leading-relaxed mb-2'>
              Dynamic and innovative Frontend Developer with hands-on experience
              in developing responsive, user-friendly web applications.
            </p>
            <p className='text-slate-400 leading-relaxed mb-2'>
              Dedicated to continuous improvement and eager to contribute to
              challenging and cutting-edge projects in web development.
            </p>
            <p className='text-slate-400 leading-relaxed '>
              When I'm not coding, you can find me exploring new hiking trails,
              contributing to open source projects, or experimenting with the
              latest AI tools.
            </p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className='mt-10 md:mt-16'
            >
              <Link
                to='contact'
                smooth={true}
                duration={500}
                offset={-80}
                className='btn btn-primary'
              >
                Contact Me
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Key Skills */}
          <div className='bg-navy-800/50 p-8 rounded-2xl border border-white/5 backdrop-blur-sm shadow-xl'>
            <h3 className='text-xl font-display font-bold text-slate-100 mb-8 flex items-center gap-3'>
              <span className='w-8 h-[2px] bg-accent-teal'></span>
              Key Skills
            </h3>
            <div className='grid grid-cols-3 sm:grid-cols-4 gap-4'>
              {allSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className='tech-card bg-navy-900/50 flex flex-col items-center justify-center p-4 border border-navy-700 hover:border-accent-teal/50 transition-colors rounded-xl group'
                >
                  <div className='tech-icon text-3xl mb-3 transition-all duration-300'>
                    {skillIcons[skill] || (
                      <div className='text-slate-100 text-sm font-bold'>
                        &lt;/&gt;
                      </div>
                    )}
                  </div>
                  <span className='text-xs text-slate-100 font-display font-semibold text-center uppercase tracking-wide mt-2'>
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='mt-24 pt-16 border-t border-white/5'
        >
          <div className='mb-12'>
            <h2 className='section-title'>Academic Background</h2>
          </div>

          <div className='grid md:grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-full'>
            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className='bg-navy-800/50 p-8 rounded-2xl border border-white/5 hover:border-accent-teal/50 transition-all duration-500 relative group overflow-hidden'
              >
                <div className='absolute top-0 right-0 w-32 h-32 bg-accent-teal/5 rounded-full blur-3xl -z-10 transition-all group-hover:bg-accent-teal/10'></div>

                <div className='flex items-start gap-6'>
                  <div className='w-14 h-14 bg-navy-700/50 rounded-xl flex items-center justify-center text-accent-teal shrink-0 group-hover:bg-accent-teal group-hover:text-navy-900 transition-all duration-500'>
                    <FaGraduationCap className='text-2xl' />
                  </div>
                  <div className='space-y-4'>
                    <div>
                      <h4 className='text-lg sm:text-lg font-bold text-slate-100 mb-1 group-hover:text-accent-teal transition-colors sm:whitespace-nowrap sm:overflow-hidden sm:text-ellipsis'>
                        {edu.degree}
                      </h4>
                      <h5 className='text-slate-300 font-display text-sm font-medium sm:whitespace-nowrap sm:overflow-hidden sm:text-ellipsis'>
                        {edu.institution}
                      </h5>
                    </div>
                    <div className='flex flex-wrap gap-4 text-sm font-display text-slate-400'>
                      <div className='flex items-center gap-2'>
                        <FaMapMarkerAlt className='text-accent-teal shrink-0' />
                        <span>{edu.location}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <FaCalendarAlt className='text-accent-teal shrink-0' />
                        <span>{edu.duration}</span>
                      </div>
                    </div>
                    {edu.grade && (
                      <div className='inline-block px-3 py-1 bg-accent-teal/10 text-slate-300 rounded-lg text-xs font-bold font-display tracking-wide'>
                        {edu.grade}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

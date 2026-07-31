import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = portfolioData.projects;
  const [closedTooltip, setClosedTooltip] = useState(null);

  return (
    <section id='projects' className='pb-10 md:pb-20 pt-10 bg-navy-900'>
      <div className='container-custom'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='mb-16 pt-16 border-t border-white/5'
        >
          <h2 className='section-title justify-center after:mx-auto after:hidden before:hidden text-center'>
            Portfolio
          </h2>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-end gap-6'>
            <div>
              <h3 className='text-4xl md:text-5xl font-display font-bold text-slate-100 mb-6'>
                Featured <span className='text-accent-teal'>Projects</span>
              </h3>
              <p className='text-slate-400 max-w-xl'>
                A collection of my recent development work, ranging from dynamic
                web applications to custom-built digital experiences.
              </p>
            </div>
            <a
              href='https://github.com/Dev-SheikhSuhail'
              target='_blank'
              rel='noreferrer'
              aria-label="View all projects on Suhail Ahmad Sheikh's GitHub Profile (opens in new tab)"
              className='flex items-center gap-2 self-end text-white hover:text-accent-teal transition-colors font-display font-bold text-lg group/link'
            >
              View All{' '}
              <FaExternalLinkAlt className='text-sm group-hover/link:translate-x-1 transition-transform' />
            </a>
          </div>
        </motion.div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className='bg-navy-800 rounded-xl shadow-lg border border-navy-700 hover:border-accent-teal/50 transition-all duration-300 group flex flex-col relative'
            >
              {/* Project Image */}
              <div className='h-48 bg-navy-700 relative overflow-hidden flex-shrink-0 rounded-t-xl'>
                <img
                  src={project.image}
                  alt={project.name}
                  loading='lazy'
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100'
                />
                {/* Overlay */}
                <div className='absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm'>
                  <a
                    href={project.link || '#'}
                    target={
                      !project.link || project.link === '#'
                        ? '_self'
                        : '_blank'
                    }
                    rel='noopener noreferrer'
                    onClick={(e) => {
                      if (!project.link || project.link === '#') {
                        e.preventDefault();
                      }
                    }}
                    className='p-3 bg-navy-800 rounded-full hover:text-accent-teal transition-colors border border-accent-teal'
                    title='View Demo'
                    aria-label={`View demo for ${project.name}`}
                  >
                    <FaExternalLinkAlt />
                  </a>
                  <a
                    href={project.githubLink || '#'}
                    target={
                      !project.githubLink || project.githubLink === '#'
                        ? '_self'
                        : '_blank'
                    }
                    rel='noopener noreferrer'
                    onClick={(e) => {
                      if (
                        !project.githubLink ||
                        project.githubLink === '#'
                      ) {
                        e.preventDefault();
                      }
                    }}
                    className='p-3 bg-navy-800 rounded-full hover:text-accent-teal transition-colors border border-accent-teal'
                    title='View Code'
                    aria-label={`View code for ${project.name}`}
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>

              <div className='p-6 flex flex-col flex-grow'>
                <div
                  className='group/title inline-block mb-4'
                  onMouseLeave={() => setClosedTooltip(null)}
                >
                  <h4 className='text-base font-bold text-slate-100 group-hover/title:text-accent-teal transition-colors cursor-pointer inline-block relative z-10'>
                    {project.name}
                  </h4>

                  {/* Invisible bridge to prevent hover loss between title and modal */}
                  <div className='absolute left-0 top-48 w-full h-8 z-30 hidden group-hover/title:block' />

                  {/* Description Modal / Tooltip exactly over thumbnail */}
                  <div
                    onClick={() => setClosedTooltip(index)}
                    className={`absolute top-0 left-0 w-full h-48 z-40 transition-all duration-300 bg-navy-900/95 backdrop-blur-sm border-b border-accent-teal/30 rounded-t-xl p-5 shadow-2xl overflow-y-auto custom-scrollbar cursor-default ${closedTooltip === index ? 'opacity-0 invisible' : 'opacity-0 invisible group-hover/title:opacity-100 group-hover/title:visible'}`}
                  >
                    <p className='text-slate-300 text-[13px] text-justify hyphens-auto leading-relaxed'>
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className='flex flex-wrap gap-2 mt-auto cursor-default'>
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className='text-xs font-mono text-accent-teal/80 bg-accent-teal/10 px-2 py-1 rounded cursor-default'
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className='text-xs font-mono text-slate-500 py-1 flex items-center cursor-default'>
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

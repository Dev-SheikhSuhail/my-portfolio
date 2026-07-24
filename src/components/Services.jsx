import React from 'react';
import { motion } from 'framer-motion';
import {
  FaLaptopCode,
  FaPalette,
  FaMobileAlt,
  FaBolt,
  FaCode,
  FaLink,
  FaTools,
  FaChalkboardTeacher,
} from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      title: 'Frontend Web Development',
      description:
        'Build modern, responsive, and high-performance single-page web applications using ReactJS & TypeScript with reusable components, scalable architecture, efficient state management, and optimized user experience.',
      icon: <FaCode />,
    },
    {
      title: 'Responsive Web Design',
      description:
        'Create fully responsive and user-friendly interfaces optimized for desktop, tablet, and mobile devices to ensure smooth user experience across all screen sizes.',
      icon: <FaMobileAlt />,
    },
    {
      title: 'UI/UX Implementation',
      description:
        'Translating design mockups and wireframes into polished, interactive interfaces — faithfully preserving design intent while ensuring a smooth, intuitive user experience.',
      icon: <FaPalette />,
    },
    {
      title: 'API Integration',
      description:
        'Integrate REST APIs efficiently to connect frontend applications with backend services and manage real-time data handling.',
      icon: <FaLink />,
    },
    {
      title: 'Performance Optimization',
      description:
        'Auditing and improving web app performance through code splitting, lazy loading, and rendering optimizations for faster experiences.',
      icon: <FaBolt />,
    },
    {
      title: 'Cross-Browser Compatibility',
      description:
        'Ensure web applications work consistently across modern browsers with proper responsiveness, accessibility, and compatibility standards.',
      icon: <FaLaptopCode />,
    },
    {
      title: 'Maintenance & Feature Enhancement',
      description:
        'Provide continuous improvements, bug fixing, feature updates, and frontend maintenance to keep applications stable and up to date.',
      icon: <FaTools />,
    },
    {
      title: 'Frontend Training & Mentoring',
      description:
        'Delivering structured web development training with hands-on projects and clear, practical feedback.',
      icon: <FaChalkboardTeacher />,
    },
  ];

  return (
    <section id='services' className='pb-20 pt-10 bg-navy-900'>
      <div className='container-custom'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='mb-12 pt-16 border-t border-white/5'
        >
          <h2 className='section-title justify-center w-full text-center'>
            What I Do
          </h2>
          <h3 className='text-4xl md:text-5xl font-display font-bold text-slate-100'>
            Services
          </h3>
        </motion.div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className='bg-navy-800 p-8 rounded-xl border border-navy-700 hover:border-accent-teal/50 transition-all duration-300 group hover:-translate-y-2'
            >
              <div className='w-14 h-14 bg-navy-700 rounded-lg flex items-center justify-center text-2xl text-accent-teal mb-6 group-hover:bg-accent-teal group-hover:text-navy-900 transition-colors'>
                {service.icon}
              </div>
              <h4 className='text-lg font-bold text-slate-100 mb-4'>
                {service.title}
              </h4>
              <p className='text-slate-400 leading-relaxed text-justify text-sm'>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

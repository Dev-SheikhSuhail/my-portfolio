import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaWhatsapp,
  FaFacebook,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      if (!portfolioData.personal.web3formsKey) {
        setStatus('error');
        setErrorMessage(
          'Please paste your free Web3Forms Access Key in src/data/portfolio.js (web3formsKey) to enable direct sending.',
        );
        return;
      }

      const formPayload = new FormData(e.target);
      formPayload.append('access_key', portfolioData.personal.web3formsKey);
      formPayload.append(
        'subject',
        `New Portfolio Message from ${formData.name}`,
      );
      formPayload.append('from_name', 'Portfolio Contact Form');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formPayload,
      });

      const result = await response.json();

      if (response.status === 200 || result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus('idle');
        }, 6000);
      } else {
        setStatus('error');
        setErrorMessage(
          result.message ||
            'Something went wrong. Please try again or email me directly.',
        );
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        'Failed to send message. Please check your network connection or email directly.',
      );
    }
  };

  return (
    <section id='contact' className='pt-10 pb-24 md:pb-4 bg-navy-900'>
      <div className='container-custom'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='mb-12 pt-16 border-t border-white/5'
        >
          <h2 className='section-title justify-center md:justify-start text-center md:text-left'>
            Get In Touch
          </h2>
          <h3 className='text-3xl md:text-5xl font-display font-bold text-slate-100'>
            Let's Work Together
          </h3>
        </motion.div>

        <div className='grid md:grid-cols-2 gap-12 lg:gap-24'>
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className='text-slate-400 text-sm md:text-base mb-8 leading-relaxed'>
              I'm always excited to connect with other developers, designers,
              and creators. Whether you have a project in mind, an open role on
              your team, or just want to chat about the latest in web
              development, drop me a message!
            </p>

            <div className='space-y-6'>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label={`Send email to ${portfolioData.personal.email}`}
                className='flex items-center gap-4 text-slate-300 hover:text-accent-teal transition-colors group'
              >
                <div className='w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal group-hover:bg-accent-teal group-hover:text-navy-900 transition-colors'>
                  <FaEnvelope />
                </div>
                <span className='font-display text-sm'>
                  {portfolioData.personal.email}
                </span>
              </a>

              <a
                href={`tel:${portfolioData.personal.phone}`}
                aria-label={`Call phone number ${portfolioData.personal.phone}`}
                className='flex items-center gap-4 text-slate-300 hover:text-accent-teal transition-colors group'
              >
                <div className='w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal group-hover:bg-accent-teal group-hover:text-navy-900 transition-colors'>
                  <FaPhone />
                </div>
                <span className='font-display text-sm'>
                  {portfolioData.personal.phone}
                </span>
              </a>

              <a
                href={
                  portfolioData.personal.locationLink ||
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(portfolioData.personal.location)}`
                }
                target='_blank'
                rel='noreferrer'
                aria-label={`View location on Google Maps: ${portfolioData.personal.location}`}
                className='flex items-center gap-4 text-slate-300 hover:text-accent-teal transition-colors group'
              >
                <div className='w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal group-hover:bg-accent-teal group-hover:text-navy-900 transition-colors'>
                  <FaMapMarkerAlt />
                </div>
                <span className='font-display text-sm'>
                  {portfolioData.personal.location}
                </span>
              </a>
            </div>

            <div className='mt-12'>
              <h4 className='text-slate-100 font-bold mb-4'>Follow Me</h4>
              <div className='flex gap-4'>
                <a
                  href={portfolioData.personal.github}
                  target='_blank'
                  rel='noreferrer'
                  aria-label='GitHub Profile'
                  className='w-10 h-10 rounded-full bg-[#6e5494]/10 flex items-center justify-center text-[#6e5494] social-link shadow-lg transition-all'
                >
                  <FaGithub className='text-xl' />
                </a>
                <a
                  href={portfolioData.personal.linkedin}
                  target='_blank'
                  rel='noreferrer'
                  aria-label='LinkedIn Profile'
                  className='w-10 h-10 rounded-full bg-[#0077b5]/10 flex items-center justify-center text-[#0077b5] social-link shadow-lg transition-all'
                >
                  <FaLinkedin className='text-xl' />
                </a>
                <a
                  href={`https://wa.me/${portfolioData.personal.whatsapp?.replace(/[^0-9]/g, '')}`}
                  target='_blank'
                  rel='noreferrer'
                  aria-label='WhatsApp Contact'
                  className='w-10 h-10 rounded-full bg-[#25d366]/10 flex items-center justify-center text-[#25d366] social-link shadow-lg transition-all'
                >
                  <FaWhatsapp className='text-xl' />
                </a>
                <a
                  href={portfolioData.personal.facebook}
                  target='_blank'
                  rel='noreferrer'
                  aria-label='Facebook Profile'
                  className='w-10 h-10 rounded-full bg-[#1877f2]/10 flex items-center justify-center text-[#1877f2] social-link shadow-lg transition-all'
                >
                  <FaFacebook className='text-xl' />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className='space-y-6 bg-navy-800 p-8 rounded-xl border border-navy-700'
            >
              <div>
                <label
                  htmlFor='name'
                  className='block text-slate-300 mb-2 font-display text-sm'
                >
                  Name
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors'
                  placeholder='Abdullah'
                  required
                />
              </div>
              <div>
                <label
                  htmlFor='email'
                  className='block text-slate-300 mb-2 font-display text-sm'
                >
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors'
                  placeholder='user@example.com'
                  required
                />
              </div>
              <div>
                <label
                  htmlFor='message'
                  className='block text-slate-300 mb-2 font-display text-sm'
                >
                  Message
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  rows='5'
                  className='w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors resize-none'
                  placeholder='Write your query here.'
                  required
                ></textarea>
              </div>
              {status === 'success' && (
                <div className='p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3 text-slate-100 text-sm'>
                  <FaCheckCircle className='text-lg flex-shrink-0' />
                  <span className='font-display font-medium'>
                    Thank you! Your message has been sent successfully. I'll get
                    back to you soon!
                  </span>
                </div>
              )}
              {status === 'error' && (
                <div className='p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg flex items-start gap-3 text-rose-300 text-sm'>
                  <FaExclamationCircle className='text-lg text-rose-400 flex-shrink-0 mt-0.5' />
                  <div>
                    <p className='font-display font-medium mb-1'>
                      {errorMessage || 'Something went wrong.'}
                    </p>
                    <p className='text-xs text-rose-400/80'>
                      You can also email me directly at{' '}
                      <a
                        href={`mailto:${portfolioData.personal.email}`}
                        className='underline hover:text-white transition-colors'
                      >
                        {portfolioData.personal.email}
                      </a>
                    </p>
                  </div>
                </div>
              )}
              <button
                type='submit'
                disabled={status === 'loading'}
                className='w-full btn btn-primary py-4 text-base flex items-center justify-center gap-2.5 disabled:opacity-75 disabled:cursor-not-allowed'
              >
                {status === 'loading' ? (
                  <>
                    <FaSpinner className='animate-spin text-lg' />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <footer className='mt-10 md:mt-14 pt-6 pb-[10px] border-t border-navy-700 text-center text-slate-400 font-display text-sm font-semibold'>
          <p>
            &copy; {new Date().getFullYear()} Sheikh Suhail. All rights
            reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;

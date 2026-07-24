import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaFacebook } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission here (e.g., mailto or API)
        window.location.href = `mailto:${portfolioData.personal.email}?subject=Contact from ${formData.name}&body=${formData.message}`;
    };

    return (
        <section id="contact" className="pt-10 pb-4 bg-navy-900">
             <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 pt-16 border-t border-white/5"
                >
                    <h2 className="section-title">Get In Touch</h2>
                    <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-100">Let's Work Together</h3>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left Column: Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-slate-400 text-md mb-8 leading-relaxed text-justify">
                            I'm always excited to connect with other developers, designers, and creators. Whether you have a project in mind, an open role on your team, or just want to chat about the latest in web development, drop me a message!
                        </p>

                        <div className="space-y-6">
                            <a href={`mailto:${portfolioData.personal.email}`} className="flex items-center gap-4 text-slate-300 hover:text-accent-teal transition-colors group">
                                <div className="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal group-hover:bg-accent-teal group-hover:text-navy-900 transition-colors">
                                    <FaEnvelope />
                                </div>
                                <span className="font-display text-sm">{portfolioData.personal.email}</span>
                            </a>
                            
                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal">
                                    <FaPhone />
                                </div>
                                <span className="font-display text-sm">{portfolioData.personal.phone}</span>
                            </div>

                            <div className="flex items-center gap-4 text-slate-300">
                                <div className="w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-accent-teal">
                                    <FaMapMarkerAlt />
                                </div>
                                <span className="font-display text-sm">{portfolioData.personal.location}</span>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h4 className="text-slate-100 font-bold mb-4">Follow Me</h4>
                            <div className="flex gap-4">
                                <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="w-10 h-10 rounded-full bg-[#6e5494]/10 flex items-center justify-center text-[#6e5494] social-link shadow-lg transition-all">
                                    <FaGithub className="text-xl" />
                                </a>
                                <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="w-10 h-10 rounded-full bg-[#0077b5]/10 flex items-center justify-center text-[#0077b5] social-link shadow-lg transition-all">
                                    <FaLinkedin className="text-xl" />
                                </a>
                                <a href={`https://wa.me/${portfolioData.personal.whatsapp?.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" aria-label="WhatsApp Contact" className="w-10 h-10 rounded-full bg-[#25d366]/10 flex items-center justify-center text-[#25d366] social-link shadow-lg transition-all">
                                    <FaWhatsapp className="text-xl" />
                                </a>
                                <a href={portfolioData.personal.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Profile" className="w-10 h-10 rounded-full bg-[#1877f2]/10 flex items-center justify-center text-[#1877f2] social-link shadow-lg transition-all">
                                    <FaFacebook className="text-xl" />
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
                        <form onSubmit={handleSubmit} className="space-y-6 bg-navy-800 p-8 rounded-xl border border-navy-700">
                            <div>
                                <label htmlFor="name" className="block text-slate-300 mb-2 font-display text-sm">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors"
                                    placeholder="Abdullah"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-slate-300 mb-2 font-display text-sm">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors"
                                    placeholder="user@example.com"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-slate-300 mb-2 font-display text-sm">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-accent-teal transition-colors resize-none"
                                    placeholder="Write your query here..."
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="w-full btn btn-primary py-4 text-base">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>

                <footer className="mt-14 pt-4 border-t border-navy-700 text-center text-slate-500 font-display text-sm font-semibold">
                    <p>&copy; {new Date().getFullYear()} Sheikh Suhail. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaHome, FaUser, FaBriefcase, FaCode, FaEnvelope } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        handleScroll(); // Check initially
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'About', to: 'about', icon: <FaUser /> },
        { name: 'Experience', to: 'experience', icon: <FaBriefcase /> },
        { name: 'Projects', to: 'projects', icon: <FaCode /> },
        { name: 'Services', to: 'services', icon: <FaEnvelope /> },
    ];

    return (
        <>
            {/* Main Navbar */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center ${
                    scrolled ? 'glass-nav h-20 shadow-md border-transparent' : 'bg-navy-900/50 backdrop-blur-sm h-24 shadow-md'
                }`}
            >
                <div className="container-custom w-full flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="hero"
                        smooth={true}
                        duration={500}
                        className="flex items-center gap-0.5 cursor-pointer group transition-all duration-500 hover:scale-105"
                    >
                        <Logo className="text-accent-teal group-hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.3)] transition-all duration-500" />
                        <span className="text-2xl md:text-3xl font-display font-bold bg-gradient-to-r from-accent-teal to-green-500 bg-clip-text text-transparent group-hover:to-accent-teal group-hover:from-green-500 transition-all duration-500">
                            SS
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-10">
                        <ul className="flex space-x-10">
                            {navItems.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        spy={true}
                                        activeClass="active"
                                        className="nav-link font-display text-base font-bold text-white tracking-wide"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            className="btn btn-primary px-7 py-2.5 text-sm font-display font-bold uppercase tracking-wider"
                        >
                            Let's Talk
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-accent-teal p-2 cursor-pointer hover:bg-navy-800 rounded-full transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <HiX className="w-8 h-8" /> : <HiMenu className="w-8 h-8" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Sidebar */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div 
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed inset-y-0 right-0 z-50 w-72 bg-navy-800 shadow-2xl flex flex-col md:hidden"
                        >
                            <div className="flex justify-end p-6">
                                <button onClick={() => setIsOpen(false)} className="text-accent-teal hover:rotate-90 transition-transform duration-300">
                                    <HiX className="w-8 h-8" />
                                </button>
                            </div>
                            
                            <div className="flex flex-col items-center justify-center flex-1 py-10 px-6">
                                <ul className="space-y-8 w-full">
                                    {navItems.map((item) => (
                                        <li key={item.to} className="w-full">
                                            <Link
                                                to={item.to}
                                                smooth={true}
                                                duration={500}
                                                offset={-80}
                                                className="text-slate-100 hover:text-accent-teal text-xl font-display font-bold block w-full py-2 border-b border-navy-700 transition-colors"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                    <li>
                                        <Link
                                            to="contact"
                                            smooth={true}
                                            duration={500}
                                            className="btn btn-primary w-full mt-6 py-4 text-base font-bold uppercase"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            Let's Talk
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Mobile Bottom Navigation (PWA Style) */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-navy-900/90 backdrop-blur-md border-t border-white/5 px-6 py-3 flex justify-between items-center h-16">
                 <Link to="hero" smooth={true} duration={500} className="flex flex-col items-center gap-1 text-slate-400 active:text-accent-teal hover:text-accent-teal transition-colors">
                    <FaHome className="text-xl" />
                    <span className="text-[10px] font-bold">Home</span>
                 </Link>
                 {navItems.map((item) => (
                    <Link key={item.to} to={item.to} smooth={true} duration={500} offset={-80} className="flex flex-col items-center gap-1 text-slate-400 active:text-accent-teal hover:text-accent-teal transition-colors">
                        <span className="text-xl">{item.icon}</span>
                        <span className="text-[10px] font-bold">{item.name}</span>
                    </Link>
                 ))}
                 <Link to="contact" smooth={true} duration={500} className="flex flex-col items-center gap-1 text-slate-400 active:text-accent-teal hover:text-accent-teal transition-colors">
                    <FaEnvelope className="text-xl" />
                    <span className="text-[10px] font-bold">Contact</span>
                 </Link>
            </div>
        </>
    );
};

export default Navbar;

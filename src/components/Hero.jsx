import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { portfolioData } from '../data/portfolio';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center pt-20 bg-navy-900 overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-accent-teal/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent-teal/5 rounded-full blur-3xl -z-10"></div>

            <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
                
                {/* Text Content - Left */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-slate-300 font-outfit font-bold mb-4 text-lg">
                        Hi, I'm
                    </p>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-slate-100 mb-4 leading-tight tracking-wide">
                        {portfolioData.personal.name}
                    </h1>
                    <h2 className="text-xl sm:text-2xl md:text-[26px] font-display font-bold text-slate-400 mb-6 leading-tight">
                        Building digital experiences that matter
                    </h2>
                    <p className="text-slate-300 text-lg mb-10 leading-relaxed font-display text-justify pr-12 ">
                        {/* I'm a <span className="text-accent-teal">Software Engineer</span> specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products at <span className="text-accent-teal">iDigitify</span>. */}
                        Results-driven <span className="text-accent-teal font-bold">Frontend Engineer</span> specializing in building responsive, user-friendly web applications. Enthusiastic about advancing skills in AI/ML.
                    </p>

                    <div className="flex flex-wrap gap-6">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            offset={-80}
                            className="btn btn-primary"
                        >
                            Check out my work!
                        </Link>
                        <a
                            href="/Resume - 2025(FE).pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                        >
                            My Resume
                        </a>
                    </div>
                </motion.div>

            
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center md:justify-end items-center"
                >
                    <div className="relative w-full max-w-[400px] aspect-square">
                        <div className="relative z-10 w-full h-full bg-navy-800 rounded-full overflow-hidden shadow-2xl border-4 border-blue-300">
                            <img 
                                src={profileImg} 
                                alt={portfolioData.personal.name}
                                className="w-full h-full object-cover object-top filter hover:brightness-110 transition-all duration-300"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

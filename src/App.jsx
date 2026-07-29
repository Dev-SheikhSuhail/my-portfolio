import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AutoScroll from './components/AutoScroll';
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Projects = lazy(() => import('./components/Projects'));
const Services = lazy(() => import('./components/Services'));
const Contact = lazy(() => import('./components/Contact'));

function App() {
    return (
        <ThemeProvider>
            <div className="bg-navy-900 min-h-screen text-slate-300">
                <Navbar />
                <AutoScroll />
                <main>
                    <Hero />
                    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-accent-teal">Loading...</div>}>
                        <About />
                        <Experience />
                        <Projects />
                        <Services />
                        <Contact />
                    </Suspense>
                </main>
            </div>
        </ThemeProvider>
    );
}

export default App;

import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
    return (
        <ThemeProvider>
            <div className="bg-navy-900 min-h-screen text-slate-300">
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <Experience />
                    <Projects />
                    <Services />
                    <Contact />
                </main>
            </div>
        </ThemeProvider>
    );
}

export default App;

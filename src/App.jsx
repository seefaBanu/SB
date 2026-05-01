import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Photography from './components/Photography';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Photography />
        <Contact />
      </main>
      <footer style={{ padding: '40px 0', textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '14px' }}>
        <p>&copy; {new Date().getFullYear()} Software Engineer. Crafted with precision.</p>
      </footer>
    </div>
  );
}

export default App;

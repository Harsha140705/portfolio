import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="bg-[#020617] min-h-screen text-slate-50 selection:bg-blue-500/30 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.15] pointer-events-none fixed"></div>
      
      <div className="relative z-10 font-sans">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </div>
      
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#0f172a',
          color: '#f8fafc',
          border: '1px solid #1e293b'
        }
      }} />
    </div>
  );
}

export default App;

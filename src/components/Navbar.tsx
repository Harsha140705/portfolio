import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/50 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            H
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-100">Harsha</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 bg-slate-900/50 px-6 py-2 rounded-full border border-slate-800/80 backdrop-blur-sm">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <a href="/Harshavardhan_Resume.pdf" download="Harshavardhan_Resume.pdf" className="hidden md:flex text-sm font-semibold border border-blue-500/30 text-blue-400 px-5 py-2.5 rounded-lg hover:bg-blue-500/10 hover:border-blue-500 transition-all shadow-[0_0_10px_rgba(59,130,246,0.1)] hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
          Resume
        </a>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-slate-300 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden absolute top-full left-0 w-full bg-[#020617]/95 backdrop-blur-xl border-b border-slate-800 shadow-2xl"
        >
          <div className="flex flex-col items-center py-8 gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-300 hover:text-white hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="/Harshavardhan_Resume.pdf" download="Harshavardhan_Resume.pdf" className="text-lg font-semibold border border-blue-500/30 text-blue-400 px-8 py-3 rounded-lg hover:bg-blue-500/10 transition-colors w-11/12 text-center mt-2">
              Resume
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;

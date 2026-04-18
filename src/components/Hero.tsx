import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative w-full min-h-screen flex flex-col justify-center items-center text-slate-200 overflow-hidden px-6 pt-20">
      {/* Background Decorative Blurs */}
      <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[20rem] md:w-[28rem] h-[20rem] md:h-[28rem] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="z-10 max-w-4xl w-full">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-cyan-400 font-mono tracking-wide mb-4"
        >
          Hi, my name is
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-4 md:mb-6"
        >
          Harsha Vardhan.
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-400 to-slate-200 mb-6 md:mb-8"
        >
          I build intelligent web architectures.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base md:text-lg lg:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed"
        >
          I'm a detail-oriented Computer Science undergraduate specializing in AI/ML, 
          bridging the gap between complex backend microservices, AI pipelines, and seamless 
          frontend user experiences.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#projects" className="flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors group">
            Check out my work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#resume" className="flex items-center justify-center gap-2 px-8 py-4 border border-cyan-500/50 hover:border-cyan-400 text-cyan-400 font-bold rounded-lg transition-colors group">
            <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

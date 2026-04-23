import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center pt-24 px-6 lg:px-12 overflow-hidden">
      
      {/* Background glow behind hero */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column - Text Content */}
        <div className="flex flex-col items-start text-left order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6 backdrop-blur-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Open to Opportunities</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Harsha Vardhan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Ullendula.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed"
          >
            A detail-oriented Computer Science undergraduate specializing in AI/ML. I build scalable microservices and seamless web architectures that bridge logic with design.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] group">
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="flex items-center gap-2 px-6 py-3.5 border border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-slate-200 font-semibold rounded-lg backdrop-blur-sm transition-all group">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Column - Graphic / Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative order-1 md:order-2 flex justify-center md:justify-end items-center"
        >
          {/* Main Visual Circle */}
          <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full border border-slate-800 bg-slate-900/40 flex items-center justify-center p-8 backdrop-blur-sm shadow-2xl">
            {/* Inner Ring */}
            <div className="absolute inset-4 rounded-full border border-dashed border-blue-500/20 animate-[spin_60s_linear_infinite]"></div>
            
            {/* Center Content Placeholder - you can replace src with actual image */}
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-blue-900/50 to-slate-800 flex items-center justify-center text-slate-700 overflow-hidden relative">
               <div className="text-6xl font-black text-slate-800">HV</div>
               <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl backdrop-blur-md"
            >
              <Code className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-bold text-slate-200">Full-Stack</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 -left-8 bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl backdrop-blur-md"
            >
              <Cpu className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-bold text-slate-200">AI / ML</span>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

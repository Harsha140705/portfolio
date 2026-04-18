import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-cyan-400 font-mono tracking-wide mb-4">05. What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Get In Touch
        </h2>
        
        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          I am currently exploring new opportunities where I can contribute to forward-thinking tech teams. Whether you have a question, a project idea, or just want to say hi, my inbox is open!
        </p>

        <a 
          href="mailto:ullendulaharshavardhan@gmail.com"
          className="inline-block px-8 py-4 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-lg font-mono transition-colors text-sm md:text-base mb-20"
        >
          Say Hello
        </a>

        <div className="flex justify-center items-center gap-8 text-slate-400">
          <a href="https://github.com/Harsha140705" target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:-translate-y-1 transition-all">
            <FaGithub className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com/in/harshaullendula" target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:-translate-y-1 transition-all">
            <FaLinkedin className="w-6 h-6" />
          </a>
          <a href="mailto:ullendulaharshavardhan@gmail.com" className="hover:text-cyan-400 hover:-translate-y-1 transition-all">
            <Mail className="w-6 h-6" />
          </a>
        </div>
        
        <div className="mt-12 text-slate-500 font-mono text-sm group">
          <p className="group-hover:text-cyan-400 transition-colors">
             Designed & Built by Harsha Vardhan Ullendula
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

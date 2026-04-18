import { motion } from 'framer-motion';
import { Terminal, Code2, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white flex-shrink-0">
            <span className="text-cyan-400 font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-px bg-slate-700 w-full md:w-64"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
            <p>
              Hello! I'm Harsha Vardhan, currently pursuing my B.Tech in Computer Science (AI & ML) at Vidya Jyothi Institute of Technology. My passion lies in architecting enterprise grade systems from multi-tenant SaaS platforms using microfrontends to real-time IoT pipelines.
            </p>
            <p>
              In my ongoing internship at <span className="text-cyan-400">Microsys Logic</span>, I've gained production experience building scalable backend schemas, optimizing complex React components, and integrating hardware modules like facial recognition into secure systems.
            </p>
            <p>
              I thrive in agile environments where I can leverage my analytical thinking and adaptability to solve complex, real-world problems. Whether I'm configuring a Docker container, designing an AI pipeline, or refining a UI animation, I focus on delivering seamless end-to-end experiences.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 rounded-xl transform translate-x-4 translate-y-4"></div>
            <div className="relative bg-[#111827] border border-slate-700/50 p-8 rounded-xl z-10 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-6">Quick Highlights</h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                    <Terminal className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-medium whitespace-nowrap">Production Experience</h4>
                    <p className="text-sm text-slate-400">Interning at Microsys Logic</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-2 bg-violet-500/10 text-violet-400 rounded-lg">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-medium">B.Tech in AI & ML</h4>
                    <p className="text-sm text-slate-400">Vidya Jyothi Institute of Technology</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-200 font-medium">Hackathon Finalist</h4>
                    <p className="text-sm text-slate-400">SIH 2024 & Hack-O-Mania</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

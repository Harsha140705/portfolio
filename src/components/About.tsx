import { motion } from 'framer-motion';
import { User, Briefcase, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">About Me</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Main Bio Card */}
          <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-slate-700 transition-colors">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-slate-200">Who am I?</h3>
            </div>
            <div className="space-y-4 text-slate-400 leading-relaxed text-lg">
              <p>
                Hello! I'm <span className="text-white font-medium">Harsha Vardhan</span>, currently pursuing my B.Tech in Computer Science (AI & ML) at Vidya Jyothi Institute of Technology. 
              </p>
              <p>
                My passion lies in architecting enterprise-grade systems—from multi-tenant SaaS platforms using microfrontends to real-time IoT pipelines. In my ongoing internship at <span className="text-blue-400 font-medium pb-0.5 border-b border-blue-500/30">Microsys Logic</span>, I've gained production experience building scalable backend schemas, optimizing complex React components, and integrating hardware modules like facial recognition into secure systems.
              </p>
              <p>
                Whether I'm configuring a Docker container, designing an AI pipeline, or refining a UI animation, I focus on delivering seamless end-to-end experiences.
              </p>
            </div>
          </div>

          {/* Education & Status Sidebar */}
          <div className="flex flex-col gap-8">
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-slate-200">Education</h3>
              </div>
              <div className="relative pl-4 border-l border-slate-800 space-y-6">
                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-blue-500"></div>
                  <h4 className="text-slate-200 font-medium">B.Tech in AI & ML</h4>
                  <p className="text-sm text-slate-400 mb-2">Vidya Jyothi Institute of Technology</p>
                  <span className="inline-block px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-xs font-semibold">2023 - 2027 (Ongoing)</span>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-slate-600"></div>
                  <h4 className="text-slate-200 font-medium">Intermediate Education</h4>
                  <p className="text-sm text-slate-400 mb-2">Sri Venkateshwara Junior College</p>
                  <span className="inline-block px-2 py-1 bg-slate-800 text-slate-400 border border-slate-700 rounded text-xs font-semibold">Completed — 95%</span>
                </div>
              </div>
            </div>

            <div className="flex-grow bg-gradient-to-br from-blue-900/20 to-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-center relative overflow-hidden group">
              <Briefcase className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-800 opacity-50 group-hover:rotate-12 transition-transform" />
              <h3 className="text-lg font-bold text-slate-200 z-10 mb-2">Hackathon Finalist</h3>
              <p className="text-sm text-slate-400 z-10">Advanced to the finalist stage in SIH 2024 and Hack-O-Mania.</p>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default About;

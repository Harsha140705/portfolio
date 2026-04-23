import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 lg:px-12 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Experience</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
        </div>

        <div className="relative border-l border-slate-800 ml-4 md:ml-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 ml-10 relative group"
          >
            {/* Timeline dot */}
            <span className="absolute -left-[49px] top-1 h-5 w-5 rounded-full bg-[#020617] border-2 border-blue-500 group-hover:bg-blue-500 transition-colors shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm group-hover:border-slate-700 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                    Web Developer & DevOps Intern
                  </h3>
                  <h4 className="text-lg text-blue-400 font-medium mt-1">Microsys Logic (MSL)</h4>
                </div>
                <div className="flex items-center gap-3">
                   <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                      <Briefcase className="w-4 h-4" />
                      <span>On-site</span>
                   </div>
                   <span className="text-sm font-semibold text-slate-400 border border-slate-700 px-3 py-1 rounded-full whitespace-nowrap">Sept 2025 – Present</span>
                </div>
              </div>

              <ul className="space-y-4 text-slate-400 text-base leading-relaxed list-none">
                <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-blue-500">
                  Developed and optimized <span className="text-slate-200 font-medium">10+ responsive React.js components</span>, improving UI performance and user engagement.
                </li>
                <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-blue-500">
                  Architected database schemas and primary backend servers for <span className="text-slate-200 font-medium">Solar Solutions</span> using Express.js and PostgreSQL.
                </li>
                <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-blue-500">
                  Designed the backend for <span className="text-slate-200 font-medium">Secure Lockers</span>, supporting role-based access and coordinating a facial recognition module for contactless hardware allocation.
                </li>
                <li className="relative pl-6 before:content-['▹'] before:absolute before:left-0 before:text-blue-500">
                  Integrated the <span className="text-slate-200 font-medium">ThingsBoard IoT platform</span> to collect and transform real-time telemetry from solar infrastructure for downstream analytics.
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;

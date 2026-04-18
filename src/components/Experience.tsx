import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white flex-shrink-0">
            <span className="text-cyan-400 font-mono text-xl mr-2">04.</span>
            Experience
          </h2>
          <div className="h-px bg-slate-700 w-full md:w-64"></div>
        </div>

        <div className="relative border-l border-slate-700 ml-4 md:ml-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 ml-8 relative"
          >
            {/* Timeline dot */}
            <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-[#0B1121] border-2 border-cyan-400"></span>
            
            <h3 className="text-xl md:text-2xl font-bold text-slate-200">
              Web Developer & DevOps Intern
            </h3>
            <h4 className="text-lg text-cyan-400 font-medium mb-2">Microsys Logic (MSL)</h4>
            <p className="text-sm font-mono text-slate-400 mb-6">Sept 2025 – Present</p>

            <ul className="space-y-4 text-slate-400 text-base leading-relaxed list-none">
              <li className="relative before:content-['▹'] before:absolute before:-left-5 before:text-cyan-400">
                Developed and optimized <span className="text-slate-200 font-medium">10+ responsive React.js components</span>, improving UI performance and user engagement.
              </li>
              <li className="relative before:content-['▹'] before:absolute before:-left-5 before:text-cyan-400">
                Architected database schemas and primary backend servers for <span className="text-slate-200 font-medium">Solar Solutions</span> using Express.js and PostgreSQL.
              </li>
              <li className="relative before:content-['▹'] before:absolute before:-left-5 before:text-cyan-400">
                Designed the backend for <span className="text-slate-200 font-medium">Secure Lockers</span>, supporting role-based access and coordinating a facial recognition module for contactless hardware allocation.
              </li>
              <li className="relative before:content-['▹'] before:absolute before:-left-5 before:text-cyan-400">
                Integrated the <span className="text-slate-200 font-medium">ThingsBoard IoT platform</span> to collect and transform real-time telemetry from solar infrastructure for downstream analytics.
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;

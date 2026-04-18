import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Languages",
    items: ["Python", "Java", "C", "JavaScript", "TypeScript", "Dart", "SQL", "HTML/CSS"]
  },
  {
    category: "Frontend & Mobile",
    items: ["React.js", "Next.js", "Flutter", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend & Databases",
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "Django", "PostgreSQL", "MongoDB", "MySQL", "Firebase"]
  },
  {
    category: "AI, Vision & Architecture",
    items: ["OpenCV", "DeepFace", "Gemini API", "Microfrontends", "Docker", "Git/GitHub", "REST APIs", "WebSockets"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white flex-shrink-0">
            <span className="text-cyan-400 font-mono text-xl mr-2">02.</span>
            Technical Toolkit
          </h2>
          <div className="h-px bg-slate-700 w-full md:w-64"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#111827]/50 border border-slate-800 p-6 rounded-xl hover:border-cyan-500/30 transition-colors"
            >
              <h3 className="text-xl font-bold text-slate-200 mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 bg-slate-800/50 text-cyan-400/90 text-sm font-mono rounded-md border border-slate-700/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;

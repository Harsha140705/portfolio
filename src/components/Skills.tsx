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
    items: ["Node.js", "Express.js", "FastAPI", "Flask", "Django", "PostgreSQL", "MongoDB", "Firebase"]
  },
  {
    category: "AI, Vision & Architecture",
    items: ["OpenCV", "DeepFace", "Gemini API", "Microfrontends", "Docker", "Git/GitHub", "REST APIs", "WebSockets"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Technical Toolkit</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full mx-auto md:mx-0"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm group hover:border-slate-700 transition-colors shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-200 mb-6">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2.5">
                {skillGroup.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-slate-800/80 hover:bg-blue-500/10 text-slate-300 hover:text-blue-400 text-sm font-medium rounded-full cursor-default transition-colors border border-slate-700 hover:border-blue-500/30 shadow-sm"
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

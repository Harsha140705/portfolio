import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "SaaS Support Ticket System",
    description: "Architected a high-performance, multi-tenant microfrontend (MFE) platform for enterprise-grade customer support. Features real-time WebSocket notifications, SLA engine, and a Kanban board.",
    tech: ["REACT", "FASTAPI", "MONGODB", "WEBSOCKETS", "MICROFRONTEND"],
    github: "#",
    link: "#"
  },
  {
    title: "GrievanceHub",
    description: "AI-Powered grievance redressal platform enabling citizens to file complaints. Integrated Gemini API for content analysis and automated officer escalation workflows.",
    tech: ["REACT 18", "FIREBASE", "GEMINI API", "TYPESCRIPT", "DIALOGFLOW"],
    github: "#",
    link: "#"
  },
  {
    title: "EduPapers",
    description: "A comprehensive multi-platform app for accessing previous year engineering question papers securely with AI-powered topic extraction and advanced search functionality.",
    tech: ["FLUTTER", "REACT", "FIREBASE", "GROQ LLM", "ML KIT"],
    github: "#",
    link: "#"
  },
  {
    title: "FarmConnect",
    description: "Direct farm-to-buyer marketplace ensuring fair crop pricing, real-time location mapping, and advanced filtering for organic crops with live analytics.",
    tech: ["REACT", "FIREBASE", "GOOGLE MAPS API", "TAILWIND"],
    github: "#",
    link: "#"
  },
  {
    title: "Smart Album",
    description: "AI photo organizer automating event photo sorting based on facial recognition, featuring secure storage and rapid selfie-based retrieval.",
    tech: ["PYTHON", "FASTAPI", "REACT", "DEEPFACE", "DBSCAN"],
    github: "#",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Featured Projects</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_10px_30px_rgba(59,130,246,0.1)] transition-all duration-300 group flex flex-col h-full backdrop-blur-sm"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Folder className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex gap-4 text-slate-400">
                  <a href={project.github} className="hover:text-blue-400 transition-colors"><FaGithub className="w-5 h-5" /></a>
                  <a href={project.link} className="hover:text-blue-400 transition-colors"><ExternalLink className="w-5 h-5" /></a>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-100 mb-4 group-hover:text-blue-400 transition-colors">
                <a href={project.link}>{project.title}</a>
              </h3>
              
              <p className="text-slate-400 text-base leading-relaxed mb-8 flex-grow">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-x-3 gap-y-2 text-xs font-semibold text-slate-500 tracking-wider">
                {project.tech.map((tech, i) => (
                  <li key={i} className="hover:text-blue-400 transition-colors">{tech}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;

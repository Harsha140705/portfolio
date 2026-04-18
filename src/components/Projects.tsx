import { motion } from 'framer-motion';
import { ExternalLink, Folder } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    title: "SaaS Support Ticket System",
    description: "Architected a high-performance, multi-tenant microfrontend (MFE) platform for enterprise-grade customer support. Features real-time WebSocket notifications, SLA engine, and a Kanban board.",
    tech: ["React", "FastAPI", "MongoDB", "WebSockets", "Vite Federation"],
    github: "#",
    link: "#"
  },
  {
    title: "GrievanceHub",
    description: "AI-Powered grievance redressal platform enabling citizens to file complaints. Integrated Gemini API for content analysis and automated officer escalation workflows, aligned with UN SDG 16.",
    tech: ["React 18", "Firebase", "TypeScript", "Gemini API", "Dialogflow"],
    github: "#",
    link: "#"
  },
  {
    title: "EduPapers",
    description: "A comprehensive multi-platform app for accessing previous year engineering question papers securely with AI-powered topic extraction and an advanced search functionality.",
    tech: ["Flutter/React", "Firebase", "Groq LLM", "Google ML Kit"],
    github: "#",
    link: "#"
  },
  {
    title: "FarmConnect",
    description: "Direct farm-to-buyer marketplace ensuring fair crop pricing, real-time location mapping, and advanced filtering for organic crops with live analytics.",
    tech: ["React", "Firebase", "Google Maps API", "Tailwind"],
    github: "#",
    link: "#"
  },
  {
    title: "Smart Album",
    description: "AI photo organizer automating event photo sorting based on facial recognition, featuring secure storage and rapid selfie-based retrieval.",
    tech: ["Python", "FastAPI", "React", "DeepFace", "DBSCAN", "PostgreSQL"],
    github: "#",
    link: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white flex-shrink-0">
            <span className="text-cyan-400 font-mono text-xl mr-2">03.</span>
            Featured Projects
          </h2>
          <div className="h-px bg-slate-700 w-full md:w-64"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#111827] border border-slate-800 rounded-xl p-6 hover:-translate-y-2 hover:border-cyan-500/50 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="flex justify-between items-center mb-6">
                <Folder className="w-10 h-10 text-cyan-400" />
                <div className="flex gap-3 text-slate-400">
                  <a href={project.github} className="hover:text-cyan-400 transition-colors"><FaGithub className="w-5 h-5" /></a>
                  <a href={project.link} className="hover:text-cyan-400 transition-colors"><ExternalLink className="w-5 h-5" /></a>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-cyan-400 transition-colors">
                <a href={project.link}>{project.title}</a>
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-slate-500">
                {project.tech.map((tech, i) => (
                  <li key={i}>{tech}</li>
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

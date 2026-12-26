
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, BrainCircuit, Users } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "PRAXIS",
    type: "AI RECRUITMENT & CAREER PORTAL",
    description:
      "An AI-powered recruitment platform connecting candidates and recruiters with resume analysis, AI mock interviews, job management and interview experiences.",
    technologies: ["React", "Node.js", "Express", "Supabase", "AI"],
    icon: <Users />,
    color: "purple",
    link: "",
  },
  {
    number: "02",
    name: "PHANTOM",
    type: "INTELLIGENT CHATBOT PLATFORM",
    description:
      "An intelligent chatbot platform designed to deliver modern AI-powered conversational experiences.",
    technologies: ["React", "TypeScript", "Node.js", "AI"],
    icon: <BrainCircuit />,
    color: "blue",
    link: "",
  },
  {
    number: "03",
    name: "AI PROJECTS",
    type: "ARTIFICIAL INTELLIGENCE",
    description:
      "A collection of experiments and applications exploring AI, intelligent automation and next-generation digital experiences.",
    technologies: ["JavaScript", "AI APIs", "Automation"],
    icon: <Layers />,
    color: "pink",
    link: "",
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <span className="section-label">03 — SELECTED WORK</span>
        <h2>
          Ideas turned into
          <br />
          <span className="gradient-text">digital reality.</span>
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card ${project.color}`}
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -8 }}
          >
            <div className="project-top">
              <span>{project.number} / 03</span>
              <span className="project-icon">{project.icon}</span>
            </div>

            <span className="project-type">{project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore Project <ArrowUpRight size={17} />
              </a>
            ) : (
              <span className="project-link project-coming">
                Project Showcase <ArrowUpRight size={17} />
              </span>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

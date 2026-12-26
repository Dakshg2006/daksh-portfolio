
import { motion } from "framer-motion";

const skills = [
  {
    category: "FRONTEND",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Vite", "Responsive UI"],
  },
  {
    category: "BACKEND",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    category: "DATABASE & TOOLS",
    items: ["Supabase", "PostgreSQL", "Git", "GitHub", "Vercel", "Render"],
  },
  {
    category: "AI & EMERGING TECH",
    items: ["Generative AI", "Gemini API", "Groq API", "AI Integration"],
  },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <span className="section-label">02 — MY EXPERTISE</span>
        <h2>
          Tools I use to
          <br />
          <span className="gradient-text">create the future.</span>
        </h2>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.category}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <span className="skill-category">{group.category}</span>
            <div className="skill-tags">
              {group.items.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

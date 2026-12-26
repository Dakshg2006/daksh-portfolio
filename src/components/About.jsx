
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Rocket } from "lucide-react";

const highlights = [
  {
    icon: <Code2 />,
    title: "Full Stack Development",
    text: "Building responsive and scalable applications using modern web technologies.",
  },
  {
    icon: <BrainCircuit />,
    title: "AI & Innovation",
    text: "Exploring artificial intelligence and integrating intelligent features into applications.",
  },
  {
    icon: <Rocket />,
    title: "Building Products",
    text: "Turning ideas into functional digital products with real-world impact.",
  },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <span className="section-label">01 — ABOUT ME</span>
        <h2>
          More than code.
          <br />
          <span className="gradient-text">A passion for creating.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm <strong>Daksh Ghadigaonkar</strong>, a Full Stack
            Developer who enjoys transforming ideas into
            powerful digital experiences.
          </p>

          <p>
            My interests include frontend development, backend
            engineering, artificial intelligence and building
            applications that solve real-world problems.
          </p>

          <p>
            I believe great technology is not just about
            functionality. It's about creating experiences
            that people love to use.
          </p>

          <a href="#contact" className="text-link">
            Let's collaborate ↗
          </a>
        </div>

        <div className="highlight-list">
          {highlights.map((item, index) => (
            <motion.div
              className="highlight-card"
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="highlight-icon">{item.icon}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

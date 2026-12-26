
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { motion } from "framer-motion";

export default function App() {
  return (
    <main>
      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <footer className="footer">
        <a href="#home" className="logo">
          DAKSH<span>.</span>
        </a>

        <p>Designed & developed with passion by Daksh.</p>

        <p>© {new Date().getFullYear()} Daksh Ghadigaonkar</p>
      </footer>

      <motion.a
        href="#home"
        className="back-to-top"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        ↑
      </motion.a>
    </main>
  );
}

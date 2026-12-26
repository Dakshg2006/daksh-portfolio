
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowUpRight,
    Code2,
    Globe,
} from "lucide-react";
import Scene3D from "./Scene3D";

export default function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-glow" />

            <div className="hero-content">
                <motion.div
                    className="availability"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <span className="status-dot" />
                    Available for opportunities
                </motion.div>

                <motion.p
                    className="eyebrow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    HELLO, I'M DAKSH GHADIGAONKAR
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Building digital
                    <br />
                    experiences that
                    <br />
                    <span className="gradient-text">inspire.</span>
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    I'm a Full Stack Developer passionate about
                    creating modern web applications, intelligent
                    AI solutions and meaningful digital experiences.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                >
                    <a href="#projects" className="primary-btn">
                        Explore My Work <ArrowUpRight size={18} />
                    </a>

                    <a href="#contact" className="secondary-btn">
                        Get In Touch
                    </a>
                </motion.div>


                <div className="social-links">
                    <a
                        href="https://github.com/Dakshg2006"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <Code2 size={20} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/daksh-ghadigaonkar-640807427/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <Globe size={20} />
                    </a>
                </div>

            </div>

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
            >
                <Scene3D />

                <div className="floating-tag tag-one">
                    <span>✦</span> Creative Developer
                </div>

                <div className="floating-tag tag-two">
                    <span>⌘</span> Full Stack
                </div>
            </motion.div>

            <a href="#about" className="scroll-indicator">
                <ArrowDown size={17} /> SCROLL TO EXPLORE
            </a>

            <div className="hero-index">01 / 05</div>
        </section>
    );
}

import { motion } from "framer-motion";

import {
    ArrowUpRight,
    Mail,
    Code2,
    Globe,
} from "lucide-react";

export default function Contact() {
    const email = "your-email@example.com";

    return (
        <section className="section contact-section" id="contact">
            <span className="section-label">04 — GET IN TOUCH</span>

            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Have an idea?
                <br />
                <span className="gradient-text">Let's build it.</span>
            </motion.h2>

            <p>
                I'm always interested in exploring new ideas,
                creative projects and exciting opportunities.
            </p>

            <a
                className="primary-btn contact-btn"
                href={`mailto:${email}?subject=Let's%20Work%20Together`}
            >
                <Mail size={18} /> Say Hello <ArrowUpRight size={18} />
            </a>

            <div className="contact-socials">
                <a
                    href="https://github.com/Dakshg2006"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Code2 /> GitHub
                </a>

                <a
                    href="https://linkedin.com/in/daksh-ghadigaonkar-640807427"
                    target="_blank"
                    rel="noreferrer"
                >
                    <Globe /> LinkedIn
                </a>
            </div>
        </section>
    );
}

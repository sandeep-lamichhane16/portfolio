import React from "react";
import { motion } from "framer-motion";

interface SkillsProps {
  skills?: any[];
}

export const Skills: React.FC<SkillsProps> = () => {
  const skillList = [
    "JavaScript",
    "TypeScript",
    "Python",
    "React",
    "Node.js",
    "REST APIs",
    "PostgreSQL",
    "Git",
    "Linux",
    "Figma"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const pillVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills">
      <div className="container">
        <motion.h2 
          style={{ fontSize: "2.625rem", marginBottom: "16px", textAlign: "center" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>
        <motion.p 
          style={{ color: "var(--text-secondary)", marginBottom: "48px", maxWidth: "600px", marginLeft: "auto", marginRight: "auto", textAlign: "center" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A selection of technologies and environments that I work with daily to craft scalable applications.
        </motion.p>

        {/* Staggered Pills Grid */}
        <motion.div 
          className="skills-grid-pills"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillList.map((skill, idx) => (
            <motion.div
              key={idx}
              className="skill-pill"
              variants={pillVariants}
              whileHover={{
                scale: 1.06,
                color: "var(--text-primary)",
                borderColor: "var(--accent-start)",
                boxShadow: "0 8px 24px var(--glow-color)",
              }}
              style={{ originX: 0.5, originY: 0.5 }}
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

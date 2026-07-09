import React from "react";
import { Award, Zap, Smile } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  const stats = [
    {
      id: "stat-1",
      number: "1+",
      label: "Years Experience",
      icon: <Award size={24} style={{ color: "var(--accent-start)" }} />
    },
    {
      id: "stat-2",
      number: "2+",
      label: "Projects Built",
      icon: <Zap size={24} style={{ color: "var(--accent-start)" }} />
    },
    {
      id: "stat-3",
      number: "100%",
      label: "Remote Friendly",
      icon: <Smile size={24} style={{ color: "var(--accent-start)" }} />
    }
  ];

  return (
    <section id="about" style={{ background: "var(--surface)", transition: "background-color var(--transition-normal)" }}>
      <div className="container">
        <motion.h2 
          style={{ fontSize: "2.625rem", marginBottom: "24px" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About <span className="gradient-text">Sandeep</span>
        </motion.h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px", marginTop: "32px" }}>
          <motion.div 
            style={{ maxWidth: "800px", color: "var(--text-secondary)", lineHeight: 1.8 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p style={{ marginBottom: "20px" }}>
              I am a Software Engineer based in Kathmandu, Nepal, with a passion for designing systems that are reliable, performant, and scale gracefully under load. My coding philosophy revolves around simplicity, modularity, and writing code that is clean and readable.
            </p>
            <p>
              Whether engineering optimized Express middleware layers, building real-time collaboration engines, or compiling pixel-perfect responsive frontends with React and TypeScript, I prioritize creating premium, intentional experiences that satisfy both user and developer needs.
            </p>
          </motion.div>

          {/* Animated Statistics Cards Grid */}
          <div className="about-stats">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.id}
                className="glow-card stat-card in-view"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ 
                  y: -5, 
                  borderColor: "var(--border-hover)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.15), var(--accent-glow)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
                  {stat.icon}
                </div>
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

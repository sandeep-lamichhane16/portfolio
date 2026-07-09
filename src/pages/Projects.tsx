import React, { useState } from "react";
import { ExternalLink, Github, X, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  metrics?: string[];
}

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="projects">
      <div className="container">
        <motion.h2 
          style={{ fontSize: "2.5rem", marginBottom: "16px" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>
        <motion.p 
          style={{ color: "var(--text-secondary)", marginBottom: "40px", maxWidth: "600px" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Curated applications demonstrating clean architecture, optimized performance, and modern developer practices.
        </motion.p>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="glow-card project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
              onMouseMove={handleMouseMove}
              onClick={() => setSelectedProject(project)}
              whileHover={{
                y: -6,
                borderColor: "var(--border-hover)",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.15), var(--accent-glow)",
              }}
            >
              <div className="project-header">
                <div className="project-tags">
                  {project.tags.slice(0, 3).map((tag, tagIdx) => (
                    <span key={tagIdx} className="project-tag">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="project-tag">+{project.tags.length - 3}</span>
                  )}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>

              <div className="project-footer">
                {project.metrics && project.metrics.length > 0 ? (
                  <span className="project-metrics">
                    {project.metrics[0]}
                  </span>
                ) : (
                  <span></span>
                )}
                <div className="project-links" onClick={(e) => e.stopPropagation()}>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-icon-link"
                    title="View Source Code"
                    whileHover={{ scale: 1.15, color: "var(--text-primary)" }}
                  >
                    <Github size={18} />
                  </motion.a>
                  {project.liveUrl && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-link"
                      title="View Live Site"
                      whileHover={{ scale: 1.15, color: "var(--text-primary)" }}
                    >
                      <ExternalLink size={18} />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Slide-out Project Detail Drawer using Framer Motion */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="drawer-overlay" 
            onClick={() => setSelectedProject(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="drawer-content" 
              onClick={(e) => e.stopPropagation()}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 220 }}
            >
              <button
                className="drawer-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close details panel"
              >
                <X size={20} />
              </button>

              <div className="drawer-body">
                <div className="project-tags" style={{ marginBottom: "20px" }}>
                  {selectedProject.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 style={{ fontSize: "2.2rem", marginBottom: "24px" }}>
                  {selectedProject.title}
                </h2>

                <p className="drawer-long-desc">
                  {selectedProject.longDescription}
                </p>

                {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                  <>
                    <span className="drawer-subtitle">Performance Metrics</span>
                    <ul className="drawer-metrics-list">
                      {selectedProject.metrics.map((metric, metricIdx) => (
                        <li key={metricIdx} className="drawer-metrics-item">
                          <Award size={16} style={{ color: "var(--accent-start)" }} />
                          {metric}
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <div style={{ marginTop: "auto", display: "flex", gap: "16px" }}>
                  <motion.a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ flex: 1, justifyContent: "center" }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Github size={18} /> GitHub Repository
                  </motion.a>
                  {selectedProject.liveUrl && (
                    <motion.a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ flex: 1, justifyContent: "center" }}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ExternalLink size={18} /> Live Demo
                  </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

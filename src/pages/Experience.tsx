import React from "react";

interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

interface ExperienceProps {
  experiences: Experience[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section id="experience">
      <div className="container">
        <h2 style={{ fontSize: "2.5rem", marginBottom: "16px" }}>Career <span className="gradient-text">Milestones</span></h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: "50px", maxWidth: "600px" }}>
          My professional journey and academic foundations in software design, detailing roles, achievements, and impact.
        </p>

        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item animate-slide-up">
              <div className="timeline-dot-indicator"></div>
              <span className="timeline-period">{exp.period}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <span className="timeline-company">{exp.company} &bull; {exp.location}</span>
              <ul className="timeline-desc-list">
                {exp.description.map((desc, dIdx) => (
                  <li key={dIdx} className="timeline-desc-item">
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from "react";
import { Mail, MapPin, Send, Github, Linkedin, Twitter, AlertCircle, CheckCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

interface ContactProps {
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
  location: string;
}

export const Contact: React.FC<ContactProps> = ({ socials, location }) => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: "success", message: data.message });
        setFormData({ name: "", email: "", message: "" });
        
        // Premium celebration touch
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#4f46e5", "#7c3aed", "#10b981"]
        });
      } else {
        setStatus({ type: "error", message: data.error || "Something went wrong." });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Failed to connect to the backend server. Make sure the API service is running.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" style={{ background: "var(--surface)", transition: "background-color var(--transition-normal)", overflow: "hidden" }}>
      <div className="container">
        <div className="contact-container">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="contact-title">Let's <span className="gradient-text">Connect</span></h2>
            <p className="contact-sub">
              Have an exciting project idea, a position to fill, or simply want to chat about software development? Drop me a message.
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="contact-detail-title">Based In</span>
                  <span className="contact-detail-value">{location}</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="contact-detail-title">Email Me</span>
                  <a href={`mailto:${socials?.email}`} className="contact-detail-value">
                    {socials?.email}
                  </a>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "40px", display: "flex", gap: "16px" }}>
              <motion.a
                href={socials?.github}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-toggle"
                title="GitHub Profile"
                whileHover={{ scale: 1.12, borderColor: "var(--border-hover)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href={socials?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-toggle"
                title="LinkedIn Profile"
                whileHover={{ scale: 1.12, borderColor: "var(--border-hover)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                href={socials?.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-toggle"
                title="Twitter Profile"
                whileHover={{ scale: 1.12, borderColor: "var(--border-hover)" }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter size={18} />
              </motion.a>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form" 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                className="form-input"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className="form-input"
                placeholder="john@example.com"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                className="form-input form-textarea"
                placeholder="Say hello..."
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <motion.button 
              type="submit" 
              className="form-submit-btn" 
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </motion.button>

            {status && (
              <motion.div 
                className={`form-status ${status.type}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {status.type === "success" ? (
                  <CheckCircle size={16} style={{ flexShrink: 0 }} />
                ) : (
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                )}
                <span>{status.message}</span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

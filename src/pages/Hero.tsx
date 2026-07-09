import React, { useState, useEffect } from "react";
import { GrokTerminal } from "../components/GrokTerminal";
import { ArrowRight, Terminal } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  profile: any;
  projects: any[];
  skills: any[];
  experiences: any[];
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  projects,
  skills,
  experiences,
}) => {
  // Rotating typewriter animation logic
  const phrases = ["Software Engineer", "Backend Developer", "Builder of things that work"];
  const [typedText, setTypedText] = useState("");
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      if (isDeleting) {
        setTypedText(fullText.substring(0, typedText.length - 1));
        setTypingSpeed(40); // Deleting is faster
      } else {
        setTypedText(fullText.substring(0, typedText.length + 1));
        setTypingSpeed(90);
      }

      if (!isDeleting && typedText === fullText) {
        setTypingSpeed(2000); // Hold word
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500); // Pause before next word
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopNum, typingSpeed]);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="home" className="hero-wrapper bg-dot-grid bg-noise" style={{ overflow: "hidden", position: "relative" }}>
      {/* Floating blurred radial gradients (Module 15 Background effects) */}
      <div className="radial-glow-floating"></div>
      <div className="radial-glow-floating glow-second" style={{ top: "35%", left: "75%" }}></div>
      <div className="ambient-glow pulse-ambient" style={{ top: "15%", left: "5%" }}></div>
      <div className="ambient-glow pulse-ambient" style={{ bottom: "25%", right: "8%", background: "rgba(124, 58, 237, 0.12)" }}></div>

      <motion.div 
        className="container hero-content"
        style={{ zIndex: 2, position: "relative" }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="hero-subtitle gradient-text" variants={itemVariants}>
          <Terminal size={14} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} />
          Available for new opportunities
        </motion.span>
        
        <motion.h1 className="hero-title" style={{ fontSize: "4.75rem", fontWeight: 800, minHeight: "12rem" }} variants={itemVariants}>
          Hi, I am <br />
          <span className="gradient-text">{profile?.name || "Sandeep Lamichhane"}</span>
        </motion.h1>

        {/* Typewriter rotating title */}
        <motion.div style={{ height: "40px", display: "flex", alignItems: "center", marginBottom: "24px" }} variants={itemVariants}>
          <span style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--text-secondary)" }}>
            I am a{" "}
            <span style={{ color: "var(--text-primary)", borderRight: "2px solid var(--accent-start)", paddingRight: "4px" }} className="typewriter-text">
              {typedText}
            </span>
          </span>
        </motion.div>

        <motion.p className="hero-bio" variants={itemVariants}>
          {profile?.bio ||
            "Enthusiastic learner passionate about building reliable, scalable software and continuously exploring new technologies."}
        </motion.p>

        <motion.div className="hero-buttons" variants={itemVariants} style={{ marginBottom: "40px" }}>
          <motion.button 
            className="btn btn-primary" 
            onClick={scrollToProjects} 
            style={{ fontSize: "1rem" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            View Projects <ArrowRight size={16} />
          </motion.button>
          <motion.button 
            className="btn btn-secondary" 
            onClick={scrollToContact} 
            style={{ fontSize: "1rem" }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Dynamic Grok Console Embedded */}
        <motion.div variants={itemVariants}>
          <GrokTerminal
            profile={profile}
            projects={projects}
            skills={skills}
            experiences={experiences}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

import React, { useEffect, useState } from "react";
import { ThemeProvider } from "./components/ThemeContext";
import { Header } from "./components/Header";
import { Hero } from "./pages/Hero";
import { Projects } from "./pages/Projects";
import { Skills } from "./pages/Skills";
import { Experience } from "./pages/Experience";
import { Contact } from "./pages/Contact";
import { About } from "./pages/About";
import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";
import "./styles/index.css";
import "./styles/components.css";

// Fallback values for robust offline loading in case backend server is starting up or unreachable
const defaultProfile = {
  name: "Sandeep Lamichhane",
  title: "Software Engineer",
  bio: "Enthusiastic learner passionate about building reliable, scalable software and continuously exploring new technologies.",
  location: "Kathmandu, Nepal",
  avatarUrl: "",
  socials: {
    github: "https://github.com/sandeepsandeepl",
    linkedin: "https://linkedin.com/in/sandeep-lamichhane-demo",
    twitter: "https://twitter.com/sandeep_l_demo",
    email: "sandeep.lamichhane@example.com"
  }
};

const defaultProjects = [
  {
    id: "1",
    title: "Zenith Task Manager",
    description: "High-performance collaborative platform featuring real-time state syncing, active visual presence indicators, and Kanban task boards.",
    longDescription: "Zenith is designed to solve latency and rendering issues in highly collaborative environments. Built with a custom reactivity wrapper over standard state, it utilizes WebSockets for sub-100ms syncing between concurrent users.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Socket.io", "MongoDB"],
    githubUrl: "https://github.com/sandeepsandeepl/zenith-tasks",
    featured: true,
    metrics: ["100ms real-time latency", "99.9% uptime achieved"]
  },
  {
    id: "2",
    title: "Optima Log Engine",
    description: "A fast, lightweight log aggregation microservice engineered to capture, index, and analyze system operations in high-throughput pipelines.",
    longDescription: "Optima Log Engine was built to tackle massive scale log processing challenges. Written in Node.js/TypeScript, it acts as a lightweight middleware agent.",
    tags: ["Node.js", "TypeScript", "Redis", "Elasticsearch", "Docker"],
    githubUrl: "https://github.com/sandeepsandeepl/optima-log-engine",
    featured: true,
    metrics: ["10k+ events processed/sec"]
  },
  {
    id: "5",
    title: "Local",
    description: "A platform connecting farmers directly with consumers by reducing intermediaries and enabling fair pricing and transparent communication.",
    longDescription: "Local is a decentralized marketplace framework focused on helping regional farms trade directly with metropolitan buyers. Built with PostgreSQL transaction containment and a responsive interface, it cuts out middlemen supply chain margins.",
    tags: ["React", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/sandeepsandeepl/local",
    liveUrl: "https://local-farmers.example.com",
    featured: true,
    metrics: ["40% fair pricing gains for farmers"]
  }
];

const defaultSkills = [
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Go", "Python", "SQL"]
  },
  {
    category: "Frontend Development",
    skills: ["React.js", "Vite", "TailwindCSS", "CSS Variables"]
  }
];

const defaultExperiences = [
  {
    id: "exp-1",
    role: "Software Engineer",
    company: "Pinnacle Software Solutions",
    location: "Kathmandu, Nepal",
    period: "2024 - Present",
    description: [
      "Engineered reliable, high-throughput microservices using Node.js and TypeScript, improving server response times by 35%."
    ]
  }
];

export const App: React.FC = () => {
  const [profile, setProfile] = useState<any>(defaultProfile);
  const [projects, setProjects] = useState<any[]>(defaultProjects);
  const [skills, setSkills] = useState<any[]>(defaultSkills);
  const [experiences, setExperiences] = useState<any[]>(defaultExperiences);
  
  // Back to Top button scroll visibility logic (Module 13)
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    const fetchPortfolioData = async () => {
      try {
        const [profileRes, projectsRes, skillsRes, expRes] = await Promise.all([
          fetch("http://localhost:5000/api/profile"),
          fetch("http://localhost:5000/api/projects"),
          fetch("http://localhost:5000/api/skills"),
          fetch("http://localhost:5000/api/experience")
        ]);

        if (profileRes.ok) setProfile(await profileRes.json());
        if (projectsRes.ok) setProjects(await projectsRes.json());
        if (skillsRes.ok) setSkills(await skillsRes.json());
        if (expRes.ok) setExperiences(await expRes.json());
      } catch (err) {
        console.warn("Could not connect to the Backend API. Running in standalone fallback mode.", err);
      }
    };

    fetchPortfolioData();
  }, []);

  return (
    <ThemeProvider>
      <div className="app-layout">
        <Header />
        
        <main>
          <Hero 
            profile={profile} 
            projects={projects} 
            skills={skills} 
            experiences={experiences} 
          />
          <About />
          <Projects projects={projects} />
          <Skills skills={skills} />
          <Experience experiences={experiences} />
          <Contact socials={profile?.socials} location={profile?.location} />
        </main>

        <footer className="footer">
          <div className="container footer-container">
            <span className="footer-copy" style={{ fontSize: "0.95rem" }}>
              &copy; {new Date().getFullYear()} Sandeep Lamichhane &bull; Built with React + TypeScript
            </span>
            <div className="footer-socials">
              <a
                href={profile?.socials?.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                title="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={profile?.socials?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={profile?.socials?.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="project-icon-link"
                title="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </footer>

        {/* Back to Top floating button (Module 13) */}
        <button
          className={`back-to-top ${showScrollTop ? "visible" : ""}`}
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </ThemeProvider>
  );
};

export default App;

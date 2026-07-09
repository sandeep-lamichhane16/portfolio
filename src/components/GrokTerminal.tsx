import React, { useState, useRef, useEffect } from "react";
import { useTheme } from "./ThemeContext.jsx";
import { Terminal, Send } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "system";
}

interface GrokTerminalProps {
  profile: any;
  projects: any[];
  skills: any[];
  experiences: any[];
}

export const GrokTerminal: React.FC<GrokTerminalProps> = ({
  profile,
  projects,
  skills,
  experiences,
}) => {
  const { toggleTheme, theme } = useTheme();
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "Welcome to Sandeep's Grok Console [v1.0.0]", type: "system" },
    { text: "Type 'help' to see all available commands.", type: "output" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const args = lower.split(" ");
    const command = args[0];

    const newHistory = [...history, { text: `guest@sandeep.dev:~$ ${trimmed}`, type: "input" as const }];

    switch (command) {
      case "help":
        newHistory.push({
          text: `Available commands:\n  about       - Display biography and basic information\n  projects    - List personal engineering projects\n  skills      - Show full technical skill stack\n  experience  - List work and educational timeline\n  contact     - Display social channels and email address\n  theme       - Toggle website visual theme (light / dark)\n  clear       - Clear console screens`,
          type: "output",
        });
        break;

      case "about":
        if (profile) {
          newHistory.push({
            text: `Name:     ${profile.name}\nRole:     ${profile.title}\nBio:      ${profile.bio}\nLocation: ${profile.location}`,
            type: "output",
          });
        } else {
          newHistory.push({ text: "Profile information loading...", type: "system" });
        }
        break;

      case "projects":
        if (projects && projects.length > 0) {
          const listText = projects
            .map(
              (p) =>
                `• [${p.title}]\n  ${p.description}\n  Stack: ${p.tags.join(", ")}\n  Repo:  ${p.githubUrl}`
            )
            .join("\n\n");
          newHistory.push({
            text: `Featured Projects:\n\n${listText}`,
            type: "output",
          });
        } else {
          newHistory.push({ text: "Projects information loading...", type: "system" });
        }
        break;

      case "skills":
        if (skills && skills.length > 0) {
          const skillsText = skills
            .map((s) => `[${s.category}]\n  ${s.skills.join(", ")}`)
            .join("\n\n");
          newHistory.push({
            text: `Technical Stack:\n\n${skillsText}`,
            type: "output",
          });
        } else {
          newHistory.push({ text: "Skills information loading...", type: "system" });
        }
        break;

      case "experience":
        if (experiences && experiences.length > 0) {
          const expText = experiences
            .map(
              (e) =>
                `• ${e.role} @ ${e.company}\n  Period: ${e.period} | Location: ${e.location}\n  - ${e.description[0]}`
            )
            .join("\n\n");
          newHistory.push({
            text: `Work & Education Timeline:\n\n${expText}`,
            type: "output",
          });
        } else {
          newHistory.push({ text: "Experiences data loading...", type: "system" });
        }
        break;

      case "contact":
        if (profile) {
          newHistory.push({
            text: `Get in touch:\n  Email:    ${profile.socials.email}\n  GitHub:   ${profile.socials.github}\n  LinkedIn: ${profile.socials.linkedin}\n  Twitter:  ${profile.socials.twitter}`,
            type: "output",
          });
        } else {
          newHistory.push({ text: "Contact information loading...", type: "system" });
        }
        break;

      case "theme":
        toggleTheme();
        newHistory.push({
          text: `Theme updated to: ${theme === "dark" ? "light" : "dark"}`,
          type: "system",
        });
        break;

      case "clear":
        setHistory([]);
        setInputValue("");
        return;

      default:
        newHistory.push({
          text: `Command not found: '${command}'. Type 'help' to display instructions.`,
          type: "error",
        });
        break;
    }

    setHistory(newHistory);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputValue);
    }
  };

  return (
    <div className="terminal-wrapper" onClick={focusInput}>
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="terminal-dot red"></span>
          <span className="terminal-dot yellow"></span>
          <span className="terminal-dot green"></span>
        </div>
        <div className="terminal-title">
          <Terminal size={14} style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} />
          sandeep@grok-shell:~
        </div>
        <div style={{ width: 40 }}></div>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {history.map((line, idx) => (
          <div key={idx} className={`terminal-line ${line.type}`}>
            {line.text}
          </div>
        ))}

        <div className="terminal-input-line">
          <span className="terminal-prompt">guest@sandeep.dev:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Terminal command prompt"
          />
          <button
            onClick={() => handleCommand(inputValue)}
            aria-label="Send command"
            style={{ color: "var(--text-muted)", cursor: "pointer" }}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

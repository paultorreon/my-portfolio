"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, SyntheticEvent } from "react";
import Image from "next/image";
import ProjectCard from "./components/ProjectCard";
import Reveal from "./components/Reveal";
import { projects } from "./data/projects";

/* ===================== DATA ===================== */

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Thoughts", href: "#thoughts" },
];

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "C++", "Java", "HTML/CSS", "JavaScript"],
  },
  {
    title: "Software Development & Tools",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Object-Oriented Programming (OOP)",
      "GUI Development",
    ],
  },
  { title: "AI Skills", items: ["Prompt Engineering", "AI Literacy"] },
];

const education = [
  {
    level: "College",
    school: "Holy Cross of Davao College",
    dates: "BSIT (currently 2nd Year) · August 2024 – May 2029",
  },
  {
    level: "Senior High School",
    school: "Assumption College of Davao",
    dates: "August 2022 – May 2024",
  },
  {
    level: "High School",
    school: "Dr. Santiago National High School",
    dates: "",
  },
];

const services = [
  {
    title: "Programming",
    text: "Learning different programming languages like C++ and Python.",
  },
  {
    title: "Web Development",
    text: "Creating simple websites and applications while exploring new technologies.",
  },
  {
    title: "Problem Solving",
    text: "Solving coding problems to improve my skills and knowledge.",
  },
  {
    title: "Prompt Engineering",
    text: "Writing clear prompts to get useful results from AI tools.",
  },
  {
    title: "AI Literacy",
    text: "Understanding how AI tools work and how to use them well.",
  },
  {
    title: "Continuous Learning",
    text: "Always exploring new technologies and becoming better at what I do.",
  },
];

const quotes = [
  {
    text: "I want to continue learning new technologies and become better at what I do.",
    source: "From my career goals",
  },
  {
    text: "I like solving coding problems because they help me improve my skills and knowledge.",
    source: "From my interests",
  },
  {
    text: "I want to create useful applications that can help people.",
    source: "From my career goals",
  },
];

const thoughts = [
  {
    tag: "CODING",
    title: "Why I Enjoy Programming",
    text: "I enjoy learning different programming languages, exploring new technologies, and creating simple applications.",
  },
  {
    tag: "LEARNING",
    title: "Solving Coding Problems",
    text: "Solving coding problems helps me improve my skills and knowledge every time I try.",
  },
  {
    tag: "GOALS",
    title: "Becoming a Software Developer",
    text: "I want to improve my programming skills, gain more experience, and create useful applications.",
  },
];

// Words of the hero headline (each one animates in separately)
const heroWords = ["Hey,", "I'm", "Vincent."];

/* ===================== TERMINAL ===================== */

type TerminalLine = { text: string; kind: "prompt" | "out" };

function runCommand(command: string): string[] {
  switch (command) {
    case "help":
      return [
        "Available commands:",
        "  whoami    who am I",
        "  skills    my technical skills",
        "  projects  things I've built",
        "  contact   how to reach me",
        "  clear     clear the terminal",
      ];
    case "whoami":
      return [
        "name: Vincent Paul Torreon",
        "course: BSIT, 2nd Year",
        "school: Holy Cross of Davao College",
        "interests: programming, coding, web development",
      ];
    case "skills":
      return skillGroups
        .flatMap((group) => group.items)
        .map((skill) => `- ${skill}`);
    case "projects":
      return projects.map(
        (project, index) => `${String(index + 1).padStart(2, "0")}  ${project.title}`
      );
    case "contact":
      return ["email: paultorreon182@gmail.com", "phone: 09915737297"];
    default:
      return [`command not found: ${command} (type help)`];
  }
}

function makeLines(command: string): TerminalLine[] {
  const output = runCommand(command).map(
    (text): TerminalLine => ({ text, kind: "out" })
  );
  return [{ text: `vincent@portfolio:~$ ${command}`, kind: "prompt" }, ...output];
}

/* ===================== PAGE ===================== */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quoteKey, setQuoteKey] = useState(0); // restarts the quote animation
  const [input, setInput] = useState("");
  const [typed, setTyped] = useState("");
  const [booted, setBooted] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Terminal "types" the first command by itself when the page loads
  useEffect(() => {
    const first = "whoami";
    let i = 0;
    const startDelay = setTimeout(() => {
      const timer = setInterval(() => {
        i += 1;
        setTyped(first.slice(0, i));
        if (i === first.length) {
          clearInterval(timer);
          setTimeout(() => {
            setLines(makeLines(first));
            setBooted(true);
          }, 350);
        }
      }, 110);
    }, 900);
    return () => clearTimeout(startDelay);
  }, []);

  // Keep the terminal scrolled to the newest line
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines, typed]);

  // Scroll progress bar + navbar shadow
  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${percent})`;
      }
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (command === "") return;
    if (command === "clear") {
      setLines([]);
    } else {
      setLines((prev) => [...prev, ...makeLines(command)]);
    }
    setInput("");
  }

  // Soft blue light that follows the mouse inside the hero
  function handleHeroMove(event: MouseEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }

  function changeQuote(step: number) {
    setQuoteIndex((prev) => (prev + step + quotes.length) % quotes.length);
    setQuoteKey((prev) => prev + 1);
  }

  const quote = quotes[quoteIndex];

  return (
    <>
      <div className="progress" ref={progressRef} />

      {/* ===== NAVIGATION (floating pill) ===== */}
      <header className="navbar">
        <nav className={scrolled ? "nav-pill scrolled" : "nav-pill"}>
          <a href="#home" className="logo" aria-label="Back to top">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="8 6 2 12 8 18" />
              <polyline points="16 6 22 12 16 18" />
              <line x1="14" y1="4" x2="10" y2="20" />
            </svg>
          </a>

          <div className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-cta">
            Let&apos;s talk
          </a>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            Menu
          </button>
        </nav>
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section id="home" className="hero" onMouseMove={handleHeroMove}>
          <div className="hero-glow" />
          <div className="hero-inner">
            <div className="hero-text">
              <p
                className="eyebrow intro"
                style={{ "--d": "100ms" } as CSSProperties}
              >
                Programming · Web Development · Learning
              </p>

              <h1>
                {heroWords.map((word, i) => (
                  <span className="word-mask" key={word}>
                    <span
                      style={{ "--d": `${250 + i * 120}ms` } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                ))}
                <span className="word-mask role">
                  <span style={{ "--d": "680ms" } as CSSProperties}>
                    Aspiring Software Developer.
                  </span>
                </span>
              </h1>

              <p
                className="hero-desc intro"
                style={{ "--d": "850ms" } as CSSProperties}
              >
                I am an Information Technology student who loves programming and
                learning new things about technology.
              </p>

              <div
                className="hero-buttons intro"
                style={{ "--d": "1000ms" } as CSSProperties}
              >
                <a href="#projects" className="btn">
                  Explore my work
                </a>
                <a href="#contact" className="btn secondary">
                  Get in touch
                </a>
              </div>
            </div>

            {/* Interactive terminal */}
            <div className="intro" style={{ "--d": "700ms" } as CSSProperties}>
              <div className="terminal">
                <div className="terminal-bar">
                  <span className="dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="terminal-title">vincent@portfolio:~</span>
                  <span className="terminal-tag">interactive</span>
                </div>

                <div className="terminal-body" ref={terminalRef}>
                  {lines.map((line, index) => (
                    <p key={index} className={line.kind}>
                      {line.text}
                    </p>
                  ))}

                  {!booted && (
                    <p className="prompt">
                      vincent@portfolio:~$ {typed}
                      <span className="caret" />
                    </p>
                  )}

                  {booted && (
                    <form className="terminal-form" onSubmit={handleSubmit}>
                      <label htmlFor="terminal-input">vincent@portfolio:~$</label>
                      <input
                        id="terminal-input"
                        type="text"
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="type help"
                      />
                    </form>
                  )}
                </div>

                <div className="terminal-footer">Type help to explore</div>
              </div>
              <p className="terminal-caption">
                A little command line. A lot more to discover.
              </p>
            </div>
          </div>

          <a href="#about" className="scroll-hint" aria-label="Scroll down">
            <span />
          </a>
        </section>

        {/* ===== ABOUT ===== */}
        <section id="about" className="section">
          <div className="container">
            <div className="about-layout">
              <div className="about-main">
                <Reveal>
                  <p className="eyebrow">A Little About Me</p>
                  <h2 className="about-title">
                    I want to build useful applications that help people.
                  </h2>
                </Reveal>

                <Reveal delay={100}>
                  <p className="about-text">
                    I am an Information Technology student who loves programming
                    and learning new things about technology. Welcome to my
                    personal portfolio where I share my background, skills, and
                    projects.
                  </p>
                </Reveal>

                <Reveal delay={180}>
                  <div className="about-facts">
                    <div>
                      <span>Role</span>
                      <strong>Aspiring Software Developer</strong>
                    </div>
                    <div>
                      <span>Year Level</span>
                      <strong>2nd Year</strong>
                    </div>
                    <div>
                      <span>Focus</span>
                      <strong>Programming / Web Development</strong>
                    </div>
                    <div>
                      <span>Skills</span>
                      <strong>Python / C++ / Java</strong>
                    </div>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={140} className="about-photo-col">
                <div className="about-photo-frame">
                  <Image
                    src="/profile.jpg"
                    alt="Profile picture of Vincent Paul Torreon"
                    width={520}
                    height={640}
                    className="about-photo"
                  />
                </div>
              </Reveal>
            </div>

            <div className="about-columns">
              <Reveal className="about-col">
                <span className="about-label">My Interests</span>
                <p>
                  I am interested in programming, coding, and web development. I
                  enjoy learning different programming languages, exploring new
                  technologies, and creating simple applications. I also like
                  solving coding problems because they help me improve my skills
                  and knowledge.
                </p>
              </Reveal>
              <Reveal delay={120} className="about-col">
                <span className="about-label">My Career Goals</span>
                <p>
                  My goal is to become a professional programmer or software
                  developer. I want to improve my programming skills, gain more
                  experience, and create useful applications that can help
                  people. I also want to continue learning new technologies and
                  become better at what I do.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===== RESUME ===== */}
        <section id="resume" className="section alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Resume</p>
              <h2>Background &amp; Skills</h2>
            </Reveal>

            <div className="resume-grid">
              <Reveal className="resume-block">
                <span className="block-number">01</span>
                <h3>Career Objective</h3>
                <p>
                  To become a skilled programmer who can build useful and
                  well-designed applications, while continuously learning new
                  technologies and improving my skills through real experience.
                </p>
              </Reveal>

              <Reveal className="resume-block" delay={100}>
                <span className="block-number">02</span>
                <h3>Educational Background</h3>
                <ul className="education-list">
                  {education.map((item) => (
                    <li key={item.school}>
                      <strong>{item.level}</strong>
                      <span>{item.school}</span>
                      {item.dates !== "" && <small>{item.dates}</small>}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="resume-block" delay={0}>
                <span className="block-number">03</span>
                <h3>Technical Skills</h3>
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.title}>
                    <h4>{group.title}</h4>
                    <div className="skills">
                      {group.items.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </Reveal>

              <Reveal className="resume-block" delay={100}>
                <span className="block-number">04</span>
                <h3>Interests</h3>
                <p>
                  Focused on coding, game development, system maintenance, and
                  AI prompting, with a creative interest in anime and manga.
                </p>
              </Reveal>
            </div>

            <Reveal className="resume-download">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                View Resume
              </a>
            </Reveal>
          </div>
        </section>

        {/* ===== WHAT I DO ===== */}
        <section id="services" className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Capabilities</p>
              <h2>What I Do</h2>
            </Reveal>

            <div className="services-grid">
              {services.map((service, index) => (
                <Reveal
                  className="service-item"
                  key={service.title}
                  delay={(index % 3) * 100}
                >
                  <span className="block-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== WORK ===== */}
        <section id="projects" className="section alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Featured</p>
              <h2>Selected Work</h2>
            </Reveal>

            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={(index % 3) * 100}>
                  <ProjectCard project={project} number={index + 1} />
                </Reveal>
              ))}
            </div>

            <Reveal className="center">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="btn secondary"
              >
                View All Projects
              </a>
            </Reveal>
          </div>
        </section>

        {/* ===== QUOTE SLIDER ===== */}
        <section className="section">
          <div className="container">
            <Reveal>
              <p className="eyebrow">My Mindset</p>
              <h2>What Keeps Me Building</h2>
            </Reveal>

            <Reveal>
              <div className="quote-row">
                <span className="quote-mark">&ldquo;</span>

                <div className="quote-swap" key={quoteKey}>
                  <p className="quote-text">{quote.text}</p>

                  <div className="quote-person">
                    <Image
                      src="/profile.jpg"
                      alt="Vincent Paul Torreon"
                      width={64}
                      height={64}
                      className="quote-img"
                    />
                    <div>
                      <strong>Vincent Paul Torreon</strong>
                      <span>BSIT Student · Holy Cross of Davao College</span>
                      <small>{quote.source}</small>
                    </div>
                  </div>
                </div>

                <div className="quote-controls">
                  <button
                    type="button"
                    onClick={() => changeQuote(-1)}
                    aria-label="Previous quote"
                  >
                    ←
                  </button>
                  <span>
                    {String(quoteIndex + 1).padStart(2, "0")} /{" "}
                    {String(quotes.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeQuote(1)}
                    aria-label="Next quote"
                  >
                    →
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== THOUGHTS ===== */}
        <section id="thoughts" className="section alt">
          <div className="container">
            <Reveal>
              <p className="eyebrow">Writing</p>
              <h2>Thoughts</h2>
              <p className="section-sub">
                Notes and things I&apos;m learning while building.
              </p>
            </Reveal>

            <div className="thought-grid">
              {thoughts.map((thought, index) => (
                <Reveal key={thought.title} delay={index * 100}>
                  <article className="thought-item">
                    <span className="tag">{thought.tag}</span>
                    <h3>{thought.title}</h3>
                    <p>{thought.text}</p>
                    <a href="#about">Read more →</a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTACT ===== */}
        <section id="contact" className="section">
          <div className="container">
            <Reveal className="cta">
              <h2 className="cta-title">
                Let&apos;s Build
                <br />
                Something Great.
              </h2>
              <p>Have an idea, project or opportunity? Let&apos;s talk.</p>
            </Reveal>

            <div className="two-columns">
              <Reveal className="contact-info">
                <h3>Contact Information</h3>
                <p>
                  <strong>Email:</strong> paultorreon182@gmail.com
                </p>
                <p>
                  <strong>Phone:</strong> 09915737297
                </p>
                <p>
                  <strong>Facebook:</strong>{" "}
                  <a
                    href="https://www.facebook.com/your-profile"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit my Facebook
                  </a>
                </p>
                <p>
                  <strong>GitHub:</strong>{" "}
                  <a
                    href="https://github.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit my GitHub
                  </a>
                </p>
              </Reveal>

              <Reveal delay={120}>
                <form
                  className="contact-form"
                  action="mailto:paultorreon182@gmail.com"
                  method="post"
                  encType="text/plain"
                >
                  <h3>Send Me a Message</h3>

                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="Name"
                    placeholder="Your name"
                    required
                  />

                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="Email"
                    placeholder="Your email"
                    required
                  />

                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="Message"
                    rows={5}
                    placeholder="Your message"
                    required
                  />

                  <button type="submit" className="btn">
                    Send message
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">Code With Purpose.</h3>
            <p>From Ideas to Real Applications</p>
          </div>
          <div>
            <h4>Connect</h4>
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.facebook.com/your-profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
          <div>
            <h4>Navigation</h4>
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#resume">Resume</a>
            <a href="#thoughts">Thoughts</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:paultorreon182@gmail.com">paultorreon182@gmail.com</a>
            <a href="tel:09915737297">09915737297</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Vincent Paul Torreon</span>
          <span>Built with Next.js</span>
        </div>
      </footer>
    </>
  );
}
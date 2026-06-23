import { useState, useEffect } from "react";

import "./portfolio.css";

import profilePic from "./assets/profile.jpeg"


const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];


const SKILLS = [
  {
    icon:"🖥️",
    category:"Frontend",
    items:["React", "HTML", "CSS", "JavaScript"],
  },
  {
    icon:"⚙️",
    category:"Backend",
    items:["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    icon: "🛠️",
    category: "Tools",
    items: ["Git", "VS Code", "Postman",]
  },
];


const PROJECTS = [
  {
    title: "E-Commerce Website",
    desc: "Full-stack e-commerce application with product listing, shopping cart, user authentication, and CRUD operations built using the MERN stack.",
    color: "#00d4ff",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    title: "Expense Tracker",
    desc: "Web application for managing personal income and expenses with add, update, and delete functionality and a responsive user interface.",
    color: "#7c6bff",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    title: "Student Management System",
    desc: "Full-stack application to store, manage, and retrieve student records with REST APIs and complete CRUD operations.",
    color: "#00ffb3",
    tags: ["React", "Node.js", "Express", "MongoDB"],
  },
];


const CONTACT_LINKS = [
  {
    icon: "✉️",
    label: "sivasuriya711@gmail.com",
    href: "mailto:sivasuriya711@gmail.com",
  },
  {
    icon: "🐙",
    label: "github.com/suriya7010",
    href: "https://github.com/suriya7010",
  },
];


function SkillCard({ icon, category, items }) {
  return (
    <div className="skill-card">
      <div className="skill-icon">{icon}</div>
      <div className="skill-category">{category}</div>

      <div className="skill-tags">
        
        {items.map((item) => (
          <span key={item} className="skill-tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}


function ProjectCard({ title, desc, color, tags }) {
  return (
    <div className="project-card">
      <div className="project-header">

        <div className="project-dot" style={{ backgroundColor: color }} />
        <span className="project-name">{title}</span>

      </div>
      <p className="project-desc">{desc}</p>

      <div className="project-tags">
        {tags.map((tag) => (
          <span key={tag} className="project-tag">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}



function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  
  const [sent, setSent] = useState(false);

  
  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);  
  }

  
  if (sent) {
    return (
      <div className="success-box">
        ✅ Message sent! I'll get back to you soon.
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div>
        <label className="form-label">Name</label>
        <input
          className="form-input"
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="form-label">Email</label>
        <input
          className="form-input"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

  
      <div>
        <label className="form-label">Message</label>
        <textarea
          className="form-input"
          rows={4}
          placeholder="Tell me about your project..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn-submit">
        Send Message →
      </button>
    </form>
  );
}


function Hero() {
  return (
    <section id="home">

      {/* LEFT COLUMN — text */}
      <div className="hero-text">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Siva Suriya</h1>
        <br />
        <p className="hero-title">MERN Stack Developer</p>
        <p className="hero-desc">
          I build full-stack web applications using MongoDB, Express.js, React, and Node.js. 
          Passionate about creating responsive, user-friendly, and real-world solutions while continuously learning and improving my skills.
        </p>


        <a href="/resume.pdf" download className="btn-download">
          ↓ Download Resume
        </a>
      </div>

      <div className="profile-wrap">
        <div className="profile-circle">
              <img
              src={profilePic}
              alt="Siva Suriya"
              className="profile-image"
            />

        </div>
      </div>

    </section>
  );
}


function About() {
  return (
    <section id="about">
  <p className="section-tag">About Me</p>
  <h2 className="section-title">Who am I?</h2>
  <p>
    I'm a MERN Stack Developer passionate about building clean, responsive, and user-friendly web applications. I enjoy creating real-world solutions and continuously improving my skills.
  </p>
  <p>
    I started with HTML and CSS, then moved to JavaScript, and now I develop full-stack applications using React.js, Node.js, Express.js, and MongoDB.
  </p>
  <p>
    I'm currently focused on expanding my knowledge through personal projects and exploring modern web technologies in the JavaScript ecosystem.
  </p>
</section>
  );
}



function Skills() {
  return (
    <section id="skills">
      <p className="section-tag">What I Work With</p>
      <h2 className="section-title">Skills & Technologies</h2>

      <div className="skills-grid">

        {SKILLS.map((skill) => (
          <SkillCard
            key={skill.category}
            icon={skill.icon}
            category={skill.category}
            items={skill.items}
          />
        ))}
      </div>
    </section>
  );
}


function Projects() {
  return (
    <section id="projects">
      <p className="section-tag">My Work</p>
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            desc={project.desc}
            color={project.color}
            tags={project.tags}
          />
        ))}
      </div>
    </section>
  );
}



function Contact() {
  return (
    <section id="contact">
      <p className="section-tag">Say Hello</p>
      <h2 className="section-title">Get in Touch</h2>

      <div className="contact-layout">
        <div className="contact-info">
          <p>
            Have a project idea or just want to connect? Feel free to reach out —
            I'm always happy to chat.
          </p>

          <div className="contact-links">
            {CONTACT_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="contact-link">
                <span>{link.icon}</span>
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <ContactForm />

      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer>
      <p>
        Built with React by <span>Siva Suriya</span> · {new Date().getFullYear()}
      </p>
    </footer>
  );
}



function Navbar() {
 
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); 
  function scrollTo(id) {
    document.getElementById(id.toLowerCase()).scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <span className="nav-logo">siva.dev</span>

      
      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <button onClick={() => scrollTo(link)}>
              {link}
            </button>
          </li>
        ))}
      </ul>

    </nav>
  );
}
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

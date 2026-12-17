import Image from "next/image";
const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#home" className="logo">
          SHREY<span>.</span>
        </a>

        <nav className="navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-button">
          Let's Talk ↗
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            OPEN TO INTERNSHIP OPPORTUNITIES
          </div>

          <p className="hero-intro">Hello, I'm</p>

          <h1>
            Shrey
            <br />
            Vashi<span>.</span>
          </h1>

          <h2>Aspiring AI/ML Engineer</h2>

          <p className="hero-description">
            I build intelligent systems and software experiences by combining
            artificial intelligence, Python and creative problem solving.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <span>BASED IN INDIA</span>
            <span className="social-divider" />
            <span>AI · ML · SOFTWARE</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-glow" />

          <div className="portrait-placeholder">
            <Image
              src="/profile.jpg"
              alt="Shrey Vashi"
              fill
              priority
              sizes="(max-width: 768px) 280px, 340px"
              style={{
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
          </div>

          <div className="floating-card">
            <span className="floating-icon">✳</span>
            <div>
              <strong>Building the future</strong>
              <p>One project at a time.</p>
            </div>
          </div>

          <span className="hero-decoration">AI/ML</span>
        </div>
      </section>
      
<section className="about" id="about">
  <div className="section-heading">
    <span className="section-tag">GET TO KNOW ME</span>
    <h2>About <span>Me.</span></h2>
  </div>

  <div className="about-content">
    <div className="about-text">
      <h3>Turning ideas into intelligent solutions.</h3>

      <p>
        I'm Shrey Vashi, a second-year Computer Science
        Engineering student specializing in Artificial
        Intelligence and Machine Learning.
      </p>

      <p>
        I'm passionate about Python, AI/ML and software
        development. I enjoy learning by building projects
        and exploring how intelligent systems can solve
        real-world problems.
      </p>

      <p>
        My goal is to become an Applied AI/ML Engineer
        and build technology that makes a meaningful impact.
      </p>
    </div>

    <div className="about-details">
      <div className="detail-card">
        <span>01</span>
        <h4>AI & Machine Learning</h4>
        <p>Exploring intelligent systems and practical AI applications.</p>
      </div>

      <div className="detail-card">
        <span>02</span>
        <h4>Software Development</h4>
        <p>Building projects and strengthening programming fundamentals.</p>
      </div>

      <div className="detail-card">
        <span>03</span>
        <h4>Continuous Learning</h4>
        <p>Improving through experimentation, practice and projects.</p>
      </div>
    </div>
  </div>
</section>

<section className="projects" id="projects">
  <div className="section-heading">
    <span className="section-tag">MY RECENT WORK</span>
    <h2>Featured <span>Projects.</span></h2>
    <p className="projects-intro">
      Things I've built while learning, experimenting and solving problems.
    </p>
  </div>

  <div className="project-grid">
    <article className="project-card featured-project">
      <div className="project-top">
        <span className="project-number">01 / FLAGSHIP</span>
        <span className="project-status">IN DEVELOPMENT</span>
      </div>

      <div className="project-icon">✳</div>
      <h3>ATLAS AI</h3>
      <p className="project-type">Multimodal Intelligence Engine</p>
      <p className="project-description">
        A modular AI system exploring multimodal intelligence and
        practical AI/ML concepts through hands-on development.
        Currently building its core architecture and foundation.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>AI/ML</span>
        <span>Modular Architecture</span>
      </div>
    </article>

    <article className="project-card">
      <div className="project-top">
        <span className="project-number">02</span>
        <span className="project-status completed">COMPLETED</span>
      </div>

      <div className="project-icon">₹</div>
      <h3>Personal Expense Tracker</h3>
      <p className="project-type">Python CLI Application</p>
      <p className="project-description">
        A command-line application to record, organize and
        manage personal expenses using JSON for data storage.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>JSON</span>
        <span>File Handling</span>
      </div>
    </article>

    <article className="project-card">
      <div className="project-top">
        <span className="project-number">03</span>
        <span className="project-status completed">COMPLETED</span>
      </div>

      <div className="project-icon">⌘</div>
      <h3>Library Management System</h3>
      <p className="project-type">Object-Oriented Python</p>
      <p className="project-description">
        A library management application built with classes
        and objects to manage books, members, borrowing and returns.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>OOP</span>
        <span>Classes</span>
      </div>
    </article>
  </div>
</section>

<section className="skills" id="skills">
  <div className="section-heading">
    <span className="section-tag">MY TECHNICAL TOOLKIT</span>
    <h2>Skills & <span>Technologies.</span></h2>
    <p className="projects-intro">
      Technologies and concepts I've been learning and working with.
    </p>
  </div>

  <div className="skills-grid">
    <div className="skill-card">
      <span className="skill-icon">⌘</span>
      <h3>Programming</h3>
      <div className="skill-list">
        <span>Python</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">⚙</span>
      <h3>Python Concepts</h3>
      <div className="skill-list">
        <span>OOP</span>
        <span>Functions</span>
        <span>Recursion</span>
        <span>Exception Handling</span>
        <span>File Handling</span>
        <span>JSON</span>
        <span>Logging</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">⌘</span>
      <h3>Developer Tools</h3>
      <div className="skill-list">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
      </div>
    </div>

    <div className="skill-card">
      <span className="skill-icon">✳</span>
      <h3>Currently Learning</h3>
      <div className="skill-list">
        <span>Artificial Intelligence</span>
        <span>Machine Learning</span>
        <span>Data Structures & Algorithms</span>
      </div>
    </div>
  </div>
</section>

<section className="journey" id="journey">
  <div className="section-heading">
    <span className="section-tag">MY LEARNING PATH</span>
    <h2>My <span>Journey.</span></h2>
    <p className="projects-intro">
      Learning, building and growing one step at a time.
    </p>
  </div>

  <div className="timeline">
    <div className="timeline-item">
      <div className="timeline-dot" />
      <div className="timeline-content">
        <span className="timeline-date">CURRENTLY PURSUING</span>
        <h3>B.Tech Computer Science Engineering</h3>
        <h4>Artificial Intelligence & Machine Learning</h4>
        <p>
          Exploring computer science fundamentals, programming,
          mathematics and artificial intelligence as part of
          my undergraduate journey.
        </p>
      </div>
    </div>

    <div className="timeline-item">
      <div className="timeline-dot" />
      <div className="timeline-content">
        <span className="timeline-date">DEVELOPMENT JOURNEY</span>
        <h3>Python Programming</h3>
        <h4>Building Strong Foundations</h4>
        <p>
          Learning Python through practical exercises and projects,
          covering functions, OOP, file handling, exception handling
          and problem-solving.
        </p>
      </div>
    </div>

    <div className="timeline-item">
      <div className="timeline-dot" />
      <div className="timeline-content">
        <span className="timeline-date">ONGOING PROJECT</span>
        <h3>ATLAS AI</h3>
        <h4>Multimodal Intelligence Engine</h4>
        <p>
          Exploring AI/ML system development through a modular
          project, with a focus on architecture, experimentation
          and practical implementation.
        </p>
      </div>
    </div>
  </div>
</section>

<section className="contact" id="contact">
  <div className="section-heading">
    <span className="section-tag">LET'S CONNECT</span>
    <h2>Let's Work <span>Together.</span></h2>
    <p className="projects-intro">
      I'm always interested in learning opportunities,
      exciting projects and connecting with fellow developers.
    </p>
  </div>

  <div className="contact-card">
    <div className="contact-message">
      <h3>Have an opportunity or an idea?</h3>
      <p>
        Let's connect and explore how we can build
        something meaningful together.
      </p>
    </div>

    <div className="contact-links">
      <a href="mailto:shreyvashi7@gmail.com" className="contact-link">
  <span>✉️</span>
  Email Me ↗
</a>

      <a
        href="https://github.com/shreyvashi"
        target="_blank"
        rel="noreferrer"
        className="contact-link"
      >
        <span>⌘</span>
        GitHub ↗
      </a>

      <a
  href="https://www.linkedin.com/in/shrey-vashi-ba4480242/"
  target="_blank"
  rel="noopener noreferrer"
  className="contact-link"
>
  <span>in</span>
  LinkedIn ↗
</a>
    </div>
  </div>
</section>

<footer className="site-footer">
  <a href="#home" className="logo">
    SHREY<span>.</span>
  </a>

  <p>Designed & built with passion by Shrey Vashi.</p>

  <span>© 2026 Shrey Vashi. All rights reserved.</span>
</footer>


      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </div>
    </main>
  );
}

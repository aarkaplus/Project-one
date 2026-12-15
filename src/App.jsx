
import { useState } from 'react';

import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Layers3,
  Smartphone,
  Monitor,
  Braces,
  Palette,
  Database,
  CheckCircle2,
  Send,
  Sparkles,
} from 'lucide-react';

/* PROJECTS */

const projects = [
  {
    number: '01',
    name: 'Kafei Spot',
    type: 'Restaurant Website',
    description:
      'A modern restaurant website featuring menu discovery, category filters and an interactive shopping basket.',
    tags: ['React', 'JavaScript', 'CSS'],
    tone: 'coffee',
    icon: '☕',
    link: `${import.meta.env.BASE_URL}projects/kafei-spot/`,
  },
  {
    number: '02',
    name: 'SomTechStore',
    type: 'E-commerce Website',
    description:
      'A responsive technology store with product discovery, category filtering and interactive cart functionality.',
    tags: ['React', 'Vite', 'CSS'],
    tone: 'store',
    icon: '⌘',
    link: `${import.meta.env.BASE_URL}projects/somtechstore/`,
  },
  {
    number: '03',
    name: 'CommerceOS',
    type: 'Management Dashboard',
    description:
      'A modern administration dashboard for managing sales, orders, customers and product inventory.',
    tags: ['React', 'JavaScript', 'CSS'],
    tone: 'dashboard',
    icon: '▦',
    link: `${import.meta.env.BASE_URL}projects/commerceos/`,
  },
];

/* SKILLS */

const skills = [
  {
    name: 'HTML5',
    level: 'Structure & semantic markup',
    icon: Code2,
  },
  {
    name: 'CSS3',
    level: 'Responsive layouts & styling',
    icon: Palette,
  },
  {
    name: 'JavaScript',
    level: 'ES6+ & interactive interfaces',
    icon: Braces,
  },
  {
    name: 'React.js',
    level: 'Components & state management',
    icon: Layers3,
  },
  {
    name: 'Responsive Design',
    level: 'Mobile-first development',
    icon: Smartphone,
  },
  {
    name: 'Vite & Git',
    level: 'Development workflow & tools',
    icon: Database,
  },
];

/* MAIN APPLICATION */

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setDark((current) => !current);
  };

  const submitContact = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  const navigation = [
    'Home',
    'About',
    'Skills',
    'Projects',
    'Contact',
  ];

  return (
    <div className={dark ? 'app dark' : 'app light'}>

      {/* BACKGROUND EFFECTS */}

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* HEADER */}

      <header className="header">

        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
        >
          <span className="brand-mark">M.</span>
          <span>
            MO<span className="muted">DEV</span>
          </span>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'}>

          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>

        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero section-wrap" id="home">

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hello">Hello, I'm</p>

            <h1>
              Mohamed Osman
              <br />
              <span>
                Mudey<span className="accent">.</span>
              </span>
            </h1>

            <h2>Frontend Developer</h2>

            <p className="hero-text">
              I build clean, responsive and user-friendly
              web experiences using modern frontend
              technologies. I enjoy transforming ideas
              into meaningful digital products.
            </p>

            <div className="hero-actions">

              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="button secondary" href="#contact">
                Contact me <ArrowDownRight size={17} />
              </a>

            </div>

            <div className="socials">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="mailto:hello@example.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>

              <span className="social-line" />

              <span className="location">
                <MapPin size={14} />
                Somalia
              </span>

            </div>

          </div>

          {/* DEVELOPER VISUAL */}

          <div className="hero-visual">

            <div className="visual-grid" />

            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="code-card">

              <div className="code-top">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>

              <div className="code-content">

                <p><i>01</i> <b>const</b> developer = {'{'}</p>
                <p><i>02</i> &nbsp; name: <em>'Mohamed'</em>,</p>
                <p><i>03</i> &nbsp; role: <em>'Frontend Developer'</em>,</p>
                <p><i>04</i> &nbsp; skills: [</p>
                <p><i>05</i> &nbsp;&nbsp; <em>'HTML'</em>, <em>'CSS'</em>,</p>
                <p><i>06</i> &nbsp;&nbsp; <em>'JavaScript'</em>,</p>
                <p><i>07</i> &nbsp;&nbsp; <em>'React'</em></p>
                <p><i>08</i> &nbsp; ],</p>
                <p><i>09</i> &nbsp; passion: <strong>true</strong></p>
                <p><i>10</i> {'}'}</p>

              </div>

              <div className="code-footer">
                <span className="live-dot" />
                Building something useful
              </div>

            </div>

            <div className="floating-chip chip-react">
              <span>⚛</span> React.js
            </div>

            <div className="floating-chip chip-css">
              <span>✳</span> CSS3
            </div>

            <div className="hero-caption">
              <Sparkles size={15} />
              Thoughtful design. Solid code.
            </div>

          </div>

          <a href="#about" className="scroll-cue">
            <span />
            SCROLL TO DISCOVER
          </a>

        </section>

        {/* ABOUT SECTION */}

        <section className="about section-wrap section" id="about">

          <div className="section-label">
            01 / ABOUT ME
          </div>

          <div className="about-grid">

            <div>
              <h3>
                Building digital
                <br />
                experiences with
                <br />
                <span className="accent">purpose.</span>
              </h3>
            </div>

            <div className="about-copy">

              <p className="lead">
                I'm a frontend developer focused on creating
                websites that look great, work smoothly
                and feel simple to use.
              </p>

              <p>
                I work with HTML, CSS, JavaScript and React
                to build responsive interfaces. I enjoy
                learning new technologies, solving problems
                and improving every project through practice.
              </p>

              <div className="facts">

                <div>
                  <strong>{projects.length.toString().padStart(2, '0')}</strong>
                  <span>Portfolio projects</span>
                </div>

                <div>
                  <strong>06+</strong>
                  <span>Core skills</span>
                </div>

                <div>
                  <strong>100%</strong>
                  <span>Learning mindset</span>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="skills section-wrap section" id="skills">

          <div className="section-heading">

            <div>
              <div className="section-label">
                02 / MY TOOLKIT
              </div>

              <h3>
                Skills & <span className="accent">technologies</span>
              </h3>
            </div>

            <p>
              The tools I use to turn concepts
              <br />
              into working interfaces.
            </p>

          </div>

          <div className="skills-grid">

            {skills.map((skill, index) => {

              const Icon = skill.icon;

              return (
                <div className="skill-card" key={skill.name}>

                  <div className="skill-icon">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h4>{skill.name}</h4>
                    <p>{skill.level}</p>
                  </div>

                  <span className="skill-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                </div>
              );

            })}

          </div>

        </section>

        {/* PROJECTS SECTION */}

        <section className="projects section-wrap section" id="projects">

          <div className="section-heading">

            <div>
              <div className="section-label">
                03 / SELECTED WORK
              </div>

              <h3>
                Projects I've <span className="accent">built.</span>
              </h3>
            </div>

            <p>
              A selection of practical projects
              <br />
              created to develop my skills.
            </p>

          </div>

          <div className="project-list">

            {projects.map((project) => (

              <article className="project-card" key={project.number}>

                <div className={`project-preview ${project.tone}`}>

                  <div className="preview-window">

                    <div className="preview-bar">
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="preview-content">

                      <div className="preview-symbol">
                        {project.icon}
                      </div>

                      <div className="preview-lines">
                        <b />
                        <i />
                        <i />
                      </div>

                      <div className="preview-blocks">
                        <span />
                        <span />
                        <span />
                      </div>

                    </div>

                  </div>

                  <span className="preview-number">
                    {project.number}
                  </span>

                </div>

                <div className="project-info">

                  <div className="project-type">
                    {project.type}
                  </div>

                  <h4>{project.name}</h4>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open live project <ArrowUpRight size={16} />
                  </a>

                </div>

                <div className="project-count">
                  {project.number}
                </div>

              </article>

            ))}

          </div>

        </section>

        {/* WORK PROCESS */}

        <section className="approach section-wrap section">

          <div className="section-label">
            04 / HOW I WORK
          </div>

          <h3>
            Simple process.
            <br />
            <span className="accent">Meaningful results.</span>
          </h3>

          <div className="process-grid">

            <div>
              <span>01</span>
              <Monitor />
              <h4>Understand</h4>
              <p>
                Start with the goal, the people using
                the product and the problem to solve.
              </p>
            </div>

            <div>
              <span>02</span>
              <Palette />
              <h4>Design</h4>
              <p>
                Plan a clear layout with readable content
                and consistent visual details.
              </p>
            </div>

            <div>
              <span>03</span>
              <Braces />
              <h4>Build</h4>
              <p>
                Create responsive components and add
                interactions with clean code.
              </p>
            </div>

            <div>
              <span>04</span>
              <CheckCircle2 />
              <h4>Improve</h4>
              <p>
                Test the experience, fix issues and
                keep learning from feedback.
              </p>
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="contact section-wrap section" id="contact">

          <div className="contact-panel">

            <div className="contact-copy">

              <div className="section-label">
                05 / GET IN TOUCH
              </div>

              <h3>
                Have a project
                <br />
                in <span className="accent">mind?</span>
              </h3>

              <p>
                I'm open to learning opportunities,
                collaborations and conversations
                about frontend development.
              </p>

              <a
                href="mailto:hello@example.com"
                className="email-link"
              >
                <Mail size={17} />
                hello@example.com
                <ArrowUpRight size={16} />
              </a>

            </div>

            <form
              className="contact-form"
              onSubmit={submitContact}
            >

              <label>
                Your name
                <input
                  required
                  name="name"
                  placeholder="Enter your name"
                />
              </label>

              <label>
                Email address
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Your message
                <textarea
                  required
                  name="message"
                  rows="4"
                  placeholder="Tell me a little about your project..."
                />
              </label>

              <button
                className="button primary submit-button"
                type="submit"
              >
                Send message <Send size={16} />
              </button>

              {sent && (
                <p className="form-note">
                  This is a frontend demo. Connect an email
                  service or backend to receive messages.
                </p>
              )}

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer section-wrap">

        <a className="brand" href="#home">
          <span className="brand-mark">M.</span>
          <span>
            MO<span className="muted">DEV</span>
          </span>
        </a>

        <p>
          Designed & built with care by Mohamed Osman Mudey.
        </p>

        <span>
          © {new Date().getFullYear()} All rights reserved.
        </span>

      </footer>

    </div>
  );
}

export default App;

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <div>
      {/* ===== NAVBAR ===== */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4" href="#home">Avinash</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {["About", "Skills", "Projects", "Experience", "Contact"].map((item, index) => (
                <li className="nav-item" key={index}>
                  <a className="nav-link fw-semibold" href={`#${item.toLowerCase()}`}>{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* ===== HERO / HOME ===== */}
      <section id="home" className="vh-100 d-flex flex-column justify-content-center align-items-center text-center text-light hero-section">
        <div className="hero-content">
          <div className="hero-avatar mb-4">
            <div className="avatar-ring">
              <div className="avatar-inner">
                <span className="avatar-emoji">👨‍💻</span>
              </div>
            </div>
          </div>
          <h1 className="display-4 fw-bold mb-3 fade-in">
            Hi, I'm <span className="text-warning glow-text">Avinash</span>
          </h1>
          <p className="lead mb-4 fade-in-delay">Full Stack Developer | React | JavaScript | Firebase</p>
          <div className="hero-buttons fade-in-delay-2">
            <a href="#projects" className="btn btn-warning btn-lg me-3 pulse-btn">
              🚀 View My Work
            </a>
            <a href="#contact" className="btn btn-outline-light btn-lg">
              💬 Let's Talk
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 section-title">About Me</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <p className="lead mb-4">
                I'm a passionate Full Stack Developer with hands-on experience building scalable
                web applications using React, JavaScript, Bootstrap, and Firebase. I enjoy solving problems,
                experimenting with new technologies, and bringing creative ideas to life through code.
              </p>
              <div className="about-stats mt-5">
                <div className="row text-center">
                  
                  <div className="col-4">
                    <div className="stat-card p-4 rounded-4">
                      <div className="stat-icon mb-3">🎯</div>
                      <h4 className="fw-bold text-warning counter" data-target="15">1</h4>
                      <p className="mb-0 text-muted">Projects Completed</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-card p-4 rounded-4">
                      <div className="stat-icon mb-3">⚡</div>
                      <h4 className="fw-bold text-warning counter" data-target="8">6</h4>
                      <p className="mb-0 text-muted">Technologies</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 section-title">Skills & Technologies</h2>
          <div className="row g-4">
            {[
              { icon: "⚛️", name: "React", level: "90%", desc: "Frontend Library", color: "#61dafb" },
              { icon: "💻", name: "JavaScript", level: "85%", desc: "Programming Language", color: "#f7df1e" },
              { icon: "🎨", name: "Bootstrap 5", level: "95%", desc: "CSS Framework", color: "#7952b3" },
              { icon: "🔥", name: "Firebase", level: "80%", desc: "Backend Platform", color: "#ffca28" },
              { icon: "🐍", name: "Python", level: "75%", desc: "Backend Development", color: "#3776ab" },
              { icon: "🌐", name: "REST APIs", level: "85%", desc: "Web Services", color: "#28a745" }
            ].map((skill, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="card shadow-sm border-0 rounded-4 p-4 h-100 skill-card">
                  <div className="skill-icon mb-3" style={{ color: skill.color }}>{skill.icon}</div>
                  <h5 className="fw-semibold mb-2">{skill.name}</h5>
                  <p className="text-muted mb-3">{skill.desc}</p>
                  <div className="progress mb-2" style={{ height: "8px" }}>
                    <div 
                      className="progress-bar bg-warning" 
                      style={{ width: skill.level, backgroundColor: skill.color + " !important" }}
                    ></div>
                  </div>
                  <small className="text-muted">{skill.level}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-5 section-title">Featured Projects</h2>
          <div className="row g-4">
            {[
              {
                title: "SoundHub",
                description: "E-commerce platform with Firebase Auth, Firestore & comprehensive CRUD operations.",
                image: "https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg",
                tech: ["React", "Firebase", "Bootstrap"],
                featured: true
              },
              
            ].map((project, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className={`card shadow-sm h-100 project-card border-0 rounded-4 overflow-hidden ${project.featured ? 'featured-project' : ''}`}>
                  <div className="project-image-container">
                    <img src={project.image} className="card-img-top project-image" alt={project.title} />
                    <div className="project-overlay">
                      <div className="project-links">
                        <a href="https://sound-hub.netlify.app/" className="btn btn-warning btn-sm me-2 project-btn">🔗 Live Demo</a>
                        <a href="https://github.com/Avinash-chandru/SoundHub" className="btn btn-outline-light btn-sm project-btn">💻 GitHub</a>
                      </div>
                    </div>
                  </div>
                  <div className="card-body p-4">
                    <h5 className="card-title fw-bold mb-3">{project.title}</h5>
                    <p className="card-text text-muted mb-3">{project.description}</p>
                    <div className="tech-stack">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="badge bg-secondary me-1 mb-1 tech-badge">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5 section-title">Experience</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content p-4 shadow-sm rounded-4 bg-light">
                    <div className="experience-header d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 className="fw-bold mb-1">Full Stack Developer Intern</h5>
                        <h6 className="text-warning mb-0">Twilight IT Solutions</h6>
                      </div>
                      <span className="badge bg-warning text-dark px-3 py-2">2025</span>
                    </div>
                    <p className="mb-3 text-muted">
                      Developed a comprehensive e-commerce application using React, Bootstrap 5, 
                      Firebase Authentication, and Firestore Database. Implemented user authentication, 
                      product management, and real-time data synchronization.
                    </p>
                    <div className="achievements">
                      <h6 className="fw-semibold mb-2 text-success">Key Achievements:</h6>
                      <ul className="list-unstyled">
                        <li className="mb-2">✅ Built responsive UI with 95% mobile compatibility</li>
                        <li className="mb-2">✅ Implemented secure user authentication system</li>
                        <li className="mb-2">✅ Optimized database queries for 40% faster loading</li>
                        <li className="mb-0">✅ Delivered project 2 weeks ahead of schedule</li>
                      </ul>
                    </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
                     <div className="container">
         
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="timeline">
                 <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content p-4 shadow-sm rounded-4 bg-light">
              <div className="experience-header d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 className="fw-bold mb-1">Software Developer Intern</h5>
                  <h6 className="text-warning mb-0">Integra Company</h6>
                </div>
                <span className="badge bg-warning text-dark px-3 py-2">2024</span>
              </div>
              <p className="mb-3 text-muted">
                Worked on enhancing internal web tools and dashboards. Contributed to 
                developing new modules, fixing bugs, and integrating APIs to improve 
                workflow efficiency and data visualization.
              </p>
              <div className="achievements">
                <h6 className="fw-semibold mb-2 text-success">Key Achievements:</h6>
                <ul className="list-unstyled">
                  <li className="mb-2">✅ Developed interactive dashboards with React</li>
                  <li className="mb-2">✅ Integrated third-party APIs for real-time updates</li>
                  <li className="mb-2">✅ Improved UI performance with code optimization</li>
                  <li className="mb-0">✅ Collaborated in Agile team environment</li>
                </ul>
                    </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
                  
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-5 bg-dark text-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4 section-title text-light">Get In Touch</h2>
          <p className="lead mb-5">Let's build something amazing together!</p>
          
          <div className="contact-info mb-5">
            <div className="row justify-content-center g-4">
              <div className="col-md-4">
                <div className="contact-card p-4 rounded-4">
                  <div className="contact-icon mb-3">📧</div>
                  <h6 className="fw-semibold mb-2">Email</h6>
                  <a href="mailto:avinashchandru07@gmail.com" className="text-warning text-decoration-none">
                    avinashchandru07@gmail.com
                  </a>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-card p-4 rounded-4">
                  <div className="contact-icon mb-3">📱</div>
                  <h6 className="fw-semibold mb-2">Phone</h6>
                  <a href="tel:+918870448889" className="text-warning text-decoration-none">
                    +91 8870448889
                  </a>
                </div>
              </div>
              <div className="col-md-4">
                <div className="contact-card p-4 rounded-4">
                  <div className="contact-icon mb-3">📍</div>
                  <h6 className="fw-semibold mb-2">Location</h6>
                  <span className="text-light">Saram, Puducherry</span>
                </div>
              </div>
            </div>
          </div>

          <div className="social-links d-flex justify-content-center gap-3 flex-wrap">
            <a href="https://www.linkedin.com/in/avinash-chandru/" className="btn btn-outline-light btn-lg social-btn" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">💼</span> LinkedIn
            </a>
            <a href="https://github.com/Avinash-chandru" className="btn btn-outline-light btn-lg social-btn" target="_blank" rel="noopener noreferrer">
              <span className="social-icon">💻</span> GitHub
            </a>
            <a href="https://drive.google.com/file/d/14OIt32uohjnrKIQxPUUfuEPxZVg1QmLF/view?usp=sharing" className="btn btn-warning btn-lg download-btn">
              <span className="social-icon">📄</span> Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-black text-light text-center py-4">
        <div className="container">
          <div className="footer-content">
            <p className="mb-2 fs-5 fw-semibold">© {new Date().getFullYear()} Avinash</p>
            <p className="mb-3">Built with ❤️ using React & Bootstrap</p>
            <div className="footer-links">
              <a href="#home" className="text-warning text-decoration-none me-3">Home</a>
              <a href="#about" className="text-warning text-decoration-none me-3">About</a>
              <a href="#projects" className="text-warning text-decoration-none me-3">Projects</a>
              <a href="#contact" className="text-warning text-decoration-none">Contact</a>
            </div>
          </div>
          <div className="footer-decoration mt-3">
            <div className="footer-line"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
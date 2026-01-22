import { useEffect, useState } from "react"
import Header from "./components/Header"
import About from "./components/About"
import ProjectCard from "./components/ProjectCard"
import Footer from "./components/Footer"
import projects from "./data/projects"

export default function App() {
  const [dark, setDark] = useState(false)

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved === "dark") setDark(true)
  }, [])

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <div className={dark ? "theme-dark" : ""}>
      <Header dark={dark} onToggleDark={() => setDark(v => !v)} />

      <main className="container">
        <section id="about" className="about-section">
          <div className="card">
            <About />
          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="section-header">
            <h2>Selected Projects</h2>
            <p>A showcase of my recent work and side projects</p>
          </div>
          <div className="grid">
            {projects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="card contact">
            <div className="contact-content">
              <h2>Let's Work Together</h2>
              <p className="contact-intro">
                I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-methods">
                <a href="mailto:sahibthakur31@gmaiil.com" className="btn btn-primary">Send Email</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Connect on LinkedIn</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

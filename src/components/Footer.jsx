import React from "react";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/s4abi", icon: "🔗" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/sahib-thakur-04a039251/", icon: "💼" },
  { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
  { name: "Email", url: "mailto:sahibthakur31@gmaiil.com", icon: "✉️" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h4>Sahib Thakur</h4>
          <p>Frontend Developer & UI Designer</p>
        </div>
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" title={link.name}>
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sahib Thakur. Built with React & Vite.</p>
      </div>
    </footer>
  );
}
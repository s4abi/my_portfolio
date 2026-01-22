import React from "react";

export default function Header({ onToggleDark, dark }) {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <h1>Sahib Thakur</h1>
            <p className="subtitle">Web Developer</p>
          </div>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <button className="btn btn-ghost" onClick={onToggleDark} aria-pressed={dark}>
              {dark ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>
      <section className="hero">
        <div className="container hero-content">
          <h2>Building Beautiful & Functional Web Experiences</h2>
          <p>I create responsive, accessible, and performant web applications using modern technologies.</p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
      </section>
    </>
  );
}
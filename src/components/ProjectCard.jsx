import React from "react";

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card" aria-labelledby={project.id}>
      <div className="project-card-header">
        <div className="project-icon">📱</div>
        <h3 id={project.id}>{project.title}</h3>
      </div>
      <div className="project-card-body">
        <p className="muted">{project.description}</p>
        <ul className="tech-list">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="project-card-footer">
        {project.url && (
          <a className="btn btn-primary" href={project.url} target="_blank" rel="noopener noreferrer">
            View Live →
          </a>
        )}
        {project.repo && (
          <a className="btn btn-outline" href={project.repo} target="_blank" rel="noopener noreferrer">
            View Code
          </a>
        )}
        {!project.url && !project.repo && (
          <span className="coming-soon">Coming Soon</span>
        )}
      </div>
    </article>
  );
}
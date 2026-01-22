import React from "react";

const skills = [
  { category: "Frontend", items: ["React", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
  { category: "Tools & Methods", items: ["Git", "Vite", "REST APIs", "Responsive Design", "Accessibility"] },
  { category: "Soft Skills", items: ["Problem Solving", "Communication", "Team Collaboration", "Design Thinking"] },
];

export default function About() {
  return (
    <div className="about-content">
      <div className="about-intro">
        <h2>About Me</h2>
        <p className="lead">
          I'm a passionate frontend developer with a focus on creating beautiful, functional, and accessible web experiences. With expertise in React, JavaScript, and modern CSS, I build responsive applications that users love.
        </p>
        <p>
          I'm committed to clean code practices, performance optimization, and staying up-to-date with the latest web technologies. When I'm not coding, you can find me exploring new design patterns or contributing to open-source projects.
        </p>
      </div>
      <div className="skills-grid">
        {skills.map((skillGroup) => (
          <div key={skillGroup.category} className="skill-group">
            <h3>{skillGroup.category}</h3>
            <ul className="skill-list">
              {skillGroup.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
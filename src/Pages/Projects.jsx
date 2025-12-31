import React from "react";
import "./Projects.css";

const projectsData = [
  { 
    title: "SHIVMEDICOS - ONLINE PHARMACY",
    desc:
      "A comprehensive e-commerce platform for purchasing pharmaceutical products.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    completed: "October 2025",
    image:
      "https://static.wixstatic.com/media/c31db0_2ce72fa113f642039bc36c08d0f7044c~mv2.png/v1/fill/w_640,h_359,al_c,q_85,enc_auto/c31db0_2ce72fa113f642039bc36c08d0f7044c~mv2.png",
    demo: "https://shiv-medicos.netlify.app/",
    github: "https://github.com/Heena2064",
    reverse: false,
  },
  {
    title: "PERSONAL PORTFOLIO WEBSITE",
    desc:
      "A responsive and modern portfolio showcasing my front-end development skills and projects.",
    tech: ["React.js", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
    completed: "November 2025",
    image:
      "https://static.wixstatic.com/media/c31db0_a0ad285f1dff4c5db1249b83468db304~mv2.png/v1/fill/w_640,h_359,al_c,q_85,enc_auto/c31db0_a0ad285f1dff4c5db1249b83468db304~mv2.png",
    demo: "https://heenaanotra-portfolio.netlify.app/",
    github: "https://github.com/Heena2064",
    reverse: true,
  },
  {
    title: "INTERACTIVE TO-DO LIST APP",
    desc:
      "A simple yet robust web application for managing daily tasks and improving productivity.",
    tech: ["JavaScript", "HTML", "CSS"],
    completed: "September 2025",
    image:
      "https://static.wixstatic.com/media/c31db0_b459f2b0168e4c1ba1605ba87d93f9c7~mv2.png/v1/fill/w_640,h_359,al_c,q_85,enc_auto/c31db0_b459f2b0168e4c1ba1605ba87d93f9c7~mv2.png",
    demo: "https://todo-app.netlify.app/",
    github: "https://github.com/Heena2064",
    reverse: false,
  },
];

const Projects = () => {
  return (
    <>
      {/* PROJECTS SECTION */}
      <section className="projects-page">
        <div className="projects-header">
          <h1>MY PROJECTS</h1>
          <p>
            A collection of web development projects showcasing my skills in
            building functional, responsive applications with modern
            technologies.
          </p>
        </div>

        <div className="projects-list">
          {projectsData.map((project, index) => (
            <div
              className={`project-card ${project.reverse ? "reverse" : ""}`}
              key={index}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content2">
                <h2>{project.title}</h2>
                <p className="project-desc">{project.desc}</p>

                <div className="project-tech">
                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>

                <p className="project-date">
                  Completed: {project.completed}
                </p>

                <div className="project-buttons">
                  <a href="/project-details" className="btn-outline">
                    View Details →
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub 
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COLLABORATION SECTION (LAST PAGE) */}
      <section className="collab-section">
        <h2 className="collab-title">
          INTERESTED IN COLLABORATING?
        </h2>

        <p className="collab-subtitle">
          I'm always open to discussing new projects and opportunities in
          front-end development.
        </p>

        <a href="/contact" className="collab-btn">
          Get In Touch →
        </a>
      </section>
    </> 
  );
};

export default Projects;

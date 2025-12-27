import React from "react";
import "./Skills.css"


const skills = [
  {
    title: "HTML5",
    type: "Language",
    desc: "Strong understanding of semantic HTML5 for structuring web content and ensuring accessibility.",
    level: "Intermediate",
    exp: "1 year",
  },
  {
    title: "CSS3",
    type: "Language",
    desc: "Proficient in styling web pages with CSS3, including responsive design principles and animations.",
    level: "Intermediate",
    exp: "1 year",
  },
  {
    title: "Tailwind CSS",
    type: "Framework",
    desc: "Experienced in using Tailwind CSS for rapid UI development and creating custom designs efficiently.",
    level: "Intermediate",
    exp: "0.5 years",
  },
  {
    title: "JavaScript",
    type: "Language",
    desc: "Solid grasp of core JavaScript concepts, DOM manipulation, and asynchronous programming.",
    level: "Intermediate",
    exp: "1 year",
  },
  {
    title: "React.js",
    type: "Library",
    desc: "Familiar with React.js for building dynamic user interfaces, component-based architecture, and state management.",
    level: "Beginner",
    exp: "0.5 years",
  },
];

const Skills = () => {
  return (
    <section className="skills-page">
      {/* Heading */}
      <div className="skills-header">
        <h1>TECHNICAL EXPERTISE</h1>
        <p>
          A comprehensive overview of my technical skills and proficiencies in
          modern web development technologies.
        </p>
      </div>

      {/* Filters */}
      <div className="skills-filter">
        <button className="active">All</button>
        <button>Language</button>
        <button>Framework</button>
        <button>Library</button>
      </div> 

      {/* Cards */}
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">⬤</div>

            <h3>{skill.title}</h3>
            <span className="skill-type">{skill.type}</span>

            <p className="skill-desc">{skill.desc}</p>

            <div className="skill-footer">
              <span className="level">{skill.level}</span>
              <span className="exp">{skill.exp}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Continuous Learning */}
      <div className="learning-section">
        <div className="learning-text">
          <h2>CONTINUOUS LEARNING</h2>
          <p>
            As a dedicated front-end developer, I believe in continuous
            improvement and staying updated with the latest web technologies
            and best practices.
          </p>
          <p>
            My skill set combines foundational knowledge with practical
            experience, allowing me to build modern, responsive, and
            user-friendly web applications.
          </p>
        </div>

        <div className="competencies-box">
          <h3>CORE COMPETENCIES</h3>
          <ul>
            <li>Responsive Web Design & Mobile-First Development</li>
            <li>Modern JavaScript & ES6+ Features</li>
            <li>React.js Component Architecture</li>
            <li>CSS Frameworks & Utility-First Styling</li>
            <li>Version Control with Git</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;

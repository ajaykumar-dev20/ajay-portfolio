
const frontendSkills = [
  {
    name: "HTML5",
    icon: "🌐",
    description: "Structure and semantic web pages",
  },
  {
    name: "CSS3",
    icon: "🎨",
    description: "Modern styling and responsive layouts",
  },
  {
    name: "JavaScript",
    icon: "⚡",
    description: "Interactive and dynamic web experiences",
  },
  {
    name: "React.js",
    icon: "⚛️",
    description: "Component-based frontend development",
  },
  {
    name: "Bootstrap",
    icon: "🅱️",
    description: "Responsive UI development",
  },
];

const backendSkills = [
  {
    name: "Node.js",
    icon: "🟢",
    description: "JavaScript runtime for backend development",
  },
  {
    name: "Express.js",
    icon: "🚀",
    description: "Backend framework for building APIs",
  },
  {
    name: "MongoDB",
    icon: "🍃",
    description: "NoSQL database management",
  },
  {
    name: "MySQL",
    icon: "🐬",
    description: "Relational database management",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <span className="section-label">MY TECHNICAL EXPERTISE</span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies and tools I use to build modern,
            responsive and user-friendly web applications.
          </p>
        </div>

        {/* Frontend Skills */}
        <div className="skill-category">
          <div className="category-heading">
            <span className="category-icon">💻</span>
            <h3>Frontend Development</h3>
          </div>

          <div className="skills-grid">
            {frontendSkills.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div className="skill-card-top">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h4>{skill.name}</h4>
                <p>{skill.description}</p>

                <div className="skill-card-line"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Skills */}
        <div className="skill-category">
          <div className="category-heading">
            <span className="category-icon">⚙️</span>
            <h3>Backend Development</h3>
          </div>

          <div className="skills-grid">
            {backendSkills.map((skill, index) => (
              <div className="skill-card" key={index}>
                <div className="skill-card-top">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h4>{skill.name}</h4>
                <p>{skill.description}</p>

                <div className="skill-card-line"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-bottom">
          <span>✦</span>
          Always learning, building and improving.
        </div>

      </div>
    </section>
  );
}

export default Skills;

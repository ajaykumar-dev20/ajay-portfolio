
const projects = [
  {
    number: "01",
    title: "Facebook Login Page Clone",
    category: "Frontend Development",
    description:
      "A Facebook-inspired login page created to practice webpage structure, styling and user interface development.",
    technologies: ["HTML5", "CSS3"],
    icon: "f",
    theme: "facebook",
    liveLink: "https://stately-naiad-f2c25f.netlify.app/",
  },
  {
    number: "02",
    title: "Blinkit UI Clone",
    category: "Frontend Development",
    description:
      "A grocery delivery website interface inspired by Blinkit, featuring a clean layout and product-focused design.",
    technologies: ["HTML5", "CSS3"],
    icon: "⚡",
    theme: "blinkit",
    liveLink: "https://funny-valkyrie-37c5d6.netlify.app/",
  },
  {
    number: "03",
    title: "YouTube UI Clone",
    category: "Frontend Development",
    description:
      "A YouTube-inspired interface created to practice website layout, navigation and video content presentation.",
    technologies: ["HTML5", "CSS3"],
    icon: "▶",
    theme: "youtube",
    liveLink: "https://tangerine-kelpie-93975b.netlify.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <div className="projects-heading">
          <span className="section-label">
            MY RECENT WORK
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Here are some projects I have built while learning
            and improving my frontend development skills.
          </p>
        </div>

        {/* Projects Cards */}
        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
            >

              {/* Project Preview */}
              <div className={`project-preview ${project.theme}`}>

                <div className="browser-bar">
                  <div className="browser-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="browser-address">
                    my-project.com
                  </div>
                </div>

                <div className="preview-content">
                  <div className="preview-icon">
                    {project.icon}
                  </div>

                  <h3>{project.title}</h3>

                  <span>{project.category}</span>
                </div>

                <span className="project-index">
                  PROJECT {project.number}
                </span>

              </div>

              {/* Project Information */}
              <div className="project-details">

                <div className="project-title-row">
                  <h3>{project.title}</h3>

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {/* Live Demo */}
                <div className="project-actions">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-btn"
                  >
                    View Live Project
                    <span>↗</span>
                  </a>
                </div>

              </div>

            </article>
          ))}

        </div>

        <div className="projects-bottom">
          <p>
            ✦ More projects and ideas coming soon.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;

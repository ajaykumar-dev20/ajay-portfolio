
function About() {
  const details = [
    {
      icon: "🎓",
      title: "Education",
      value: "B.Tech CS / IT",
      subtitle: "MDU University",
    },
    {
      icon: "💻",
      title: "Development",
      value: "MERN Stack",
      subtitle: "Full Stack Development",
    },
    {
      icon: "🚀",
      title: "Experience",
      value: "Personal Projects",
      subtitle: "Hands-on Learning",
    },
    {
      icon: "📍",
      title: "Location",
      value: "Faridabad",
      subtitle: "Haryana, India",
    },
  ];

  return (
    <section className="about" id="about">

      <div className="about-heading">
        <p className="section-label">GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-subtitle">
          A little introduction about my journey and passion
          for web development.
        </p>
      </div>

      <div className="about-content">

        {/* LEFT SIDE */}

        <div className="about-card">

          <div className="about-card-icon">👨‍💻</div>

          <h3>Who Am I?</h3>

          <p>
            Hello! I'm <strong>Ajay Kumar</strong>, a Computer
            Science and Information Technology student
            pursuing my B.Tech from MDU University.
          </p>

          <p>
            I'm passionate about web development and
            currently learning MERN Stack technologies.
            I enjoy creating responsive websites and
            turning ideas into interactive web experiences.
          </p>

          <p>
            My learning journey includes HTML, CSS,
            JavaScript, React, Bootstrap, Node.js,
            Express.js and MongoDB.
          </p>

          <p>
            My goal is to continuously improve my
            technical skills and build useful,
            user-friendly web applications.
          </p>

          <div className="about-highlight">
            <span>✦</span>
            Always Learning. Always Building.
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="about-details">

          {details.map((item, index) => (
            <div className="detail-box" key={index}>

              <div className="detail-icon">
                {item.icon}
              </div>

              <div>
                <h4>{item.title}</h4>
                <h3>{item.value}</h3>
                <p>{item.subtitle}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default About;

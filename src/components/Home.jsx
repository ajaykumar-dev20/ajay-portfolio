
function Home() {
  return (
    <section className="home" id="home">

      {/* Background Decoration */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      {/* LEFT CONTENT */}
      <div className="home-content">

        <div className="availability">
          <span className="status-dot"></span>
          Open to Opportunities
        </div>

        <p className="welcome">
          HELLO, I'M
        </p>

        <h1>
          Ajay <span>Kumar</span>
        </h1>

        <h2>
          Aspiring <span className="gradient-text">
            Full Stack Developer
          </span>
        </h2>

        <p className="description">
          I'm a Computer Science student and MERN Stack
          Developer in the making. I enjoy building
          responsive, user-friendly web applications
          and continuously improving my development skills.
        </p>

        {/* BUTTONS */}
        <div className="home-buttons">

          <a href="#projects" className="primary-btn">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>

        </div>

        {/* SOCIAL LINKS */}
        <div className="hero-socials">

          <span>Find me on</span>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>

      {/* RIGHT PROFILE VISUAL */}
      <div className="home-image">

        <div className="profile-wrapper">

          <div className="profile-circle">
            <span>AK</span>
          </div>

          <div className="floating-badge badge-top">
            <span>⚛️</span> React Developer
          </div>

          <div className="floating-badge badge-bottom">
            <span>💻</span> MERN Stack Learner
          </div>

          <div className="circle-decoration"></div>

        </div>

      </div>

    </section>
  );
}

export default Home;

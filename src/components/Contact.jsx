
function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have an opportunity or want to discuss a project?
            Feel free to get in touch. I'd be happy to connect.
          </p>
        </div>

        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">
            <h3>Let's Connect</h3>

            <p className="contact-description">
              I'm interested in frontend and full stack
              development opportunities. You can reach me
              through the details below.
            </p>

            <div className="contact-info-list">

              <div className="contact-info-item">
                <div className="contact-icon">✉️</div>

                <div>
                  <span>Email Address</span>
                  <a href="mailto:ajaykumardev729@gmail.com">
                    ajaykumardev729@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">📍</div>

                <div>
                  <span>Location</span>
                  <p>Faridabad, Haryana, India</p>
                </div>
              </div>

            </div>

            <div className="contact-availability">
              <span className="availability-dot"></span>
              Open to Opportunities
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <h3>Send Me a Message</h3>

            <form
              className="contact-form"
              action="https://formsubmit.co/ajaykumardev729@gmail.com"
              method="POST"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="true"
              />

              <div className="form-group">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message <span>↗</span>
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;

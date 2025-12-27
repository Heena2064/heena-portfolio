import React from "react";
import "./Contact.css"

const Contact = () => {
  return (
    <section className="contact-page">
      {/* TOP SECTION */}
      <div className="contact-header">
        <h1>GET IN TOUCH</h1>
        <p>
          I'm currently seeking opportunities in front-end development.
          Whether you have a project in mind or just want to connect,
          I'd love to hear from you.
        </p>
      </div>

      {/* FORM + INFO */}
      <div className="contact-content">
        {/* FORM */}
        <form className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name  " />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="john@example.com" />
            </div>
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input type="text" placeholder="Project Inquiry" />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea placeholder="Tell me about your project or inquiry..." />
          </div>

          <button className="send-btn">Send Message →</button>
        </form>

        {/* SIDE INFO */}
        <div className="contact-side">
          <div className="info-card">
            <h3>CONTACT INFO</h3>
            <p className="para"><strong>Email:</strong> heenaanotra@gmail.com</p>
            <p className="para"><strong>Phone:</strong> +91 9478147696</p>
            <p className="para"><strong>Location:</strong> Available for Remote work or On-site work</p>
          </div>

          <div className="info-card">
            <h3>AVAILABILITY</h3>
            <p>
              I'm actively seeking full-time opportunities in front-end
              development and i am available to start immediately.
            </p>
          </div>

          <div className="info-card">
            <h3>RESPONSE TIME</h3>
            <p>
              I typically respond to inquiries within 2-4 hours.
              Looking forward to connecting with you!
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="contact-bottom">
        <div className="bottom-left">
          <h2>LET'S BUILD SOMETHING TOGETHER</h2>
          <p>
            I'm passionate about creating clean, efficient, and
            user-friendly web applications. Whether you're looking
            for a developer or help with a specific project,
            I'd love to discuss how I can contribute.
          </p>
        </div>

        <div className="bottom-right">
          <h3>WHAT I'M LOOKING FOR</h3>
          <ul>
            <li>Front-end development positions with growth opportunities</li>
            <li>Collaborative teams focused on modern web technologies</li>
            <li>Projects that challenge me to learn and improve</li>
            <li>Companies that value clean code & UX</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;

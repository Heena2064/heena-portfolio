import React from "react";
import "./About.css"

const About = () => {
  return (
    <section className="about">
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <h2>WHO I AM</h2>
          <span className="about-line"></span>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">

          {/* BIG QUOTE */}
          <p className="about-desc">
            “I bridge the gap between design and engineering. My goal is to build
            applications that are not just functional, but intuitive and
            delightful to use.”
          </p>

          {/* FEATURES GRID */}
          <div className="about-features">

            <div className="about-feature">
              <div className="feature-icon"><img src='/code.svg' alt='clean code icon'/></div>
              <h3>CLEAN CODE</h3>
              <p>
                Writing maintainable, scalable, and readable code is my
                priority. I believe that the quality of the code reflects the
                quality of the product.
              </p>
            </div>

            <div className="about-feature">
              <div className="feature-icon" > <img src='/microchip.svg' alt=''/> </div>
              <h3>PERFORMANCE FIRST</h3>
              <p>
                Optimizing for speed and efficiency. I ensure that applications
                load fast and run smoothly across all devices and network
                conditions.
              </p>
            </div>

            <div className="about-feature">
              <div className="feature-icon"><img src='stack.svg' alt=''/></div>
              <h3>MODERN STACK</h3>
              <p>
                Leveraging the power of React, Tailwind CSS, and modern
                JavaScript to build robust component-based architectures.
              </p>
            </div>

            <div className="about-feature">
              <div className="feature-icon"> <img src='globe.svg' alt=''/> </div>
              <h3>ACCESSIBILITY</h3>
              <p>
                The web is for everyone. I strive to create inclusive
                experiences that adhere to WCAG standards and best practices.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;



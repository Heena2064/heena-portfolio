import React from "react";
import "./FinalCTA.css"

const FinalCTA = () => {
  return (
    <section className="final-cta">
      <div className="final-cta-content">
        <h1>
          LET&apos;S BUILD <br /> THE FUTURE
        </h1>

        <p>
          I am currently available for freelance projects
          and full-time opportunities. Let&apos;s discuss how I
          can contribute to your team.
        </p>

        <div className="final-cta-buttons">
          <button className="cta-btn primary">START A PROJECT</button>
          <button className="cta-btn secondary">
            <span className="github-icon"><img src="/github.svg"/></span> GITHUB
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;


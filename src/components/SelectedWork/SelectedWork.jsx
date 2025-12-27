import "./SelectedWork.css"
export default function SelectedWork() {
  return (
    <section className="selected-work">

      {/* HEADER */}
      <div className="work-header">
        <div className="work-title">
          <h2>SELECTED WORK</h2>
          <p>
            A deep dive into my most recent and significant development project.
          </p>
        </div>

        <a href="#" className="view-all">
          View All Projects →
        </a>
      </div>

      {/* PROJECT CARD */}
      <div className="project-card">

        {/* LEFT IMAGE */}
        <div className="project-image">
          <img src="/hero2.png" alt="PharmaConnect project" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="project-content">
          <span className="badge">FEATURED</span>

          <h3>
            ShivMedicos <br /> – Online Pharmacy
          </h3>

          <p className="description">
            A comprehensive e-commerce platform for purchasing pharmaceutical products.
          </p>

          <div className="tech">
            <h5>TECHNOLOGIES</h5>
            <p>React.js · JavaScript · Tailwind CSS · HTML · CSS</p>
          </div>

          <div className="buttons">
            <button className="primary">VIEW CASE STUDY</button>
            <button className="secondary">LIVE DEMO ↗</button>
          </div>
        </div>

      </div>

    </section>
  );
}

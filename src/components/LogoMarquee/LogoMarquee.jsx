import "./LogoMarquee.css"


export default function LogoMarquee() {
  return (
    <div className="marquee">
      <div className="marquee-inner">
        <div className="marquee-content">
          <span>JAVASCRIPT</span>
          <span className="outline">CSS3</span>
          <span>TYPESCRIPT</span>
          <span className="outline">HTML5</span>
          <span>REACT.JS</span>
        </div>

        {/* DUPLICATE */}
        <div className="marquee-content">
          <span>JAVASCRIPT</span>
          <span className="outline">CSS3</span>
          <span>TYPESCRIPT</span>
          <span className="outline">HTML5</span>
          <span>REACT.JS</span>
        </div>
      </div>
    </div>
  );
}

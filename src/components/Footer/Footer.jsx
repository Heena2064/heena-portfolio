import React from "react"
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer"> 
      <div className="footer-container">
        <p className="footer-text">
          © 2025 Heena. All rights reserved.
        </p>

        <div className="footer-icons">
          <a href="https://github.com/Heena2064" target='_blank' >
            <img src='/github.svg' alt='github'/>
          </a>
          <a href="https://www.linkedin.com/in/heena-anotra-5a5917357/" aria-label="LinkedIn">
            <img src='/linkedin.svg'alt='linkedin'/>
          </a>
          <a href="mailto:heenaanotra@gmail.com" aria-label="Email">
           <img src=" mail.svg"/>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;

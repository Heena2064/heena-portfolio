import React from 'react'
import "./Hero.css"


const Hero = () => {
  return (
   <section className='hero'>
     <div className='hero-container'>
      {/* Left Side */}

      <div className='hero-left'>
        <span className='hero-tag'> ——— Portfolio 2025</span>

        <h1 className='hero-title'> DIGITAL <br/>
        CRAFT <br/> 
        <span> & </span> CODE </h1> 

        <p className='hero-desc'>I am Heena. A Front-End Developer building responsive,
            accessible, and performant web experiences with modern
            architecture.  </p>
        
        <a href='#' className='hero-btn'> View Selected Work → </a>   
        </div>

        {/* Right Side */}

        <div className='hero-right'>
          <img src='/hero2.png' alt='Hero preview'/>
           
          <div className='hero-card'>
            <p className='card-label'> LATEST BUILD</p>
            <p className='card-title'> ShivMedicos - Online <br/> Pharmacy 
            </p>
            
          </div>
          
        </div>


     </div>
   </section>
  )
}

export default Hero


import React from 'react'
import './Hero.css'
import profileImg from '../assests/my_photo.jpg'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h4 className="hero-subtitle">Hello, I'm</h4>
            <h1 className="hero-title">
              Swetha <span className="highlight">J</span>
            </h1>
            <h2 className="hero-role">
              Aspiring <span className="highlight">Product Developer</span>
            </h2>
            <p className="hero-description">
              I create impactful digital experiences using coding skills, 
              design thinking, and problem-solving to build features that 
              make a real difference.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn">Get In Touch</a>
              <a href="#projects" className="btn btn-outline">View Projects</a>
            </div>
            <div className="hero-social">
              <a href="https://github.com/swethaj" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/swethaj" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://leetcode.com/u/swethaj" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-code"></i>
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-wrapper">
              <div className="floating-shapes">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
              </div>
              <div className="image-placeholder">
                <img src={profileImg} alt="Swetha J" className="profile-image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
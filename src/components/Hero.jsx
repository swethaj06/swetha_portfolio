import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <div className="image-wrapper">
            <motion.div
              className="image-placeholder"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="image-upload-text">
                <span>Your Photo</span>
                <p>Upload your image here</p>
              </div>
            </motion.div>
            <motion.div
              className="floating-element element-1"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            <motion.div
              className="floating-element element-2"
              animate={{
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </div>
        </motion.div>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="greeting">
            <span className="wave">👋</span> Hello, I'm
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            Swetha J
          </motion.h1>

          <motion.div variants={itemVariants} className="hero-subtitle">
            <span className="typing-text">AI & ML Enthusiast | Full Stack Developer</span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero-description">
            I'm a passionate 3rd-year BTech student specializing in <strong>Artificial Intelligence and Machine Learning</strong> at Kongu Engineering College. 
            With a strong foundation in both AI and full-stack development, I build intelligent, scalable solutions 
            that bridge the gap between cutting-edge technology and real-world applications.
          </motion.p>

          <motion.div variants={itemVariants} className="education-section">
            <h3 className="section-mini-title">🎓 Education</h3>
            <div className="education-item">
              <div className="edu-header">
                <h4>BTech in AI & Machine Learning</h4>
                <span className="edu-year">2022 - 2026</span>
              </div>
              <p className="edu-school">Kongu Engineering College</p>
              <p className="edu-grade">CGPA: <strong>7.57</strong> (Till 4th Semester)</p>
            </div>
            <div className="education-item">
              <div className="edu-header">
                <h4>Higher Secondary (12th)</h4>
                <span className="edu-year">2022</span>
              </div>
              <p className="edu-school">Nivedha Matric Hr Sec School,porayar</p>
              <p className="edu-grade">Percentage: <strong>85.6%</strong></p>
            </div>
            <div className="education-item">
              <div className="edu-header">
                <h4>Secondary (10th)</h4>
                <span className="edu-year">2020</span>
              </div>
              <p className="edu-school">Nivedha Matric Hr Sec School,porayar</p>
              <p className="edu-grade">Percentage: <strong>90%</strong></p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="cta-buttons">
            <motion.button
              className="cta-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(102, 126, 234, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </motion.button>
            <motion.button
              className="cta-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated background elements */}
      <div className="bg-animation">
        <motion.div
          className="circle circle-1"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="circle circle-2"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>
    </section>
  );
};

export default Hero;

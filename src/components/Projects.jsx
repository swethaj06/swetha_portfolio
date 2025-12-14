import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Foran Optical',
      description: 'A comprehensive e-commerce platform for optical products featuring user authentication, product catalog, shopping cart, and payment integration. Built with modern web technologies to provide seamless shopping experience.',
      role: 'Full Stack Developer',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe API', 'Bootstrap'],
      features: [
        'User authentication & authorization',
        'Product search & filtering',
        'Shopping cart & wishlist',
        'Secure payment integration',
        'Order tracking system',
        'Admin dashboard'
      ],
      link: '#',
      icon: '🛍️',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'TB Website',
      description: 'Developed a comprehensive website for college Tuberculosis awareness and management. Features include patient registration, appointment scheduling, health tracking, and educational resources about TB prevention and treatment.',
      role: 'Full Stack Developer',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Node.js', 'SQL'],
      features: [
        'Patient registration system',
        'Appointment scheduling',
        'Health records management',
        'Educational content library',
        'Real-time notifications',
        'Multi-language support'
      ],
      link: '#',
      icon: '🏥',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Showcasing my work in building innovative and impactful solutions
        </p>
      </motion.div>

      <motion.div
        className="projects-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            variants={cardVariants}
            whileHover={{ y: -15, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="project-header">
              <motion.div
                className="project-icon-large"
                style={{ background: project.color }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <span>{project.icon}</span>
              </motion.div>
              <div className="project-title-section">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-role">{project.role}</span>
              </div>
            </div>

            <p className="project-description">{project.description}</p>

            <div className="project-features">
              <h4 className="features-title">Key Features</h4>
              <ul className="features-list">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="feature-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="feature-bullet">▹</span>
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="project-tech">
              <h4 className="tech-title">Technologies Used</h4>
              <div className="tech-stack">
                {project.technologies.map((tech, i) => (
                  <motion.span
                    key={i}
                    className="tech-badge"
                    whileHover={{ scale: 1.1, y: -3 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.a
              href={project.link}
              className="project-link"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Project
              <motion.span
                className="arrow"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                →
              </motion.span>
            </motion.a>

            {/* Card decoration */}
            <motion.div
              className="card-glow"
              style={{ background: project.color }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.05, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Background elements */}
      <div className="projects-bg">
        <motion.div
          className="floating-shape shape-3"
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="floating-shape shape-4"
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
  const experienceData = {
    company: 'QBI Solutions Pvt Ltd',
    role: 'Full Stack Developer',
    duration: '3 Months (Currently Working)',
    description: 'Working as a Full Stack Developer, building scalable web applications and contributing to innovative projects.',
    projects: [
      {
        name: 'Pounded Application',
        description: 'Developed a comprehensive pounded application with modern web technologies, implementing both frontend and backend functionalities.',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        icon: '📱'
      },
      {
        name: 'Loan Based Application',
        description: 'Created a loan management system with features for loan processing, user authentication, and data analytics.',
        technologies: ['React', 'Firebase', 'SQL', 'Bootstrap'],
        icon: '💰'
      }
    ],
    achievements: [
      'Successfully delivered 2 major projects within the internship period',
      'Collaborated with cross-functional teams to implement new features',
      'Gained hands-on experience in full-stack development',
      'Implemented responsive and user-friendly interfaces'
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="experience" className="experience-section">
      <motion.div
        className="experience-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          Professional journey and hands-on industry experience
        </p>
      </motion.div>

      <div className="experience-container">
        <motion.div
          className="experience-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -10 }}
        >
          <div className="experience-main">
            <div className="company-logo">
              <motion.div
                className="logo-circle"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              >
                💼
              </motion.div>
            </div>
            <div className="experience-info">
              <h3 className="company-name">{experienceData.company}</h3>
              <h4 className="role-title">{experienceData.role}</h4>
              <p className="duration">
                <span className="duration-icon">📅</span>
                {experienceData.duration}
              </p>
              <p className="experience-description">{experienceData.description}</p>
            </div>
          </div>

          <motion.div
            className="projects-worked"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h4 className="subsection-title">Projects Worked On</h4>
            <div className="projects-grid">
              {experienceData.projects.map((project, index) => (
                <motion.div
                  key={index}
                  className="project-card-mini"
                  variants={itemVariants}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="project-icon">{project.icon}</div>
                  <h5 className="project-name-mini">{project.name}</h5>
                  <p className="project-desc-mini">{project.description}</p>
                  <div className="tech-tags-mini">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag-mini">{tech}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="achievements"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h4 className="subsection-title">Key Achievements</h4>
            <ul className="achievements-list">
              {experienceData.achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  className="achievement-item"
                >
                  <span className="achievement-icon">✨</span>
                  {achievement}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated background */}
      <div className="experience-bg">
        <motion.div
          className="bg-shape shape-1"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 90, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="bg-shape shape-2"
          animate={{
            y: [0, 30, 0],
            rotate: [0, -90, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>
    </section>
  );
};

export default Experience;

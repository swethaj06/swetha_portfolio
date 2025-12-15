import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPalette, FaServer, FaDatabase, FaTools, FaCogs, FaLayerGroup } from 'react-icons/fa';
import './Skills.css';

// Import local images
import powerbiLogo from '../assests/powerbi.svg';
import tailwindLogo from '../assests/tailwindcss.svg';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <FaCode />,
      skills: [
        { name: 'C', level: 85, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
        { name: 'Java', level: 80, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'Python', level: 90, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' }
      ],
      color: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      bgColor: 'rgba(99, 102, 241, 0.1)'
    },
    {
      title: 'Frontend Development',
      icon: <FaPalette />,
      skills: [
        { name: 'HTML5', level: 95, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS3', level: 90, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'React', level: 90, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'React Native', level: 85, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'JavaScript', level: 88, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'Bootstrap', level: 85, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' }
      ],
      color: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
      bgColor: 'rgba(249, 115, 22, 0.1)'
    },
    {
      title: 'Backend Development',
      icon: <FaServer />,
      skills: [
        { name: 'Node.js', level: 85, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Express.js', level: 80, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
        { name: 'Firebase', level: 80, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' }
      ],
      color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      bgColor: 'rgba(16, 185, 129, 0.1)'
    },
    {
      title: 'Database & Storage',
      icon: <FaDatabase />,
      skills: [
        { name: 'Firebase', level: 80, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
        { name: 'MySQL', level: 75, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { name: 'MongoDB', level: 70, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' }
      ],
      color: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
      bgColor: 'rgba(236, 72, 153, 0.1)'
    },
    {
      title: 'Dev Tools & Platforms',
      icon: <FaTools />,
      skills: [
        { name: 'VS Code', level: 90, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'Git', level: 88, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', level: 90, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'Power BI', level: 80, logo: powerbiLogo } // Fixed: Using imported variable
      ],
      color: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
      bgColor: 'rgba(6, 182, 212, 0.1)'
    },
    {
      title: 'Frameworks & Libraries',
      icon: <FaLayerGroup />,
      skills: [
        { name: 'Next.js', level: 75, logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        { name: 'Tailwind CSS', level: 85, logo: tailwindLogo } // Fixed: Using imported variable
      ],
      color: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      bgColor: 'rgba(245, 158, 11, 0.1)'
    }
  ];

  // ... rest of the component remains the same ...
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="skills-section">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="header-content">
          <h6 className="section-subtitle">TECHNICAL EXPERTISE</h6>
          <h1 className="section-title">Skills & Technologies</h1>
          <p className="header-description">
            A comprehensive overview of my technical capabilities across various domains. 
            From programming languages to development tools, here's what I bring to the table.
          </p>
        </div>
      </motion.div>

      {/* Tech Stack Overview */}
      <motion.div
        className="tech-stack-overview"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="overview-grid">
          <div className="overview-card">
            <div className="overview-icon">
              <FaCogs />
            </div>
            <div className="overview-content">
              <h3>6+</h3>
              <p>Technical Domains</p>
            </div>
          </div>
          <div className="overview-card">
            <div className="overview-icon">
              <FaCode />
            </div>
            <div className="overview-content">
              <h3>20+</h3>
              <p>Technologies</p>
            </div>
          </div>
          <div className="overview-card">
            <div className="overview-icon">
              <FaServer />
            </div>
            <div className="overview-content">
              <h3>Full Stack</h3>
              <p>Development</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Skills Grid */}
      <motion.div
        className="skills-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            className="skill-category"
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="category-header">
              <div className="category-icon-wrapper" style={{ background: category.bgColor }}>
                <div className="category-icon" style={{ color: category.color.split(' ')[2] }}>
                  {category.icon}
                </div>
              </div>
              <div className="category-title-wrapper">
                <h3 className="category-title">{category.title}</h3>
                <div className="category-indicator" style={{ background: category.color }}></div>
              </div>
            </div>
            
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skillIndex}
                  className="skill-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: skillIndex * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="skill-info">
                    <div className="skill-name-wrapper">
                      <div className="skill-logo">
                        <img src={skill.logo} alt={skill.name} />
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <div className="skill-metrics">
                      <span className="skill-percentage">{skill.level}%</span>
                      <div className="skill-level-indicator">
                        <div className="skill-level-dot" style={{ 
                          backgroundColor: skill.level >= 80 ? '#10b981' : 
                                         skill.level >= 60 ? '#f59e0b' : '#ef4444' 
                        }}></div>
                        <span className="skill-level-text">
                          {skill.level >= 80 ? 'Expert' : 
                           skill.level >= 60 ? 'Proficient' : 'Intermediate'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="skill-progress-container">
                    <div className="skill-bar-container">
                      <motion.div
                        className="skill-bar"
                        style={{ background: category.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 1.5, 
                          delay: skillIndex * 0.1 + 0.3,
                          ease: [0.43, 0.13, 0.23, 0.96]
                        }}
                      />
                    </div>
                    <div className="skill-progress-labels">
                      <span className="progress-label">Beginner</span>
                      <span className="progress-label">Intermediate</span>
                      <span className="progress-label">Expert</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="category-footer">
              <div className="average-proficiency">
                <span className="average-label">Average Proficiency</span>
                <span className="average-value">
                  {Math.round(category.skills.reduce((acc, skill) => acc + skill.level, 0) / category.skills.length)}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Soft Skills Section */}
      <motion.div
        className="soft-skills-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="soft-skills-header">
          <h2>Complementary Skills</h2>
          <p>Technical expertise combined with soft skills for comprehensive project delivery</p>
        </div>
        
        <div className="soft-skills-grid">
          <div className="soft-skill-category">
            <h3>Professional Skills</h3>
            <ul>
              <li>Communication & Collaboration</li>
              <li>Project Management</li>
              <li>Problem Solving & Critical Thinking</li>
              <li>Time Management & Organization</li>
            </ul>
          </div>
          
          <div className="soft-skill-category">
            <h3>Leadership & Teamwork</h3>
            <ul>
              <li>NCC Air Wing Cadet, KEC (2023-2026)</li>
              <li>Executive Member of Red Ribbon Club(2023-2025)</li>
            </ul>
          </div>
          
          <div className="soft-skill-category">
            <h3>Achievements</h3>
            <ul>
              <li>2nd Prize - KEC AI Department Ideathon-2025</li>
              <li>1st Prize - Visionary Vibes Web Designing-2025</li>
              <li>1st prize - Smart India Hackathon(Inside college)-2025</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Background Decorations */}
      <div className="skills-bg-decoration">
        <div className="bg-grid"></div>
        <motion.div
          className="decoration-circle dec-1"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="decoration-circle dec-2"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>
    </section>
  );
};

export default Skills;
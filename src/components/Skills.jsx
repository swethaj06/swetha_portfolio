import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: [
        { name: 'C', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'Python', level: 90 }
      ],
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'HTML', level: 95 },
        { name: 'CSS', level: 90 },
        { name: 'React', level: 90 },
        { name: 'React Native', level: 85 },
        { name: 'JavaScript', level: 88 },
        { name: 'Bootstrap', level: 85 }
      ],
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Firebase', level: 80 }
      ],
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Database',
      icon: '🗄️',
      skills: [
        { name: 'Firebase', level: 80 },
        { name: 'MySQL', level: 75 }
      ],
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Tools',
      icon: '🛠️',
      skills: [
        { name: 'VS Code', level: 90 },
        { name: 'Git', level: 88 },
        { name: 'GitHub', level: 90 },
        { name: 'Power BI', level: 80 }
      ],
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }
  ];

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
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Programming, Frontend, Backend, Database, Tools
        </p>
      </motion.div>
      {/* Soft Skills, Leadership, Achievements */}
      <div className="skills-header" style={{marginTop: '3rem'}}>
        <h2 className="section-title">Soft Skills</h2>
        <ul style={{color:'#e0e0e0', fontSize:'1.1rem', marginBottom:'2rem'}}>
          <li>Communication</li>
          <li>Leadership and Teamwork</li>
        </ul>
        <h2 className="section-title">Leadership</h2>
        <ul style={{color:'#e0e0e0', fontSize:'1.1rem', marginBottom:'2rem'}}>
          <li>NCC Air Wing Cadet, KEC (2023-2026)</li>
          <li>Executive Member of I-BIzan Club</li>
        </ul>
        <h2 className="section-title">Achievements</h2>
        <ul style={{color:'#e0e0e0', fontSize:'1.1rem'}}>
          <li>2nd prize in KEC - AI department Ideathon</li>
          <li>1st Prize in Visionary Vibes - Web Designing</li>
        </ul>
      </div>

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
            whileHover={{ y: -10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="category-header">
              <span className="category-icon">{category.icon}</span>
              <h3 className="category-title">{category.title}</h3>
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
                >
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-container">
                    <motion.div
                      className="skill-bar"
                      style={{ background: category.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: skillIndex * 0.1, ease: 'easeOut' }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative background elements */}
      <div className="skills-bg-decoration">
        <motion.div
          className="decoration-circle dec-1"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
        <motion.div
          className="decoration-circle dec-2"
          animate={{
            scale: [1, 1.3, 1],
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

export default Skills;

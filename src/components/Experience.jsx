import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "Full Stack Developer Trainee (Intern)",
      company: "CubeAI Solution Private Limited",
      period: "2025 Sep - present",
      description: "Worked as a full stack developer trainee, contributing to two real-world projects during my internship.",
      achievements: [
        "Developed a Poultry Project mobile application",
        "Built the CBEloan website for loan management",
        "Gained hands-on experience in both frontend and backend development"
      ]
    },
    {
      type: "work",
      title: "Frontend Developer",
      company: "Freelance Projects",
      period: "2023 - Present",
      description: "Working on various freelance projects including e-commerce applications and mobile apps using modern web technologies.",
      achievements: [
        "Built responsive web applications using React",
        "Implemented mobile-first design principles",
        "Collaborated with backend developers"
      ]
    },
    {
      type: "education",
      title: "AI & ML Student",
      company: "Kongu Engineering College",
      period: "2023 - 2027",
      description: "Pursuing B.Tech in Artificial Intelligence and Machine Learning with focus on practical applications.",
      achievements: [
        "Maintaining CGPA: 7.57",
        "Participating in ideathons and competitions",
        "Learning full-stack development alongside AI/ML"
      ]
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-marker">
                <div className="marker-icon">
                  <i className={exp.type === "work" ? "fas fa-briefcase" : "fas fa-graduation-cap"}></i>
                </div>
                <div className="marker-line"></div>
              </div>
              <div className="experience-content">
                <div className="experience-header">
                  <h3 className="experience-title">{exp.title}</h3>
                  <span className="experience-period">{exp.period}</span>
                </div>
                <div className="experience-company">{exp.company}</div>
                <p className="experience-description">{exp.description}</p>
                <ul className="experience-achievements">
                  {exp.achievements.map((achievement, aIndex) => (
                    <li key={aIndex}>
                      <i className="fas fa-check-circle"></i>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
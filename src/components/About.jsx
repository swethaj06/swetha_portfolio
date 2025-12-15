import React from 'react'
import './About.css'

const About = () => {
  const education = [
    {
      year: "2023 – 2027",
      institution: "Kongu Engineering College",
      degree: "B.Tech Artificial Intelligence and Machine Learning",
      details: "CGPA: 7.57 (till 4th Sem)"
    },
    {
      year: "2022 – 2023",
      institution: "Nivedha Matric Hr.Sec.School",
      degree: "12th Standard",
      details: "Percentage: 85.6%"
    },
    {
      year: "2019 – 2020",
      institution: "Nivedha Matric Hr.Sec.School",
      degree: "10th Standard",
      details: "Percentage: 90.0%"
    }
  ]

  const interests = [
    "Full-Stack Development",
    "Mobile App Development", 
    "Frontend Development",
    "UI/UX Design",
    "Problem Solving"
  ]

  const achievements = [
    "2nd Prize in KEC – AI Department Ideathon",
    "First Prize in Visionary Vibes – Web Designing",
    "NCC Air Wing Cadet, KEC (2023–2026)",
    "Executive Member of Red Ribbon Club"
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-description">
              I'm an aspiring product developer passionate about creating features 
              that actually make a difference. My goal is to combine coding skills, 
              design thinking, and problem-solving abilities to build impactful 
              digital solutions while continuously learning and growing in a 
              hands-on product environment.
            </p>
            
            <div className="about-details">
              <div className="detail-card">
                <h3>Education</h3>
                <div className="timeline">
                  {education.map((edu, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-year">{edu.year}</div>
                      <div className="timeline-content">
                        <h4>{edu.institution}</h4>
                        <p>{edu.degree}</p>
                        <span className="timeline-details">{edu.details}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-card">
                <h3>Achievements & Leadership</h3>
                <ul className="achievements-list">
                  {achievements.map((achievement, index) => (
                    <li key={index}>
                      <i className="fas fa-trophy"></i>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="about-sidebar">
            <div className="interest-card">
              <h3>Areas of Interest</h3>
              <div className="interests">
                {interests.map((interest, index) => (
                  <span key={index} className="interest-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="soft-skills-card">
              <h3>Soft Skills</h3>
              <div className="soft-skills">
                <div className="skill-item">
                  <div className="skill-name">Communication</div>
                  <div className="skill-bar">
                    <div className="skill-level" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-name">Leadership</div>
                  <div className="skill-bar">
                    <div className="skill-level" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div className="skill-item">
                  <div className="skill-name">Teamwork</div>
                  <div className="skill-bar">
                    <div className="skill-level" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
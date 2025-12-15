import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: "Cyber Attack Prediction",
      role: "Machine Learning Developer",
      description: "A machine learning project focused on predicting cyber attacks using various classification algorithms and real-world network traffic datasets. The model helps in early detection and prevention of potential cyber threats.",
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Jupyter Notebook"],
    },
    {
      title: "Plant Disease Detection",
      role: "Deep Learning Developer",
      description: "A deep learning project for identifying plant diseases from leaf images using convolutional neural networks (CNNs). The system assists farmers in early diagnosis and management of plant health.",
      tech: ["Python", "TensorFlow", "Keras", "OpenCV", "Jupyter Notebook"],
    },
    {
      title: "Poultry Project – Mobile Application",
      role: "Full Stack Developer (Intern)",
      description: "Developed during my internship at CubeAI Solution Private Limited, this mobile app helps poultry farm owners manage their operations, track inventory, and monitor livestock health efficiently.",
      tech: ["React Native", "Node.js", "Express.js", "MongoDB"],
    },
    {
      title: "CBEloan – Loan Website",
      role: "Full Stack Developer (Intern)",
      description: "A real-world web application for loan management, built during my internship at CubeAI Solution Private Limited. The platform allows users to apply for loans, track status, and manage repayments.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      link: "https://cbeloans.com/",
    },
    {
      title: "Cashman – Mobile Application",
      role: "Frontend Developer",
      description: "Mobile application built to enable each and every individual to manage their income and expenditure in day to day life and teach to invest them in correct platform to enjoy their profit in future.",
      tech: ["HTML", "CSS", "JavaScript", "React-Native", "Node.js", "Firebase"]
    },
    {
      title: "KEC-AICTE-IDEA LAB Website",
      role: "Full Stack Developer",
      description: "A dynamic website built for college AICTE-IDEA LAB that is used to maintain all the things in an organized manner. It contains separate login for Admin section to enter data manually.",
      tech: ["HTML", "CSS", "JavaScript", "React-Vite", "Node.js", "Firebase"],
      link: "https://kecidealab.kongu.edu/"
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-role">{project.role}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-footer">
                {project.link && (
                  <a 
                    href={project.link} 
                    className="project-link"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i>
                    View Project
                  </a>
                )}
                <div className="project-icon">
                  <i className="fas fa-code"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Swetha J. All rights reserved.</p>
          <p>Built with React + Vite</p>
        </div>
      </footer>
    </div>
  )
}

export default App
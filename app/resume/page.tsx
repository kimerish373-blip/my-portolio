import Navigation from '../components/navbar'
import Footer from '../components/footer'

export default function ResumePage() {
  return (
    <>
      <Navigation />
      <section className="page-section"
        style={{ paddingTop: '120px' }}
      >
        <h1>Resume / CV</h1>
    
      <div className="resume">
        <div className="resume-header">
          <h2>KIM ERISH C. MEDALLADA</h2>
          <p>kimerish373@gmail.com · +63 991 415 3605 · San Pablo City, PH</p>
        </div>

        <div className="resume-section">
          <h3>Objective</h3>
          <p>
            Motivated IT student seeking opportunities to apply my skills in web
            development and software engineering in a professional setting.
          </p>
        </div>

        <div className="resume-section">
          <h3>Education</h3>
          <p><strong>BS Information Technology</strong> — PAMANTASAN NG LUNGSOD NG SAN PABLO, 2024–Present</p>
          <p><strong>ABM Senior High</strong> — Felix Amante Senior High School, 2022–2024</p>
        </div>

        <div className="resume-section">
          <h3>Technical Skills</h3>
          <p>HTML, CSS, JavaScript, React, Next.js, Node.js, MySQL, Git</p>
        </div>

        <div className="resume-section">
          <h3>Projects</h3>
          <p><strong>Portfolio Website</strong> — Built with Next.js and TypeScript</p>
          <p><strong>Todo App</strong> — React-based task manager</p>
        </div>

        <div className="resume-section">
          <h3>Awards</h3>
          <p>Dean's Lister · Best Capstone Project · Programming Contest 1st Place</p>
        </div>

        <a href="/resume.pdf" className="btn-primary" download>
          ⬇ Download PDF
        </a>
      </div>
    </section>
      <Footer />
    </>
  )
}
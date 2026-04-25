import React from 'react'
import './App.css'

function App() {
  return (
    <>
      <header>
        <h1>Anita Poonam</h1>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section id="about">
          <h2>About Me</h2>
          <p>Welcome to my personal website. I am Anita Poonam. This space will feature my portfolio, projects, and thoughts.</p>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <p>Coming soon...</p>
        </section>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Anita Poonam. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App

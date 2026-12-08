import React from "react";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Sanjai</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <p className="small-title">HELLO, I'M</p>
        <h1>Sanjai</h1>
        <h2>Computer Science Student</h2>
        <p>I am interested in Artificial Intelligence, Machine Learning and Full Stack Development.</p>
        <a className="button" href="#projects">View My Projects</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student focusing on AI and Machine Learning.
          I enjoy learning new technologies and building practical projects.
          I am continuously improving my programming and problem-solving skills.
        </p>
      </section>

      <section id="skills" className="section alternate">
        <h2>My Skills</h2>
        <div className="skill-list">
          <span>Python</span><span>Java</span><span>C++</span>
          <span>JavaScript</span><span>React</span><span>HTML</span>
          <span>CSS</span><span>Node.js</span><span>MongoDB</span>
          <span>Machine Learning</span><span>Git & GitHub</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="project-list">
          <article className="project">
            <h3>Live Chat Sentiment Monitoring System</h3>
            <p>A Python and Flask application that analyses chat messages and identifies emotions.</p>
            <p className="tech">Python · Flask · Machine Learning</p>
          </article>
          <article className="project">
            <h3>Candidate Ranker</h3>
            <p>An AI-based project that explores semantic search and candidate ranking.</p>
            <p className="tech">Python · Embeddings · Semantic Search</p>
            <a href="https://github.com/ShyamAlancode/Candidate-ranker" target="_blank" rel="noreferrer">GitHub Repository</a>
          </article>
          <article className="project">
            <h3>Student Management API</h3>
            <p>A REST API to create, view, update and delete student records.</p>
            <p className="tech">Node.js · Express · MongoDB</p>
          </article>
        </div>
      </section>

      <section id="contact" className="section alternate">
        <h2>Contact Me</h2>
        <p>Interested in collaborating or discussing a project?</p>
        <p>Email: <a href="mailto:your-email@example.com">your-email@example.com</a></p>
        <p>GitHub: <a href="https://github.com/ShyamAlancode" target="_blank" rel="noreferrer">github.com/ShyamAlancode</a></p>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Sanjai. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;

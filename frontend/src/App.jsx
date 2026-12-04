import { useEffect, useState } from 'react';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [opened, setOpened] = useState(1);

  useEffect(() => {
    fetch('/api/projects')
      .then(response => {
        if (!response.ok) throw new Error('Could not load projects');
        return response.json();
      })
      .then(data => {
        setProjects(data);
        if (data.length) setOpened(data[0].id);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="wrap">
      <nav>
        <a className="brand" href="#top">Nandini Bhoyar</a>
        <div><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
      </nav>

      <header id="top" className="hero">
        <p className="eyebrow">JAVA FULL STACK DEVELOPER </p>
        <h1>Nandini Bhoyar</h1>
        <p className="lede">Computer Science graduate (B.Tech) who builds web applications with Java, Spring Boot, React, and MySQL. I enjoy turning ideas into working,
           easy-to-use products, and I'm looking for an opportunity to grow as a full-stack developer.</p>
        <a className="btn" href="#projects">See my projects</a>
      </header>

      <section id="about">
        <h2>About</h2>
        <p>I'm a B.Tech Computer Science graduate and full-stack developer who likes turning ideas into simple, working products.
           I build interfaces with React and handle the back end with Java, Spring Boot, and MySQL. Most of my learning has come 
           from building real projects, including Todo-App, it Manages our daily tasks efficiently.
           I'm looking for an opportunity to apply these skills in a development team.</p>
        <ul className="skills">
          {['HTML & CSS', 'Java', 'React', 'MySQL', 'Git'].map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        {loading && <p className="muted">Loading projects...</p>}
        {error && <p className="muted">Projects could not be loaded. Make sure the Node server is running.</p>}
        {!loading && !error && projects.length === 0 && <p className="muted">No projects added yet.</p>}
        <div className="project-list">
          {projects.map(project => (
            <article className={`project ${opened === project.id ? 'open' : ''}`} key={project.id}>
              <button className="project-heading" onClick={() => setOpened(opened === project.id ? null : project.id)}>
                <strong>{project.title}</strong><span>{project.tech_stack}</span>
              </button>
              {opened === project.id && <div className="project-body">
                <p>{project.description}</p>
                {project.live_url && <a href={project.live_url} target="_blank" rel="noreferrer">Live site</a>}
                {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer">Source code</a>}
              </div>}
            </article>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h2>Contact</h2>
        <p>Have a role or project in mind?</p>
        <a className="btn" href="nandinibhoyar646@gamil.com">Email me</a>
        <p className="social"><a href="https://github.com/nandinibhoyar646-svg">GitHub</a> · <a href="www.linkedin.com/in/nandini-bhoyar-5a6bb5337Vanity URL name">LinkedIn</a></p>
      </footer>
    </div>
  );
}

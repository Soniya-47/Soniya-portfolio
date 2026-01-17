import "../styles/projects.css";

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">
        A selection of projects demonstrating my practical skills and problem-solving ability.
      </p>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Smart Expense Tracker</h3>
          <p>
            A desktop application to manage daily expenses with category-wise tracking,
            monthly summaries, and data visualization.
          </p>
          <ul>
            <li>Python, Tkinter, SQLite, Matplotlib</li>
            <li>CRUD operations and local database integration</li>
            <li>Graphical analysis of spending patterns</li>
          </ul>
          <div className="project-links">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">Demo</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Personal Portfolio Website</h3>
          <p>
            A modern, responsive portfolio website to showcase projects, skills,
            and professional profile.
          </p>
          <ul>
            <li>React.js, Vite, CSS</li>
            <li>Component-based architecture</li>
            <li>Responsive and clean UI design</li>
          </ul>
          <div className="project-links">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">Live Site</a>
          </div>
        </div>

        

      </div>
    </section>
  );
}

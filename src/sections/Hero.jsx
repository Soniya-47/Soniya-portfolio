import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-intro">Hello, I’m</p>
        <h1 className="hero-name">Soniya</h1>

        <h2 className="hero-role">
          BCA Student | Aspiring Software Developer
        </h2>

        <p className="hero-text">
          I am a motivated BCA student with a strong interest in software
          development. I enjoy building practical projects using Python,
          Java, and web technologies, and I am continuously improving my
          problem-solving and development skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href="#contact" className="btn secondary">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

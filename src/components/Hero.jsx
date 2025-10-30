import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <h1>Gurajala Sai Kiran</h1>
      <h3>AWS Certified Cloud Practitioner | Full-Stack Developer</h3>
      <p>Building scalable cloud and AI-driven solutions.</p>
      <a href="/resume.pdf" className="btn" target="_blank" rel="noopener noreferrer">
        Download Resume
      </a>
    </section>
  );
};

export default Hero;

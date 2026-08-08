function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-small">RENEWABLE ENERGY SOLUTIONS</p>

        <h1>
          Powering a <span>Greener Tomorrow</span>
        </h1>

        <p className="hero-description">
          Premium solar energy solutions for homes, businesses,
          industries and agriculture.
        </p>

        <div className="hero-buttons">
          <a href="#contact" className="hero-primary">
            Get Started →
          </a>

          <a href="#services" className="hero-secondary">
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

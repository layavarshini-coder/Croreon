function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80"
            alt="Solar panels"
          />
        </div>

        <div className="about-content">
          <p className="section-small">ABOUT CROREON</p>

          <h2>Building a Cleaner and Sustainable Future</h2>

          <p>
            CROREON is a renewable energy company providing
            premium solar solutions for homes, businesses,
            industries and agricultural applications.
          </p>

          <p>
            Our goal is to make clean energy reliable,
            affordable and accessible while helping our
            customers reduce electricity costs and their
            environmental impact.
          </p>

          <div className="about-points">
            <div>
              <strong>01</strong>
              <span>Reliable Solar Solutions</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Energy Efficient Technology</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Long-Term Support</span>
            </div>
          </div>

          <a href="#contact" className="about-btn">
            Talk to Us
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
function Services() {
  const services = [
    {
      icon: "🏠",
      title: "Residential Solar",
      description:
        "Efficient solar systems for homes that help reduce electricity bills and provide clean energy.",
    },
    {
      icon: "🏢",
      title: "Commercial Solar",
      description:
        "Reliable solar solutions for offices, industries, factories and commercial buildings.",
    },
    {
      icon: "🌾",
      title: "Agricultural Solar",
      description:
        "Solar-powered solutions for farms, irrigation and agricultural applications.",
    },
    {
      icon: "🔧",
      title: "Installation & Maintenance",
      description:
        "Professional installation, maintenance and technical support for your solar system.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-header">
        <p className="section-small">OUR SERVICES</p>

        <h2>Complete Solar Energy Solutions</h2>

        <p>
          From installation to long-term maintenance, CROREON provides
          dependable renewable energy solutions for every need.
        </p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact">Learn More →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
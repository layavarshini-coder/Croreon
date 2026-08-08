function Products() {
  const products = [
    {
      image:
        "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=80",
      title: "Rooftop Solar Panels",
      description:
        "High-efficiency solar panels designed for residential rooftops.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
      title: "Commercial Solar Systems",
      description:
        "Powerful solar systems designed for offices, factories and businesses.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      title: "Solar Energy Solutions",
      description:
        "Complete renewable energy solutions for sustainable power generation.",
    },
  ];

  return (
    <section className="products" id="products">
      <div className="products-header">
        <p className="section-small">OUR PRODUCTS</p>

        <h2>Solar Solutions Built for You</h2>

        <p>
          Explore CROREON's range of reliable and efficient solar
          energy solutions.
        </p>
      </div>

      <div className="products-container">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>

            <div className="product-content">
              <h3>{product.title}</h3>

              <p>{product.description}</p>

              <a href="#contact">Enquire Now →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
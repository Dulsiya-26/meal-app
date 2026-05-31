function About() {
  return (
    <div className="about-container">

      <div className="about-hero">

        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061"
          alt="food"
          className="about-image"
        />

        <div className="about-content">
          <h1>🍽 Meal Explorer</h1>
          <p>Discover • Search • Cook</p>

          <div className="about-tags">
            <span>🌍 Global Meals</span>
            <span>🔍 Smart Search</span>
            <span>📖 Recipes</span>
            <span>⚡ Fast UI</span>
          </div>
        </div>

      </div>

      <div className="about-cards">

        <div className="about-card">
          <h2>🔍</h2>
          <h3>Search</h3>
          <p>Find meals by Letter, Category & Area.</p>
        </div>

        <div className="about-card">
          <h2>🍴</h2>
          <h3>Explore</h3>
          <p>Browse cuisines from around the world.</p>
        </div>

        <div className="about-card">
          <h2>📖</h2>
          <h3>Cook</h3>
          <p>View complete meal instructions.</p>
        </div>

      </div>

    </div>
  );
}

export default About;
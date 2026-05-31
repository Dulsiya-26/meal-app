import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">

      <div className="hero-section">

        <div className="hero-text">

          <h1>🍽 Discover Amazing Meals</h1>

          <p>
            Search delicious foods from around the world
          </p>

          <div className="hero-buttons">

            <Link to="/meals">
              <button className="explore-btn">
                Explore Meals
              </button>
            </Link>

            <Link to="/about">
              <button className="about-btn">
                Learn More
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="food"
          />
        </div>

      </div>

    </div>
  );
}

export default Home;
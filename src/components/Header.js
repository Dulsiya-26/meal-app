import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Footer from "./Footer";
import Home from "./Home";
import Meals from "./Meals";
import About from "./About";
import MealDetails from "./MealDetails";

function Header() {
  return (
    <BrowserRouter>

      <div className="navbar">
        <Link to="/">Home</Link>
        <Link to="/meals">Meals</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="overlay">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/about" element={<About />} />
          <Route path="/meal/:id" element={<MealDetails />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default Header;
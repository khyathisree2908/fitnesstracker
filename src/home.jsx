import { Link } from "react-router-dom";
import { useState } from "react";
import "./home.css";

const Home = () => {
  const [selectedTab, setSelectedTab] = useState("home");

  return (
    <div className="home-page">
      <div className="navbar">
        <button onClick={() => setSelectedTab("Activities")}>Activities</button>
        <button onClick={() => setSelectedTab("Diet")}>Diet</button>
        <button onClick={() => setSelectedTab("Reviews")}>Reviews</button>
        <button onClick={() => setSelectedTab("Contact")}>Contact</button>
      </div>

      <div className="home-container">
        {selectedTab === "home" && <h1>FitTrack</h1>}
        {selectedTab === "Activities" && (
          <div>
            <h2>Activities</h2>
            <p>Heart Rate, Steps per day, Exercises.</p>
          </div>
        )}
        {selectedTab === "Diet" && (
          <div>
            <h2>Our Diet plans</h2>
            <p>Vegetarian, Non Vegetarian, Vegan.</p>
          </div>
        )}
        {selectedTab === "Reviews" && (
          <div>
            <h2>Customer Reviews</h2>
            <p>Rate Us!!⭐</p>
          </div>
        )}
        {selectedTab === "Contact" && (
          <div>
            <h2>Contact Us</h2>
            <p>Email: support@fittrack.com | Phone: +123 456 7890</p>
          </div>
        )}
      </div>

      <div className="buttons">
        <Link to="/login" className="btn">
          Login
        </Link>
        <Link to="/register" className="btn">
          Register
        </Link>
      </div>
    </div>
  );
};

export default Home;

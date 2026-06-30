import "../style/Hero.css";
import Navbar from "../components/Navbar";

function Hero() {
  return (
    <section className="hero">
      <Navbar />
      <div className="hero-content">
        <h1 className="hero-title">Unlimited movies, TV, shows and more</h1>

        <h3 className="hero-price">Starts at ₹149. Cancel at any time.</h3>

        <p className="hero-text">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="hero-form">
          <input
            type="email"
            id="emailInput"
            name="email"
            placeholder="Email address"
            className="hero-input"
          />

          <button className="hero-btn">Get Started</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;

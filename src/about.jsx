import { Link } from "react-router-dom";
import NavBar from "./navbar.jsx";

export default function About() {
  const isDarkTheme = window.localStorage.getItem("colorTheme") === "dark";

  return (
    <main
      className={`weather-app about-page ${isDarkTheme ? "color-theme-dark" : "color-theme-light"}`}
    >
      <div className="weather-layout">
        <NavBar />
        <header className="about-card" aria-labelledby="about-title">
          <p className="section-label">About Atmos</p>
          <h1 id="about-title">A clearer view of the weather.</h1>
          <p className="about-description">
            Atmos brings current conditions for selected cities into one
            straightforward, easy-to-read dashboard, so you can check the
            details that matter without the clutter.
          </p>
          <Link className="about-cta" to="/">
            Explore the weather
          </Link>
        </header>

        <section className="about-features" aria-labelledby="about-features-title">
          <div className="about-section-heading">
            <p className="section-label">Simple by design</p>
            <h2 id="about-features-title">Your forecast, at a glance.</h2>
          </div>
          <div className="about-feature-grid">
            <article className="about-feature">
              <span className="about-feature-number" aria-hidden="true">01</span>
              <h3>Choose a city</h3>
              <p>
                Check current conditions for Kathmandu, Pokhara, Butwal,
                Biratnagar, or Bhaktapur.
              </p>
            </article>
            <article className="about-feature">
              <span className="about-feature-number" aria-hidden="true">02</span>
              <h3>See the details</h3>
              <p>
                Get temperature, feels-like temperature, humidity, wind,
                pressure, and visibility together.
              </p>
            </article>
            <article className="about-feature">
              <span className="about-feature-number" aria-hidden="true">03</span>
              <h3>Make it yours</h3>
              <p>
                Switch between Celsius and Fahrenheit or choose a light or
                dark theme. Your choices are saved in this browser.
              </p>
            </article>
          </div>
          <p className="about-attribution">
            Current weather conditions are provided by OpenWeatherMap.
          </p>
        </section>
      </div>
    </main>
  );
}
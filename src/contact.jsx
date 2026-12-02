import NavBar from "./navbar.jsx";
import "./App.css";

const CONTACT_EMAIL = "contact@example.com";

export default function Contact() {
  const isDarkTheme = window.localStorage.getItem("colorTheme") === "dark";

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const message = String(formData.get("message"));
    const subject = encodeURIComponent(`Atmos contact message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom: ${name}\nReply to: ${email}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main
      className={`weather-app about-page ${isDarkTheme ? "color-theme-dark" : "color-theme-light"}`}
    >
      <div className="weather-layout">
        <NavBar />
        <section className="contact-card" aria-labelledby="contact-title">
          <div className="contact-intro">
            <p className="section-label">Get in touch</p>
            <h1 id="contact-title">We’d love to hear from you.</h1>
            <p className="about-description">
              Have a question or suggestion about Atmos? Write us a message and
              your email app will open with it ready to send.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required />

            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="5" required />

            <button type="submit" className="about-cta">
              Prepare email
            </button>
            <p className="contact-note">
              The recipient is a placeholder: <code>{CONTACT_EMAIL}</code>.
              Replace it with a real address before publishing.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

import { heroBackground, heroGallery } from '../data/siteData';

function Hero() {
  return (
    <section
      className="hero"
      id="hero"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(15,23,42,0.4), rgba(15,23,42,0.82)), url('${heroBackground}')`,
      }}
    >
      <div className="hero-content">
        <span className="eyebrow">Luxury Wellness Spa</span>
        <h1>
          <span className="title-top">THE</span>
          <span className="title-bottom">MIST</span>
        </h1>
        <p>
          A premium sanctuary in Lower Parel offering therapeutic massages, tranquil suites, and rejuvenating rituals for modern living.
        </p>
        <div className="hero-actions">
          <a className="button primary" href="tel:+911234567890">
            Call Us
          </a>
          <a className="button secondary" href="https://wa.me/911234567890" target="_blank" rel="noreferrer noopener">
            WhatsApp
          </a>
        </div>
        <div className="hero-gallery">
          {heroGallery.map((imageUrl, index) => (
            <img
              key={index}
              className="hero-thumb"
              src={imageUrl}
              alt={`Spa preview ${index + 1}`}
            />
          ))}
        </div>
      </div>
      <div className="hero-statistics">
        <div className="stat-card">
          <strong>10 AM–10 PM</strong>
          <span>Open daily for wellness appointments</span>
        </div>
        <div className="stat-card">
          <strong>95%</strong>
          <span>Five-star guest satisfaction</span>
        </div>
        <div className="stat-card">
          <strong>6+</strong>
          <span>Premium signature treatments</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;

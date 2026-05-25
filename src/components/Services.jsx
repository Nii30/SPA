import { services } from '../data/siteData';

function Services() {
  return (
    <section className="section intro" id="services">
      <div className="section-header">
        <span className="eyebrow">Services</span>
        <h2>Signature wellness rituals</h2>
        <p>Relax, restore, and revive with treatments designed to soothe body, mind, and spirit.</p>
      </div>
      <div className="grid cards-grid">
        {services.map((service) => (
          <article key={service.title} className="card service-card">
            <img className="service-thumb" src={service.image} alt={`${service.title} image`} />
            <div className="service-card-body">
              <h3>{service.title}</h3>
              <span className="duration">{service.duration}</span>
              <p>{service.description}</p>
              <a className="card-link" href="#contact">
                Book {service.title}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;

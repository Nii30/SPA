import { contactInfo } from '../data/siteData';

function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contactInfo.mapQuery)}&output=embed`;

  return (
    <section className="section contact" id="contact">
      <div className="section-header">
        <span className="eyebrow">Location</span>
        <h2>{contactInfo.heading}</h2>
        <p>{contactInfo.description}</p>
      </div>
      <div className="contact-details">
        <div>
          <h3>Address</h3>
          <p>{contactInfo.address}</p>
        </div>
        <div>
          <h3>Hours</h3>
          <p>{contactInfo.hours}</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>Phone: <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a></p>
          <p>Email: <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
        </div>
      </div>
      <div className="contact-map">
        <iframe
          title="THE MIST Bengaluru location"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

export default Contact;

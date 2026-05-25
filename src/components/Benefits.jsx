import { benefits } from '../data/siteData';

function Benefits() {
  return (
    <section className="section benefits" id="benefits">
      <div className="section-header">
        <span className="eyebrow">Why Choose THE MIST</span>
        <h2>A spa experience crafted for your comfort</h2>
      </div>
      <div className="grid benefit-grid">
        {benefits.map((item) => (
          <div key={item.label} className="benefit-card">
            <h3>{item.label}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benefits;

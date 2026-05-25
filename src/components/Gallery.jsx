import { galleryItems } from '../data/siteData';

function Gallery() {
  return (
    <section className="section gallery" id="gallery">
      <div className="section-header">
        <span className="eyebrow">Gallery</span>
        <h2>Peaceful spaces, elegant details</h2>
      </div>
      <div className="grid gallery-grid">
        {galleryItems.map((item) => (
          <div key={item.title} className="gallery-card">
            <img className="gallery-image" src={item.image} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;

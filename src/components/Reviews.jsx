import { testimonials } from '../data/siteData';

function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="section-header">
        <span className="eyebrow">Reviews</span>
        <h2>What guests are saying</h2>
      </div>
      <div className="grid review-grid">
        {testimonials.map((review) => (
          <div key={review.name} className="review-card">
            <p className="quote">“{review.quote}”</p>
            <div className="reviewer">
              <strong>{review.name}</strong>
              <span>{review.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;

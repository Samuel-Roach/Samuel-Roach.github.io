import { Link } from 'react-router-dom';
import { reviews } from '../content';
import Stars from '../components/Stars';
import { formatMonth } from '../utils/date';

export default function Reviews() {
  return (
    <section className="block" style={{ paddingTop: 54, borderBottom: 0 }}>
      <div className="sec-head">
        <span className="no">03</span>
        <h1>Reviews</h1>
      </div>
      {reviews.length > 0 ? (
        <div className="reviewlist">
          {reviews.map((review) => (
            <Link className="review-row" to={`/reviews/${review.slug}`} key={review.slug}>
              <div className="left">
                <span className="ttl">{review.title}</span>
                <span className="kind">{review.kind}</span>
                <Stars rating={review.rating} />
              </div>
              <div className="right">
                <span className="date">{formatMonth(review.date)}</span>
                <span className="more">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty-state">No reviews yet — check back soon.</p>
      )}
    </section>
  );
}

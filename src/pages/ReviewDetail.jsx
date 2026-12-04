import { Link, Navigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getReviewBySlug } from '../content';
import Stars from '../components/Stars';
import { formatMonth } from '../utils/date';

export default function ReviewDetail() {
  const { slug } = useParams();
  const review = getReviewBySlug(slug);

  if (!review) {
    return <Navigate to="/reviews" replace />;
  }

  return (
    <section className="block" style={{ paddingTop: 54, borderBottom: 0 }}>
      <Link className="back" to="/reviews">
        ← All reviews
      </Link>
      <div className="review-detail">
        <div className="rd-head">
          <h1>{review.title}</h1>
          <div className="rd-meta">
            <span className="kind">{review.kind}</span>
            <Stars rating={review.rating} />
            <span>
              {review.rating} / 5
            </span>
            <span>·</span>
            <span>{formatMonth(review.date)}</span>
          </div>
        </div>
        <div className="md">
          <ReactMarkdown>{review.body}</ReactMarkdown>
        </div>
      </div>
    </section>
  );
}

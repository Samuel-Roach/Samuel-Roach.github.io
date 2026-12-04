import { Link } from 'react-router-dom';
import { career, projects, reviews } from '../content';
import Stars from '../components/Stars';
import { formatRange } from '../utils/date';

export default function Home() {
  const latestReviews = reviews.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div>
          <span className="idx">Introduction</span>
          <h2>
            Software engineer.
            <br />
            Builder of small, precise things.
          </h2>
          <p>
            I write code professionally at Sophos, and spend the rest of my
            time on open-source tools, Formula&nbsp;1 data, and the
            occasional compiler that has no business existing.
          </p>
        </div>
        <div className="meta">
          <div>
            <div className="k">Based</div>
            <div className="v">United Kingdom</div>
          </div>
          <div>
            <div className="k">Role</div>
            <div className="v">Software Engineer, Sophos</div>
          </div>
          <div>
            <div className="k">Focus</div>
            <div className="v">Python · C++ · SQL</div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="sec-head">
          <span className="no">01</span>
          <h1>Career</h1>
        </div>
        <div className="timeline">
          {career.map((entry) => (
            <div className="trow" key={entry.slug}>
              <div className="line1">
                <h3>{entry.role}</h3>
                <span className="yr">
                  {formatRange(entry.start, entry.end)}
                </span>
              </div>
              <div className="org">{entry.org}</div>
              <p className="lede">{entry.summary}</p>
            </div>
          ))}
        </div>
        <Link className="more-link" to="/career">
          Full career →
        </Link>
      </section>

      <section className="block">
        <div className="sec-head">
          <span className="no">02</span>
          <h1>Reviews</h1>
        </div>
        {latestReviews.length > 0 ? (
          <div className="teaser-grid">
            {latestReviews.map((review) => (
              <div className="teaser-card" key={review.slug}>
                <div className="tag">{review.kind}</div>
                <h3>{review.title}</h3>
                <Stars rating={review.rating} />
                <p>{review.summary}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No reviews yet — check back soon.</p>
        )}
        <Link className="more-link" to="/reviews">
          All reviews →
        </Link>
      </section>

      <section className="block" style={{ borderBottom: 0 }}>
        <div className="sec-head">
          <span className="no">03</span>
          <h1>Projects</h1>
        </div>
        <div className="projlist">
          {projects.map((project) => (
            <div className="projrow" key={project.slug}>
              <div className="top">
                <h3>{project.title}</h3>
                <span className="stack">{project.stack}</span>
              </div>
              <p className="lede">{project.summary}</p>
            </div>
          ))}
        </div>
        <Link className="more-link" to="/projects">
          All projects →
        </Link>
      </section>
    </>
  );
}

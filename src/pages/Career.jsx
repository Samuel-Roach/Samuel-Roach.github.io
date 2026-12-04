import ReactMarkdown from 'react-markdown';
import { career } from '../content';
import { formatRange } from '../utils/date';

export default function Career() {
  return (
    <section className="block" style={{ paddingTop: 54, borderBottom: 0 }}>
      <div className="sec-head">
        <span className="no">01</span>
        <h1>Career</h1>
      </div>
      <div className="timeline">
        {career.map((entry) => (
          <div className="trow" key={entry.slug}>
            <div className="line1">
              <h3>{entry.role}</h3>
              <span className="yr">{formatRange(entry.start, entry.end)}</span>
            </div>
            <div className="org">{entry.org}</div>
            <div className="md">
              <ReactMarkdown>{entry.body}</ReactMarkdown>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

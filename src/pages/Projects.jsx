import ReactMarkdown from 'react-markdown';
import { projects } from '../content';

export default function Projects() {
  return (
    <section className="block" style={{ paddingTop: 54, borderBottom: 0 }}>
      <div className="sec-head">
        <span className="no">02</span>
        <h1>Projects</h1>
      </div>
      <div className="projlist">
        {projects.map((project) => (
          <div className="projrow" key={project.slug}>
            <div className="top">
              <h3>{project.title}</h3>
              <span className="stack">{project.stack}</span>
            </div>
            <div className="md">
              <ReactMarkdown>{project.body}</ReactMarkdown>
            </div>
            {project.links?.length > 0 && (
              <div className="links">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} →
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

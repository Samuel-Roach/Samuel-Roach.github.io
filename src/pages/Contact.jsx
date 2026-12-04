import ReactMarkdown from 'react-markdown';
import { contact } from '../content';

export default function Contact() {
  return (
    <section className="block contact">
      <h1>{contact.heading}</h1>
      {contact.body?.trim() && (
        <div className="md">
          <ReactMarkdown>{contact.body}</ReactMarkdown>
        </div>
      )}
      <a className="email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      {contact.links?.length > 0 && (
        <div className="links">
          {contact.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

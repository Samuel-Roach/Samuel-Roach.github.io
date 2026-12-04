export default function Contact() {
  return (
    <section className="block contact">
      <h1>Let's talk.</h1>
      <a className="email" href="mailto:hello@samuel-roach.com">
        hello@samuel-roach.com
      </a>
      <div className="links">
        <a href="https://github.com/Samuel-Roach" target="_blank" rel="noreferrer">
          GitHub
        </a>
        {/* Add LinkedIn (or anything else) here: <a href="...">LinkedIn</a> */}
      </div>
    </section>
  );
}

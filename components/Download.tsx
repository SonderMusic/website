export default function Download() {
  return (
    <section id="download" aria-labelledby="download-title" className="container">
      <a className="section download-link" href="/download">
        <div>
          <h2 id="download-title" className="section__title">download sonder.</h2>
          <p className="section__lead">For Windows, Linux and Android.</p>
        </div>
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M3 16h25M16 4l12 12-12 12" />
        </svg>
      </a>
    </section>
  );
}

import Wordmark from "./Wordmark";

export default function Hero() {
  return (
    <section aria-label="Introduction" className="hero">
      <div className="container">
        <div className="hero__row">
          <h1 className="hero__tagline">
            your music,
            <br />
            from your own server.
          </h1>
          <div className="hero__side">
            <p className="hero__lead">
              sonder plays your library from any OpenSubsonic server. Point it at your server, sign in, press
              play. Your files stay exactly where they are.
            </p>
            <div className="hero__cta">
              <a className="btn btn--solid" href="#download">
                download
              </a>
              <a className="btn btn--outline" href="#opensubsonic">
                how it connects
              </a>
            </div>
          </div>
        </div>
        <div className="hero__press" aria-hidden="true">
          <Wordmark />
          <Wordmark />
          <Wordmark />
        </div>
      </div>
    </section>
  );
}

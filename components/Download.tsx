import { LINKS } from "@/lib/site";

const PLATFORMS = [
  { title: "desktop", text: "Windows, macOS and Linux.", cta: "download for desktop", href: LINKS.desktop, solid: true },
  { title: "mobile", text: "Take your library on the road, with offline albums when the signal drops.", cta: "get the android app", href: LINKS.android, solid: true },
  { title: "source", text: "Browse the code, follow releases and report issues.", cta: "view the source", href: LINKS.source, solid: false },
];

export default function Download() {
  return (
    <section id="download" aria-label="Download" className="section downloads">
      <div className="container">
        <header>
          <h2 className="section__title">get sonder.</h2>
          <p className="section__lead">
            Pick your platform, point it at your server, and your library is ready to play.
          </p>
        </header>
        <div>
          {PLATFORMS.map(({ title, text, cta, href, solid }) => (
            <div key={title} className="downloads__row">
              <div>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
              </div>
              <a className={solid ? "btn btn--solid" : "btn btn--outline"} href={href}>
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

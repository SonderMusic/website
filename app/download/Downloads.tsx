import SonderIcon from "@/components/SonderIcon";
import styles from "./download.module.css";

type Platform = {
  name: string;
  version?: string;
  packages: { label: string; format: string; href: string; size: string | null }[];
};

function RecordArt() {
  return (
    <div className={styles.record} aria-hidden="true">
      <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} r={78 + i * 2} strokeWidth={i % 15 === 0 ? 2 : 0.6} />
        ))}
        <circle r="71" fill="currentColor" />
      </svg>
      <SonderIcon />
    </div>
  );
}

export default function Downloads({ platforms, detected }: { platforms: Platform[]; detected: string | null }) {
  return (
    <main className={styles.page}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <h1>download sonder.</h1>
          <RecordArt />
        </div>
        <div>
          {platforms.map(({ name, version, packages }) => (
            <section key={name} id={name} className={styles.platform}>
              <header>
                <h2>{name}</h2>
                {version && <span>{version}</span>}
                {name === detected && <strong>your platform</strong>}
              </header>
              <div>
                {packages.map(({ label, format, href, size }) => (
                  <a key={format} href={href} className={styles.file}>
                    <span>{label}</span>
                    {size && <small>{size}</small>}
                    <b>
                      {size === null ? "view releases" : format}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d={size === null ? "M5 19 19 5M6 5h13v13" : "M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"} />
                      </svg>
                    </b>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

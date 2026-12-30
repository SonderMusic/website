import styles from "./legal.module.css";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="container section">
      <article className={styles.document}>{children}</article>
    </main>
  );
}

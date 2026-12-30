export const metadata = {
  title: "Privacy Policy · sonder",
  description: "How Sonder handles information when you use the web app and companion applications.",
};

export default function PrivacyPolicy() {
  return (
    <>
      <header>
        <p className="label">Last updated: April 18, 2026</p>
        <h1 className="section__title">Privacy Policy</h1>
        <p className="section__lead">
          This Privacy Policy explains how Sonder (web app and companion applications)
          handles information when you use the Service.
        </p>
      </header>

      <section>
        <h2>1. Scope of This Policy</h2>
        <p>
          This Policy applies to the Sonder web app and companion applications. It
          describes data handled by Sonder software and clarifies how third-party
          services may process information independently.
        </p>
      </section>

      <section>
        <h2>2. Data Sonder Stores Locally</h2>
        <p>
          Sonder may store your preferences and app state locally on your device, such
          as favorites, playlists, curation data, UI settings, and recent listening
          history. This local data is used to provide core features and personalize your
          experience.
        </p>
      </section>

      <section>
        <h2>3. Third-Party Playback Services</h2>
        <p>
          Sonder developers do not collect playback data from third-party services used
          through Sonder, including Radio Browser listed stations and
          OpenSubsonic-compatible servers.
        </p>
        <p>
          Whether playback or request data is collected by those services is determined
          by the service operators or server hosts, not by Sonder.
        </p>
      </section>

      <section>
        <h2>4. Radio Browser and OpenSubsonic Notice</h2>
        <p>
          Radio Browser and OpenSubsonic server hosters operate independently from
          Sonder. Their own privacy practices, logging behavior, and data retention
          rules apply when you access their services through Sonder.
        </p>
        <p>
          You should review the relevant provider or server host privacy terms directly
          to understand what they collect.
        </p>
      </section>

      <section>
        <h2>5. Network and Technical Data</h2>
        <p>
          Basic technical request data (such as IP address or user agent) may be
          processed by infrastructure providers you connect to while using internet
          services. Sonder developers do not use third-party playback telemetry
          collection on top of those services.
        </p>
      </section>

      <section>
        <h2>6. Data Security</h2>
        <p>
          Sonder is designed to minimize centralized data handling. However, no app or
          network transmission can be guaranteed to be completely secure. Use trusted
          networks and providers when possible.
        </p>
      </section>

      <section>
        <h2>7. Children's Privacy</h2>
        <p>
          Sonder is not directed to children under the age required by applicable law.
          If you are a parent or guardian and believe a child has provided personal data
          through a third-party service, contact that service provider directly.
        </p>
      </section>

      <section>
        <h2>8. Changes to This Policy</h2>
        <p>
          This Privacy Policy may be updated over time. Continued use of the Service
          after updates become effective means you accept the revised policy.
        </p>
      </section>
    </>
  );
}

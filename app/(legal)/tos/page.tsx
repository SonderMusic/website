export const metadata = {
  title: "Terms of Service · sonder",
  description: "These Terms of Service govern your use of Sonder.",
};

export default function TermsofService() {
  return (
    <>
      <header>
        <p className="label">Last updated: April 18, 2026</p>
        <h1 className="section__title">Terms of Service</h1>
        <p className="section__lead">
          These Terms of Service govern your use of Sonder, including the web app and
          companion applications (collectively, the "Service"). By using the Service,
          you agree to these Terms.
        </p>
      </header>

      <section>
        <h2>1. Eligibility</h2>
        <p>
          You may use the Service only if you can form a binding agreement under
          applicable law. If you are using the Service on behalf of an organization, you
          represent that you are authorized to accept these Terms on that organization's
          behalf.
        </p>
      </section>

      <section>
        <h2>2. Use of the Service</h2>
        <p>
          Sonder provides tools to discover and play radio streams, organize stations,
          and connect optional third-party media sources. You agree not to misuse the
          Service, interfere with normal operations, or use it for unlawful activity.
        </p>
      </section>

      <section>
        <h2>3. Third-Party Sources and Content</h2>
        <p>
          The Service may surface links, streams, metadata, and media content supplied
          by third parties. Sonder does not create, pre-screen, or guarantee the
          accuracy, legality, quality, availability, or suitability of third-party
          content.
        </p>
      </section>

      <section>
        <h2>4. Subsonic Integration Disclaimer</h2>
        <p>
          The Subsonic feature enables you to connect to your own or third-party
          Subsonic-compatible servers. Sonder developers do not host, provide, upload,
          or control music libraries available through those servers and are not liable
          for the source, licensing, ownership, or legality of music streamed through
          Subsonic integration.
        </p>
        <p>
          You are solely responsible for ensuring you have all rights, permissions, and
          licenses required to access and stream media from connected Subsonic servers.
        </p>
      </section>

      <section>
        <h2>5. Radio Browser Directory Disclaimer</h2>
        <p>
          Sonder may provide access to stations listed via Radio Browser. These stations
          are operated by independent third parties. Sonder developers do not own,
          operate, or control those stations and are not liable for station content,
          broadcasts, themes, opinions, or any other material made available by station
          operators.
        </p>
        <p>
          If you believe a station is inappropriate or unlawful, discontinue use of that
          station and report it through the relevant third-party directory or provider.
        </p>
      </section>

      <section>
        <h2>6. User Responsibility</h2>
        <p>
          You are responsible for how you use the Service, including compliance with
          local laws, copyright rules, and any terms imposed by content providers,
          streaming platforms, or connected servers.
        </p>
      </section>

      <section>
        <h2>7. Availability and Changes</h2>
        <p>
          The Service is provided on an "as is" and "as available" basis. Features may
          change, be suspended, or be discontinued at any time without notice.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, Sonder developers are not liable for
          indirect, incidental, special, consequential, or exemplary damages, or for
          loss of data, profits, goodwill, or service interruptions arising from or
          related to use of the Service, third-party streams, Subsonic sources, or Radio
          Browser listed stations.
        </p>
      </section>

      <section>
        <h2>9. Indemnification</h2>
        <p>
          You agree to indemnify and hold harmless Sonder developers from claims,
          liabilities, damages, and expenses arising from your use of the Service, your
          violation of these Terms, or your violation of applicable law or third-party
          rights.
        </p>
      </section>

      <section>
        <h2>10. Updates to These Terms</h2>
        <p>
          Sonder may update these Terms from time to time. Continued use of the Service
          after an updated version becomes effective constitutes acceptance of the
          revised Terms.
        </p>
      </section>
    </>
  );
}

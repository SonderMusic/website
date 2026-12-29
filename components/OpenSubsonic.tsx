import { SERVERS } from "@/lib/site";

export default function OpenSubsonic() {
  return (
    <section id="opensubsonic" aria-label="OpenSubsonic" className="proto">
      <div className="container proto__inner">
        <div>
          <h2 className="proto__title">
            switch servers.
            <br />
            keep sonder.
          </h2>
          <p className="proto__lead">
            Use any OpenSubsonic server, whether it’s on your home network, on a VPN or at a public address.
          </p>
        </div>
        <ul className="proto__servers">
          {SERVERS.map((server) => (
            <li key={server}>{server}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

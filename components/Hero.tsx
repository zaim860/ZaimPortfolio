import { profile } from "@/data/portfolio";
import HelloPhoto from "./HelloPhoto";
import EmailButton from "./EmailButton";

const isMail = (href: string) => href.toLowerCase().startsWith("mailto:");

export default function Hero() {
  const mailLinks = profile.links.filter((l) => isMail(l.href));

  return (
    <header className="hero">
      <div className="hero__text">
        <p className="hero__title">{profile.title}</p>
        <h1 className="hero__name">{profile.name}</h1>
        <div className="bubble">
          <p>{profile.intro}</p>
        </div>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__links">
          {profile.links.map((l) =>
            isMail(l.href) ? (
              <EmailButton
                key={l.label}
                label={l.label}
                email={l.href.replace(/^mailto:/i, "").split("?")[0]}
                // 1st email pops out above its button, 2nd below, and so on
                placement={mailLinks.indexOf(l) % 2 === 0 ? "top" : "bottom"}
              />
            ) : (
              <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            )
          )}
        </div>
      </div>
      <div className="hero__art">
        <HelloPhoto avatar={profile.avatar} alt={profile.name} position={profile.avatarPosition} />
      </div>
    </header>
  );
}
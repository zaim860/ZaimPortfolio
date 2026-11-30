import { profile } from "@/data/portfolio";
import HelloBurst from "./HelloBurst";

export default function Hero() {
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
          {profile.links.map((l) => (
            <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div className="hero__art">
        <HelloBurst
          avatar={profile.avatar}
          alt={profile.name}
          position={profile.avatarPosition}
          fit={(profile as { avatarFit?: "contain" | "cover" }).avatarFit}
        />
      </div>
    </header>
  );
}
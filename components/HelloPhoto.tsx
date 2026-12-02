import Image from "next/image";

type Props = { avatar?: string; alt: string; position?: string };

// Photo that stays visible, with a "chat" speech bubble that types ... then says HELLO!
export default function HelloPhoto({ avatar, alt, position = "center" }: Props) {
  return (
    <div className="hello">
      {avatar && (
        <div className="hello__photo">
          <Image
            src={avatar}
            alt={alt}
            fill
            priority
            sizes="(max-width: 760px) 90vw, 420px"
            style={{ objectFit: "cover", objectPosition: position }}
          />
        </div>
      )}
      <div className={`hello__bubble ${avatar ? "" : "hello__bubble--solo"}`} role="img" aria-label="Hello!">
        <span className="hello__dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="hello__text" aria-hidden="true">HELLO!</span>
      </div>
    </div>
  );
}
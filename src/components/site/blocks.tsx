// Building blocks shared by the pages of the new site (see site.css).
import Link from "next/link";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";

export const PHOTO_TRAINING = "/img/iza-uczy-plecaka.jpg";
export const PHOTO_TEACHER = "/img/izabela-banach.jpg";

/** Marks copy the design invented and that still has to be confirmed. */
export function Sample({ children = "treść przykładowa", white }: { children?: React.ReactNode; white?: boolean }) {
  return <span className={"s-tag" + (white ? " s-tag--white" : "")}>{children}</span>;
}

function PlayIcon() {
  return (
    <span className="s-play" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="var(--m-white)" stroke="var(--m-white)" strokeWidth="2.75" strokeLinejoin="round">
        <polygon points="7 4 20 12 7 20 7 4" />
      </svg>
    </span>
  );
}

/** Photo with a play button. With `href` the whole thing links to the free preview. */
export function VideoTeaser({ href, size, label }: { href?: string; size?: "sm" | "wide"; label?: string }) {
  const cls = "s-video" + (size ? ` s-video--${size}` : "");
  const inner = (
    <>
      <img className="s-washed" src={PHOTO_TRAINING} alt="" />
      <PlayIcon />
    </>
  );
  return href ? (
    <Link href={href} className={cls} aria-label={label ?? "Obejrzyj fragment szkolenia"}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export function Teacher() {
  return (
    <div className="s-teacher">
      <img className="s-washed" src={PHOTO_TEACHER} alt="Izabela Banach" />
      <div>
        <span className="s-kicker">Prowadząca</span>
        <h3>Izabela Banach</h3>
        <p>
          16 lat w roli doradcy noszenia, 12 lat szkolenia doradców, 5 lat prowadzenia terapii cranio sacral, 3 lata
          interwencyjnej opieki terapeutycznej nad noworodkami.
        </p>
        <a href="#" className="s-blue">Poznaj szkołę</a>
      </div>
    </div>
  );
}

export function ParentBand() {
  return (
    <section className="s-sec--band">
      <div className="s-wrap s-cta-band">
        <p><strong>Jesteś rodzicem?</strong> Znajdź specjalistę EasyBaby w swojej okolicy.</p>
        <Link href={DIRECTORY_PATH} className="s-btn s-btn--primary s-btn--md">Znajdź specjalistę</Link>
      </div>
    </section>
  );
}

export const PROFESSIONS = ["fizjoterapeuci", "położne", "neurologopedzi", "psycholodzy", "opiekunowie niemowląt"];
export const PROFESSIONS_FOR = ["fizjoterapeutów", "położnych", "neurologopedów", "psychologów", "opiekunów niemowląt"];

export function ProfessionTags({ items }: { items: string[] }) {
  return (
    <>
      {items.map((p) => (
        <span key={p} className="s-tag s-tag--lg">{p}</span>
      ))}
    </>
  );
}

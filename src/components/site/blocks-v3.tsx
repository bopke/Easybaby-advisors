// Blocks for the /v3 variant.
import Link from "next/link";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { V3_ABOUT_PATH, V3_LEVELS } from "@/lib/site/courses-v3";
import { PHOTO_TEACHER } from "./blocks";

export function V3Teacher({ full }: { full?: boolean }) {
  return (
    <div className="s-teacher">
      <img className="s-washed" src={PHOTO_TEACHER} alt="Izabela Banach" />
      <div>
        <span className="s-kicker">Autorka programu</span>
        <h3>Izabela Banach</h3>
        <p className="s-quote" style={{ marginBottom: 14 }}>
          „Uczę specjalistów rozumieć, co robią ich ręce, co robi tkanina i co w odpowiedzi robi ciało dziecka.”
        </p>
        <p>
          16 lat pracy jako doradca noszenia · 12 lat szkolenia doradców noszenia · 3 lata intensywnej opieki nad
          noworodkami · absolwentka WUM · studentka AWF · terapeutka craniosacral
        </p>
        {!full && <Link href={V3_ABOUT_PATH} className="s-blue">Poznaj szkołę →</Link>}
      </div>
    </div>
  );
}

/** The four-level learning path as clickable cards. `current` highlights a level. */
export function LevelPath({ current }: { current?: string }) {
  return (
    <ol className="s-levels" style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {V3_LEVELS.map((l) => (
        <li key={l.n} style={{ display: "flex" }}>
          <Link
            href={l.href}
            className={
              "s-level" + (l.n === current ? " s-level--current" : "") + (l.status === "Wkrótce" ? " s-level--soon" : "")
            }
            style={{ flex: 1 }}
            aria-current={l.n === current ? "step" : undefined}
          >
            <span className="s-num">Poziom {l.n}</span>
            <strong>{l.name}</strong>
            <span>{l.text}</span>
            <span className="s-status">{l.status}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function V3ParentBand() {
  return (
    <section className="s-sec--tint">
      <div className="s-wrap s-cta-band">
        <p><strong>Jesteś rodzicem?</strong> Znajdź specjalistę EasyBaby w swojej okolicy.</p>
        <Link href={DIRECTORY_PATH} className="s-btn s-btn--outline s-btn--md">Znajdź specjalistę</Link>
      </div>
    </section>
  );
}

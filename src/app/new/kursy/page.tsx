import type { Metadata } from "next";
import Link from "next/link";
import { Sample, VideoTeaser } from "@/components/site/blocks";
import { formatPrice } from "@/lib/site/courses";
import { LEVELS, NEW_COURSES, newCoursePath, PRACTICAL_TRAININGS } from "@/lib/site/courses-new";

export const metadata: Metadata = {
  title: "Szkolenia — EasyBaby",
  description: "Od wiedzy do kompetencji: bezpłatny kurs wprowadzający, eksperckie standardy, szkolenia praktyczne i rozwój.",
};

function LevelHead({ i }: { i: number }) {
  const l = LEVELS[i];
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap", marginBottom: 20 }}>
      <span className="s-kicker">Poziom {l.n}</span>
      <h2 className="s-h2">{l.name}</h2>
    </div>
  );
}

export default function NewCoursesPage() {
  const [free, standards] = NEW_COURSES;
  const freeHref = newCoursePath(free.slug);

  return (
    <>
      <section className="s-wrap" style={{ paddingTop: 32, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 14 }}>
        <span className="s-kicker">Od wiedzy do kompetencji</span>
        <h1 className="s-h1">Szkolenia</h1>
        <p className="s-lead">
          Kursy online i szkolenia praktyczne. Wybierz poziom, którego potrzebujesz — albo zacznij od bezpłatnego kursu
          wprowadzającego.
        </p>
        <ol className="s-tags" style={{ listStyle: "none", padding: 0, margin: "6px 0 0" }}>
          {LEVELS.map((l) => (
            <li key={l.n}>
              <a href={"#poziom-" + l.n} className="s-tag s-tag--lg" style={{ textDecoration: "none", color: "var(--m-ink)" }}>
                {l.n} {l.name}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section id="poziom-01" className="s-wrap" style={{ paddingBottom: 56 }}>
        <LevelHead i={0} />
        <div className="s-feature">
          <VideoTeaser href={freeHref + "#fragment"} size="sm" />
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">Zacznij tutaj · bezpłatnie</span>
            <h3 className="s-h2" style={{ fontSize: "clamp(26px, 3vw, 34px)" }}>{free.title}</h3>
            <p style={{ fontSize: 17 }}>{free.lead}</p>
            <strong>{free.contents}</strong>
            <span>Po zaliczeniu: {free.unlocks}</span>
            <div className="s-price">
              <strong>{formatPrice(free.price)}</strong>
              <Link href={freeHref} className="s-btn s-btn--primary s-btn--md">Rozpocznij bezpłatny kurs →</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="poziom-02" className="s-wrap" style={{ paddingBottom: 56 }}>
        <LevelHead i={1} />
        <div className="s-grid2">
          <div className="s-card s-card--line" style={{ alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">Kurs online</span>
            <h3 className="s-h2" style={{ fontSize: 28, lineHeight: 1.15 }}>{standards.title}</h3>
            <p style={{ fontSize: 17 }}>{standards.lead}</p>
            <span>
              <strong>{standards.contents}</strong> <Sample />
            </span>
            <span style={{ flex: 1 }}>Po zaliczeniu: {standards.unlocks}</span>
            <div className="s-price">
              <strong>{formatPrice(standards.price)}</strong>
              <Link href={newCoursePath(standards.slug)} className="s-btn s-btn--outline s-btn--md">Zobacz kurs</Link>
            </div>
          </div>
          <div className="s-card s-card--dashed" style={{ alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">Wkrótce</span>
            <h3 className="s-h2" style={{ fontSize: 28, lineHeight: 1.15 }}>Miejsce na kolejne kursy</h3>
            <p style={{ fontSize: 17 }}>Każdy nowy kurs pojawi się na swoim poziomie jako taka sama ramka.</p>
            <Sample />
          </div>
        </div>
      </section>

      <section id="praktyczne" className="s-sec s-sec--tint">
        <div id="poziom-03" className="s-wrap">
          <LevelHead i={2} />
          <p style={{ fontSize: 18, maxWidth: 720, marginBottom: 28 }}>
            Szkolenia praktyczne: umiejętności manualne i indywidualny dobór rozwiązań. Dostępne po zaliczeniu poziomów 1
            i 2.
          </p>
          <div className="s-grid3">
            {PRACTICAL_TRAININGS.map((t) => (
              <div key={t} className="s-card">
                <strong style={{ fontSize: 22 }}>{t}</strong>
                <span>Szkolenie stacjonarne</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="rozwijaj" className="s-sec s-wrap">
        <div id="poziom-04">
          <LevelHead i={3} />
          <p style={{ fontSize: 18, maxWidth: 720, marginBottom: 28 }}>
            Dla absolwentów szkoleń: aktualizacje wiedzy, analiza przypadków i wymiana doświadczeń w społeczności
            EasyBaby.
          </p>
          <div className="s-grid3">
            {["Aktualizacje wiedzy", "Analiza przypadków", "Wymiana doświadczeń"].map((t) => (
              <div key={t} className="s-card s-card--line">
                <strong>{t}</strong>
                <Sample>forma do ustalenia · treść przykładowa</Sample>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s-sec s-sec--dark">
        <div className="s-wrap s-cta-band" style={{ paddingTop: 0, paddingBottom: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <h2 className="s-h2">Nie tylko noś. Rozumiej.</h2>
            <p style={{ fontSize: 18 }}>Zacznij od bezpłatnego kursu wprowadzającego: {free.contents.toLowerCase()}.</p>
          </div>
          <Link href={freeHref} className="s-btn s-btn--light">Rozpocznij bezpłatny kurs →</Link>
        </div>
      </section>
    </>
  );
}

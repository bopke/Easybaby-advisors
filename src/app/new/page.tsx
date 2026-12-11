import type { Metadata } from "next";
import Link from "next/link";
import { Sample, VideoTeaser } from "@/components/site/blocks";
import { NewTeacher } from "@/components/site/blocks-new";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { LEVELS, NEW_COURSES, newCoursePath } from "@/lib/site/courses-new";

export const metadata: Metadata = {
  title: "EasyBaby — chustonoszenie jako kompetencja zawodowa",
  description:
    "Platforma edukacyjna dla specjalistów: anatomia, biomechanika, rozwój niemowlęcia i ergonomia noszenia w praktyce. Zacznij od bezpłatnego kursu.",
};

const AUDIENCE = ["położnictwo", "fizjoterapia", "neurologopedia", "psychologia", "profesjonalna opieka nad niemowlęciem"];

const AREAS = [
  ["Biomechanika", "pozycja, podparcie, rozkład sił i działanie tkaniny."],
  ["Rozwój niemowlęcia", "organizacja posturalna, ruch i obserwacja funkcjonalna."],
  ["Regulacja", "bliskość, doświadczenia sensoryczne i potrzeby dziecka."],
  ["Ergonomia", "ciało osoby noszącej, połóg i codzienne obciążenia."],
];

const PRACTICE = [
  ["Położnictwo", "bezpieczeństwo noszenia i edukacja w połogu."],
  ["Fizjoterapia pediatryczna", "obserwacja funkcjonalna i dobór sposobu noszenia."],
  ["Fizjoterapia uroginekologiczna", "ergonomia i dostosowanie obciążeń."],
  ["Neurologopedia", "analiza zależności posturalnych i funkcji orofacjalnych."],
  ["Psychologia", "bliskość, współregulacja i kompetencje rodzicielskie."],
  ["Opieka nad niemowlęciem", "bezpieczna pielęgnacja i noszenie."],
];

const STANDARDS = [
  "Anatomia i fizjologia jako punkt wyjścia.",
  "Krytyczna analiza badań naukowych.",
  "Indywidualizacja zamiast schematów.",
  "Interdyscyplinarna współpraca.",
  "Świadomość granic kompetencji.",
];

export default function NewHomePage() {
  const free = NEW_COURSES[0];
  const freeHref = newCoursePath(free.slug);

  return (
    <>
      {/* Pierwszy kontakt z marką */}
      <section className="s-wrap s-hero">
        <div className="s-hero-copy">
          <span className="s-kicker">Platforma edukacyjna dla specjalistów</span>
          <h1 className="s-h1--hero">Chustonoszenie jako kompetencja zawodowa.</h1>
          <p style={{ fontSize: 19, maxWidth: 480 }}>
            Anatomia, biomechanika, rozwój niemowlęcia i ergonomia noszenia w praktyce specjalisty.
          </p>
          <div className="s-btns">
            <Link href={freeHref} className="s-btn s-btn--primary">Rozpocznij bezpłatny kurs →</Link>
            <a href="#sciezka" className="s-btn s-btn--outline">Poznaj program szkoleń ↓</a>
          </div>
        </div>
        <div>
          <VideoTeaser href={freeHref + "#fragment"} />
          <div className="s-caption">
            <Sample>tu docelowo rycina marki · treść przykładowa</Sample>
          </div>
        </div>
      </section>

      <section className="s-sec--tint">
        <div className="s-wrap" style={{ paddingTop: 48, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="s-kicker">Dla kogo</span>
          <h2 className="s-h2">Wiedza do wykorzystania w praktyce</h2>
          <div className="s-tags" style={{ marginTop: 6 }}>
            {AUDIENCE.map((a) => (
              <span key={a} className="s-tag s-tag--lg s-tag--white">{a}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="s-sec s-sec--dark">
        <div className="s-wrap" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="s-kicker">Nasza filozofia</span>
          <h2 className="s-display">Każde niemowlę jest noszone. Nie każde jest noszone świadomie.</h2>
          <p style={{ fontSize: 19, maxWidth: 760 }}>
            Sposób noszenia jest częścią codziennych doświadczeń ruchowych i sensorycznych dziecka. Ma znaczenie również
            dla ciała jego rodzica. Uczymy rozumieć te zależności i wykorzystywać je w praktyce zawodowej.
          </p>
        </div>
      </section>

      {/* Kompetencje i odbiorcy */}
      <section className="s-sec s-wrap">
        <span className="s-kicker">Interdyscyplinarne podejście</span>
        <h2 className="s-h2" style={{ margin: "10px 0 32px" }}>Jedno narzędzie. Cztery obszary kompetencji.</h2>
        <div className="s-grid4">
          {AREAS.map(([title, text], i) => (
            <div key={title} className="s-card s-card--line s-card--num" style={{ padding: 26 }}>
              <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong style={{ display: "block" }}>{title}</strong>
                <span>{text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap s-split">
          <div>
            <span className="s-kicker">W Twojej praktyce</span>
            <h2 className="s-h2" style={{ marginTop: 10 }}>Pracujesz z niemowlęciem lub jego rodzicem?</h2>
          </div>
          <dl className="s-rules" style={{ margin: 0 }}>
            {PRACTICE.map(([who, what]) => (
              <div key={who} className="s-dl">
                <dt>{who}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Ścieżka edukacyjna */}
      <section id="sciezka" className="s-sec s-wrap s-split" style={{ scrollMarginTop: "var(--staging-bar, 0px)" }}>
        <div>
          <span className="s-kicker">Od wiedzy do kompetencji</span>
          <h2 className="s-h2" style={{ marginTop: 10 }}>Wybierz poziom, którego potrzebujesz.</h2>
        </div>
        <div className="s-rules">
          {LEVELS.map((l) => (
            <Link key={l.n} href={l.href} className="s-step">
              <span className="s-num">{l.n}</span>
              <span>
                <strong>{l.name}</strong>
                <span>{l.text}</span>
              </span>
              <span className="s-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="s-sec--band">
        <div className="s-wrap s-cta-band" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span className="s-kicker" style={{ color: "var(--m-deep)" }}>Zacznij tutaj · bezpłatnie</span>
            <h2 className="s-h2">{free.title}</h2>
            <p style={{ fontSize: 18, maxWidth: 640 }}>
              Kurs wprowadzający dla osób zawodowo pracujących z niemowlętami i ich rodzicami.
            </p>
            <strong style={{ fontSize: 17 }}>{free.contents}</strong>
          </div>
          <Link href={freeHref} className="s-btn s-btn--primary">Rozpocznij bezpłatny kurs →</Link>
        </div>
      </section>

      {/* Zaufanie i zastosowanie */}
      <section className="s-sec s-wrap s-split">
        <div>
          <span className="s-kicker">Wiedza, która pracuje</span>
          <h2 className="s-h2" style={{ marginTop: 10 }}>W poniedziałek wracasz do gabinetu.</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <p style={{ fontSize: 20 }}>
            Spotykasz niemowlę, które się odgina. Dziecko z asymetrią. Mamę, która odczuwa ból podczas noszenia.
            Rodziców, którzy otrzymali sprzeczne porady.
          </p>
          <p className="s-quote" style={{ borderLeft: "4px solid var(--m-band)", paddingLeft: 20 }}>
            Wiesz, na co patrzeć, o co zapytać i jakiego rozwiązania szukać.
          </p>
        </div>
      </section>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap s-split">
          <div>
            <span className="s-kicker">Standardy edukacyjne</span>
            <h2 className="s-h2" style={{ marginTop: 10 }}>Wiedza. Doświadczenie. Odpowiedzialność.</h2>
          </div>
          <div>
            <div className="s-rules" style={{ marginBottom: 20 }}>
              {STANDARDS.map((st) => (
                <p key={st} style={{ fontSize: 19, fontWeight: 600 }}>{st}</p>
              ))}
            </div>
            <a href="#" className="s-blue">Przejdź do bazy wiedzy →</a>
          </div>
        </div>
      </section>

      <section className="s-sec s-wrap">
        <NewTeacher />
      </section>

      {/* Społeczność i zakończenie */}
      <section className="s-sec s-sec--tint">
        <div className="s-wrap" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="s-kicker">Społeczność EasyBaby</span>
          <h2 className="s-h2">Nie tylko szkolenia. Środowisko specjalistów.</h2>
          <p style={{ fontSize: 18, maxWidth: 720 }}>
            Tworzymy interdyscyplinarną społeczność osób świadomie wspierających niemowlę i jego rodzinę.
          </p>
          <div className="s-grid3" style={{ margin: "14px 0" }}>
            <Link href={DIRECTORY_PATH} className="s-card" style={{ textDecoration: "none", color: "inherit" }}>
              <strong>Lista specjalistów</strong>
              <span>Rodzice znajdą Cię w swojej okolicy.</span>
            </Link>
            <div className="s-card">
              <strong>Aktualizacje wiedzy</strong>
              <span>Nowe badania i standardy. <Sample /></span>
            </div>
            <div className="s-card">
              <strong>Wymiana doświadczeń</strong>
              <span>Analiza przypadków w gronie specjalistów. <Sample /></span>
            </div>
          </div>
          <a href="#" className="s-blue">Poznaj społeczność EasyBaby →</a>
        </div>
      </section>

      <section className="s-sec s-sec--dark">
        <div className="s-wrap s-cta-band" style={{ paddingTop: 16, paddingBottom: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="s-kicker">Rozwijaj swój warsztat</span>
            <h2 className="s-display">Nie tylko noś. Rozumiej.</h2>
            <p style={{ fontSize: 19, maxWidth: 620 }}>
              Rozwijaj kompetencje, które mają znaczenie w codziennym życiu niemowlęcia i jego rodziny.
            </p>
          </div>
          <Link href={freeHref} className="s-btn s-btn--light">Rozpocznij bezpłatny kurs →</Link>
        </div>
      </section>
    </>
  );
}

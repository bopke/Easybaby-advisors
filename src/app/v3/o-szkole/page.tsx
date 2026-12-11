import type { Metadata } from "next";
import Link from "next/link";
import { Sample } from "@/components/site/blocks";
import { V3Teacher } from "@/components/site/blocks-v3";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { KNOWLEDGE_BASE_PATH, V3_COURSES, v3CoursePath } from "@/lib/site/courses-v3";

export const metadata: Metadata = {
  title: "O szkole — EasyBaby",
  description: "Filozofia, standardy edukacyjne i autorka programu szkoleń EasyBaby.",
};

// The v2 home-page sections that explain the school rather than sell the
// first course: philosophy, competence areas, standards, community, contact.
const AREAS = [
  ["Biomechanika", "pozycja, podparcie, rozkład sił i działanie tkaniny."],
  ["Rozwój niemowlęcia", "organizacja posturalna, ruch i obserwacja funkcjonalna."],
  ["Regulacja", "bliskość, doświadczenia sensoryczne i potrzeby dziecka."],
  ["Ergonomia", "ciało osoby noszącej, połóg i codzienne obciążenia."],
];

const STANDARDS = [
  "Anatomia i fizjologia jako punkt wyjścia.",
  "Krytyczna analiza badań naukowych.",
  "Indywidualizacja zamiast schematów.",
  "Interdyscyplinarna współpraca.",
  "Świadomość granic kompetencji.",
];

export default function V3AboutPage() {
  return (
    <>
      <section className="s-wrap" style={{ paddingTop: 32, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 14 }}>
        <span className="s-kicker">O szkole</span>
        <h1 className="s-h1" style={{ maxWidth: 900 }}>Każde niemowlę jest noszone. Nie każde jest noszone świadomie.</h1>
        <p className="s-lead">
          Sposób noszenia jest częścią codziennych doświadczeń ruchowych i sensorycznych dziecka. Ma znaczenie również
          dla ciała jego rodzica. Uczymy rozumieć te zależności i wykorzystywać je w praktyce zawodowej.
        </p>
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64 }}>
        <V3Teacher full />
      </section>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <span className="s-kicker">Interdyscyplinarne podejście</span>
          <h2 className="s-h2" style={{ margin: "10px 0 28px" }}>Jedno narzędzie. Cztery obszary kompetencji.</h2>
          <div className="s-grid4">
            {AREAS.map(([title, text], i) => (
              <div key={title} className="s-card s-card--num">
                <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong style={{ display: "block" }}>{title}</strong>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s-sec s-wrap s-split">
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
          <a href={KNOWLEDGE_BASE_PATH} className="s-blue">Przejdź do bazy wiedzy →</a>
        </div>
      </section>

      <section id="spolecznosc" className="s-sec s-sec--tint" style={{ scrollMarginTop: "var(--staging-bar, 0px)" }}>
        <div className="s-wrap" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <span className="s-kicker">Społeczność EasyBaby</span>
          <h2 className="s-h2">Nie tylko szkolenia. Środowisko specjalistów.</h2>
          <p style={{ fontSize: 18, maxWidth: 720 }}>
            Tworzymy interdyscyplinarną społeczność osób świadomie wspierających niemowlę i jego rodzinę. Dołączasz do
            niej po zaliczeniu kursu <Link href={v3CoursePath(V3_COURSES[0].slug)}>{V3_COURSES[0].title}</Link>.
          </p>
          <div className="s-grid3" style={{ margin: "14px 0" }}>
            <Link href={DIRECTORY_PATH} className="s-card" style={{ textDecoration: "none", color: "inherit" }}>
              <strong>Lista specjalistów</strong>
              <span>Rodzice znajdą Cię w swojej okolicy.</span>
            </Link>
            <div className="s-card">
              <strong>Aktualizacje wiedzy</strong>
              <span>Nowe badania i standardy, na bieżąco.</span>
            </div>
            <div className="s-card">
              <strong>Wymiana doświadczeń</strong>
              <span>Analiza przypadków w gronie specjalistów.</span>
            </div>
          </div>
          <div>
            <a href="#" className="s-btn s-btn--primary s-btn--md">Poznaj społeczność EasyBaby</a>
          </div>
        </div>
      </section>

      <section id="kontakt" className="s-sec s-wrap" style={{ scrollMarginTop: "var(--staging-bar, 0px)" }}>
        <span className="s-kicker">Kontakt</span>
        <h2 className="s-h2" style={{ margin: "10px 0 14px" }}>Masz pytanie o szkolenia?</h2>
        <p style={{ fontSize: 18, marginBottom: 12 }}>Adres e-mail, telefon i dane firmy.</p>
        <Sample>dane kontaktowe do uzupełnienia</Sample>
      </section>
    </>
  );
}

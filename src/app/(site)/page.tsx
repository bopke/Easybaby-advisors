import type { Metadata } from "next";
import Link from "next/link";
import { ParentBand, PROFESSIONS_FOR, ProfessionTags, Sample, Teacher, VideoTeaser } from "@/components/site/blocks";
import { COURSES, COURSES_PATH, coursePath, formatPrice } from "@/lib/site/courses";

export const metadata: Metadata = {
  title: "EasyBaby — szkolenia z chustonoszenia dla specjalistów",
  description:
    "Kursy online dla fizjoterapeutów, położnych, neurologopedów, psychologów i opiekunów niemowląt. Zacznij od bezpłatnego szkolenia.",
};

const OUTCOMES = [
  ["Lepiej obserwować", "pozycję, reakcje i organizację ciała niemowlęcia."],
  ["Trafniej dobierać", "sposób noszenia do możliwości dziecka i rodzica."],
  ["Rozpoznawać problemy", "które wymagają zmiany sposobu noszenia lub konsultacji z innym specjalistą."],
  ["Uczyć rodzica", "nie tylko „jak zawiązać”, ale dlaczego dane rozwiązanie jest bezpieczne."],
  ["Poszerzać warsztat", "o narzędzie, które rodzic stosuje codziennie poza gabinetem."],
  ["Wiedzieć, kiedy nie stosować chusty", "i kiedy potrzebna jest inna forma wsparcia."],
];

const QUESTIONS = [
  "Co robi ciało dziecka?",
  "Gdzie otrzymuje podparcie?",
  "W jakim kierunku działa tkanina?",
  "Co dzieje się z miednicą, tułowiem i głową?",
  "Jak to rozwiązanie wpływa na ciało osoby noszącej?",
];

const CARD_TEXT: Record<string, string> = {
  "chusta-jako-narzedzie-terapeutyczne":
    "Film, PDF i pytania zaliczeniowe. Po zaliczeniu: wpis na listę specjalistów EasyBaby.",
  "wstep-do-chustonoszenia-czesc-2":
    "Po zaliczeniu obu części: zapisy na szkolenia stacjonarne Edukator, Instruktor chustonoszenia i Opiekun niemowlaka.",
};

export default function HomePage() {
  const free = COURSES[0];
  const previewHref = coursePath(free.slug) + "#fragment";

  return (
    <>
      <section className="s-wrap s-hero">
        <div className="s-hero-copy">
          <span className="s-kicker">Szkolenia dla specjalistów medycznych</span>
          <h1 className="s-h1--hero">Wiedza, którą wykorzystasz w gabinecie, na oddziale i podczas wizyty domowej.</h1>
          <p style={{ fontSize: 19, maxWidth: 460 }}>Kompetencje przydatne także w terapii pediatrycznej i uroginekologicznej.</p>
          <div className="s-btns">
            <Link href={previewHref} className="s-btn s-btn--primary">Obejrzyj fragment szkolenia</Link>
            <Link href={COURSES_PATH} className="s-btn s-btn--outline">Zobacz kursy</Link>
          </div>
        </div>
        <div>
          <VideoTeaser href={previewHref} />
          <div className="s-caption">
            <strong style={{ fontSize: 17 }}>{free.title}</strong>
            <span className="s-blue" style={{ fontSize: 15 }}>bezpłatne · fragment bez logowania</span>
            <Sample>4 min · treść przykładowa</Sample>
          </div>
        </div>
      </section>

      <div className="s-wrap s-tags" style={{ paddingBottom: 56 }}>
        <span style={{ fontWeight: 700, marginRight: 6 }}>Dla:</span>
        <ProfessionTags items={PROFESSIONS_FOR} />
      </div>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <h2 className="s-h2" style={{ marginBottom: 32 }}>Po szkoleniach EasyBaby będziesz</h2>
          <div className="s-grid3">
            {OUTCOMES.map(([title, text], i) => (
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

      <section className="s-sec s-wrap s-split" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div>
          <h2 className="s-h2" style={{ marginBottom: 14 }}>Pytania, które zaczniesz sobie zadawać</h2>
          <p style={{ fontSize: 17 }}>
            Technika przestaje być celem. Staje się sposobem uzyskania określonych warunków dla dziecka i rodzica.
          </p>
        </div>
        <div className="s-rules">
          {QUESTIONS.map((q) => (
            <p key={q} className="s-question">{q}</p>
          ))}
        </div>
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64 }}>
        <h2 className="s-h2" style={{ marginBottom: 24 }}>Kursy online</h2>
        <div className="s-grid2">
          {COURSES.map((c) => (
            <div key={c.slug} className="s-card s-card--line">
              <span className="s-kicker s-kicker--tight">
                {c.stage}
                {c.price === 0 && " · bezpłatny"}
              </span>
              <strong style={{ fontSize: 26, lineHeight: 1.2 }}>{c.title}</strong>
              <span style={{ flex: 1 }}>{CARD_TEXT[c.slug]}</span>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <strong style={{ fontSize: 24 }}>{formatPrice(c.price)}</strong>
                <Link
                  href={coursePath(c.slug)}
                  className={"s-btn s-btn--sm " + (c.price === 0 ? "s-btn--primary" : "s-btn--outline")}
                >
                  Zobacz kurs
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64 }}>
        <Teacher />
      </section>

      <ParentBand />
    </>
  );
}

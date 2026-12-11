import type { Metadata } from "next";
import Link from "next/link";
import { Sample, VideoTeaser } from "@/components/site/blocks";
import { LevelPath, V3ParentBand, V3Teacher } from "@/components/site/blocks-v3";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { COMMUNITY_PATH, KNOWLEDGE_BASE_PATH, V3_COURSES, V3_PROFESSIONS, v3CoursePath } from "@/lib/site/courses-v3";

export const metadata: Metadata = {
  title: "EasyBaby — chustonoszenie jako kompetencja zawodowa",
  description:
    "Szkolenia dla specjalistów pracujących z niemowlęciem i jego rodzicem. Zacznij od bezpłatnego, 30-minutowego kursu online.",
};

export default function V3HomePage() {
  const free = V3_COURSES[0];
  const freeHref = v3CoursePath(free.slug);
  const previewHref = freeHref + "#fragment";

  return (
    <>
      {/* 1. Kim jesteśmy i co zrobić najpierw */}
      <section className="s-wrap s-hero">
        <div className="s-hero-copy">
          <span className="s-kicker">Szkolenia dla specjalistów</span>
          <h1 className="s-h1--hero">Chustonoszenie jako kompetencja zawodowa.</h1>
          <p style={{ fontSize: 19, maxWidth: 480 }}>
            Anatomia, biomechanika, rozwój niemowlęcia i ergonomia noszenia w praktyce specjalisty.
          </p>
          <div className="s-btns">
            <Link href={freeHref} className="s-btn s-btn--primary">Rozpocznij bezpłatny kurs</Link>
            <Link href={previewHref} className="s-btn s-btn--outline">Obejrzyj fragment</Link>
          </div>
          <span className="s-trust">Bezpłatnie · 30 minut · test i certyfikat · fragment bez zakładania konta</span>
        </div>
        <div>
          <VideoTeaser href={previewHref} />
          <div className="s-caption">
            <strong style={{ fontSize: 17 }}>{free.title}</strong>
            <Sample>tu docelowo rycina marki · treść przykładowa</Sample>
          </div>
        </div>
      </section>

      {/* 2. Czy to dla mnie? */}
      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <span className="s-kicker">Dla kogo</span>
          <h2 className="s-h2" style={{ margin: "10px 0 28px" }}>Pracujesz z niemowlęciem lub jego rodzicem?</h2>
          <div className="s-grid3">
            {V3_PROFESSIONS.map(([who, what]) => (
              <div key={who} className="s-card">
                <strong>{who}</strong>
                <span>{what}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Po co mi to? */}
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

      {/* 4. Jak to wygląda? */}
      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <span className="s-kicker">Ścieżka edukacyjna</span>
          <h2 className="s-h2" style={{ margin: "10px 0 28px" }}>Od wiedzy do kompetencji — krok po kroku.</h2>
          <LevelPath current="01" />
        </div>
      </section>

      {/* 5. Pierwszy krok */}
      <section className="s-sec s-wrap">
        <div className="s-feature" style={{ background: "var(--m-tint)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">Zacznij tutaj · bezpłatnie</span>
            <h2 className="s-h2">{free.title}</h2>
            <p style={{ fontSize: 17 }}>Kurs wprowadzający dla osób zawodowo pracujących z niemowlętami i ich rodzicami.</p>
            <ul className="s-checks">
              <li>30 minut, online, w dowolnym czasie</li>
              <li>Test zaliczeniowy i certyfikat</li>
              <li>Po zaliczeniu: wpis na listę specjalistów EasyBaby</li>
            </ul>
            <div className="s-price">
              <strong>0 zł</strong>
              <Link href={freeHref} className="s-btn s-btn--primary s-btn--md">Rozpocznij bezpłatny kurs</Link>
            </div>
          </div>
          <VideoTeaser href={previewHref} size="sm" />
        </div>
      </section>

      {/* 6. Kto uczy? */}
      <section className="s-wrap" style={{ paddingBottom: 64 }}>
        <V3Teacher />
      </section>

      {/* 7. Co poza kursami? */}
      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <span className="s-kicker">Społeczność EasyBaby</span>
          <h2 className="s-h2" style={{ margin: "10px 0 12px" }}>Nie tylko szkolenia. Środowisko specjalistów.</h2>
          <p style={{ fontSize: 18, maxWidth: 720, marginBottom: 28 }}>
            Interdyscyplinarna społeczność osób świadomie wspierających niemowlę i jego rodzinę.
          </p>
          <div className="s-grid3">
            <Link href={DIRECTORY_PATH} className="s-card" style={{ textDecoration: "none", color: "inherit" }}>
              <strong>Lista specjalistów</strong>
              <span>Po zaliczeniu kursu rodzice znajdą Cię w swojej okolicy.</span>
            </Link>
            <a href={KNOWLEDGE_BASE_PATH} className="s-card" style={{ textDecoration: "none", color: "inherit" }}>
              <strong>Baza wiedzy</strong>
              <span>Badania, artykuły, standardy i analizy przypadków.</span>
            </a>
            <Link href={COMMUNITY_PATH} className="s-card" style={{ textDecoration: "none", color: "inherit" }}>
              <strong>Wymiana doświadczeń</strong>
              <span>Aktualizacje wiedzy i rozmowy o przypadkach w gronie specjalistów.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Zamknięcie */}
      <section className="s-sec s-sec--dark">
        <div className="s-wrap s-cta-band" style={{ paddingTop: 16, paddingBottom: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h2 className="s-display">Nie tylko noś. Rozumiej.</h2>
            <p style={{ fontSize: 19, maxWidth: 620 }}>Pierwszy krok zajmie 30 minut, nic nie kosztuje i kończy się certyfikatem.</p>
          </div>
          <Link href={freeHref} className="s-btn s-btn--light">Rozpocznij bezpłatny kurs</Link>
        </div>
      </section>

      <V3ParentBand />
    </>
  );
}

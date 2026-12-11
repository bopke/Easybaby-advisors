import type { Metadata } from "next";
import Link from "next/link";
import { ParentBand, Sample, VideoTeaser } from "@/components/site/blocks";
import { COURSES, coursePath, formatPrice, STATIONARY_TRAININGS } from "@/lib/site/courses";

export const metadata: Metadata = {
  title: "Kursy online — EasyBaby",
  description: "Zacznij od bezpłatnej części 1. Dwie zaliczone części wstępu otwierają zapisy na szkolenia stacjonarne.",
};

export default function CoursesPage() {
  const [first, ...rest] = COURSES;
  const firstHref = coursePath(first.slug);

  return (
    <>
      <section className="s-wrap" style={{ paddingTop: 32, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 14 }}>
        <h1 className="s-h1">Kursy online</h1>
        <p className="s-lead">
          Zacznij od bezpłatnej części 1. Dwie zaliczone części wstępu otwierają zapisy na szkolenia stacjonarne.
        </p>
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64, display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="s-feature">
          <VideoTeaser href={firstHref + "#fragment"} size="sm" />
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">{first.stage} · zacznij tutaj</span>
            <h2 className="s-h2" style={{ fontSize: "clamp(26px, 3vw, 34px)" }}>{first.title}</h2>
            <p style={{ fontSize: 17 }}>{first.lead}</p>
            <strong>{first.contents}</strong>
            <span>Po zaliczeniu: {first.unlocks}</span>
            <div className="s-price">
              <strong>{formatPrice(first.price)}</strong>
              <Link href={firstHref} className="s-btn s-btn--primary s-btn--md">Zobacz kurs</Link>
              <Link href={firstHref + "#fragment"} className="s-blue">Obejrzyj fragment bez logowania</Link>
            </div>
          </div>
        </div>

        <div className="s-grid2">
          {rest.map((c) => (
            <div key={c.slug} className="s-card s-card--line" style={{ alignItems: "flex-start" }}>
              <span className="s-kicker s-kicker--tight">{c.stage}</span>
              <h2 className="s-h2" style={{ fontSize: 28, lineHeight: 1.15 }}>{c.title}</h2>
              <p style={{ fontSize: 17 }}>{c.lead}</p>
              <span>
                <strong>{c.contents}</strong> <Sample />
              </span>
              <span style={{ flex: 1 }}>Po zaliczeniu obu części: zapisy na szkolenia stacjonarne</span>
              <div className="s-price">
                <strong>{formatPrice(c.price)}</strong>
                <Link href={coursePath(c.slug)} className="s-btn s-btn--outline s-btn--md">Zobacz kurs</Link>
              </div>
            </div>
          ))}
          <div className="s-card s-card--dashed" style={{ alignItems: "flex-start" }}>
            <span className="s-kicker s-kicker--tight">Wkrótce</span>
            <h2 className="s-h2" style={{ fontSize: 28, lineHeight: 1.15 }}>Miejsce na kolejne kursy</h2>
            <p style={{ fontSize: 17 }}>
              Każdy nowy kurs pojawi się tutaj jako taka sama ramka: etap, tytuł, skład, co otwiera, cena.
            </p>
            <Sample />
          </div>
        </div>
      </section>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <h2 className="s-h2" style={{ marginBottom: 10 }}>Szkolenia stacjonarne</h2>
          <p style={{ fontSize: 18, maxWidth: 720, marginBottom: 28 }}>Dostępne po zaliczeniu obu części wstępu online.</p>
          <div className="s-grid3">
            {STATIONARY_TRAININGS.map((t) => (
              <div key={t} className="s-card">
                <strong style={{ fontSize: 22 }}>{t}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ParentBand />
    </>
  );
}

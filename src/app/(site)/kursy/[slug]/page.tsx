import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROFESSIONS, ProfessionTags, Sample, Teacher, VideoTeaser } from "@/components/site/blocks";
import { COURSES, COURSES_PATH, coursePath, formatPrice, getCourse, STATIONARY_TRAININGS } from "@/lib/site/courses";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).slug);
  return course ? { title: `${course.title} — EasyBaby`, description: course.lead } : {};
}

export default async function CoursePage({ params }: Props) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const free = course.price === 0;
  const part1 = COURSES[0];
  const part2 = COURSES[1];
  const isPart1 = course.slug === part1.slug;

  return (
    <>
      <section className="s-wrap" style={{ paddingTop: 24, paddingBottom: 64, display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
          <nav aria-label="Okruszki" style={{ fontSize: 15 }}>
            <Link href={COURSES_PATH}>Kursy</Link> / {course.shortTitle}
          </nav>
          <span className="s-kicker">
            {course.stage} · {free ? "kurs bezpłatny" : "kurs online"}
          </span>
          <h1 className="s-h1">{course.title}</h1>
          <p className="s-lead">{course.lead}</p>
        </div>

        <div className="s-split s-split--media">
          <div id="fragment" style={{ scrollMarginTop: "calc(var(--staging-bar, 0px) + 16px)" }}>
            <VideoTeaser size="wide" />
            <div className="s-caption">
              {course.preview ? (
                <>
                  <strong style={{ fontSize: 17 }}>Początek filmu 1 obejrzysz teraz, bez logowania</strong>
                  <Sample>ok. 4 min · treść przykładowa</Sample>
                </>
              ) : (
                <>
                  <strong style={{ fontSize: 17 }}>Filmy obejrzysz w strefie kursanta</strong>
                  <Sample />
                </>
              )}
            </div>
          </div>

          <aside className="s-buybox">
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <strong style={{ fontSize: 44, lineHeight: 1 }}>{formatPrice(course.price)}</strong>
              <span style={{ fontSize: 17 }}>{free ? "kurs bezpłatny" : "jednorazowo"}</span>
            </div>
            <a href="#" className="s-btn s-btn--primary">{course.cta}</a>
            <span style={{ fontSize: 15 }}>{course.ctaNote}</span>
            <div className="s-facts">
              {course.facts.map(([b, rest]) => (
                <span key={b}><strong>{b}</strong>{rest}</span>
              ))}
              <span>Online, w dowolnym czasie</span>
              <span>Po zaliczeniu: <strong>{course.unlocks.replace(/^po zaliczeniu obu części: /, "")}</strong></span>
            </div>
          </aside>
        </div>
      </section>

      {course.learn && (
        <section className="s-sec s-sec--tint">
          <div className="s-wrap">
            <div className="s-tags" style={{ gap: 14, marginBottom: 28 }}>
              <h2 className="s-h2">Czego się nauczysz</h2>
              <Sample white>punkty do potwierdzenia · treść przykładowa</Sample>
            </div>
            <div className="s-grid2" style={{ gap: 20 }}>
              {course.learn.map((l, i) => (
                <div key={l.title} className="s-card s-card--num">
                  <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong style={{ display: "block" }}>{l.title}</strong>
                    <span>{l.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="s-sec s-wrap s-split">
        <div>
          <h2 className="s-h2" style={{ marginBottom: 12 }}>Program kursu</h2>
          <p style={{ fontSize: 17, marginBottom: 12 }}>Kurs zaliczasz quizem na końcu.</p>
          {course.programSample && <Sample>tytuły i czasy filmów · treść przykładowa</Sample>}
        </div>
        <div className="s-rules">
          {course.program.map((p) => (
            <div key={p.label} className="s-program-row">
              <span className="s-num s-blue" style={{ fontSize: 15 }}>{p.label}</span>
              <div>
                <strong>{p.title}</strong>
                {p.note && <span className="s-blue" style={{ fontSize: 15 }}>{p.note}</span>}
              </div>
              <span>{p.time}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64, display: "flex", flexDirection: "column", gap: 16 }}>
        <h2 className="s-h2">Dla kogo</h2>
        <p style={{ fontSize: 18, maxWidth: 760 }}>
          Jeśli w Twojej pracy pojawia się niemowlę lub jego rodzic, ta wiedza może stać się mocnym elementem Twojego
          warsztatu.
        </p>
        <div className="s-tags">
          <ProfessionTags items={PROFESSIONS} />
        </div>
      </section>

      <section className="s-sec s-sec--tint">
        <div className="s-wrap">
          <h2 className="s-h2" style={{ marginBottom: 28 }}>Co dalej po zaliczeniu</h2>
          <div className="s-grid3">
            {isPart1 ? (
              <>
                <div className="s-card" style={{ padding: 28, gap: 10 }}>
                  <span className="s-kicker s-kicker--tight">Od razu</span>
                  <strong style={{ fontSize: 22, lineHeight: 1.2 }}>Wpis na listę specjalistów EasyBaby</strong>
                  <span>Rodzice znajdą Cię jako specjalistę przyjaznego chustonoszeniu.</span>
                </div>
                <div className="s-card" style={{ padding: 28, gap: 10 }}>
                  <span className="s-kicker s-kicker--tight">Następny krok · {formatPrice(part2.price)}</span>
                  <strong style={{ fontSize: 22, lineHeight: 1.2 }}>{part2.title}</strong>
                  <span style={{ flex: 1 }}>Druga część wstępu, również online.</span>
                  <Link href={coursePath(part2.slug)} className="s-blue">Zobacz kurs</Link>
                </div>
              </>
            ) : (
              <>
                <div className="s-card" style={{ padding: 28, gap: 10 }}>
                  <span className="s-kicker s-kicker--tight">Od razu</span>
                  <strong style={{ fontSize: 22, lineHeight: 1.2 }}>Wpis na listę specjalistów EasyBaby</strong>
                  <span>Jeśli jeszcze go nie masz. Rodzice znajdą Cię jako specjalistę przyjaznego chustonoszeniu.</span>
                </div>
                <div className="s-card" style={{ padding: 28, gap: 10 }}>
                  <span className="s-kicker s-kicker--tight">Brakuje części 1? · bezpłatnie</span>
                  <strong style={{ fontSize: 22, lineHeight: 1.2 }}>{part1.title}</strong>
                  <span style={{ flex: 1 }}>Pierwsza część wstępu, online.</span>
                  <Link href={coursePath(part1.slug)} className="s-blue">Zobacz kurs</Link>
                </div>
              </>
            )}
            <div className="s-card s-card--dashed s-card--dashed-blue" style={{ padding: 28, gap: 10, justifyContent: "flex-start" }}>
              <span className="s-kicker s-kicker--tight">Po obu częściach</span>
              <strong style={{ fontSize: 22, lineHeight: 1.2 }}>Szkolenia stacjonarne</strong>
              <span>{STATIONARY_TRAININGS.join(", ")}.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="s-sec s-wrap">
        <Teacher />
      </section>

      <section className="s-wrap" style={{ paddingBottom: 64 }}>
        <div className="s-tags" style={{ gap: 14, marginBottom: 28 }}>
          <h2 className="s-h2">Opinie uczestników szkoleń Izabeli Banach</h2>
          <Sample>opinie przykładowe, do podmiany</Sample>
        </div>
        <div className="s-grid3">
          {[1, 2, 3].map((i) => (
            <figure key={i} className="s-card s-card--line" style={{ margin: 0, padding: 26, gap: 14 }}>
              <blockquote style={{ margin: 0, fontSize: 17, flex: 1 }}>„Tu pojawi się prawdziwa opinia uczestniczki szkolenia.”</blockquote>
              <figcaption style={{ fontSize: 15 }}>
                <strong style={{ fontSize: 15 }}>Imię</strong>, zawód
                <br />
                nazwa szkolenia
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="s-wrap s-split" style={{ paddingBottom: 64 }}>
        <h2 className="s-h2">Najczęstsze pytania</h2>
        <div className="s-rules s-faq">
          {course.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q} {f.sample && <Sample />}
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="s-sec--band">
        <div className="s-wrap s-cta-band" style={{ paddingTop: 44, paddingBottom: 44 }}>
          <div>
            <h3 style={{ fontSize: 28, lineHeight: 1.2, marginBottom: 4 }}>{course.title}</h3>
            <p style={{ fontSize: 18 }}>
              {course.contents.replace(/ · /g, ", ").replace(/, quiz.*$/, " i quiz")}. {free ? "Bezpłatnie." : formatPrice(course.price) + "."}
            </p>
          </div>
          <a href="#" className="s-btn s-btn--primary">{course.cta}</a>
        </div>
      </section>
    </>
  );
}

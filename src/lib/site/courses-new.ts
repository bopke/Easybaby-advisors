// Course data for the /new variant of the site: copy from the content proposal
// "EasyBaby_landing_page_propozycja.pdf" (Dec 2026). Same shape as courses.ts so
// the two variants can be compared side by side; whichever wins replaces the other.

import type { Course } from "./courses";

export const NEW_BASE = "/new";
export const NEW_COURSES_PATH = `${NEW_BASE}/kursy`;
export const newCoursePath = (slug: string) => `${NEW_COURSES_PATH}/${slug}`;

const TEST_FAQ = {
  q: "Co daje zaliczenie testu?",
  a: "Certyfikat ukończenia kursu i wpis na listę specjalistów EasyBaby jako specjalista przyjazny chustonoszeniu. Razem z kolejnym poziomem otwiera też zapisy na szkolenia praktyczne.",
};

export const NEW_COURSES: Course[] = [
  {
    slug: "chusta-jako-narzedzie-wspierajace-terapie",
    stage: "Poziom 1 · Poznaj",
    title: "Chusta jako narzędzie wspierające terapię",
    shortTitle: "Chusta jako narzędzie wspierające terapię",
    lead: "Kurs wprowadzający dla osób zawodowo pracujących z niemowlętami i ich rodzicami: możliwości i ograniczenia chustonoszenia.",
    price: 0,
    contents: "30 minut · Online · Test i certyfikat",
    facts: [["30 minut", " materiału wideo"], ["Online", ", w dowolnym czasie"], ["Test", " zaliczeniowy"], ["Certyfikat", " ukończenia"]],
    preview: true,
    unlocks: "certyfikat i wpis na listę specjalistów EasyBaby",
    cta: "Rozpocznij bezpłatny kurs",
    ctaNote: "Przejdziesz do strefy kursanta, gdzie założysz bezpłatne konto.",
    learn: [
      { title: "Biomechanika", text: "pozycja, podparcie, rozkład sił i działanie tkaniny." },
      { title: "Rozwój niemowlęcia", text: "organizacja posturalna, ruch i obserwacja funkcjonalna." },
      { title: "Regulacja", text: "bliskość, doświadczenia sensoryczne i potrzeby dziecka." },
      { title: "Ergonomia", text: "ciało osoby noszącej, połóg i codzienne obciążenia." },
    ],
    program: [
      { label: "Film 1", title: "Chusta w pracy specjalisty", note: "początek do obejrzenia bez logowania", time: "ok. 15 min" },
      { label: "Film 2", title: "Możliwości i ograniczenia chustonoszenia", time: "ok. 15 min" },
      { label: "PDF", title: "Prezentacja do kursu", time: "do pobrania" },
      { label: "Test", title: "Test i certyfikat", time: "online" },
    ],
    programSample: true,
    faq: [
      {
        q: "Czy chusta może być narzędziem terapeutycznym?",
        a: "Chusta sama w sobie nie jest terapią. Może jednak stać się narzędziem wspierającym proces terapeutyczny, jeśli specjalista rozumie, jak sposób ułożenia dziecka, kierunek działania tkaniny, podparcie i ruch wpływają na jego ciało.",
      },
      {
        q: "Czy muszę zakładać konto, żeby obejrzeć kurs?",
        a: "Początek pierwszego filmu obejrzysz na tej stronie bez podawania danych. Cały kurs jest w strefie kursanta, po założeniu bezpłatnego konta.",
      },
      TEST_FAQ,
      { q: "Jak długo mam dostęp do kursu?", a: "Odpowiedź do ustalenia.", sample: true },
    ],
  },
  {
    slug: "eksperckie-standardy",
    stage: "Poziom 2 · Zrozum",
    title: "Eksperckie standardy",
    shortTitle: "Eksperckie standardy",
    lead: "Anatomia, biomechanika i bezpieczeństwo noszenia — wiedza, na której opierają się szkolenia praktyczne.",
    price: 234,
    contents: "2 filmy · PDF · test",
    facts: [["2 filmy", ""], ["1 PDF", " z prezentacją"], ["Test", " zaliczeniowy"], ["Online", ", w dowolnym czasie"]],
    preview: false,
    unlocks: "zapisy na szkolenia praktyczne",
    cta: "Kup kurs",
    ctaNote: "Przejdziesz do strefy kursanta, gdzie dokończysz zakup.",
    program: [
      { label: "Film 1", title: "Tytuł do ustalenia", time: "—" },
      { label: "Film 2", title: "Tytuł do ustalenia", time: "—" },
      { label: "PDF", title: "Prezentacja do kursu", time: "do pobrania" },
      { label: "Test", title: "Test zaliczeniowy", time: "—" },
    ],
    programSample: true,
    faq: [
      { q: "Czy mogę zacząć od tego poziomu?", a: "Odpowiedź do ustalenia.", sample: true },
      TEST_FAQ,
      { q: "Jak długo mam dostęp do kursu?", a: "Odpowiedź do ustalenia.", sample: true },
    ],
  },
];

export const getNewCourse = (slug: string) => NEW_COURSES.find((c) => c.slug === slug);

/** "Ścieżka edukacyjna" from the proposal. */
export const LEVELS = [
  { n: "01", name: "Poznaj", text: "bezpłatny kurs wprowadzający: możliwości i ograniczenia chustonoszenia.", href: newCoursePath(NEW_COURSES[0].slug) },
  { n: "02", name: "Zrozum", text: "eksperckie standardy: anatomia, biomechanika i bezpieczeństwo.", href: newCoursePath(NEW_COURSES[1].slug) },
  { n: "03", name: "Naucz się stosować", text: "szkolenia praktyczne: umiejętności manualne i indywidualny dobór rozwiązań.", href: NEW_COURSES_PATH + "#praktyczne" },
  { n: "04", name: "Rozwijaj kompetencje", text: "aktualizacje wiedzy, analiza przypadków i wymiana doświadczeń.", href: NEW_COURSES_PATH + "#rozwijaj" },
];

export const PRACTICAL_TRAININGS = ["Edukator chustonoszenia", "Instruktor chustonoszenia", "Opiekun niemowlaka"];

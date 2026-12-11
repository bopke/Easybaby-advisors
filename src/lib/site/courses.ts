// Online courses shown on the new site. Static for the mock-up; will move to D1
// once courses are managed from the admin panel.
//
// `sample: true` on a field = copy invented in the design, to be confirmed
// (rendered with a "treść przykładowa" tag).

export type CourseItem = { label: string; title: string; note?: string; time: string };

export type Course = {
  slug: string;
  /** "Wstęp cz. 1" */
  stage: string;
  title: string;
  /** Breadcrumb name. */
  shortTitle: string;
  lead: string;
  /** Price in PLN. 0 = free. */
  price: number;
  contents: string;
  /** Buy-box rows: bold part + rest. */
  facts: [string, string][];
  /** Has a free preview of film 1 that plays without logging in. */
  preview: boolean;
  /** What passing the course unlocks. */
  unlocks: string;
  cta: string;
  ctaNote: string;
  learn?: { title: string; text: string }[];
  program: CourseItem[];
  programSample: boolean;
  faq: { q: string; a: string; sample?: boolean }[];
};

const QUIZ_FAQ = {
  q: "Co daje zaliczenie quizu?",
  a: "Wpis na listę specjalistów EasyBaby jako specjalista przyjazny chustonoszeniu. Razem z częścią 2 otwiera też zapisy na szkolenia stacjonarne.",
};

export const COURSES: Course[] = [
  {
    slug: "chusta-jako-narzedzie-terapeutyczne",
    stage: "Wstęp cz. 1",
    title: "Chusta jako narzędzie terapeutyczne",
    shortTitle: "Wstęp do chustonoszenia, część 1",
    lead: "Zobacz, jak EasyBaby patrzy na niemowlę, rodzica i profesjonalne chustonoszenie.",
    price: 0,
    contents: "2 filmy · PDF · quiz 10 pytań",
    facts: [["2 filmy", ""], ["1 PDF", " z prezentacją"], ["Quiz zaliczeniowy", ", 10 pytań"]],
    preview: true,
    unlocks: "wpis na listę specjalistów EasyBaby",
    cta: "Odbierz cały kurs",
    ctaNote: "Przejdziesz do strefy kursanta, gdzie założysz bezpłatne konto.",
    learn: [
      { title: "Kiedy chusta wspiera terapię", text: "a kiedy potrzebna jest inna forma wsparcia." },
      { title: "Na co patrzeć u dziecka", text: "pozycja, napięcie, reakcje i sposób podparcia." },
      { title: "Jak działa tkanina", text: "kierunek działania, podparcie i wpływ na ciało dziecka." },
      { title: "Jak rozmawiać z rodzicem", text: "żeby rozwiązanie było zrozumiałe i możliwe do zastosowania w domu." },
    ],
    program: [
      { label: "Film 1", title: "Chusta w pracy specjalisty", note: "początek do obejrzenia bez logowania", time: "ok. 30 min" },
      { label: "Film 2", title: "Obserwacja dziecka i dobór rozwiązania", time: "ok. 30 min" },
      { label: "PDF", title: "Prezentacja do kursu", time: "do pobrania" },
      { label: "Quiz", title: "Quiz zaliczeniowy", time: "10 pytań" },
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
      QUIZ_FAQ,
      { q: "Jak długo mam dostęp do kursu?", a: "Odpowiedź do ustalenia.", sample: true },
    ],
  },
  {
    // Not designed as its own page yet: same template as part 1, filled with
    // what the course list says about it. Everything else is a placeholder.
    slug: "wstep-do-chustonoszenia-czesc-2",
    stage: "Wstęp cz. 2",
    title: "Wstęp do chustonoszenia, część 2",
    shortTitle: "Wstęp do chustonoszenia, część 2",
    lead: "Biomechanika, rozwój, regulacja, bezpieczeństwo, praca z rodzicem.",
    price: 234,
    contents: "2 filmy · PDF · quiz",
    facts: [["2 filmy", ""], ["1 PDF", " z prezentacją"], ["Quiz zaliczeniowy", ""]],
    preview: false,
    unlocks: "po zaliczeniu obu części: zapisy na szkolenia stacjonarne",
    cta: "Kup kurs",
    ctaNote: "Przejdziesz do strefy kursanta, gdzie dokończysz zakup.",
    program: [
      { label: "Film 1", title: "Tytuł do ustalenia", time: "—" },
      { label: "Film 2", title: "Tytuł do ustalenia", time: "—" },
      { label: "PDF", title: "Prezentacja do kursu", time: "do pobrania" },
      { label: "Quiz", title: "Quiz zaliczeniowy", time: "—" },
    ],
    programSample: true,
    faq: [
      { q: "Czy mogę zacząć od części 2?", a: "Odpowiedź do ustalenia.", sample: true },
      QUIZ_FAQ,
      { q: "Jak długo mam dostęp do kursu?", a: "Odpowiedź do ustalenia.", sample: true },
    ],
  },
];

export const COURSES_PATH = "/kursy";
export const coursePath = (slug: string) => `${COURSES_PATH}/${slug}`;
export const getCourse = (slug: string) => COURSES.find((c) => c.slug === slug);
export const formatPrice = (pln: number) => `${pln} zł`;

export const STATIONARY_TRAININGS = ["Edukator chustonoszenia", "Instruktor chustonoszenia", "Opiekun niemowlaka"];

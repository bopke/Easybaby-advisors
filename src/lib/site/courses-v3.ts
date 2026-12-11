// /v3 variant: v2's copy and learning path at v1's length, honest about what
// exists yet. Course copy is v2's, except part 2 keeps its confirmed name
// (v2's "Eksperckie standardy" was a guess) and the certificate is flagged
// until confirmed.

import type { Course } from "./courses";
import { NEW_COURSES } from "./courses-v2";

export const V3_BASE = "/v3";
export const V3_COURSES_PATH = `${V3_BASE}/kursy`;
export const V3_ABOUT_PATH = `${V3_BASE}/o-szkole`;
export const v3CoursePath = (slug: string) => `${V3_COURSES_PATH}/${slug}`;

const [free, part2] = NEW_COURSES;

export const V3_COURSES: Course[] = [
  {
    ...free,
    contents: "30 minut · online · test zaliczeniowy",
    unlocks: "wpis na listę specjalistów EasyBaby",
    // Certificate left out until confirmed it exists.
    facts: free.facts.filter(([b]) => b !== "Certyfikat"),
    faq: free.faq.map((f) =>
      f.q === "Co daje zaliczenie testu?"
        ? { ...f, a: "Wpis na listę specjalistów EasyBaby jako specjalista przyjazny chustonoszeniu. Razem z częścią 2 otwiera też zapisy na szkolenia praktyczne." }
        : f,
    ),
  },
  {
    ...part2,
    slug: "wstep-do-chustonoszenia-czesc-2",
    title: "Wstęp do chustonoszenia, część 2",
    shortTitle: "Wstęp do chustonoszenia, część 2",
    lead: "Eksperckie standardy: anatomia, biomechanika i bezpieczeństwo noszenia — podstawa szkoleń praktycznych.",
  },
];

export const getV3Course = (slug: string) => V3_COURSES.find((c) => c.slug === slug);

/** Learning path with an honest status for each level. */
export const V3_LEVELS = [
  {
    n: "01", name: "Poznaj", text: "Bezpłatny kurs wprowadzający: możliwości i ograniczenia chustonoszenia.",
    status: "Bezpłatnie · 30 min", href: v3CoursePath(V3_COURSES[0].slug),
  },
  {
    n: "02", name: "Zrozum", text: "Eksperckie standardy: anatomia, biomechanika i bezpieczeństwo.",
    status: "Kurs online · 234 zł", href: v3CoursePath(V3_COURSES[1].slug),
  },
  {
    n: "03", name: "Naucz się stosować", text: "Szkolenia praktyczne: umiejętności manualne i indywidualny dobór rozwiązań.",
    status: "Stacjonarnie · po poziomach 1–2", href: V3_COURSES_PATH + "#praktyczne",
  },
  {
    n: "04", name: "Rozwijaj kompetencje", text: "Aktualizacje wiedzy, analiza przypadków i wymiana doświadczeń.",
    status: "Wkrótce", href: V3_COURSES_PATH + "#rozwijaj",
  },
];

/** "Dla kogo" + "W Twojej praktyce" from v2, merged into one list. */
export const V3_PROFESSIONS = [
  ["Położne", "Bezpieczeństwo noszenia i edukacja w połogu."],
  ["Fizjoterapeuci pediatryczni", "Obserwacja funkcjonalna i dobór sposobu noszenia."],
  ["Fizjoterapeuci uroginekologiczni", "Ergonomia i dostosowanie obciążeń."],
  ["Neurologopedzi", "Zależności posturalne i funkcje orofacjalne."],
  ["Psycholodzy", "Bliskość, współregulacja i kompetencje rodzicielskie."],
  ["Opiekunowie niemowląt", "Bezpieczna pielęgnacja i noszenie."],
];

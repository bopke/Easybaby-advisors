// /v3 variant: v2's copy and learning path at v1's length. Course copy is
// v2's, except part 2 keeps its confirmed name (v2's "Eksperckie standardy"
// was a guess). Knowledge base, community, level 4 and the certificate all
// exist at launch (confirmed Dec 2026).

import type { Course } from "./courses";
import { NEW_COURSES } from "./courses-v2";

export const V3_BASE = "/v3";
export const V3_COURSES_PATH = `${V3_BASE}/kursy`;
export const V3_ABOUT_PATH = `${V3_BASE}/o-szkole`;
export const v3CoursePath = (slug: string) => `${V3_COURSES_PATH}/${slug}`;

const [free, part2] = NEW_COURSES;

export const V3_COURSES: Course[] = [
  free,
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
    status: "Bezpłatnie · test i certyfikat", href: v3CoursePath(V3_COURSES[0].slug),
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
    status: "Dla absolwentów", href: V3_COURSES_PATH + "#rozwijaj",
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

export const KNOWLEDGE_BASE_PATH = "#"; // Baza wiedzy — not built in the mock-up yet.
export const COMMUNITY_PATH = `${V3_ABOUT_PATH}#spolecznosc`;

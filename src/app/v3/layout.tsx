import type { Metadata } from "next";
import Link from "next/link";
import "@/components/site/site.css";
import { SiteNav } from "@/components/site/SiteNav";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { KNOWLEDGE_BASE_PATH, V3_ABOUT_PATH, V3_BASE, V3_COURSES_PATH } from "@/lib/site/courses-v3";

// /v3: v2's copy and learning path, trimmed to v1's length.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const NAV = [
  { label: "Szkolenia", href: V3_COURSES_PATH },
  { label: "Baza wiedzy", href: KNOWLEDGE_BASE_PATH },
  { label: "O szkole", href: V3_ABOUT_PATH },
  { label: "Znajdź specjalistę", href: DIRECTORY_PATH },
];

const FOOTER = [
  { label: "Szkolenia", href: V3_COURSES_PATH },
  { label: "Baza wiedzy", href: KNOWLEDGE_BASE_PATH },
  { label: "O szkole", href: V3_ABOUT_PATH },
  { label: "Znajdź specjalistę", href: DIRECTORY_PATH },
  { label: "Kontakt", href: V3_ABOUT_PATH + "#kontakt" },
  { label: "Regulamin", href: "#" },
  { label: "Polityka prywatności", href: "#" },
];

export default function V3Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="s-app s-app--new">
      <SiteNav links={NAV} homeHref={V3_BASE} />
      <main>{children}</main>
      <footer style={{ borderTop: "1px solid var(--m-line)" }}>
        <div className="s-wrap s-footer-new">
          <p style={{ fontSize: 17 }}>
            <strong>EasyBaby</strong> — chustonoszenie, profilaktyka i wsparcie terapii niemowlęcia i kobiety w połogu.
          </p>
          <nav aria-label="Stopka">
            {FOOTER.map((l) => (
              <Link key={l.label} href={l.href}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

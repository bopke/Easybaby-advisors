import type { Metadata } from "next";
import Link from "next/link";
import "@/components/site/site.css";
import { SiteNav } from "@/components/site/SiteNav";
import { DIRECTORY_PATH } from "@/lib/easybaby/advisors";
import { NEW_BASE, NEW_COURSES_PATH } from "@/lib/site/courses-new";

// Variant of the new site with copy from the content proposal PDF
// ("EasyBaby_landing_page_propozycja.pdf"). Lives under /new so it can be
// compared with / without touching it.
export const metadata: Metadata = { robots: { index: false, follow: false } };

// "#" = page that doesn't exist yet (Baza wiedzy, O szkole, Kontakt, regulamin…).
const NAV = [
  { label: "Szkolenia", href: NEW_COURSES_PATH },
  { label: "Baza wiedzy", href: "#" },
  { label: "Specjaliści", href: DIRECTORY_PATH },
  { label: "O szkole", href: "#" },
];

const FOOTER = [
  { label: "Szkolenia", href: NEW_COURSES_PATH },
  { label: "Baza wiedzy", href: "#" },
  { label: "Specjaliści", href: DIRECTORY_PATH },
  { label: "Kontakt", href: "#" },
  { label: "Regulamin", href: "#" },
  { label: "Polityka prywatności", href: "#" },
];

export default function NewSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="s-app s-app--new">
      <SiteNav links={NAV} homeHref={NEW_BASE} />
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

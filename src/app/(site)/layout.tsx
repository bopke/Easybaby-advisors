import "@/components/site/site.css";
import { SiteNav } from "@/components/site/SiteNav";

// Frame of the new EasyBaby site (redesign). The specialist directory under
// (public) keeps the old easybaby.pl look until it gets its own redesign.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="s-app">
      <SiteNav />
      <main>{children}</main>
    </div>
  );
}

import Link from "next/link";
import { navigation, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__lead">
        <p>Har ni något som borde fungera bättre?</p>
        <Link href="/kontakt">Låt oss titta på det <span>↗</span></Link>
      </div>
      <div className="footer__grid">
        <div>
          <Link href="/" className="brand brand--footer">
            <span className="brand__glyph" aria-hidden="true">d</span>
            <span>{site.name}</span>
          </Link>
          <p>Digitalt hantverk för svenska företag.</p>
        </div>
        <nav aria-label="Sidfotsmeny">
          {navigation.slice(0, 5).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          <span>{site.address}</span>
        </div>
      </div>
      <div className="footer__legal">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <div><Link href="/integritet">Integritet</Link><Link href="/villkor">Villkor</Link></div>
      </div>
    </footer>
  );
}

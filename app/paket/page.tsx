import type { Metadata } from "next";
import { PackageCard } from "@/components/packages/PackageCard";
import { PackageComparison } from "@/components/packages/PackageComparison";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { addOns, packages } from "@/data/packages";

export const metadata: Metadata = { title: "Paket & priser", description: "Tydliga digitala paket för svenska företag. Alla priser exklusive moms." };

export default function PackagesPage() {
  const projectPackages = packages.slice(0, 3);
  const ongoingPackages = packages.slice(3);
  const orderedProjects = [projectPackages[2], projectPackages[0], projectPackages[1]];

  return (
    <div className="page shell">
      <header className="page-hero page-hero--split">
        <div><SectionLabel>Paket & priser</SectionLabel><h1>Ni ska förstå både <em>priset och gränsen.</em></h1></div>
        <p>Välj en tydlig startpunkt. Vi visar vad som ingår, vad som kostar löpande och vad som behöver bedömas separat. Alla priser är exklusive moms.</p>
      </header>
      <section className="pricing-group">
        <div className="pricing-group__intro">
          <div><span>01</span><SectionLabel>Projektpaket</SectionLabel></div>
          <div><h2>En tydlig leverans med <em>start och mål.</em></h2><p>Betalas som projekt. Välj en fokuserad förbättring, en ny hemsida eller hela den digitala grunden på en gång.</p></div>
        </div>
        <div className="packages-grid packages-grid--projects">
          {orderedProjects.map((item, index) => <PackageCard key={item.slug} item={item} kind="project" hero={index === 0} />)}
        </div>
      </section>

      <section className="pricing-group pricing-group--ongoing">
        <div className="pricing-group__intro">
          <div><span>02</span><SectionLabel>Efter publicering</SectionLabel></div>
          <div><h2>Löpande hjälp när ni vill <em>slippa tekniken.</em></h2><p>Fristående månadsavtal för drift eller en bredare digital närvaro. Ingen bindning till ett projektpaket och inga dolda kostnader.</p></div>
        </div>
        <div className="packages-grid packages-grid--ongoing">
          {ongoingPackages.map((item) => <PackageCard key={item.slug} item={item} kind="ongoing" />)}
        </div>
      </section>
      <section className="comparison-section">
        <SectionLabel>Jämför projektpaket</SectionLabel>
        <h2>Två paket, <em>sida vid sida.</em></h2>
        <PackageComparison />
      </section>
      <section className="addons">
        <div><SectionLabel>Tillägg</SectionLabel><h2>När standardpaketet behöver <em>lite mer.</em></h2></div>
        <div className="addons__list">
          {addOns.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><em>Pris efter omfattning</em></div>)}
        </div>
      </section>
    </div>
  );
}

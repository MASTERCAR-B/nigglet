import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = { title: "Om digify web", description: "Rayn Hasan driver digify web och ansvarar för strategi, design, utveckling och leverans." };

export default function AboutPage() {
  return (
    <div className="page shell about">
      <header className="page-hero">
        <SectionLabel>Om digify web</SectionLabel>
        <h1>Vi är inte en traditionell byrå med tio möten <em>innan något händer.</em></h1>
        <p>Ni arbetar direkt med mig, Rayn Hasan. Jag tar ansvar för strategi, design, utveckling och leverans — utan onödiga överlämningar eller långa beslutsvägar.</p>
      </header>
      <section className="about__manifesto">
        <div className="about__stamp"><span>d</span><small>design<br />utveckling<br />system</small></div>
        <div>
          <p className="lead">Vi gillar när avancerad teknik känns enkel att använda. Därför börjar vi med verksamheten, kundens frågor och nästa praktiska steg.</p>
          <p>Vi använder moderna verktyg, inklusive AI, för att arbeta snabbare med struktur, idéer och produktion. Designbeslut, kundanpassning, kvalitetssäkring och leverans ansvarar vi själva för.</p>
        </div>
      </section>
      <section className="values">
        {["Direkt kommunikation", "Tydlig projektomfattning", "Snabba prototyper", "Mänsklig kvalitetskontroll", "Praktiska resultat", "Inget onödigt fackspråk"].map((item, index) => (
          <div key={item}><span>0{index + 1}</span><h2>{item}</h2></div>
        ))}
      </section>
      <section className="team">
        <div><SectionLabel>Bakom digify web</SectionLabel><h2>En kontakt från första idé till <em>färdig leverans.</em></h2></div>
        <div className="team__grid team__grid--solo">
          <article>
            <div className="team__portrait"><span>RH</span><small>Porträtt läggs in senare</small></div>
            <div className="team__bio">
              <span>Grundare · designer · utvecklare</span>
              <h3>Rayn Hasan</h3>
              <p>Jag ansvarar personligen för strategi, design, utveckling och kvalitetssäkring. Det betyder korta beslutsvägar, tydlig kommunikation och att inget försvinner mellan olika avdelningar.</p>
            </div>
          </article>
        </div>
      </section>
      <aside className="soft-cta"><span>Ett enklare sätt att börja</span><h2>Berätta vad som inte fungerar. Vi återkommer med nästa rimliga steg.</h2><Link href="/kontakt">Kontakta oss ↗</Link></aside>
    </div>
  );
}

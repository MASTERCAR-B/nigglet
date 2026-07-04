import type { Metadata } from "next";
import Link from "next/link";
import { ServiceList } from "@/components/services/ServiceList";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = { title: "Tjänster", description: "Hemsidor, Google, recensioner, offertautomation, SEO, sociala medier, drift och digitala system." };

export default function ServicesPage() {
  return (
    <div className="page shell">
      <header className="page-hero">
        <SectionLabel>Tjänster</SectionLabel>
        <h1>Digitala delar som <em>fungerar bättre tillsammans.</em></h1>
        <p>Från en fokuserad förbättring till ett komplett system. Här ser ni vad vi gör, varför det behövs och vad vi aldrig lovar.</p>
      </header>
      <ServiceList />
      <aside className="soft-cta">
        <span>Osäker på var ni ska börja?</span>
        <h2>Vi kan gå igenom nuläget och prioritera det viktigaste först.</h2>
        <Link href="/kontakt">Boka en första genomgång ↗</Link>
      </aside>
    </div>
  );
}

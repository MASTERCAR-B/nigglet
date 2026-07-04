import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = { title: "Grundläggande tjänstevillkor" };

export default function TermsPage() {
  return (
    <article className="legal page shell">
      <header><SectionLabel>Juridiskt</SectionLabel><h1>Grundläggande tjänstevillkor</h1><p>Senast uppdaterad: 3 juli 2026</p></header>
      <div className="legal__notice">Detta är en redigerbar grundtext och ska granskas professionellt före produktion. Projektspecifik offert och avtal gäller före denna översikt.</div>
      <section><h2>1. Omfattning</h2><p>Leveransen definieras i skriftlig offert med innehåll, tidsplan, pris, revisionsrundor och eventuella återkommande kostnader.</p></section>
      <section><h2>2. Kundens ansvar</h2><p>Kunden ansvarar för korrekta uppgifter, rättigheter till material, återkoppling i avtalad tid och åtkomst till nödvändiga konton.</p></section>
      <section><h2>3. Betalning och ändringar</h2><p>Betalningsplan anges i offerten. Arbete utanför omfattningen bedöms och godkänns separat innan det utförs.</p></section>
      <section><h2>4. Rättigheter</h2><p>Efter full betalning får kunden de rättigheter som anges i avtalet. Tredjepartstjänster, typsnitt, programvara och licenser följer sina egna villkor.</p></section>
      <section><h2>5. Resultat och externa plattformar</h2><p>Vi garanterar inte Google-placering, försäljning, kundantal eller tillgänglighet hos externa leverantörer. Vi ansvarar för fackmässig leverans inom avtalad omfattning.</p></section>
      <section><h2>6. Drift och support</h2><p>Drift, support, SEO och innehåll efter publicering ingår endast när det uttryckligen står i offert eller löpande avtal.</p></section>
    </article>
  );
}

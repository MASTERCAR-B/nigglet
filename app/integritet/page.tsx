import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Integritetspolicy" };

export default function PrivacyPage() {
  return (
    <article className="legal page shell">
      <header><SectionLabel>Juridiskt</SectionLabel><h1>Integritetspolicy</h1><p>Senast uppdaterad: 3 juli 2026</p></header>
      <div className="legal__notice">Detta är en redigerbar grundtext och ska granskas professionellt innan skarp användning. Den utgör inte juridisk rådgivning.</div>
      <section><h2>1. Personuppgiftsansvarig</h2><p>{site.name} behandlar uppgifter som skickas via kontaktformulär, mejl, telefon och andra direkta kontaktvägar. Kontakt: {site.email}.</p></section>
      <section><h2>2. Uppgifter vi behandlar</h2><p>Vi kan behandla namn, kontaktuppgifter, företagsinformation, projektbeskrivning, teknisk metadata och den korrespondens ni väljer att skicka.</p></section>
      <section><h2>3. Varför uppgifterna används</h2><p>För att svara på förfrågningar, ta fram offert, genomföra avtal, förebygga missbruk och uppfylla rättsliga skyldigheter.</p></section>
      <section><h2>4. Lagring och mottagare</h2><p>Uppgifter sparas endast så länge ändamålet eller lagkrav kräver. Tekniska leverantörer kan behandla data enligt personuppgiftsbiträdesavtal.</p></section>
      <section><h2>5. Analys och lagring i webbläsaren</h2><p>Temaval och integritetsval sparas lokalt. Valfri analys laddas först efter samtycke när det krävs. Inställningen kan återställas genom att rensa webbplatsdata.</p></section>
      <section><h2>6. Era rättigheter</h2><p>Ni kan begära tillgång, rättelse, radering, begränsning eller invända mot behandling. Ni kan även lämna klagomål till Integritetsskyddsmyndigheten.</p></section>
    </article>
  );
}

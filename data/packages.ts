import type { Package } from "@/types";

export const packages: Package[] = [
  {
    slug: "start",
    title: "Digital närvaro Start",
    price: "2 990 kr",
    bestFor: "För företag som redan syns på Google men har en ofullständig eller ojämn digital närvaro.",
    features: [
      { title: "Google Business Profile", description: "Vi kompletterar och ordnar den information kunder möter i Google och Maps." },
      { title: "Recensionssystem", description: "Direktlänk, QR-kod och färdiga meddelanden gör det enkelt att fråga nöjda kunder." },
      { title: "Digital genomgång", description: "Vi granskar Google, sociala profiler, kontaktuppgifter, länkar och kundresan." },
      { title: "Enkel kontaktlänk", description: "En tydlig destination där kunden kan ta nästa steg." },
    ],
    note: "Alla priser är exklusive moms.",
    cta: "Förbättra vår närvaro",
  },
  {
    slug: "hemsida",
    title: "Företagshemsida",
    price: "Från 5 900 kr",
    bestFor: "För företag som behöver en modern, tydlig plats för sina tjänster, projekt och förfrågningar.",
    features: [
      { title: "Mobilanpassad webbplats", description: "Designad för snabb förståelse och enkel kontakt på varje skärm." },
      { title: "Tjänster, projekt och omdömen", description: "En struktur som svarar på kundens viktigaste frågor." },
      { title: "Kontakt- eller offertformulär", description: "Samlar in rätt information och skickar den till er." },
      { title: "Grundläggande SEO", description: "Teknisk och lokal grund, Search Console och korrekt indexering." },
      { title: "Två revisionsrundor", description: "Två samlade, strukturerade tillfällen att förfina innehåll och uttryck." },
    ],
    note: "Slutpriset påverkas av sidantal, funktioner, innehåll, integrationer, språk och befintliga system. Alla priser är exklusive moms.",
    cta: "Bygg vår hemsida",
  },
  {
    slug: "komplett",
    title: "Digital närvaro Komplett",
    price: "8 900 kr",
    label: "Mest värde",
    bestFor: "För företag som vill att hemsida, Google, recensioner och kontaktflöde ska börja arbeta tillsammans.",
    features: [
      { title: "Komplett företagshemsida", description: "En trovärdig bas som presenterar verksamheten och leder kunden vidare." },
      { title: "Google Business Profile", description: "Korrekt och tydlig närvaro i Google Search och Maps." },
      { title: "Recensionssystem", description: "En ärlig, enkel väg för riktiga kunder att lämna omdömen." },
      { title: "Offert- eller kontaktflöde", description: "Samlar bättre underlag innan ni tar första samtalet." },
      { title: "SEO och Search Console", description: "En begriplig teknisk grund och insyn i hur Google hittar webbplatsen." },
      { title: "Domänkoppling och publicering", description: "Vi kopplar och testar. Ni äger domänen." },
    ],
    note: "Alla priser är exklusive moms.",
    cta: "Starta komplett",
  },
  {
    slug: "drift",
    title: "Managed drift",
    price: "490 kr",
    cadence: "/mån",
    bestFor: "För företag som vill slippa sköta webbplatsens teknik efter publicering.",
    features: [
      { title: "Hosting och SSL", description: "Snabb leverans och säker HTTPS-anslutning." },
      { title: "Teknisk övervakning", description: "Vi följer tillgänglighet och viktiga funktioner." },
      { title: "Formulärkontroll och support", description: "Kontroll av kundflöden och hjälp när något inte fungerar." },
      { title: "En mindre ändring", description: "Upp till 20 minuters text- eller bildändring per månad." },
    ],
    note: "Domän, företagsmejl, avancerad SEO och större ändringar ingår inte. Alla priser är exklusive moms.",
    cta: "Håll hemsidan online",
  },
  {
    slug: "lopande",
    title: "Löpande närvaro",
    price: "Från 990 kr",
    cadence: "/mån",
    bestFor: "För företag som vill hålla webbplats och Google-profil levande utan en intern marknadsroll.",
    features: [
      { title: "Managed hosting", description: "Drift, övervakning, formulärtest och mindre webbändringar." },
      { title: "Google-uppdatering", description: "En planerad uppdatering av Google Business Profile per månad." },
      { title: "Recensionsstöd", description: "Grundläggande hjälp att formulera sakliga svar på omdömen." },
      { title: "Månadsöversikt", description: "Kort teknisk sammanfattning och support via mejl." },
    ],
    note: "Avancerad SEO, annonsering, stor innehållsproduktion och redesign ingår inte. Alla priser är exklusive moms.",
    cta: "Håll allt uppdaterat",
  },
];

export const addOns = [
  "Extra sida", "Ytterligare språk", "Bokningsintegration", "Avancerat offertformulär",
  "Extra revisionsrunda", "Produktuppladdning", "Sociala medier-paket", "Löpande lokal SEO",
  "Textproduktion", "Hjälp med bildmaterial", "Företagsmejl", "Analysdashboard", "Specialintegrationer",
];

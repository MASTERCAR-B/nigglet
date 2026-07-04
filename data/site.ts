const env = (key: string, fallback: string) => process.env[key] || fallback;

export const site = {
  name: env("NEXT_PUBLIC_AGENCY_NAME", "digify web"),
  url: env("NEXT_PUBLIC_SITE_URL", "https://example.se"),
  phone: env("NEXT_PUBLIC_PHONE", "073-655 47 86"),
  phoneHref: env("NEXT_PUBLIC_PHONE", "+46736554786").replace(/[\s-]/g, ""),
  email: env("NEXT_PUBLIC_EMAIL", "rayn.hasan786@gmail.com"),
  address: env("NEXT_PUBLIC_ADDRESS", "Sverige"),
  organizationNumber: env("NEXT_PUBLIC_ORGANIZATION_NUMBER", "Organisationsnummer anges här"),
  description:
    "Digital byrå för svenska företag. Hemsidor, lokal synlighet, recensioner och smarta kundflöden i ett sammanhängande system.",
};

export const navigation = [
  { href: "/tjanster", label: "Tjänster" },
  { href: "/paket", label: "Paket" },
  { href: "/projekt", label: "Projekt" },
  { href: "/#process", label: "Så fungerar det" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
];

export const trustPoints = [
  "Byggt för svenska företag",
  "Tydliga priser",
  "Ni äger domän och konton",
  "Två revisionsrundor",
  "Inga onödiga tekniska uttryck",
  "Tydlig projektprocess",
  "Fakturering genom Frilans Finans",
  "Managed drift som tillval",
];

export const processSteps = [
  {
    number: "01",
    title: "Vi förstår nuläget",
    text: "Ett fokuserat samtal om verksamheten, kunderna och vad som faktiskt behöver fungera bättre.",
  },
  {
    number: "02",
    title: "Ni ser riktningen tidigt",
    text: "Vi tar fram struktur och en visuell prototyp innan hela lösningen byggs.",
  },
  {
    number: "03",
    title: "Vi bygger och förfinar",
    text: "Utveckling, innehåll och två tydliga revisionsrundor utan möten för mötenas skull.",
  },
  {
    number: "04",
    title: "Allt kopplas ihop",
    text: "Domän, Google, formulär och mätning testas före en lugn och kontrollerad publicering.",
  },
];

export const faqs = [
  {
    q: "Hur snabbt kan en hemsida bli klar?",
    a: "En fokuserad företagshemsida tar vanligtvis två till fyra veckor från komplett underlag. Specialfunktioner och större innehållsmängder kan ta längre tid.",
  },
  {
    q: "Äger vi hemsidan och domänen?",
    a: "Ja. Ni ska normalt stå som ägare av domänen och era externa konton. Vi dokumenterar vad som används och hjälper till med kopplingarna.",
  },
  {
    q: "Kan ni garantera en viss placering på Google?",
    a: "Nej. Vi bygger en sund teknisk och lokal grund, men placering påverkas också av konkurrens, relevans, avstånd, rykte, innehåll och tid.",
  },
  {
    q: "Måste vi köpa löpande drift?",
    a: "Nej. Managed drift är ett tydligt tillval för den som vill slippa tekniskt ansvar. Återkommande kostnader visas alltid separat.",
  },
];

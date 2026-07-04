# digify web — Butter OS

En produktionsklar Next.js-webbplats för **digify web**, byggd för svenska lokala företag. Identiteten kombinerar varm skandinavisk återhållsamhet med taktila ytor, redaktionell typografi och en cirkulär temaövergång.

## Kom igång

Krav: Node.js 20.9 eller senare och pnpm.

```bash
pnpm install
pnpm dev
```

Öppna `http://localhost:3000`.

Produktionskontroll:

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

## Miljövariabler

Kopiera `.env.example` till `.env.local`. Alla värden är valfria i utveckling; appen kraschar inte om de saknas.

- `NEXT_PUBLIC_SITE_URL`: skarp domän, inklusive `https://`
- `NEXT_PUBLIC_AGENCY_NAME`: skriver över `digify web`
- `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS`, `NEXT_PUBLIC_ORGANIZATION_NUMBER`: centrala kontaktuppgifter
- `CONTACT_FORM_RECIPIENT`: mottagare för formulärmejl
- `RESEND_API_KEY`: aktiverar Resend
- `GOOGLE_APPS_SCRIPT_WEBHOOK`: alternativ eller komplement till Resend
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`: för en framtida analysintegration
- `NEXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION`: verifieringskod för Google Search Console

Grundvärden finns i `data/site.ts`. Uppdatera telefon och mejl där eller via miljövariabler.

## Innehåll

- Tjänster: `data/services.ts`
- Paket och tillägg: `data/packages.ts`
- Projekt: `data/projects.ts`
- Identitet, navigation, process, FAQ och trygghetspunkter: `data/site.ts`
- Grundarprofil: `app/om-oss/page.tsx`

Ett nytt projekt behöver ett unikt `slug`, en live-URL och projektdata i `data/projects.ts`. Lägg till en publik `repoUrl` om källkoden ska visas. Den dynamiska projektsidan, live-förhandsvisningen och sitemap skapas automatiskt.

Porträttytan för Rayn Hasan är avsiktlig. Ersätt `.team__portrait` med en optimerad bild via `next/image` när fotografiet finns.

## Kontaktformulär

Formuläret valideras både i webbläsaren och på servern med Zod. Det innehåller honeypot, enkel minnesbaserad begränsning till fem försök per tio minuter och säkra felmeddelanden.

### Resend

Sätt `RESEND_API_KEY` och `CONTACT_FORM_RECIPIENT`. Byt sedan `onboarding@resend.dev` i `app/api/contact/route.ts` mot en verifierad avsändardomän före skarp drift. En intern notifiering och automatisk svensk bekräftelse skickas.

### Google Apps Script

Sätt `GOOGLE_APPS_SCRIPT_WEBHOOK` till URL:en för en publicerad Apps Script-webbapp som accepterar JSON via POST. Hela det validerade formulärobjektet skickas. Resend och webhook kan användas samtidigt.

För Nodemailer, CRM eller annan leverantör: lägg en separat providerfunktion i `app/api/contact/route.ts` efter valideringen. I produktion svarar endpointen tydligt om ingen leverantör är ansluten.

## Temaövergång

Temat sätts av ett inline-skript i `<head>` före React laddas, vilket förhindrar en ljus blinkning. `ThemeToggle` mäter kontrollens verkliga position, beräknar radien till det yttersta hörnet och använder View Transitions API med `clip-path: circle()`. Det gamla temat står still medan det nya växer fram. Scrollpositionen påverkas inte.

Webbläsare utan View Transitions API får ett omedelbart, funktionellt byte. `prefers-reduced-motion` använder samma fallback. Temat sparas i `localStorage`.

## Analys och integritet

Samtyckeskomponenten lagrar ett lokalt val men laddar ingen analys på egen hand. Anslut Google Analytics eller annan samtyckeskrävande analys till händelsen `privacy-choice` och ladda endast när `event.detail === "analytics"`. Plausible kan konfigureras enligt vald, juridiskt granskad integritetsmodell.

Integritetspolicy och villkor är uttryckligen markerade som redigerbara utkast och måste granskas professionellt före produktion.

## Prestanda och tillgänglighet

- Ingen tung WebGL- eller videobakgrund
- GPU-vänliga transform- och clip-path-effekter
- Pekarrörelser uppdaterar CSS-variabler utan React-renderingar
- Anpassad markör stängs av på touch och vid reducerad rörelse
- Rörelse, marquee och orbit stoppas i reducerat läge
- Mobila layouter är omkomponerade, inte bara krympta
- Menyn låser body-scroll och flyttar fokus till stängknappen
- Accordions använder riktiga knappar, `aria-expanded` och `aria-controls`

För att göra sidan ännu lugnare: ta bort `CustomCursor` i `app/layout.tsx` och animationerna på `.ecosystem__orbit` samt `.trust-strip__track`.

## Vercel

1. Lägg projektet i ett Git-repository.
2. Importera repositoryt i Vercel.
3. Ange miljövariabler under Project Settings → Environment Variables.
4. Kontrollera att `NEXT_PUBLIC_SITE_URL` använder den skarpa domänen.
5. Verifiera Resend-domänen och uppdatera avsändaren.
6. Kör en riktig formulärleverans efter deployment.

Vercel identifierar Next.js och använder `pnpm build` automatiskt.

## Felsökning

- **Typsnitt laddas inte:** kontrollera nätverksåtkomst vid första build; Next bäddar in Google-fonterna.
- **Formuläret säger att det inte är anslutet:** sätt webhook eller både Resend-nyckel och mottagare.
- **Mejl avvisas:** verifiera avsändardomän hos Resend och byt testadressen.
- **Temat återställs:** kontrollera att webbläsaren tillåter lokal lagring.
- **Temaeffekten är omedelbar:** webbläsaren saknar View Transitions eller reducerad rörelse är aktiv.
- **Metadata visar exempeldomän:** sätt `NEXT_PUBLIC_SITE_URL`.

## Före lansering

Ersätt platshållarna för telefon, e-post, organisationsnummer, adress och teammedlem. Granska juridiska texter. Anslut och provskicka formuläret. Lägg in riktiga projektbilder och kontrollera alla externa tjänstevillkor och återkommande kostnader.

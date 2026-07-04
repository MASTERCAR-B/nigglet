# Design Brief — digify-web upgrade

## User direction (verbatim)

> "the person who made this didnt download any photos for the animations, its all html, and basic code, animations look AI-ish, overall website animations look the same. This section doesnt have any images nor anything [the 'elektriker nära mig' Google mock] — just pure html. Looks horrible. Your goal is to improve this website while keeping the essence but ultimately making it extremely better by adding professional stuff. If you have any doubts, check websites like apple, google ads, etc for frontend animations examples."

## References

- **Apple product pages** — scroll-driven storytelling: sticky sections, scroll-scrubbed transforms, one strong motion moment per section, real product imagery with depth, restraint everywhere else.
- **Google Ads marketing pages** — realistic in-browser/in-phone product UI mockups with real content (photos, ratings, maps), animated as the page scrolls; motion demonstrates the product, it doesn't decorate.
- **Kept from the current site (the "essence")**: warm ecru/cream palette, black ink text, Manrope + Instrument Serif italic editorial typography, Swedish plain-spoken copy, numbered sections, the live-iframe project cards (these already look real and good).

## Anti-references (what the user rejected)

1. The "problem" section phone mock: flat beige card, fake "Google" text header, two result rows with **empty gray/gold squares where photos should be**. Reads as a wireframe.
2. The hero "ecosystem" orbit: abstract labeled chips (Hemsida/Google/Recensioner/Offert/Socialt) orbiting a black disc — pure HTML shapes, no real content anywhere.
3. **Uniform motion**: every section animates identically (same fade-up Reveal). "Animations look AI-ish, overall website animations look the same."

## Real data (measured)

- Site: "digify web", Swedish digital agency for small local businesses. All copy is Swedish.
- 10 services, 3+N packages (3 previewed on home), 4 process steps, 4 FAQs, 8 trust points.
- 3 projects with **live demo URLs** (resturaung-demo / demo-snickarweb / demo-barberweb .vercel.app) already rendered as scaled iframes in browser-chrome mockups — real content, keep this pattern.
- Target customers referenced in copy: electricians, builders/carpenters, barbers, restaurants (Swedish local trades).
- Zero image files in the repo today. Fonts: Manrope (sans) + Instrument Serif (accent italic).
- Stack: Next.js 16 App Router, single global CSS file (762 lines), no animation library, custom cursor + magnetic buttons already present.

## Chosen direction (one paragraph)

Keep the warm editorial Swedish identity — ecru, ink, serif italics, numbered sections — and replace the abstract HTML shapes with *real, evidence-style content*: professional photography of the trades the copy talks about (self-hosted, licensed from Unsplash), a realistic Google local-search phone mockup with actual thumbnails, ratings and opening hours, and richer live-content cards in the hero. Replace the single uniform fade-up with a small choreographed motion system (Motion library: scroll-linked parallax, masked line-by-line text reveals, staggered groups, one scroll-scrubbed "hero moment" in the problem section) so each section has its own distinct but related movement — Apple-style restraint, Google-Ads-style "show the product working".

## Acceptance

Only the user accepts. Agent reviews are defect-hunting only (overflow, contrast, broken layout/motion, console errors) — never beauty grading. Evidence for "done": fresh full-page screenshots after the last edit, viewed, plus typecheck/lint/build passing.

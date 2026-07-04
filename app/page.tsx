import Link from "next/link";
import { HeroEcosystem } from "@/components/home/HeroEcosystem";
import { ServiceList } from "@/components/services/ServiceList";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Accordion } from "@/components/ui/Accordion";
import { faqs, processSteps, trustPoints } from "@/data/site";
import { packages } from "@/data/packages";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="hero__copy">
          <p className="eyebrow"><span className="status-dot" /> Digital byrå för företag som vill synas, förstås och väljas.</p>
          <h1>Vi bygger hela vägen mellan ett <em>Google-sök</em> och en ny kund.</h1>
          <p className="hero__lead">Hemsidor, lokal synlighet, recensioner, offertflöden och innehåll — samlat i ett digitalt system som gör företaget enklare att hitta och kontakta.</p>
          <div className="hero__actions">
            <MagneticLink href="/tjanster">Utforska våra tjänster</MagneticLink>
            <MagneticLink href="/projekt" variant="secondary">Se vad vi har byggt</MagneticLink>
          </div>
        </div>
        <HeroEcosystem />
        <div className="hero__foot">
          <span>Stockholm · Sverige</span>
          <span>Rulla för att utforska</span>
          <span>© 2026</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Trygghet">
        <div className="trust-strip__track">
          {[...trustPoints, ...trustPoints].map((point, index) => <span key={`${point}-${index}`}><i />{point}</span>)}
        </div>
      </section>

      <section className="problem shell section">
        <Reveal className="problem__heading">
          <SectionLabel index="01">Glappet</SectionLabel>
          <h2>Bra företag förlorar kunder <em>innan telefonen ens ringer.</em></h2>
        </Reveal>
        <div className="problem__grid">
          <div className="problem__meter">
            <div className="problem__phone">
              <div className="search-ui">
                <span>Google</span>
                <div>elektriker nära mig <b>×</b></div>
                <small>Tre företag hittades</small>
              </div>
              <div className="search-result search-result--muted"><i /><span><b>Okänd firma</b><small>Inga bilder · otydliga tider</small></span></div>
              <div className="search-result"><i /><span><b>Ett tydligt alternativ</b><small>Webbplats · 4,8 ★ · Ring</small></span></div>
            </div>
          </div>
          <div className="problem__copy">
            <p className="lead">Ni kan göra ett utmärkt jobb och ändå väljas bort på trettio sekunder.</p>
            <div className="problem__list">
              {[
                ["01", "Hemsidan känns gammal eller saknas"],
                ["02", "Google-profilen ger inga tydliga svar"],
                ["03", "Kunden hittar inga aktuella projekt eller omdömen"],
                ["04", "Det är för svårt att be om offert i mobilen"],
              ].map(([number, text]) => <div key={number}><span>{number}</span><p>{text}</p></div>)}
            </div>
            <p>Vi täpper till glappen och låter varje del stärka nästa. Inga magiska löften — bara en bättre väg från nyfiken till kontakt.</p>
          </div>
        </div>
      </section>

      <section className="services-home section">
        <div className="shell">
          <Reveal className="section-intro">
            <SectionLabel index="02">Ett sammanhängande system</SectionLabel>
            <h2>Inte bara en hemsida. <em>Hela vägen runt den.</em></h2>
            <p>Välj en del eller koppla ihop flera. Vi förklarar vad varje tjänst gör, vad som ingår och var gränserna går.</p>
          </Reveal>
          <ServiceList compact />
          <div className="section-link"><Link href="/tjanster">Utforska alla tio tjänster <span>↗</span></Link></div>
        </div>
      </section>

      <section className="packages-preview shell section">
        <Reveal className="section-intro section-intro--split">
          <div><SectionLabel index="03">Paket</SectionLabel><h2>Begripliga priser. <em>Synliga gränser.</em></h2></div>
          <p>Vi visar återkommande kostnader separat och berättar vad som påverkar slutpriset. Alla priser är exklusive moms.</p>
        </Reveal>
        <div className="package-peek">
          {packages.slice(0, 3).map((item, index) => (
            <Link href="/paket" className={item.label ? "is-featured" : ""} key={item.slug}>
              <span>0{index + 1}</span>
              {item.label && <small>{item.label}</small>}
              <h3>{item.title}</h3>
              <p>{item.bestFor}</p>
              <strong>{item.price}</strong>
              <i>Se innehåll ↗</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="projects-home section">
        <div className="shell">
          <Reveal className="section-intro section-intro--split">
            <div><SectionLabel index="04">Utvalda projekt</SectionLabel><h2>Idéer som går att <em>känna och använda.</em></h2></div>
            <p>Tre kompletta demos för restaurang, byggföretag och barberare. Öppna dem live och testa flödena själv.</p>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
        </div>
      </section>

      <section id="process" className="process shell section">
        <Reveal className="section-intro">
          <SectionLabel index="05">Så fungerar det</SectionLabel>
          <h2>Från första samtal till <em>något som arbetar.</em></h2>
        </Reveal>
        <div className="process__list">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <i aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="faq shell section">
        <div className="faq__heading">
          <SectionLabel index="06">Vanliga frågor</SectionLabel>
          <h2>Raka svar innan <em>vi börjar.</em></h2>
          <p>Hittar ni inte svaret? <Link href="/kontakt">Skicka frågan direkt.</Link></p>
        </div>
        <div className="faq__list">
          {faqs.map((item) => <Accordion key={item.q} title={item.q}><p>{item.a}</p></Accordion>)}
        </div>
      </section>

      <section className="closing shell">
        <p>Det börjar inte med teknik.</p>
        <h2>Det börjar med vad kunden behöver <em>förstå</em> för att välja er.</h2>
        <MagneticLink href="/kontakt">Berätta vad ni vill förbättra</MagneticLink>
      </section>
    </>
  );
}

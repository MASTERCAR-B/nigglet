import { Fragment } from "react";
import Link from "next/link";
import { HeroEcosystem } from "@/components/home/HeroEcosystem";
import { SearchPhone } from "@/components/home/SearchPhone";
import { CraftBand } from "@/components/home/CraftBand";
import { ServiceList } from "@/components/services/ServiceList";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { Reveal, Stagger, StaggerItem, MaskLines } from "@/components/ui/motion";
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
          <SearchPhone />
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
        <Stagger className="package-peek" gap={0.12}>
          {packages.slice(0, 3).map((item, index) => (
            <StaggerItem variant="scale" key={item.slug}>
              <Link href="/paket" className={item.label ? "is-featured" : ""}>
                <span>0{index + 1}</span>
                {item.label && <small>{item.label}</small>}
                <h3>{item.title}</h3>
                <p>{item.bestFor}</p>
                <strong>{item.price}</strong>
                <i>Se innehåll ↗</i>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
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

      <CraftBand />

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
        <Reveal variant="fade"><p>Det börjar inte med teknik.</p></Reveal>
        <MaskLines
          lines={[
            <Fragment key="1">Det börjar med vad</Fragment>,
            <Fragment key="2">kunden behöver <em>förstå</em></Fragment>,
            <Fragment key="3">för att välja er.</Fragment>,
          ]}
        />
        <Reveal variant="fade" delay={0.35}><MagneticLink href="/kontakt">Berätta vad ni vill förbättra</MagneticLink></Reveal>
      </section>
    </>
  );
}

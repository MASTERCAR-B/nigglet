import { Fragment } from "react";
import Image from "next/image";
import { MaskLines, Parallax, Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

const facts: Array<[string, string]> = [
  ["10", "specialiserade tjänster"],
  ["2", "revisionsrundor i varje projekt"],
  ["2–4", "veckor till lansering"],
];

export function CraftBand() {
  return (
    <section className="craft-band" aria-label="Hantverk och detaljer">
      <Parallax className="craft-band__media" speed={48}>
        <Image
          src="/images/carpenter-work.jpg"
          alt="Äldre träsnidare arbetar vid sin bänk i en mörk verkstad, upplyst av en enda varm lampa"
          fill
          sizes="100vw"
        />
      </Parallax>
      <div className="craft-band__scrim" aria-hidden="true" />
      <div className="craft-band__grain" aria-hidden="true" />
      <div className="craft-band__content shell">
        <Reveal variant="fade" amount={0.4}>
          <p className="craft-band__eyebrow">Byggt för riktiga verksamheter</p>
        </Reveal>
        <MaskLines
          className="craft-band__statement"
          lines={[
            <Fragment key="1">Hantverket syns i detaljerna —</Fragment>,
            <em key="2">även de digitala.</em>,
          ]}
        />
        <Stagger className="craft-band__facts" gap={0.12} amount={0.4}>
          {facts.map(([value, label]) => (
            <StaggerItem key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

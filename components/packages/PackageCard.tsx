import Link from "next/link";
import type { Package } from "@/types";
import { Accordion } from "@/components/ui/Accordion";

export function PackageCard({
  item,
  kind,
  hero = false,
}: {
  item: Package;
  kind: "project" | "ongoing";
  hero?: boolean;
}) {
  return (
    <article className={`package-card ${item.label ? "package-card--featured" : ""} ${hero ? "package-card--hero" : ""} package-card--${kind}`}>
      <div className="package-card__top">
        <div className="package-card__eyebrows">
          <span>{kind === "project" ? "Engångsprojekt" : "Löpande tjänst"}</span>
          {item.label && <span className="package-card__label">{item.label}</span>}
        </div>
        <h2>{item.title}</h2>
        <p>{item.bestFor}</p>
      </div>
      <div className="package-card__price">
        <strong>{item.price}</strong>{item.cadence && <span>{item.cadence}</span>}
      </div>
      <div className="package-card__features">
        {item.features.map((feature, index) => (
          <Accordion key={feature.title} title={feature.title} defaultOpen={index === 0 && Boolean(item.label)}>
            <p>{feature.description}</p>
          </Accordion>
        ))}
      </div>
      <p className="package-card__note">{item.note}</p>
      <Link href={`/kontakt?paket=${item.slug}`} className="button button--primary">
        <span>{item.cta}</span><span className="button__arrow">↗</span>
      </Link>
    </article>
  );
}

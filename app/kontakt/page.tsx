import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Kontakt", description: "Berätta vad ni vill förbättra. digify web återkommer normalt inom en arbetsdag." };

export default function ContactPage() {
  return (
    <div className="page shell contact">
      <header className="page-hero page-hero--split">
        <div><SectionLabel>Starta ett projekt</SectionLabel><h1>Berätta vad som borde <em>fungera bättre.</em></h1></div>
        <div><p>Ni behöver inte ha en färdig kravlista. Beskriv nuläget, så hjälper vi er att hitta en rimlig startpunkt.</p><span className="response-time"><i /> Normalt svar inom en arbetsdag</span></div>
      </header>
      <div className="contact__grid">
        <ContactForm />
        <aside className="contact__aside">
          <div><span>Snabb kontakt</span><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:${site.phoneHref}`}>{site.phone}</a><a href={`sms:${site.phoneHref}`}>Skicka SMS ↗</a></div>
          <div><span>Hellre ett samtal?</span><p>En bokningslänk kan kopplas hit. Tills dess går det bra att ringa eller skicka ett kort mejl.</p><a href={`mailto:${site.email}?subject=Boka ett första samtal`}>Föreslå en tid ↗</a></div>
        </aside>
      </div>
    </div>
  );
}

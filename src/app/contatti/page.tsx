import type { Metadata } from "next";
import Container from "@/components/Container";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import LegalNotice from "@/components/LegalNotice";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: siteContent.pages.contatti.meta.title,
  description: siteContent.pages.contatti.meta.description,
  alternates: {
    canonical: "/contatti",
  },
};

export default function ContattiPage() {
  const { hero, info, form } = siteContent.pages.contatti;
  const { footer } = siteContent;
  return (
    <Container>
      <Section title={hero.title} description={hero.subtitle}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <div>
              <h3 className="text-lg font-semibold">{form.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                {form.helper}
              </p>
            </div>
            <ContactForm />
          </div>
          <div className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-5 shadow-sm">
            <div>
              <h3 className="text-lg font-semibold">{info.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                {info.text}
              </p>
            </div>
            <div className="space-y-2 text-sm text-[var(--color-ink-soft)]">
              <p>{footer.address}</p>
              <LegalNotice />
              <p>Rispondiamo alle richieste arrivate dal form e nelle call programmate: ti ricontattiamo entro 1-2 giorni.</p>
            </div>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-ink-soft)]">
              <p className="font-semibold text-[var(--color-ink)]">Preferisci un messaggio diretto?</p>
              <p>Usa il form accanto o prenota una call per raccontarci il progetto.</p>
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}

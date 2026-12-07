import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Plans from "@/components/Plans";
import { siteContent } from "@/content/siteContent";

export const metadata: Metadata = {
  title: siteContent.pages.servizi.meta.title,
  description: siteContent.pages.servizi.meta.description,
  keywords: [
    ...siteContent.seo.primaryKeywords,
    "servizi sviluppo software",
    "consulenza sviluppo software",
    "delivery software enterprise",
    "governance progetto software",
    "sviluppo software con AI",
    "ai engineering",
    "governance AI sviluppo software",
    "automazione coding",
    "quality gate software",
  ],
  alternates: {
    canonical: "/servizi",
  },
};

export default function ServiziPage() {
  const { hero, sections, serviceList, plans } = siteContent.pages.servizi;

  return (
    <Container>
      <Section title={hero.title} description={hero.subtitle}>
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((item) => (
            <Card key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Plans title={plans.title} description={plans.text} items={plans.items} />

      <Section title="Servizi nel dettaglio">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((item) => (
            <Card key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Section title="Approfondimenti">
        <div className="flex flex-col gap-3 text-sm text-[var(--color-ink-soft)]">
          <Link href="/blog/integrazioni-api-crm-erp">
            Integrazioni API tra CRM ed ERP: errori comuni e come evitarli
          </Link>
          <Link href="/blog/sviluppo-software-su-misura-pmi">
            Sviluppo software su misura per medie e grandi imprese: quando conviene davvero
          </Link>
          <Link href="/blog/ai-in-azienda-casi-uso-pmi">
            AI in azienda: 5 casi d&apos;uso concreti per medie e grandi imprese
          </Link>
        </div>
      </Section>
    </Container>
  );
}

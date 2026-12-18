import { siteContent } from "@/content/siteContent";
import { cn } from "@/lib/cn";

const { brand, legal } = siteContent;

export const legalAddress = `${legal.streetAddress} – ${legal.postalCode} ${legal.city} (${legal.province})`;

// Una sola stringa: così la dicitura finisce nell'HTML come testo contiguo,
// senza i commenti che React inserisce fra testo ed espressioni.
export const legalNoticeText = `${brand.name} è un marchio di ${legal.name} — ${legalAddress} — P.IVA ${legal.vatId}`;

export const dataControllerText = `Il titolare del trattamento è ${legal.name} (${brand.name} è un marchio di ${legal.name}), con sede in ${legalAddress}, P.IVA ${legal.vatId}.`;

type LegalNoticeProps = {
  className?: string;
};

// Dicitura legale in testo HTML: la ragione sociale deve comparire
// nelle pagine così come è dichiarata (verifica aziendale Meta).
export default function LegalNotice({ className }: LegalNoticeProps) {
  return <p className={cn(className)}>{legalNoticeText}</p>;
}

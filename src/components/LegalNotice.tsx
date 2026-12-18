import { siteContent } from "@/content/siteContent";
import { cn } from "@/lib/cn";

const { brand, legal } = siteContent;

export const legalAddress = `${legal.streetAddress} – ${legal.postalCode} ${legal.city} (${legal.province})`;

type LegalNoticeProps = {
  className?: string;
};

// Dicitura legale in testo HTML: la ragione sociale deve comparire
// nelle pagine così come è dichiarata (verifica aziendale Meta).
export default function LegalNotice({ className }: LegalNoticeProps) {
  return (
    <p className={cn(className)}>
      {brand.name} è un marchio di {legal.name} — {legalAddress} — P.IVA{" "}
      {legal.vatId}
    </p>
  );
}

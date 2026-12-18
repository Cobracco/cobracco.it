import { siteContent } from "@/content/siteContent";

// Le parti dell'anteprima social che OGNI pagina deve ripetere.
//
// Next.js non fonde i metadati annidati: quando una pagina dichiara un proprio blocco
// `openGraph`, quello del layout viene SOSTITUITO per intero. Il 18/12/2026 la home e
// /freelance-sviluppatore-software dichiaravano solo title, description e url, e così
// perdevano immagine, siteName, locale e type: condividere la home su Facebook, LinkedIn o
// WhatsApp dava un'anteprima senza immagine. Stesso difetto su blog e progetti strategici,
// che perdevano anche twitter:image.
//
// Tenere i valori qui, in un posto solo, è ciò che impedisce alle pagine di divergere di nuovo.
// Una pagina che dichiara openGraph o twitter parte da queste basi e aggiunge i propri campi.
//
// Niente `as const` sugli oggetti: renderebbe `images` una tupla readonly, che i tipi di
// Next.js (TwitterImage[]) rifiutano.

const OG_IMAGE_URL = "/logos/cobracco-og.png";

export const ogImage = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: `${siteContent.brand.name} - sviluppo software`,
};

export const openGraphBase = {
  siteName: siteContent.brand.name,
  locale: "it_IT",
  images: [ogImage],
};

export const twitterBase = {
  card: "summary_large_image" as const,
  images: [OG_IMAGE_URL],
};

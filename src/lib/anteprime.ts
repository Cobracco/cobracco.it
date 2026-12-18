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

// Per le rotte che hanno un `opengraph-image.tsx` accanto alla pagina: Next.js genera
// un'immagine su misura per quel contenuto, ma un `images` scritto nei metadati **vince** sul
// file e la cancella. Il 18/12/2026 è successo: aggiungendo il logo ai metadati del blog, i
// dieci articoli hanno perso l'immagine generata con il loro titolo e si sono ritrovati tutti
// con lo stesso logo. Dove il file c'è, qui NON si mette `images`.
export const openGraphSenzaImmagine = {
  siteName: siteContent.brand.name,
  locale: "it_IT",
};

export const ogImage = {
  url: OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: `${siteContent.brand.name} - sviluppo software`,
};

// Per le rotte che NON generano un'immagine propria: porta anche il logo.
export const openGraphBase = {
  ...openGraphSenzaImmagine,
  images: [ogImage],
};

// Qui NON si mette `images`, e vale la stessa ragione di `openGraphSenzaImmagine`, su un altro
// campo. Il logo scritto qui arrivava a TUTTE le pagine, comprese le undici che generano
// un'immagine propria: i dieci articoli e /progetti-strategici dichiaravano `og:image` con la
// loro immagine e `twitter:image` con il logo, così su X — che preferisce il proprio tag —
// mostravano il logo, mentre su Facebook e LinkedIn l'immagine giusta. Misurato il 18/12/2026
// su 11 pagine. È il pezzo che la riparazione del blog (PR #10) aveva lasciato indietro: aveva
// sistemato la metà `openGraph` e non questa.
//
// Senza `images` il tag non sparisce: **Next.js riempie `twitter:image` con `og:image`**
// quando non gli si dice altro (misurato il 18/12/2026 su 30 pagine: le 11 con immagine
// generata ora dichiarano la propria anche a X, le altre 19 il logo, e `twitter:image` resta
// presente su 30 pagine su 30). Quindi non ci si appoggia nemmeno al ripiego di X, che pure
// esiste ed è documentato. L'unico tag senza sostituto Open Graph è `card`, e infatti resta.
export const twitterBase = {
  card: "summary_large_image" as const,
};

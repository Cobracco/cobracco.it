// La lettura del corpo di un modulo, senza dipendere da Next.
//
// Sta in un file suo e non in `corpo.ts` per una ragione pratica: quello importa
// `next/server`, che fuori dal bundler non si risolve, e un test con `node --test` non
// riuscirebbe nemmeno a importarlo. Una funzione pura non ha motivo di trascinarsi dietro il
// framework, e tenerla separata è ciò che la rende provabile.

/**
 * L'oggetto di un corpo JSON di cui non ci si fida, oppure `null` se non è un oggetto.
 *
 * `JSON.parse` accetta anche `null`, `42`, `"ciao"` e `[]`: sono JSON validi ma non sono un
 * modulo, e leggerci dentro un campo solleva («cannot read properties of null») o restituisce
 * qualcosa di inatteso. Nella rotta dei contatti quell'eccezione finiva nel `catch` generale e
 * diventava un **500 «Errore durante l'invio»**: il sito si accusava di un guasto per una
 * richiesta scritta male da chi chiamava. Misurato in produzione il 18/12/2026 — corpo vuoto,
 * `non json` e `null` davano tutti 500 — e un 5xx fa anche scattare gli allarmi di chi guarda i
 * log, nascondendo i guasti veri.
 *
 * Gli array sono esclusi di proposito: `[]` è un oggetto per `typeof`, ma non è un modulo.
 */
export function oggettoDelCorpo(grezzo: unknown): Record<string, unknown> | null {
  if (typeof grezzo !== "object" || grezzo === null || Array.isArray(grezzo)) {
    return null;
  }

  return grezzo as Record<string, unknown>;
}

/**
 * Rende un testo di chi scrive innocuo dentro dell'HTML.
 *
 * Le email del modulo contatti sono HTML, e nome, email, messaggio, IP e User-Agent ci finivano
 * dentro così com'erano: chiunque poteva scrivere `<a href="...">` o un'immagine remota nel
 * proprio nome e vederseli *renderizzare* nella posta del titolare. CodeQL lo segnala come
 * `js/xss`, gravità alta, avvisi #1 e #2 del 29/01/2026.
 *
 * Nessuno di quei cinque valori è attendibile: i primi tre li scrive chi compila il modulo, e
 * anche gli ultimi due, che sembrano dati tecnici del server, arrivano da intestazioni HTTP
 * (`x-forwarded-for` e `user-agent`) e si scrivono a piacere.
 *
 * La `&` va sostituita per prima, altrimenti rovinerebbe le entità scritte dopo.
 */
export function scappaHtml(testo: string): string {
  return testo
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

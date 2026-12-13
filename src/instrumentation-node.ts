import { configurazioneMancante } from "./lib/configurazione";

/**
 * Se manca una voce obbligatoria il server esce subito, dicendo quale. Su Cloud Run una
 * revisione che non parte non riceve traffico e quella di prima resta in servizio: è il
 * comportamento voluto, al posto di un sito «sano» che perde le richieste dei moduli.
 *
 * Vale solo in produzione (`next start`, o il server dell'immagine): in sviluppo si lavora
 * anche senza posta, e durante `next build` la configurazione non c'è per definizione.
 */
export function controllaLaConfigurazione() {
  if (process.env.NODE_ENV !== "production") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  const mancano = configurazioneMancante(process.env);
  if (mancano.length === 0) return;

  // Una riga JSON con `severity`: Cloud Logging la mostra come errore grave, non come testo.
  console.error(
    JSON.stringify({
      severity: "CRITICAL",
      message: `Configurazione incompleta, il sito non parte. Mancano: ${mancano.join(", ")}`,
      mancano,
    })
  );
  process.exit(1);
}

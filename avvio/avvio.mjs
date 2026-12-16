// Come parte il sito nell'immagine: PRIMA il controllo della configurazione, POI il server.
//
// L'ordine è il punto. Il controllo stava in `instrumentation.ts`, ma Next comincia ad
// ascoltare un attimo prima di eseguirlo: l'istanza risultava pronta, riceveva traffico e
// subito dopo cadeva (visto sull'emulatore il 13/12/2026: «2/2 Running», un riavvio, e la
// batteria che dava C09 rosso). Qui, se manca una voce, la porta non viene mai aperta: su
// Cloud Run la revisione nuova non diventa pronta e quella di prima resta in servizio.
//
// È lo stesso processo che poi serve le richieste (nessuna shell in mezzo): SIGTERM arriva a
// Next come prima.
import { configurazioneMancante } from "./configurazione.mjs";

const mancano = configurazioneMancante(process.env);
if (mancano.length > 0) {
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

await import("../server.js");

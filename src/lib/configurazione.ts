// La configurazione senza la quale i moduli del sito perdono le richieste in silenzio.
//
// Prima di questo file un SMTP_HOST mancante non fermava niente: nodemailer ripiegava su
// localhost, ogni invio falliva con un errore generico e /health continuava a dire «ok». Lo si
// scopriva quando un cliente aveva scritto e nessuno aveva ricevuto. Su Cloud Run la
// configurazione arriva da Secret Manager, e un nome sbagliato è un errore facile: per questo
// il controllo si fa una volta sola, all'avvio (src/instrumentation.ts), e il sito non parte.
//
// SMTP_PORT non è qui: le rotte usano 587 se manca. BLOG_API_KEY nemmeno: senza, la
// pubblicazione degli articoli risponde 401 a tutti, che è il modo sicuro di essere spenta.

type Ambiente = Record<string, string | undefined>;

const presente = (v: string | undefined) => typeof v === "string" && v.trim() !== "";

/** I nomi delle voci obbligatorie che mancano; vuoto se c'è tutto. */
export function configurazioneMancante(env: Ambiente): string[] {
  const mancano = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].filter((nome) => !presente(env[nome]));
  // Destinatario e mittente hanno due nomi ammessi, come nelle rotte dei moduli.
  if (!presente(env.SMTP_TO) && !presente(env.CONTACT_TO)) mancano.push("CONTACT_TO");
  if (!presente(env.SMTP_FROM) && !presente(env.CONTACT_FROM)) mancano.push("CONTACT_FROM");
  return mancano;
}

// Il limite di frequenza dei moduli (/api/contact e /api/candidature).
//
// PERCHE' NON UNA Map IN MEMORIA. Su Cloud Run le istanze sono molte e nascono e muoiono: un
// conto tenuto nel processo vale per istanza, e con N istanze il limite di 10 ne lascia
// passare 10 per N (contratto C08). Misurato il 14/12/2026 sull'emulatore: 24 richieste su 2
// istanze, 20 passate. Le due rotte avevano ciascuna la propria copia della stessa formula
// (regola 5 e 9 del progetto): ora c'e' questa sola.
//
// DOVE STA IL CONTO. In Redis, che la piattaforma da' a ogni progetto: l'indirizzo arriva
// nella variabile REDIS_URL, dal segreto `gcl-servizi` (vedi gcl/servizio.yaml). Il sito non
// aveva un client Redis e non ne aggiunge uno: il protocollo per questo uso e' una manciata di
// righe, e una dipendenza in piu' da tenere aggiornata costa piu' di cosi'.
//
// UNA CONNESSIONE PER RICHIESTA, di proposito: Cloud Run chiude le connessioni inattive e le
// sostituisce quando l'infrastruttura si aggiorna, e un modulo di contatto non ha il traffico
// che giustifica un pool da tenere in vita.
//
// QUANDO IL CONTO NON SI LEGGE. Redis spento, password errata, nessuna risposta entro il
// tempo: l'esito e' «non-misurato», mai «ok» come se il conto fosse zero (regola 3). La rotta
// lascia passare la richiesta e scrive l'errore nei log: un modulo che perde i contatti perche'
// il conteggio e' fermo costa piu' di qualche richiesta in eccesso. NON c'e' un ripiego in
// memoria quando Redis non risponde: sarebbe lo stesso difetto, solo piu' raro.
//
// L'UNICO CASO IN MEMORIA e' REDIS_URL non impostata: l'installazione su una macchina sola
// (docker-compose.prod.yml), dove un'istanza sola e' tutto il sito e la memoria e' corretta.
// Su Cloud Run la variabile e' obbligatoria nel manifesto (gcl/servizio.yaml): se manca la
// revisione non parte, quindi li' questo ramo non si raggiunge.
import net from "node:net";
import tls from "node:tls";

export type Esito = "ok" | "superato" | "non-misurato";

export interface Deposito {
  /** Conta una richiesta per la chiave e dice quante ne ha viste nella finestra; null se non si e' potuto leggere. */
  conta(chiave: string, finestraMs: number): Promise<number | null>;
}

export function depositoInMemoria(): Deposito {
  const archivio = new Map<string, { count: number; start: number }>();
  return {
    async conta(chiave, finestraMs) {
      const now = Date.now();
      const entry = archivio.get(chiave);
      if (!entry || now - entry.start > finestraMs) {
        archivio.set(chiave, { count: 1, start: now });
        return 1;
      }
      entry.count += 1;
      return entry.count;
    },
  };
}

// Incrementa e, solo alla prima richiesta, fa scadere la chiave: la finestra parte dalla prima
// richiesta, come faceva la Map. Dentro uno script e non in due comandi perche' un'istanza che
// muore fra INCR e PEXPIRE lascerebbe una chiave senza scadenza, cioe' un indirizzo bloccato
// per sempre.
const SCRIPT =
  "local c=redis.call('INCR',KEYS[1]) if c==1 then redis.call('PEXPIRE',KEYS[1],ARGV[1]) end return c";

function comando(...parti: string[]): string {
  return `*${parti.length}\r\n` + parti.map((p) => `$${Buffer.byteLength(p)}\r\n${p}\r\n`).join("");
}

// Le sole risposte che ci servono: +semplice, -errore, :intero.
function leggiRisposte(testo: string, quante: number): (string | number | Error)[] | null {
  const righe = testo.split("\r\n");
  const risposte: (string | number | Error)[] = [];
  for (let i = 0; i < quante; i++) {
    const riga = righe[i];
    if (riga === undefined || i === righe.length - 1) return null; // riga non ancora completa
    if (riga[0] === "+") risposte.push(riga.slice(1));
    else if (riga[0] === ":") risposte.push(Number(riga.slice(1)));
    else if (riga[0] === "-") risposte.push(new Error(riga.slice(1)));
    else return [new Error(`risposta inattesa: ${riga.slice(0, 40)}`)];
  }
  return risposte;
}

export function depositoDaUrl(url: string, { attesaMs = 1500 }: { attesaMs?: number } = {}): Deposito {
  return {
    conta(chiave, finestraMs) {
      return new Promise((risolvi, rifiuta) => {
        const u = new URL(url);
        const sicuro = u.protocol === "rediss:";
        const porta = Number(u.port || 6379);
        const parole: string[] = [];
        // Se la password manca non si manda AUTH; con l'utente si manda anche il nome.
        if (u.password) {
          const auth = ["AUTH"];
          if (u.username) auth.push(decodeURIComponent(u.username));
          auth.push(decodeURIComponent(u.password));
          parole.push(comando(...auth));
        }
        const db = u.pathname.replace(/^\//, "");
        if (db && db !== "0") parole.push(comando("SELECT", db));
        const prima = parole.length;
        parole.push(comando("EVAL", SCRIPT, "1", chiave, String(finestraMs)));

        let ricevuto = "";
        let chiuso = false;
        const finito = (fine: () => void) => {
          if (chiuso) return;
          chiuso = true;
          clearTimeout(scadenza);
          socket.destroy();
          fine();
        };
        const apri = () => socket.write(parole.join(""));
        const socket: net.Socket = sicuro
          ? tls.connect({ host: u.hostname, port: porta, servername: u.hostname }, apri)
          : net.connect({ host: u.hostname, port: porta }, apri);
        const scadenza = setTimeout(
          () => finito(() => rifiuta(new Error(`nessuna risposta da Redis entro ${attesaMs} ms`))),
          attesaMs
        );
        socket.on("error", (e) => finito(() => rifiuta(e)));
        socket.on("close", () => finito(() => rifiuta(new Error("connessione chiusa da Redis"))));
        socket.on("data", (pezzo) => {
          ricevuto += pezzo.toString("latin1");
          const risposte = leggiRisposte(ricevuto, prima + 1);
          if (!risposte) return;
          const errore = risposte.find((r): r is Error => r instanceof Error);
          if (errore) return finito(() => rifiuta(errore));
          const conto = risposte[prima];
          finito(() =>
            typeof conto === "number" && Number.isFinite(conto)
              ? risolvi(conto)
              : rifiuta(new Error("Redis non ha restituito un conto"))
          );
        });
      });
    },
  };
}

export function creaLimite(opzioni: {
  deposito: Deposito;
  ambito: string;
  finestraSec: number;
  max: number;
  /** Chi riceve l'errore quando il conto non si legge: la rotta lo scrive nei log. */
  alErrore?: (e: unknown) => void;
}) {
  const { deposito, ambito, finestraSec, max, alErrore } = opzioni;
  return async (chiave: string): Promise<Esito> => {
    let visti: number | null;
    try {
      visti = await deposito.conta(`limite:${ambito}:${chiave}`, finestraSec * 1000);
    } catch (e) {
      alErrore?.(e);
      return "non-misurato";
    }
    if (visti === null) return "non-misurato";
    return visti > max ? "superato" : "ok";
  };
}

// Il deposito del processo: uno solo, scelto dall'ambiente la prima volta che serve.
/**
 * Il deposito scelto dall'ambiente. Separata da depositoDelSito() perche' la scelta si possa
 * provare: la memoizzazione, no.
 *
 * PRESENTE MA VUOTA NON E' ASSENTE. `gcl/servizio.yaml` legge REDIS_URL con secretKeyRef, e in
 * produzione la variabile c'e' sempre; una voce vuota nel segreto passa lo stesso. Ricadere in
 * memoria la' rimetterebbe in piedi il difetto C08 — il limite per istanza, 10 per N istanze —
 * e lo farebbe in silenzio, che e' il modo peggiore. Quindi: assente del tutto vuol dire
 * sviluppo, e la memoria va bene; presente e vuota vuol dire rilascio sbagliato, e il conto
 * risulta NON LETTO (regola 3), con un ERROR nei log. La rotta lascia passare, come per un
 * Redis spento: un modulo che perde i contatti costa piu' di qualche richiesta in eccesso.
 *
 * La stessa cura, con le stesse parole, sta in deploy/gcl/40-origini.sh di fullengage-ui e in
 * frontend/gcl-obbligatorie.sh di solarmatch, dove pero' si esce con 78: li' e' l'avvio, e un
 * processo che non parte e' la difesa giusta. Qui siamo dentro una richiesta (regola 9).
 */
export function scegliDeposito(ambiente: Record<string, string | undefined>): Deposito {
  const grezza = ambiente.REDIS_URL;
  const url = (grezza || "").trim();
  if (url) return depositoDaUrl(url);
  if (grezza !== undefined) {
    console.error(
      JSON.stringify({
        severity: "ERROR",
        message:
          "REDIS_URL e' presente ma vuota: il limite dei moduli NON si conta. Non si ripiega in memoria, che varrebbe per istanza (C08). Il segreto gcl-servizi va sistemato.",
      })
    );
    return { conta: async () => null };
  }
  console.warn(
    JSON.stringify({
      severity: "WARNING",
      message: "REDIS_URL non impostata: il limite dei moduli e' tenuto in memoria, valido solo con un'istanza sola",
    })
  );
  return depositoInMemoria();
}

let deposito: Deposito | null = null;
function depositoDelSito(): Deposito {
  if (!deposito) deposito = scegliDeposito(process.env);
  return deposito;
}

/**
 * Il limite di una rotta. Finestra e massimo vengono dall'ambiente (gli stessi nomi di prima,
 * CONTACT_RATE_LIMIT_*), letti a ogni richiesta come faceva la rotta.
 * Restituisce l'esito; con «non-misurato» la rotta lascia passare e il motivo e' gia' nei log.
 */
export function limiteDeiModuli(ambito: string, chiave: string): Promise<Esito> {
  return creaLimite({
    deposito: depositoDelSito(),
    ambito,
    finestraSec: Number(process.env.CONTACT_RATE_LIMIT_WINDOW_SEC || 60),
    max: Number(process.env.CONTACT_RATE_LIMIT_MAX || 10),
    alErrore: (e) =>
      console.error(
        JSON.stringify({
          severity: "ERROR",
          message: `Limite dei moduli non misurato, la richiesta passa senza conto: ${e instanceof Error ? e.message : String(e)}`,
          ambito,
        })
      ),
  })(chiave);
}

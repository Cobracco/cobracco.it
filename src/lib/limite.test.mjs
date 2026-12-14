// node --test src/lib/
//
// Il difetto (C08 di Cloud Run): un limite tenuto in memoria vale PER ISTANZA. Con due istanze
// il limite di 10 ne lascia passare 20. Un test che gira con una istanza sola non lo vede,
// quindi qui le istanze sono due, con stati separati, e il deposito condiviso è un Redis finto
// che parla davvero il protocollo sul socket (nessun Redis vero in questa macchina).
import assert from "node:assert/strict";
import net from "node:net";
import { after, test } from "node:test";
import { creaLimite, depositoDaUrl, scegliDeposito } from "./limite.ts";

// Un Redis minimo: AUTH, SELECT e l'EVAL del contatore con scadenza (INCR + PEXPIRE).
function redisFinto({ password = "segreta" } = {}) {
  const chiavi = new Map();
  const comandiRicevuti = [];
  const server = net.createServer((socket) => {
    let resto = Buffer.alloc(0);
    let autenticato = !password;
    socket.on("data", (pezzo) => {
      resto = Buffer.concat([resto, pezzo]);
      for (;;) {
        const comando = leggiComando(resto);
        if (!comando) return;
        resto = resto.subarray(comando.consumati);
        const [nome, ...arg] = comando.parti;
        comandiRicevuti.push(nome.toUpperCase());
        switch (nome.toUpperCase()) {
          case "AUTH":
            if (arg[arg.length - 1] === password) { autenticato = true; socket.write("+OK\r\n"); }
            else socket.write("-WRONGPASS credenziali errate\r\n");
            break;
          case "SELECT":
            socket.write("+OK\r\n");
            break;
          case "EVAL": {
            if (!autenticato) { socket.write("-NOAUTH Authentication required.\r\n"); break; }
            const chiave = arg[2];
            const ttl = Number(arg[3]);
            const adesso = Date.now();
            let voce = chiavi.get(chiave);
            if (!voce || voce.scade <= adesso) voce = { n: 0, scade: adesso + ttl };
            voce.n += 1;
            chiavi.set(chiave, voce);
            socket.write(`:${voce.n}\r\n`);
            break;
          }
          default:
            socket.write("-ERR comando sconosciuto\r\n");
        }
      }
    });
    socket.on("error", () => {});
  });
  return new Promise((risolvi) =>
    server.listen(0, "127.0.0.1", () => risolvi({ server, porta: server.address().port, chiavi, comandiRicevuti }))
  );
}

function leggiComando(buf) {
  const testo = buf.toString("latin1");
  if (!testo.startsWith("*")) return null;
  let pos = testo.indexOf("\r\n");
  if (pos < 0) return null;
  const n = Number(testo.slice(1, pos));
  pos += 2;
  const parti = [];
  for (let i = 0; i < n; i++) {
    const fine = testo.indexOf("\r\n", pos);
    if (fine < 0) return null;
    const lung = Number(testo.slice(pos + 1, fine));
    const inizio = fine + 2;
    if (testo.length < inizio + lung + 2) return null;
    parti.push(testo.slice(inizio, inizio + lung));
    pos = inizio + lung + 2;
  }
  return { parti, consumati: pos };
}

const aperti = [];
after(() => aperti.forEach((s) => s.close()));
async function avviaRedis(opzioni) {
  const r = await redisFinto(opzioni);
  aperti.push(r.server);
  return r;
}

// Due istanze = due limitatori che non si parlano se non attraverso il deposito.
function dueIstanze(urlRedis) {
  const fai = () =>
    creaLimite({ deposito: depositoDaUrl(urlRedis), ambito: "contact", finestraSec: 60, max: 10 });
  return [fai(), fai()];
}

test("due istanze, 24 richieste dallo stesso indirizzo: ne passano 10, non 20", async () => {
  const redis = await avviaRedis();
  const [a, b] = dueIstanze(`redis://:segreta@127.0.0.1:${redis.porta}/0`);
  let passate = 0;
  for (let i = 0; i < 24; i++) {
    const istanza = i % 2 === 0 ? a : b;
    if ((await istanza("203.0.113.7")) === "ok") passate += 1;
  }
  assert.equal(passate, 10);
});

test("indirizzi diversi hanno conti diversi", async () => {
  const redis = await avviaRedis();
  const [a, b] = dueIstanze(`redis://:segreta@127.0.0.1:${redis.porta}/0`);
  for (let i = 0; i < 10; i++) await a("203.0.113.7");
  assert.equal(await b("203.0.113.7"), "superato");
  assert.equal(await b("203.0.113.8"), "ok");
});

test("la finestra scade: dopo, il conto riparte", async () => {
  const redis = await avviaRedis();
  const limite = creaLimite({
    deposito: depositoDaUrl(`redis://:segreta@127.0.0.1:${redis.porta}/0`),
    ambito: "contact", finestraSec: 0.15, max: 2,
  });
  assert.equal(await limite("x"), "ok");
  assert.equal(await limite("x"), "ok");
  assert.equal(await limite("x"), "superato");
  await new Promise((r) => setTimeout(r, 250));
  assert.equal(await limite("x"), "ok");
});

test("le due rotte hanno conti separati (stessa chiave, ambiti diversi)", async () => {
  const redis = await avviaRedis();
  const url = `redis://:segreta@127.0.0.1:${redis.porta}/0`;
  const contatti = creaLimite({ deposito: depositoDaUrl(url), ambito: "contact", finestraSec: 60, max: 1 });
  const candidature = creaLimite({ deposito: depositoDaUrl(url), ambito: "candidature", finestraSec: 60, max: 1 });
  assert.equal(await contatti("x"), "ok");
  assert.equal(await candidature("x"), "ok");
});

// Regola 3: un conto che non si è potuto leggere non è zero, e non è nemmeno «ok».
test("Redis irraggiungibile: «non misurato», non «ok»", async () => {
  const redis = await avviaRedis();
  const porta = redis.porta;
  await new Promise((r) => redis.server.close(r));
  const limite = creaLimite({
    deposito: depositoDaUrl(`redis://:segreta@127.0.0.1:${porta}/0`),
    ambito: "contact", finestraSec: 60, max: 10,
  });
  assert.equal(await limite("x"), "non-misurato");
});

test("password sbagliata: «non misurato», non un conto a zero", async () => {
  const redis = await avviaRedis();
  const limite = creaLimite({
    deposito: depositoDaUrl(`redis://:sbagliata@127.0.0.1:${redis.porta}/0`),
    ambito: "contact", finestraSec: 60, max: 10,
  });
  assert.equal(await limite("x"), "non-misurato");
});

test("Redis che non risponde entro il tempo: «non misurato», e non blocca la richiesta", async () => {
  const muto = net.createServer(() => {}); // accetta e tace
  await new Promise((r) => muto.listen(0, "127.0.0.1", r));
  aperti.push(muto);
  const limite = creaLimite({
    deposito: depositoDaUrl(`redis://127.0.0.1:${muto.address().port}/0`, { attesaMs: 200 }),
    ambito: "contact", finestraSec: 60, max: 10,
  });
  const t0 = Date.now();
  assert.equal(await limite("x"), "non-misurato");
  assert.ok(Date.now() - t0 < 1500);
});

// ── REDIS_URL presente ma VUOTA ──────────────────────────────────────────────────────────────
// gcl/servizio.yaml la legge con secretKeyRef: in produzione la variabile c'e' SEMPRE. Una
// chiave vuota nel segreto passa lo stesso, e ricadere in memoria rimetterebbe in piedi proprio
// il difetto C08 — il limite per istanza — senza che nessuno lo veda. E' la stessa cura che
// 40-origini.sh e gcl-obbligatorie.sh hanno gia': «presente ma vuota» non e' «assente».
test("REDIS_URL vuota non ricade in memoria: il conto risulta non letto", async () => {
  for (const vuota of ["", "   ", "\t"]) {
    const d = scegliDeposito({ REDIS_URL: vuota });
    assert.equal(await d.conta("limite:prova:1.2.3.4", 60000), null,
      `con REDIS_URL=${JSON.stringify(vuota)} il conto deve risultare non letto`);
    // e non deve contare: una seconda chiamata non puo' tornare 2
    assert.equal(await d.conta("limite:prova:1.2.3.4", 60000), null);
  }
});

test("REDIS_URL vuota: la rotta lascia passare, non blocca e non finge di contare", async () => {
  const limite = creaLimite({ deposito: scegliDeposito({ REDIS_URL: "" }), ambito: "prova", finestraSec: 60, max: 2 });
  for (let i = 0; i < 10; i++) assert.equal(await limite("1.2.3.4"), "non-misurato");
});

test("REDIS_URL assente del tutto: in memoria, perche' in sviluppo Redis non c'e'", async () => {
  const d = scegliDeposito({});
  assert.equal(await d.conta("limite:prova:5.6.7.8", 60000), 1);
  assert.equal(await d.conta("limite:prova:5.6.7.8", 60000), 2);
});

// node --test src/lib/
//
// Il difetto: /api/contact rispondeva 500 «Errore durante l'invio» a una richiesta scritta male
// dal client. Misurato in produzione il 18/12/2026: corpo vuoto, `non json` e `null` davano
// tutti 500; solo `{}`, che è un oggetto, arrivava al 400 dei campi obbligatori.
//
// Un 5xx dice «il server è rotto» e fa suonare gli allarmi di chi guarda i log: speso per una
// richiesta malformata, nasconde i guasti veri. Qui si prova la parte pura, cioè riconoscere un
// corpo che non è un oggetto; che `request.json()` sollevi su un corpo non JSON è un fatto della
// piattaforma, provato a parte contro il sito in esecuzione.

import assert from "node:assert/strict";
import { test } from "node:test";
import { oggettoDelCorpo } from "./modulo.ts";

test("un oggetto passa, e i suoi campi restano leggibili", () => {
  const dati = oggettoDelCorpo({ name: "Mario", email: "mario@example.com" });
  assert.notEqual(dati, null);
  assert.equal(dati.name, "Mario");
  assert.equal(dati.email, "mario@example.com");
});

test("l'oggetto vuoto passa: non è malformato, gli mancano i campi", () => {
  // Distinzione voluta: `{}` prosegue e riceve il 400 «Compila tutti i campi obbligatori»,
  // che è un messaggio utile. Confonderlo con un corpo malformato lo peggiorerebbe.
  assert.deepEqual(oggettoDelCorpo({}), {});
});

test("i JSON validi che non sono un modulo vengono rifiutati", () => {
  // Tutti e cinque sono JSON validi: `JSON.parse` li accetta, e prima arrivavano fino alla
  // lettura dei campi. `null` sollevava, ed è il caso che in produzione dava 500.
  for (const grezzo of [null, 42, "ciao", true, []]) {
    assert.equal(oggettoDelCorpo(grezzo), null, `${JSON.stringify(grezzo)} non è un modulo`);
  }
});

test("un array resta escluso anche se typeof dice «object»", () => {
  // `typeof [] === "object"`: senza Array.isArray un array passerebbe, e i suoi campi
  // sarebbero tutti undefined. Vale anche per un array che contiene un oggetto.
  assert.equal(typeof [], "object");
  assert.equal(oggettoDelCorpo([]), null);
  assert.equal(oggettoDelCorpo([{ name: "Mario" }]), null);
});

test("undefined è rifiutato come il resto", () => {
  assert.equal(oggettoDelCorpo(undefined), null);
});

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
import { oggettoDelCorpo, scappaHtml } from "./modulo.ts";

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

// --- scappaHtml: le email del modulo sono HTML, e ci finivano dentro valori di chi scrive.
// CodeQL: js/xss, gravita' alta, avvisi #1 e #2 del 29/01/2026.

test("i caratteri che aprono un tag diventano entita'", () => {
  assert.equal(scappaHtml('<script>'), "&lt;script&gt;");
  assert.equal(scappaHtml('"'), "&quot;");
  assert.equal(scappaHtml("'"), "&#39;");
});

test("la & si sostituisce per prima, o rovinerebbe le entita' scritte dopo", () => {
  // Se `<` diventasse `&lt;` e solo dopo la `&` diventasse `&amp;`, il risultato sarebbe
  // `&amp;lt;`, cioe' il testo «&lt;» invece di un minore.
  assert.equal(scappaHtml("<"), "&lt;");
  assert.equal(scappaHtml("&lt;"), "&amp;lt;");
  assert.equal(scappaHtml("a & b < c"), "a &amp; b &lt; c");
});

test("un nome che prova a iniettare HTML esce innocuo", () => {
  const cattivo = '<img src=x onerror="alert(1)">';
  const sicuro = scappaHtml(cattivo);
  assert.equal(sicuro.includes("<"), false);
  assert.equal(sicuro.includes(">"), false);
  assert.equal(sicuro, "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
});

test("il testo normale, accenti compresi, non viene toccato", () => {
  for (const t of ["Mario Rossi", "perché così", "a+b=c", "20 € al mese", ""]) {
    assert.equal(scappaHtml(t), t);
  }
});

// node --test avvio/
import assert from "node:assert/strict";
import { test } from "node:test";
import { configurazioneMancante } from "./configurazione.mjs";

const COMPLETA = {
  SMTP_HOST: "smtp.example.com",
  SMTP_USER: "u",
  SMTP_PASS: "p",
  CONTACT_TO: "a@example.com",
  CONTACT_FROM: "b@example.com",
};
const senza = (...nomi) => Object.fromEntries(Object.entries(COMPLETA).filter(([k]) => !nomi.includes(k)));

test("con tutte le voci non manca niente", () => {
  assert.deepEqual(configurazioneMancante(COMPLETA), []);
});

test("senza niente le nomina tutte", () => {
  assert.deepEqual(configurazioneMancante({}), ["SMTP_HOST", "SMTP_USER", "SMTP_PASS", "CONTACT_TO", "CONTACT_FROM"]);
});

// Il caso da cui nasce il file: senza host nodemailer ripiega su localhost e non lo dice.
test("senza SMTP_HOST lo dice", () => {
  assert.deepEqual(configurazioneMancante(senza("SMTP_HOST")), ["SMTP_HOST"]);
});

test("una voce vuota o di soli spazi è una voce che manca", () => {
  assert.deepEqual(configurazioneMancante({ ...COMPLETA, SMTP_PASS: "" }), ["SMTP_PASS"]);
  assert.deepEqual(configurazioneMancante({ ...COMPLETA, SMTP_USER: "   " }), ["SMTP_USER"]);
});

test("destinatario e mittente valgono con l'uno o con l'altro nome", () => {
  const conGliAltriNomi = { ...senza("CONTACT_TO", "CONTACT_FROM"), SMTP_TO: "a@example.com", SMTP_FROM: "b@example.com" };
  assert.deepEqual(configurazioneMancante(conGliAltriNomi), []);
  assert.deepEqual(configurazioneMancante(senza("CONTACT_TO")), ["CONTACT_TO"]);
  assert.deepEqual(configurazioneMancante(senza("CONTACT_FROM")), ["CONTACT_FROM"]);
});

test("SMTP_PORT e BLOG_API_KEY non sono obbligatorie", () => {
  assert.deepEqual(configurazioneMancante({ ...COMPLETA, SMTP_PORT: undefined, BLOG_API_KEY: undefined }), []);
});

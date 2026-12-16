import { NextResponse } from "next/server";

/**
 * Rifiuta una richiesta il cui corpo supera il consentito PRIMA di leggerlo.
 *
 * `request.formData()` e `request.json()` portano in memoria il corpo intero, e i controlli
 * di dimensione delle rotte arrivavano dopo: chiunque, senza autenticarsi, poteva far leggere
 * al server centinaia di megabyte. Provato sull'emulatore il 13/12/2026: tre caricamenti da
 * 150 MB insieme su /api/candidature, istanza uccisa per memoria esaurita (OOMKilled), 502 a
 * tutti e tre e a chi era servito dalla stessa istanza.
 *
 * Si guarda `Content-Length`, che il browser manda sempre per un modulo; una richiesta che
 * non la dichiara (invio a pezzi) non viene letta affatto. Restituisce la risposta di
 * rifiuto, oppure `null` se si può procedere.
 */
export function rifiutaSeTroppoGrande(request: Request, massimoByte: number): NextResponse | null {
  const dichiarata = (request.headers.get("content-length") ?? "").trim();

  if (!/^\d+$/.test(dichiarata)) {
    return NextResponse.json({ error: "Richiesta non valida." }, { status: 411 });
  }

  if (Number(dichiarata) > massimoByte) {
    return NextResponse.json({ error: "Richiesta troppo grande." }, { status: 413 });
  }

  return null;
}

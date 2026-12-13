# Stato: cobracco.it verso Google Cloud

Aggiornato: 13/12/2026. Chi riprende parte da qui. La catena è quella del plugin `cobracco-gcl`
(repository `CobraccoSvil/piattaforma-gcl`, dove stanno contratto, emulatore e batteria).

## A che punto è

| Tappa | Stato |
|---|---|
| 1. Revisione | fatta: `.gcl/rapporti/2026-12-13-revisione.md`, nove rilievi |
| 2. Adeguamento | **a metà**: ramo `gcl/adeguamento-2026-12-13`, rilievi 1, 2 e 6 corretti; 3 e 4 aspettano una decisione |
| 3. Sull'emulatore | fatto: progetto `cobracco-it`, immagine `adeguamento-4` |
| 4. Verifica | fatta: `.gcl/rapporti/2026-12-13-verifica.md` — un rosso (C08), due non misurati (C03, C05) |
| 5. Stima dei costi | **non fatta**: mancano listino e traffico. Ci sono i consumi: `.gcl/rapporti/2026-12-13-consumi.md` |
| 6. Rilascio su Google | non cominciato |

**In produzione non è cambiato niente.** Il ramo non è fuso e non è stato rilasciato; app01 è
stata solo letta. La richiesta di fusione è https://github.com/Cobracco/cobracco.it/pull/4
(aperta il 13/12/2026, col sì dell'utente).

## Che cosa c'è sul ramo

- `gcl/servizio.yaml` — il servizio come per Cloud Run; `gcl/sonde.yaml` — come si prova il
  contratto su questo sito; `gcl/emulatore.env` — i valori di prova per l'emulatore.
- `Dockerfile`: `HOSTNAME=0.0.0.0`, e l'avvio passa da `avvio/avvio.mjs`.
- `avvio/`: il controllo della configurazione prima che il server ascolti, con le sue prove
  (`npm test`).
- `src/lib/corpo.ts` e le due rotte dei moduli: il tetto alla dimensione del corpo.

## Prima di fondere il ramo

- **Con docker compose su app01 cambia una cosa**: se in `.env.production` manca `SMTP_HOST`,
  `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` o `CONTACT_FROM`, il sito non parte più. Oggi ci sono
  tutte (controllato in sola lettura il 13/12/2026).
- I moduli rifiutano i corpi oltre 6 MB (candidature) e 64 KB (contatti), e le richieste senza
  `Content-Length`. Il modulo del sito manda già allegati fino a 5 MB.
- Sul ramo nessuno ha lanciato `npm run lint` né provato il sito nel browser: è stato provato
  con le richieste della batteria e a mano con curl.

## Da decidere (una persona)

1. Il limite dei moduli (C08): una sola istanza, un contatore condiviso, o il limite davanti
   al sito. Le tre strade sono nel rapporto di verifica.
2. La pubblicazione degli articoli via API: toglierla o portarla su un archivio condiviso.
3. Il traffico atteso, in `.gcl/progetto.yaml`.
4. Chi crea la chiave del listino di Google.

## Come si rifà

Dalla cartella di `piattaforma-gcl`, con la chiave del progetto (`~/.ssh/gcl-p-cobracco-it`):

    docker build --build-arg NEXT_PUBLIC_GA_ID=G-PROVA00000 -t 192.168.0.8:5000/cobracco-it/sito:<etichetta> <questa cartella>
    bin/gcl spingi cobracco-it 192.168.0.8:5000/cobracco-it/sito:<etichetta>
    bin/gcl rilascia cobracco-it --da <questa cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:<etichetta>
    conformita/batteria.sh cobracco-it --da <questa cartella>

L'identificativo di Analytics finto è voluto: l'emulatore non deve sporcare le statistiche.
La posta di prova si legge da http://192.168.0.9:8025.

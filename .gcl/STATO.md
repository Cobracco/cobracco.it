# Stato: cobracco.it verso Google Cloud

## 18/12/2026, 10:10 UTC — sito giù per 4 voci su 5 nel segreto (risolto: vedi sotto)

`gcl configura cobracco-it --da <file>` è stato lanciato con un file di **quattro** voci
(`SMTP_USER SMTP_PASS CONTACT_FROM CONTACT_TO`), preparato su mia indicazione. Il comando fa un
`replace`: `BLOG_API_KEY`, che c'era, è sparita. `gcl/servizio.yaml` la pretende con
`secretKeyRef` senza `optional`, quindi il kubelet non è riuscito a creare il contenitore:

    Error: couldn't find key BLOG_API_KEY in Secret cobracco-it/gcl-app   (x25)

Il pod `web-00040-deployment-5c5f57db89-h8j5s` è rimasto `Pending` con `ContainersNotReady`,
`www.cobracco.it` ha smesso di rispondere (`HTTP 000`), mentre `gcl kp get ksvc` continuava a
dire `READY True` sulla revisione `web-00040`: **lo stato del ksvc non si accorge di questo
guasto**, va guardato il pod.

Nota per chi legge: `gcl rilascia` non c'entra, e nemmeno l'immagine. Il segreto si tocca solo
con `gcl configura`, che non è un rilascio e non lascia traccia in git: qui è l'unico posto dove
resta scritto.

Si rimette in piedi rilanciando `gcl configura` con tutte e cinque le voci (sopra). Appena la
chiave esiste il kubelet riprende da solo, senza bisogno di un nuovo rilascio.

**Risolto alle 10:27 UTC**, con `gcl configura` a cinque voci (`BLOG_API_KEY` vuota). Circa
16 minuti di disservizio. Verificato dopo: 18 indirizzi su 18 rispondono 200, i dati legali e la
P.IVA ci sono su tutte le pagine provate, `cobracco.it` rimanda ancora con 308, e
`POST /api/blog/publish` risponde 401 — la pubblicazione via API è chiusa, com'è giusto con la
chiave vuota.

Due strade che NON funzionano, provate: `kubectl patch` sul segreto è `Forbidden` (il service
account del progetto non può fare `get` sui secrets, e `patch` fa prima una `get`); e una
`SMTP_PASS` **vuota** non salva il sito, perché `avvio/configurazione.mjs` considera mancante
una stringa vuota e il contenitore esce all'avvio. Serve per forza la password vera.

## 18/12/2026 — RISOLTO alle 11:13 UTC: la posta dei moduli esce dal cluster

**Risolto.** `SMTP_HOST` e `SMTP_PORT` in `gcl-servizi` ora puntano a `smtp.gmail.com:465`:

    sudo -u gcl-admin -i gcl k -n cobracco-it patch secret gcl-servizi --type merge \
      -p '{"stringData":{"SMTP_HOST":"smtp.gmail.com","SMTP_PORT":"465"}}'
    -> secret/gcl-servizi patched

**Non serviva procurarsi la chiave di amministratore: c'era già.** Su Sviluppo esistono l'utente
`gcl-admin`, che tiene `id_ed25519_gcl`, e il gruppo `gcl-amministratori`
(`gcl-admin cobracco solarmatch`), creati con `infra/amministratore.sh` alle 09:11 del
18/12/2026. Chi è nel gruppo lavora come `gcl-admin` con `sudo -u gcl-admin -i gcl …`. Da
controllare **prima** di concludere che serve chi amministra: `getent group gcl-amministratori`.
Attenzione: l'appartenenza a un gruppo entra in vigore al login, quindi una sessione più vecchia
del gruppo non la vede in `id`; basta un terminale nuovo.

**Prova, 18/12/2026 11:13 UTC.** Pod azzerati perché il successivo nascesse sui valori nuovi,
poi una richiesta dal modulo di produzione:

- `POST /api/contact` → `{"ok":true}` in **5,2 s** (le prove verso Mailpit stavano su 3,1 s: la
  differenza è la connessione vera a Gmail);
- casella di prova `http://192.168.0.9:8025`: **16 messaggi prima, 16 dopo**. Il messaggio non è
  stato intrappolato;
- log del contenitore: **0 righe di errore**, nessun errore di autenticazione SMTP.

Quindi la password per le app di Gmail è corretta — era l'ultima cosa che non si era potuta
provare, perché un server di prova accetta qualunque credenziale.

**Ricezione confermata dal titolare alle 11:16 UTC**: la notifica e la risposta automatica sono
arrivate su `costantino@cobracco.it`. Il giro è chiuso da un capo all'altro — modulo, cluster,
Gmail, casella.

I 16 messaggi intrappolati fra il 16/12 e le 11:11 del 18/12 restano in Mailpit: sono **tutti
prove**, confermato dal titolare. Nessuna richiesta di un cliente è andata persa nei tre giorni
in cui la posta non usciva. Non partiranno da soli: Mailpit li trattiene e basta.

### Quel che restava, e che è stato fatto

**Il modulo contatti di `www.cobracco.it` accetta le richieste e non le recapita a nessuno.**
Provato oggi alle 09:33 UTC con una richiesta vera dal form di produzione: il sito ha risposto
`{"ok":true}` e HTTP 200, e il messaggio è finito nella **casella di prova** del cluster
(`http://192.168.0.9:8025`, quella che «riceve tutto e non inoltra niente»), non nella casella
di `contatto@brachini.com`.

Quindi `SMTP_HOST` nel segreto `gcl-servizi` punta ancora al server di prova dell'emulatore.
Dal 15/12/2026, da quando il sito vero gira su gcl, **ogni richiesta dal form e ogni candidatura
è stata catturata lì**. Da fuori è indistinguibile dal funzionamento normale: nessun errore,
nessun log, l'utente legge «inviato».

Quanto è costato finora: **niente**, e non è una deduzione. Al 18/12/2026 in casella ci sono otto
messaggi, cioè quattro coppie notifica + risposta automatica: il test del 16/12, due prove fatte
oggi mentre si sistemava la configurazione, e una richiesta delle 09:54 a nome «mario rossi» che
il titolare ha confermato essere una propria prova. **Nessuna richiesta di un cliente vero è
andata persa.** Ma il sito è pubblico e il modulo è in prima pagina.

Quello che invece **è a posto**: `CONTACT_TO` e `CONTACT_FROM` valgono `contatto@brachini.com`,
non il segnaposto `sito-prova@example.com` di `gcl/emulatore.env`. Si legge dalle intestazioni dei
messaggi catturati. Il segreto `gcl-app` è stato configurato con i valori reali.

### Come si sistema: si va su Gmail, non su Aruba

Deciso dall'utente il 18/12/2026: la posta in uscita deve passare dallo **SMTP di Gmail**, non da
`out.postassl.it` del vecchio `.env.production.example` di app01 (che era Aruba).

Non è solo un cambio di indirizzo del server, e conviene capirlo prima di toccare i segreti. I DNS
dei due domini raccontano due mondi diversi:

| dominio | MX | SPF |
|---|---|---|
| `cobracco.it` | `smtp.google.com` | `v=spf1 include:_spf.google.com ~all` |
| `brachini.com` | `in.arubabusiness.it` | `v=spf1 a mx include:_spf.arubabusiness.it -all` |

`cobracco.it` è su Google Workspace; `brachini.com` è su Aruba e ha un SPF **rigido** (`-all`).
Quindi mandare da Gmail tenendo `CONTACT_FROM=contatto@brachini.com` è una combinazione che non
regge: Google rifiuta di spedire come un indirizzo che non è la casella autenticata né un alias
verificato, e anche se partisse il messaggio fallirebbe l'SPF di `brachini.com`, che Google non
include — finirebbe rifiutato o nello spam. **Il mittente deve passare a una casella
`@cobracco.it`**, che l'SPF di Google lo copre già.

In `gcl-servizi` (li mette chi amministra la piattaforma, non `gcl configura`):

    SMTP_HOST=smtp.gmail.com
    SMTP_PORT=465

465 e non 587 perché `src/app/api/contact/route.ts` accende TLS solo sulla 465
(`secure: Number(SMTP_PORT) === 465`); con la 587 nodemailer farebbe STARTTLS e funzionerebbe
lo stesso, ma la 465 è la strada già prevista dal codice.

In `gcl-app`, con `gcl configura cobracco-it --da <file>`. La casella che autentica l'invio la
ha scelta l'utente il 18/12/2026: **`costantino@cobracco.it`**, la stessa che il sito pubblica.

    SMTP_USER=costantino@cobracco.it
    SMTP_PASS=<password per le app di Google, NON la password dell'account>
    CONTACT_FROM=costantino@cobracco.it
    CONTACT_TO=costantino@cobracco.it
    BLOG_API_KEY=<la chiave, oppure vuoto per tenere chiusa la pubblicazione via API>

**Le voci vanno elencate TUTTE E CINQUE, ogni volta.** `gcl configura` fa un `replace` del
segreto, non un merge: quello che non è nel file sparisce. `gcl/servizio.yaml` pretende tutte e
cinque le chiavi con `secretKeyRef` senza `optional`, quindi se ne manca una il contenitore non
parte proprio — non è un degrado, è il sito giù. Pagato il 18/12/2026, vedi più sotto.

`BLOG_API_KEY` vuota è sicura: `src/app/api/blog/publish/route.ts` fa
`if (!apiKey || providedKey !== apiKey) return 401`, quindi senza chiave la pubblicazione via API
è chiusa a tutti. L'applicazione non la pretende (`avvio/configurazione.mjs` non la elenca fra le
obbligatorie): a pretenderla è il manifesto.

Il file con la password **non va messo in git**: si scrive fuori dal repository (per esempio in
`~/`), si passa a `gcl configura` e si cancella subito dopo. `gcl/emulatore.env` resta quello che
è, con i soli valori di prova.

`SMTP_PASS` dev'essere una **password per le app** di Google: con la verifica in due passaggi
attiva la password normale viene rifiutata, e nodemailer qui autentica con utente e password
(non OAuth). Oggi `SMTP_USER` e `SMTP_PASS` non sono leggibili da Sviluppo (la chiave di progetto
non legge i segreti e non c'è `~/.ssh/id_ed25519_gcl`); in `gcl/emulatore.env` valgono `prova`,
quindi vanno comunque riscritti.

Allineare `CONTACT_FROM` e `CONTACT_TO` a `@cobracco.it` chiude anche l'incoerenza con quello che
il sito mostra dal rilascio `rilascio-252e229`.

Dopo la correzione, la prova è la stessa: una richiesta dal form, e il messaggio **non** deve
comparire in `http://192.168.0.9:8025`.

**Stato al 18/12/2026, 10:27 UTC.** Il segreto `gcl-app` è a posto: una richiesta di prova dal
form ha prodotto la notifica indirizzata a `costantino@cobracco.it`, quindi `CONTACT_TO` e
`CONTACT_FROM` sono quelli giusti. Ma il messaggio è comparso di nuovo nella casella di prova:
**`SMTP_HOST` in `gcl-servizi` non è ancora stato cambiato**, e finché resta così la posta dei
moduli non esce. È l'ultimo passo, e lo può fare solo chi amministra la piattaforma.

### Perché punta a Mailpit, e come si cambia (letto in piattaforma-gcl il 18/12/2026)

Non è una svista: è una difesa, e il suo motivo è scaduto. `docs/schede/seguire-un-sito.md` dice
«`SMTP_HOST` punta a Mailpit, che trattiene tutto e non spedisce. Finché i siti veri girano su
app01, due copie che spediscono insieme manderebbero email doppie a clienti veri. **Si cambia il
giorno dello scambio, non prima.**» Ogni progetto nasce così: `bin/gcl:327` scrive
`SMTP_HOST=<ip della VM dati>` e `SMTP_PORT=1025`, e `metti_indirizzi` (riga 778) lo rimette a
ogni `gcl progetto crea`.

Lo scambio è avvenuto il 15/12 — app01 spenta — ma il passo 6 della procedura
(`docs/procedure/scambio-indirizzo.md`: «riaccendere gli interruttori decisi ... la prima posta»)
per la posta non è stato fatto. Di qui i tre giorni di messaggi trattenuti.

Due strade, e la prima è quella giusta:

1. **Applicare il lavoro `piattaforma/posta`** (posta per progetto), che `infra/segreti/cobracco-it.mappa`
   indica come il posto dove la questione «va chiusa». È un ramo già scritto e rivisto «regge»
   (559+95 prove verdi, quattro rilievi minori; le rotture non sono misurate), **mai applicato**.
2. **Toccare `gcl-servizi` a mano**, da amministratore, con la stessa forma di `metti_indirizzi`:

        gcl k -n cobracco-it patch secret gcl-servizi --type merge \
          -p '{"stringData":{"SMTP_HOST":"smtp.gmail.com","SMTP_PORT":"465"}}'

   Si scrive **`gcl k`**, non `k`: nel sorgente `k` è una funzione interna (`bin/gcl:150`,
   `su_vm ... sudo k3s kubectl`), esposta all'esterno dal sottocomando `k` (riga 1412). Copiando
   la riga del sorgente si ottiene «k: comando non trovato».

   **Attenzione**: un `gcl progetto crea cobracco-it` rifatto riporterebbe l'indirizzo a Mailpit,
   perché `metti_indirizzi` viene richiamato lì. È la stessa trappola delle quote, che vanno
   scritte in `infra/quote.conf` e non passate a mano.

In entrambi i casi **il contenitore deve ripartire**: i valori dei segreti si leggono all'avvio, e
un pod già acceso continua a usare quelli vecchi. Ma il servizio ha `minScale: "0"`
(`gcl/servizio.yaml:20`), quindi senza traffico scende a zero da solo e **il più delle volte non
c'è nessun pod da riavviare**: la richiesta successiva ne accende uno nuovo, che legge i valori
aggiornati. Provato il 18/12/2026: da zero pod, una richiesta ha risposto 200 in 3,1 secondi.

Il comando per forzarlo, quando un pod c'è, è:

        gcl kp cobracco-it delete pod --all

Si usa `--all`, non il nome preso con un `$(...)`: a zero pod la sostituzione resta vuota e
`kubectl` risponde «resource(s) were provided, but no name was specified», che manda a cercare un
problema che non c'è.

La chiave di amministratore è `~/.ssh/id_ed25519_gcl` e sull'utente `cobracco` di Sviluppo non
c'è: serve la macchina o l'utente di chi amministra la piattaforma.

### Mentre non è sistemato

Chi vuole essere raggiungibile può contare solo sull'indirizzo pubblicato sul sito
(`costantino@cobracco.it`), non sul modulo.

### Nota di coerenza

Il sito mostra `costantino@cobracco.it`, ma il modulo recapita a `contatto@brachini.com` e la
conferma automatica parte da lì. Quando si mette mano al segreto conviene decidere se allineare
anche `CONTACT_TO`, `CONTACT_FROM` e `SMTP_USER`.

## 18/12/2026, undicesimo rilascio — `rilascio-9cf06f8` (revisione `web-00049`)

`/favicon.ico` e `/apple-touch-icon.png` rispondevano **404**. I browser non erano toccati —
usano le icone dichiarate nei `<link>`, che rispondono 200 — ma molti client (crawler, lettori
di feed, servizi di segnalibri, anteprime nelle chat) chiedono `/favicon.ico` alla radice **per
convenzione, senza leggere l'HTML**. PR #15, commit provato `710c1c8`, fuso con `9cf06f8`.

I due file stanno in **`public/` e non in `src/app/`**, di proposito: lì Next inietterebbe un
proprio `<link>` cambiando l'HTML di ogni pagina.

### Quello che è saltato fuori cercando l'immagine giusta

Nel repository ci sono **due marchi diversi**:

| | dove | stato |
|---|---|---|
| disegno a linee, un cane e un cobra | `public/logos/cobracco-icon-*` | **è quello che il sito dichiara e mostra** |
| medaglione col cobra | `src/app/favicon.png` **e** `public/favicon-2026.png` | **due copie identiche da 1,2 MB, mai usate** |

Le due copie del medaglione sono identiche al byte, aggiunte il 27 e il 29 gennaio 2026, e non
le nomina nessuno: `/favicon.png` dà 404 perché `favicon.png` **non è un nome che Next
riconosce** (la convenzione è `favicon.ico`, oppure `icon.png`), e `/favicon-2026.png` risponde
ma non è linkato. Qualcuno ha messo in casa un'icona nuova credendo di cambiarla, e non è mai
entrata in funzione. **2,4 MB viaggiano nell'immagine Docker per niente.**

Per il `.ico` è stato usato il disegno a linee, cioè ciò che il sito già dichiara: `/favicon.ico`
deve mostrare quello che mostra la scheda del browser, e cambiare marchio non è la correzione di
un 404.

**Misura, per quando quella decisione si prenderà:** rese entrambe a 16 e 32 px e *guardate*, a
**16 px il disegno a linee è una macchia illeggibile** mentre il medaglione si riconosce; a 32 px
la linea diventa leggibile. Passare al medaglione vuol dire sostituirlo ovunque (i `<link>`,
l'apple-touch, forse l'immagine delle anteprime) e rimpicciolire quei due file.

### Verifica

| | prima | dopo |
|---|---|---|
| `/favicon.ico` | 404 | **200**, `image/x-icon`, 5115 byte, con 16/32/48 dentro |
| `/apple-touch-icon.png` | 404 | **200**, `image/png`, 180×180 |
| i tre `<link rel="icon">` | — | **identici** |
| metadati social su 30 pagine | — | **0 campi cambiati** |
| testo visibile su 30 pagine | — | **0 pagine diverse** |

La variante da 32 px servita in produzione è stata estratta dal `.ico` e **guardata**: è il cane
col cobra, riconoscibile. Resta 404 `/apple-touch-icon-precomposed.png`, convenzione di iOS
precedenti alla 7, non aggiunta.

## 18/12/2026, decimo rilascio — `rilascio-678d62c` (revisione `web-00048`)

Due cose, e la seconda non era in programma. PR #14, commit provato `2b804ae`, fuso con
`678d62c`.

### 1. `/api/contact` risponde 400, non 500

`request.json()` solleva su un corpo vuoto o non JSON, e stava **dentro** il `try` generale:
l'eccezione finiva nel `catch` che risponde 500 «Errore durante l'invio». Il sito si accusava di
un guasto per una richiesta scritta male da chi chiamava, e un 5xx fa suonare gli allarmi di chi
guarda i log, nascondendo i guasti veri. Caso meno ovvio: `null` è JSON valido, e leggerci dentro
un campo solleva.

| corpo | prima | dopo |
|---|---|---|
| assente, vuoto, `non json`, `null` | **500** | **400** «Richiesta non valida» |
| `42`, `[]` | 400 «Compila tutti i campi» | 400 «Richiesta non valida» (più esatto) |
| `{}`, modulo valido, `GET` | 400 / 200 / 405 | invariati |

**Prova nei log, non solo nei codici:** le tre richieste malformate lanciate *prima* del
rilascio hanno lasciato **3 righe di `console.error`** nel pod di `web-00047`; le otto lanciate
*dopo* contro `web-00048` ne hanno lasciate **0**.

### 2. Una vulnerabilità vera, trovata perché bloccava la fusione

CodeQL ha fermato la PR con **due `js/xss` ad alta gravità**. Prima cosa verificata: non erano
nuovi. Sono gli avvisi **#1 e #2 del 29/01/2026**, su `main` alle righe 82 e 126 e sul ramo alle
99 e 143 — esattamente 17 più giù, quante ne aveva aggiunte la correzione del 500. CodeQL li
chiama «nuovi» perché si spostano dentro un file toccato dalla PR.

Erano però reali: nome, email e messaggio finivano **grezzi** nell'HTML delle due email, quindi
chiunque compili il modulo poteva far renderizzare un link o un'immagine remota nella posta del
titolare. Guardando il punto sono emersi **due valori in più che CodeQL non segnalava**, `ip` e
`userAgent`: sembrano dati tecnici del server ma arrivano da `x-forwarded-for` e `user-agent`,
e se li scrive chi chiama. Trattati allo stesso modo.

`scappaHtml` sta in `src/lib/modulo.ts`, senza dipendere da Next, con quattro test: la `&`
sostituita per prima (o rovinerebbe le entità scritte dopo), un nome che prova a iniettare, il
testo normale con gli accenti che non va toccato. Le versioni `text` delle email restano
com'erano: lì l'escape non serve.

**Esito:** avvisi #1 e #2 **`fixed` su main** alle 13:06:43 UTC. Resta aperto un solo avviso ad
alta gravità in tutto il repository, `js/polynomial-redos` in
`src/app/api/blog/publish/route.ts:25`, in un altro file e non affrontato.

### Dove stanno le funzioni pure, e perché

`oggettoDelCorpo` e `scappaHtml` non stanno in `corpo.ts` accanto alla loro parente: quel file
importa `next/server`, che fuori dal bundler non si risolve, e un test con `node --test` non
riesce nemmeno a importarlo — **sbattuto davvero**, il primo tentativo falliva con
`ERR_MODULE_NOT_FOUND`. Una funzione pura non ha motivo di trascinarsi dietro il framework, ed è
quella separazione a renderla provabile. Da 16 test a **25**.

### Verifica

- API in produzione: tutti i casi sopra, misurati prima e dopo;
- metadati social: **0 campi cambiati** su 30 pagine rispetto al rilascio precedente;
- cluster: `web-00048` serve `rilascio-678d62c`, pod 2/2, **0 righe di errore**;
- il modulo valido **non** è stato provato: spedirebbe posta vera.

## 18/12/2026, nono rilascio — `rilascio-ea85388` (revisione `web-00047`)

Il campo `telephone` dei dati strutturati passa da `3933370960` a **`+393933370960`**, formato
internazionale E.164. Senza prefisso la scheda è ambigua per chi la legge da fuori Italia, e
schema.org e Google si aspettano lì l'internazionale. Trovato dalla verifica avversariale del
settimo rilascio. PR #13, commit provato `adc2dc1`, fuso con `ea85388`.

**Lettura assunta, confermata dal titolare:** `3933370960` è il numero nazionale 393 337 0960
(prefisso mobile 393), quindi in E.164 `+39` + le dieci cifre. L'altra lettura — che quel `39`
iniziale fosse già il prefisso — non regge: resterebbero otto cifre, e un mobile italiano ne ha
dieci.

Il valore sta in un posto solo, `siteContent.footer.phone`, e alimenta **solo** i cinque campi
`telephone` del JSON-LD (layout, `/mvp-startup`, `/migrazione-shopify`,
`/freelance-sviluppatore-software`, `/sviluppo-software`). Nessun testo visibile e nessun link
`tel:` lo usa: verificato in produzione prima di toccarlo.

### Verifica, con un confronto in più

Alla fotografia prima/dopo dei metadati è stato aggiunto **l'md5 del testo visibile** di ogni
pagina (HTML ripulito di script, stili e tag), perché qui il rischio non era un metadato ma un
numero che comparisse a schermo:

- telefono: `+393933370960` su **30 pagine su 30**;
- **testo visibile: md5 identico su 30 su 30**, nemmeno un carattere cambiato;
- blocchi JSON-LD: stesso numero su tutte, **tutti ancora JSON valido**;
- metadati social: **0 campi cambiati** rispetto al rilascio precedente, quindi le anteprime
  verificate ieri restano quelle;
- cluster: `web-00047` serve `rilascio-ea85388`, pod 2/2, 0 righe di errore.

La scheda `LocalBusiness` servita oggi in produzione:

    "name": "Cobracco", "legalName": "Costantino Brachini",
    "vatID": "18346361001", "telephone": "+393933370960",
    "email": "costantino@cobracco.it"

## 18/12/2026, ottavo rilascio — `rilascio-2a0fac1` (revisione `web-00046`)

Toglie `images` da `twitterBase`. Quel logo arrivava a **tutte** le pagine, comprese le undici
che generano un'immagine propria: i dieci articoli e `/progetti-strategici` dichiaravano
`og:image` con la loro immagine e `twitter:image` con il logo. Su Facebook e LinkedIn
l'anteprima era giusta, **su X mostrava il logo** — sulle pagine più condivise del sito.

È il pezzo che la riparazione del blog (PR #10) aveva lasciato indietro: aveva sistemato la
metà `openGraph` della stessa svista, introdotta dalla PR #9, e non questa. **L'ha trovato la
verifica avversariale del rilascio precedente, non chi l'aveva scritta.** PR #12, commit
provato `81c18a3`, fuso con `2a0fac1`.

### Una previsione sbagliata, corretta dalla misura

L'attesa era che `twitter:image` sparisse e che X ripiegasse su `og:image`, come la sua
documentazione prevede. **Non è andata così, ed è andata meglio:** Next.js riempie da sé
`twitter:image` con `og:image` quando non gli si dice altro. Il tag resta presente su 30 pagine
su 30 e non ci si appoggia a nessun ripiego. Il commento nel codice è stato riscritto per dire
il fatto misurato invece della previsione.

### Verifica

Di nuovo la fotografia prima/dopo in produzione, 30 pagine × 12 campi:

- **11 pagine** passano da logo alla propria immagine generata in `twitter:image`;
- **cambiamenti inattesi: ZERO**;
- `og:image` e `twitter:image` ora **coincidono su 30 pagine su 30**, divergenze: nessuna;
- `twitter:card` presente su 30 su 30, nessuna pagina senza `og:image`;
- cluster: `web-00046` serve `rilascio-2a0fac1`, pod 2/2, 0 righe di errore.

E il buco che il critico aveva nominato — «nessuno ha guardato un'immagine» — è stato chiuso
scaricando e **guardando** le immagini generate: ciascuna porta il titolo del proprio articolo,
il marchio e i tag, 1200×630, senza testo tagliato.

## 18/12/2026, settimo rilascio — `rilascio-0e08eed` (revisione `web-00045`)

Toglie `url` dal blocco `openGraph` del **layout**. Dichiarato lì valeva per tutte le pagine
figlie: **quattordici pagine su diciotto** annunciavano ai social di essere la home, in
contraddizione col loro `canonical`, che è sempre stato giusto. Chi condivideva `/servizi`
faceva crescere il contatore della home.

Non è stato riscritto pagina per pagina, ed è una scelta: la documentazione di Facebook dice
che **in assenza di `og:url` il crawler prende come canonico l'indirizzo che ha scaricato**,
cioè quello giusto. Un valore assente è corretto, uno sbagliato no. Scriverlo su quattordici
pagine avrebbe richiesto di aggiungere a ciascuna un blocco `openGraph` completo, che
*sostituisce* quello del layout: la forma di modifica che oggi ha già cancellato le immagini di
dieci articoli. PR #11, commit provato `941698a`, fuso con `0e08eed`.

### Verifica: fotografia prima/dopo, 30 pagine × 12 campi

Il metodo nuovo, nato dalla regressione di stamattina: **fotografare la produzione prima del
rilascio e confrontarla campo per campo dopo**, invece di controllare che i campi ci siano.

- **14 pagine** perdono l'`og:url` sbagliato;
- **16** lo conservano, e in 16 casi su 16 **coincide col `canonical`**;
- **cambiamenti inattesi: ZERO**, su 30 pagine e 12 campi ciascuna. Non si sono mossi
  `og:image`, `og:title`, `og:description`, `twitter:*`, `canonical`, `<title>`, la P.IVA né il
  numero di blocchi JSON-LD;
- cluster: `web-00045` serve `rilascio-0e08eed`, pod 2/2, **0 righe di errore**;
- le revisioni `web-00042`…`web-00044` restano in piedi per tornare indietro.

Una verifica avversariale a 5 agenti (4 lenti + un critico incaricato di ricontrollarle) ha
confermato il rilascio **sano**, e ha rimisurato i valori invece della presenza: 30 pagine su 30
con P.IVA e dicitura in testo HTML vero, JSON-LD valido ovunque con `legalName`, `vatID` e
`address`, zero ragioni sociali sbagliate, zero titoli doppi, zero titoli o descrizioni
duplicati fra pagine, 37 link interni tutti a 200.

### Quello che la verifica avversariale ha trovato, e che non c'entra con questo rilascio

Il critico ha rilevato giustamente che **nessuna lente poteva vedere il cluster**, quindi per
loro «gira web-00045» non era provato: lo si misura con `gcl kp cobracco-it get ksvc`, ed è
stato fatto a parte.

Difetti reali **preesistenti**, nessuno causato da questo rilascio:

| cosa | dove | di chi è |
|---|---|---|
| `twitter:image` = logo invece dell'immagine generata | 10 articoli + `/progetti-strategici` | **introdotto oggi dalla PR #9**, la #10 ha riparato solo la metà `openGraph` |
| `/api/contact` risponde **500** a un corpo vuoto o non JSON, invece di un 4xx | API | preesistente |
| `telephone` nel JSON-LD è `3933370960`, senza `+39` | 30 pagine su 30 | preesistente |
| `/favicon.ico` e `/apple-touch-icon.png` → 404 | radice | preesistente, impatto basso |
| 14 title oltre 60 caratteri, 6 description oltre 160 | blog e progetti | preesistente |
| avvio a freddo ~3,0 s dopo 100 s di inattività, contro 0,06 s a caldo | scale-to-zero | per scelta |

Misura mia, onesta: il mio primo tentativo di cronometrare l'avvio a freddo ha dato 0,07 s
perché i pod **non erano ancora spariti**; il secondo, con l'attesa dello zero, non è mai
arrivato a zero in tre minuti. Il numero buono (3,0 s) è quello misurato dalla lente «salute»
dopo 100 s di inattività reale.

## 18/12/2026, sesto rilascio — `rilascio-7559b5f` (revisione `web-00044`)

Ripara la regressione del rilascio precedente: i dieci articoli del blog tornano alla **propria
immagine generata**. `openGraphSenzaImmagine` porta `siteName` e `locale` ma non `images`, e
`blog/[slug]` parte da quella; le altre pagine continuano con `openGraphBase` e il logo.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-569b92a` | **`sito:rilascio-7559b5f`** |
| revisione | `web-00043` | **`web-00044`**, pronta, 0 riavvii |
| commit | `569b92a` | **`cd56fcd`**, fuso in `main` con `7559b5f` (PR #10) |

L'albero fuso differisce da quello provato per il solo `.gcl/STATO.md` (verificato con
`git diff --name-only cd56fcd 7559b5f -- src/`: nessun file).

**Verificato in produzione, sui valori e non sulla presenza:**

- **10 articoli su 10** servono `/blog/<slug>/opengraph-image`, cioè la propria, non il logo;
- le tre immagini dichiarate rispondono 200 `image/png`: logo 131 594 byte, quella di un
  articolo 87 344, quella dei progetti 66 870;
- 16 pagine fisse su 16: 0 `og:title` generici, 0 senza immagine, 0 titoli doppi;
- dati legali e P.IVA al loro posto su 5 pagine su 5, dicitura contigua;
- 7 indirizzi su 7 a 200; pod 2/2, 0 riavvii, 0 righe di errore.

### La lezione, che vale più del difetto

Le quattro lenti automatiche avevano dichiarato **verde** il rilascio che conteneva la
regressione, perché controllavano che `og:image` **ci fosse**, non **quale fosse**. A trovarla è
stato il confronto A/B fra l'immagine precedente e la nuova, fatte girare in locale una dopo
l'altra. Per un rilascio che cambia un valore già presente, la verifica utile non è «c'è?» ma
«è cambiato in meglio rispetto a prima?». Quando si tocca questa zona, si confronta con
l'immagine precedente, che resta nel registro apposta.

Secondo punto, specifico di Next.js: i file `opengraph-image.tsx` valgono **solo per il proprio
segmento di rotta**, non per i figli. `src/app/progetti-strategici/opengraph-image.tsx` serve
`/progetti-strategici` ma non `/progetti-strategici/<caso>`, che infatti usa il logo.

## 18/12/2026, quinto rilascio — `rilascio-569b92a` (revisione `web-00043`)

Rimette l'**immagine nelle anteprime social** dove mancava. Next.js non fonde i metadati
annidati: una pagina che dichiara un proprio blocco `openGraph` **sostituisce per intero** quello
del layout. Le quattro pagine che ne dichiaravano uno (home, `/freelance-sviluppatore-software`,
`blog/[slug]`, `progetti-strategici/[slug]`) avevano solo `title`, `description` e `url`, e così
perdevano `og:image`, `og:site_name`, `og:locale`, `og:type`; le due dinamiche perdevano anche
`twitter:image`. Condividere la home dava un'anteprima **senza immagine**.

I valori ripetuti stanno ora in `src/lib/anteprime.ts`, in un posto solo.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-ce59d15` | **`sito:rilascio-569b92a`** |
| revisione | `web-00042` | **`web-00043`**, pronta, 0 riavvii |
| commit | `ce59d15` | **`66d0d34`**, fuso in `main` con `569b92a` (PR #9) |

**Verificato.** Quattro lenti indipendenti, tutte verdi, nessun rilievo grave: `og:image`,
`og:site_name`, `og:type`, `og:locale` e `twitter:image` su 16 pagine fisse su 16 e su 14 pagine
dinamiche su 14, con `og:type=article` conservato sulle dinamiche; `og:title` ancora specifico su
16 su 16; dati legali, canonical e JSON-LD intatti; 36 richieste su 36 a 200.

### ⚠️ Questo rilascio ha introdotto una regressione, trovata subito dopo

Accanto a `src/app/blog/[slug]/` c'è **`opengraph-image.tsx`**: Next.js genera un'immagine su
misura per ogni articolo, col suo titolo. Ma **un `images` scritto nei metadati vince sul file e
lo cancella**. Aggiungendo il logo per riparare le pagine che l'immagine non ce l'avevano, i
**dieci articoli del blog l'hanno persa** e si sono ritrovati tutti con lo stesso logo.

Trovata con un confronto A/B fra `rilascio-ce59d15` e `rilascio-569b92a` fatti girare in locale
uno dopo l'altro. **Le quattro lenti non l'avevano vista**: guardavano se `og:image` fosse
presente, non se fosse *quella giusta*. È la lezione da portarsi dietro — una verifica che
controlla la presenza e non il valore dichiara verde una perdita di qualità.

Lo stesso vale per `src/app/progetti-strategici/opengraph-image.tsx`, che riguarda solo la pagina
indice: i file di immagine valgono per il **loro** segmento di rotta, non per i figli. Infatti
`/progetti-strategici/<caso>` un'immagine generata non ce l'ha, e per quelli il logo è un
miglioramento.

**Corretta nella PR #10** (`fix/immagine-generata-blog`): `openGraphSenzaImmagine` porta
`siteName` e `locale` ma non `images`, e il blog parte da quella.

| pagina | `ce59d15` | `569b92a` (in produzione) | PR #10 |
|---|---|---|---|
| `/blog/<articolo>` | generata | **logo** ❌ | generata ✅ |
| `/progetti-strategici/<caso>` | assente ❌ | logo | logo |
| `/progetti-strategici` | generata | generata | generata |
| `/` e `/freelance…` | assente ❌ | logo | logo |

**Per tornare indietro**: `rilascio-ce59d15` è nel registro (manifesto 200).

## 18/12/2026, quarto rilascio — `rilascio-ce59d15` (revisione `web-00042`)

Sistema le **anteprime dei link sui social**. `openGraph.title`, `twitter.title` e le due
`description` erano dichiarati in `src/app/layout.tsx`: in Next.js un valore dichiarato nel layout
**vince su tutte le pagine figlie**, quindi ogni anteprima su Facebook, LinkedIn e WhatsApp
mostrava «Cobracco», qualunque pagina si condividesse. Tolte quelle quattro righe, Next.js ricade
sul `title` e sulla `description` della singola pagina — **comportamento misurato in locale, non
dedotto dalla documentazione**.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-ba020b8` | **`sito:rilascio-ce59d15`** |
| revisione | `web-00041` | **`web-00042`**, pronta, 0 riavvii |
| commit | `ba020b8` | **`74ee6eb`**, fuso in `main` con `ce59d15` (PR #8) |

Albero del merge identico a quello provato (`959ce91`). Stesso giro dei rilasci precedenti
(`git archive` → `docker build` → `gcl spingi` → `gcl rilascia --immagine`).

**Verificato.** Immagine interrogata in locale prima di spingerla: 16 pagine su 16 con titolo
proprio, 0 generici. Cluster: `web-00042` pronta, pod 2/2, 0 riavvii, 0 righe di errore nei log.
Dall'esterno: 36 richieste su 36 a 200; `og:title` specifico su 16 pagine su 16, 0 vuoti,
`twitter:title` uguale a `og:title` ovunque, `og:description` presente ovunque; home 81 042 byte
(+0,05% rispetto a prima); 14 blocchi JSON-LD su 14 validi; GA `G-G3QT8YJTBB`; dati legali e
canonical intatti; sitemap 30 `<url>`; TLS fino al 15/03/2027.

### Due difetti seri trovati dalla verifica, PREESISTENTI (prova A/B)

Due delle quattro lenti li hanno attribuiti a questo rilascio. **Non è così, ed è stato
dimostrato** facendo girare in locale l'immagine precedente `rilascio-ba020b8` e la nuova, e
confrontando i meta della home: l'unica differenza fra le due è l'`og:title` delle pagine che non
dichiarano un `openGraph` proprio (per esempio `/servizi`: «Cobracco» → «Servizi | Cobracco»).
Tutto il resto è identico.

1. **La home e `/freelance-sviluppatore-software` non hanno `og:image`**, né `og:site_name`,
   `og:type`, `og:locale`. Condividere la home su Facebook, LinkedIn, WhatsApp o Slack dà
   un'anteprima **senza immagine**. La causa: quando una pagina dichiara un proprio blocco
   `openGraph`, Next.js **sostituisce per intero** quello del layout, non lo fonde. Quelle due
   pagine dichiarano solo `title`, `description` e `url`, e perdono il resto.
   Si corregge aggiungendo `images`, `siteName`, `locale` e `type` ai due blocchi.
2. **`og:url` vale la home su 14 pagine su 16**: viene dal layout (`url: brand.siteUrl`) ed è
   ereditato da chi non lo sovrascrive. Chi condivide `/servizi` comunica ai social la home, in
   contraddizione col `canonical`, che invece è corretto su tutte e 16 le pagine. Togliendolo dal
   layout **non** ricade sul canonical: sparisce (provato). Va scritto pagina per pagina, oppure
   lasciato assente, e in quel caso il crawler usa l'indirizzo che ha scaricato.

Altri rilievi minori: il telefono nel JSON-LD è `3933370960` senza prefisso internazionale;
l'avviso di `gcl rilascia` su `requests.cpu`, che c'era già.

**Per tornare indietro**: `rilascio-ba020b8` è nel registro (manifesto 200).

## 18/12/2026, terzo rilascio — `rilascio-ba020b8` (revisione `web-00041`)

Corregge i **titoli doppi** delle due informative. In produzione uscivano
`Gestione cookie | Cobracco | Cobracco` e `Trattamento dei dati | Cobracco | Cobracco`: il
modello `template: "%s | Cobracco"` di `src/app/layout.tsx` aggiunge il suffisso a ogni pagina, e
queste due lo scrivevano anche nel proprio `title`. Erano le uniche due del sito a farlo, e sono
quelle su cui atterra chi verifica i dati del titolare.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-252e229` | **`sito:rilascio-ba020b8`** |
| revisione | `web-00040` | **`web-00041`**, pronta, 0 riavvii |
| commit | `252e229` | **`b64042c`**, fuso in `main` con `ba020b8` (PR #7) |

Rilasciato **da `main` dopo la fusione**: l'albero del commit di fusione `ba020b8` è identico a
quello di `b64042c` provato prima (`8157579` in entrambi, con `git rev-parse <commit>^{tree}`).

    git archive ba020b8 | tar -x -C <cartella vuota>
    docker build --build-arg NEXT_PUBLIC_GA_ID=G-G3QT8YJTBB -t 192.168.0.8:5000/cobracco-it/sito:rilascio-ba020b8 <cartella>
    gcl spingi cobracco-it 192.168.0.8:5000/cobracco-it/sito:rilascio-ba020b8
    gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-ba020b8

**Attenzione a `--immagine`**: `gcl rilascia` costruisce e spinge **solo se non riceve né
`--immagine` né `--etichetta`** (nel corpo di `rilascia`, in `bin/gcl`). Siccome qui l'immagine si
chiama `sito` e la cartella `coBRAcco.it`, il nome automatico sarebbe `cobracco-it/cobracco.it`:
serve `--immagine`, e quindi **la costruzione e la spinta vanno fatte prima, a mano**. Un
`gcl rilascia --immagine` senza aver spinto applica manifesti che puntano a un'immagine assente.

**Verificato.** Immagine provata in locale prima di spingerla (titoli giusti, P.IVA presente,
GA `G-G3QT8YJTBB`). Registro: 200 sul manifesto nuovo e su `rilascio-252e229`. Cluster: `ksvc web`
pronto su `web-00041` con l'immagine nuova, pod 2/2 Running, 0 riavvii, log d'avvio puliti
(`Ready in 0ms`, zero righe di errore su 200). Dall'esterno, **quattro verifiche indipendenti,
tutte verdi, nessun rilievo grave**:

- **titoli**: 16 pagine su 16 a 200; nessun titolo contiene «Cobracco» due volte; le due corrette
  finiscono con un solo `| Cobracco`; la home resta `Cobracco` senza suffisso;
- **dati legali**: «Costantino Brachini», P.IVA e indirizzo presenti su 10 pagine su 10, in testo
  contiguo (zero commenti `<!-- -->` dentro la dicitura); titolare corretto nelle due informative;
  zero forme societarie inesistenti;
- **disponibilità**: 36 richieste su 36 con 200 su 18 indirizzi; `cobracco.it` → 308 su www;
  sitemap XML valida con 30 `<url>`; robots cita la sitemap; TLS Let's Encrypt fino al 15/03/2027;
  `/questa-non-esiste-123` → 404;
- **dati strutturati**: 16 blocchi JSON-LD su 16 sintatticamente validi; `legalName`, `vatID` e
  indirizzo completo nell'organizzazione; GA `G-G3QT8YJTBB` ovunque, nessun `G-EMULATORE000`,
  `G-PROVA00000`, `AW-` o `UA-`; `brachini.com` zero occorrenze.

**Rilievi minori, nessuno introdotto da questo rilascio** (restano aperti):

- `og:title` e `twitter:title` valgono `Cobracco` su quasi tutte le pagine: vengono dal valore
  unico in `src/app/layout.tsx:58`, che le pagine non sovrascrivono (lo fanno solo la home,
  `/freelance-sviluppatore-software` e le due pagine dinamiche). Le anteprime dei link sui social
  mostrano quindi sempre lo stesso titolo — e conta, visto che l'account Meta è quello del sito;
- il 308 da `cobracco.it` punta a `https://www.cobracco.it` senza barra finale (i browser lo
  normalizzano);
- i segnaposto dei moduli `email@azienda.it` su `/contatti` e `nome@dominio.it` su
  `/lavora-con-noi`;
- l'avviso di `gcl rilascia` su `requests.cpu` mancante in `gcl/servizio.yaml`, che c'era già.

**Per tornare indietro**: `rilascio-252e229` è nel registro (manifesto 200). Da una cartella pulita
estratta da `252e229`:
`gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-252e229`.

**Questo rilascio non tocca la posta.** `SMTP_HOST` è ancora Mailpit: vedi la sezione sopra.

## 18/12/2026, secondo rilascio — `rilascio-252e229` (revisione `web-00040`)

Un solo indirizzo email su tutto il sito. Dopo il rilascio dei dati legali le informative
mostravano `costantino@cobracco.it` come contatto del titolare, mentre footer, Lavora con noi e
JSON-LD mostravano `contatto@brachini.com`: resta quello sul dominio del sito, e ora è dichiarato
una volta sola (`const EMAIL` in `src/content/siteContent.ts`), così i due campi non possono più
divergere.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-bba61e4` | **`sito:rilascio-252e229`** |
| revisione | `web-00039` | **`web-00040`**, pronta, 0 riavvii |
| commit | `bba61e4` | **`252e229`**, fuso in `main` con `b423409` (PR #6) |

Questa volta si è rilasciato **da `main` dopo la fusione**: l'albero del commit di fusione
(`9e87e0f`) è identico a quello di `252e229` da cui nasce l'immagine, verificato con
`git rev-parse <commit>^{tree}` prima di lanciare.

    git archive b423409 | tar -x -C <cartella vuota>
    gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-252e229

(l'immagine era stata costruita e spinta prima della fusione, dal commit di ramo `252e229`)

**Verificato.** Immagine avviata in locale prima di spingerla. Registro: 200 sul manifesto nuovo e
su `rilascio-bba61e4`. Cluster: `ksvc web` pronto su `web-00040` con l'immagine nuova, pod 2/2
Running, 0 riavvii. Dall'esterno, due giri: su 8 pagine l'unico indirizzo servito è
`costantino@cobracco.it`; `brachini.com` non compare più su nessuna delle 8 pagine provate; 18
indirizzi su 18 rispondono 200 (robots e sitemap compresi); `cobracco.it` → 308 su www e
`solarmatch.cobracco.it` → 308 su `app.okfotovoltaico.it` come prima; Analytics `G-G3QT8YJTBB`;
la dicitura legale e la P.IVA sono ancora al loro posto su tutte le pagine provate.

Gli unici altri indirizzi nell'HTML sono `email@azienda.it` su `/contatti` e `nome@dominio.it` su
`/lavora-con-noi`: sono i segnaposto dei campi dei moduli, preesistenti.

**Per tornare indietro**: `rilascio-bba61e4` è nel registro (manifesto 200). Da una cartella pulita
estratta da `fce108b` (o da `bba61e4`):
`gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-bba61e4`.

**Da decidere, e questo rilascio non lo tocca**: dove arrivano davvero i messaggi dei moduli. Lo
stabilisce `CONTACT_TO` nel segreto `gcl-app` sul cluster, non il codice. Il sito ora mostra
`costantino@cobracco.it`: se `CONTACT_TO` punta ancora a `contatto@brachini.com`, le richieste
continuano ad arrivare là. Si cambia con `gcl configura cobracco-it`, non con un rilascio.

## 18/12/2026 — rilasciata in produzione `rilascio-bba61e4` (revisione `web-00039`)

Porta i **dati legali del titolare** sul sito, per la verifica aziendale di Meta Business, che
aveva respinto la richiesta perché la ragione sociale dichiarata nell'account non compariva da
nessuna parte sul sito. «Cobracco» è un marchio, non una società: il titolare è Costantino
Brachini, partita IVA individuale.

| | prima | dopo |
|---|---|---|
| immagine | `sito:rilascio-a1ad745` | **`sito:rilascio-bba61e4`** |
| revisione | `web-00038` | **`web-00039`**, pronta, 0 riavvii |
| commit | `a1ad745` | **`bba61e4`** (testa di `fix/dati-legali-meta`, PR #5) |
| Analytics nell'immagine | `G-G3QT8YJTBB` | `G-G3QT8YJTBB` (invariato) |

Che cosa porta: la dicitura «Cobracco è un marchio di Costantino Brachini — Via Luciano Salce, 15
– 00128 Roma (RM) — P.IVA 18346361001» nel footer globale (quindi su tutte le pagine), in Chi
siamo e in Contatti; il titolare del trattamento corretto nelle due informative (prima l'informativa
indicava «Cobracco», che è un marchio e non un soggetto giuridico; la cookie policy non indicava
nessun titolare); `legalName`, `vatID` e l'indirizzo completo nel JSON-LD.

Com'è stato fatto, dall'utente `cobracco` su Sviluppo:

    git archive bba61e4 | tar -x -C <cartella vuota>
    docker build --build-arg NEXT_PUBLIC_GA_ID=G-G3QT8YJTBB -t 192.168.0.8:5000/cobracco-it/sito:rilascio-bba61e4 <cartella>
    gcl spingi cobracco-it 192.168.0.8:5000/cobracco-it/sito:rilascio-bba61e4
    gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-bba61e4

`gcl` è quello installato per tutti (`/usr/local/bin/gcl` → `/usr/local/lib/gcl`). Il worktree
`~/gcl-ingresso` di cui parla la skill **non esiste più su Sviluppo**, e per questo progetto non
serve: il sito non cuoce indirizzi nell'immagine e non usa `gcl dominio pubblico`. Il demone docker
di Sviluppo risolve i nomi (`getent hosts registry-1.docker.io` risponde), quindi si è costruito qui.

**Verificato.** Prima di spingere: immagine avviata in locale, le cinque pagine chiave rispondono
200 e servono la dicitura; Analytics nell'HTML è `G-G3QT8YJTBB`. Registro: 200 sul manifesto della
nuova etichetta e su `rilascio-a1ad745`. Cluster: `ksvc web` pronto su `web-00039` con l'immagine
nuova, due pod 2/2 Running, 0 riavvii, log puliti. Dall'esterno, con quattro verifiche indipendenti
e due giri ciascuna:

- **Dati legali** — la dicitura è nell'HTML grezzo di 9 pagine su 9 provate, come testo contiguo
  (nessun `Brachini<!--` : React non la spezza più). JSON-LD della home: `name` Cobracco,
  `legalName` Costantino Brachini, `vatID` 18346361001, indirizzo completo (via, 00128, Roma, RM, IT).
- **Informative** — su `/trattamento-dati` e `/cookie` il titolare dichiarato è Costantino Brachini
  con sede, P.IVA e `costantino@cobracco.it`. Nessuna occorrenza di `S.r.l`, `SRL`, `S.p.A` su
  nessuna pagina provata.
- **Nessuna regressione** — 36 risposte su 36 con 200 su 18 indirizzi (robots e sitemap compresi),
  tempi fra 0,047 s e 0,166 s. `cobracco.it` → 308 su www; `solarmatch.cobracco.it` → 308 su
  `app.okfotovoltaico.it`. Sitemap XML valida, 30 `<url>`. Certificato Let's Encrypt valido fino
  al 15/03/2027.
- **Contenuti invariati** — home 81 045 byte identici nei due giri, i tre riquadri in evidenza, la
  sezione servizi e i quattro link social al loro posto; 12 voci di navigazione su 12 nel footer;
  `<title>` e meta description pieni su tutte le pagine provate; nessun `AW-` (Google Ads non è
  nell'immagine) e nessun `G-EMULATORE000`.

**Per tornare indietro**: `rilascio-a1ad745` è ancora nel registro (manifesto 200). Da una cartella
pulita estratta da `a1ad745`:
`gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-a1ad745`.

Cose viste e non toccate:

- **La PR #5 non era fusa al momento del rilascio.** `main` (`186d1a2`) è antenato di `bba61e4`:
  la fusione è un fast-forward e l'albero che arriverà su `main` è esattamente quello rilasciato
  (`20c5f87`). Finché la PR resta aperta, però, chi rilasciasse `main` riporterebbe indietro la
  produzione. **Fondere la PR #5 è il passo che chiude il cerchio.**
- **Due indirizzi email sul sito**: le informative indicano `costantino@cobracco.it` come contatto
  del titolare, il footer e il JSON-LD indicano `contatto@brachini.com`. Non è un errore, ma per
  Meta la coerenza aiuta: da decidere se unificare.
- Nei blocchi `provider` di `/sviluppo-software` e `/mvp-startup` il JSON-LD ha `legalName` e
  `vatID` ma l'indirizzo è assente o parziale. Il `LocalBusiness` principale della stessa pagina
  ce l'ha completo, quindi non è stato rifatto un rilascio per questo.
- I `<title>` di `/cookie` e `/trattamento-dati` sono «… | Cobracco | Cobracco»: il suffisso è
  scritto nella pagina **e** aggiunto dal template del layout. Difetto preesistente, non di questo
  rilascio.
- **Google Ads continua a non essere nell'immagine**: `NEXT_PUBLIC_GOOGLE_ADS_ID` e le etichette di
  conversione non sono state passate come `--build-arg`, perché chi le ha non le ha fornite.
  Invariato rispetto al 16/12.
- L'avviso di `gcl rilascia` su `requests.cpu` mancante in `gcl/servizio.yaml` c'era già.
- Nessun deployment non-Knative nel namespace: il rilascio non ha scalato niente di nascosto.
- Nessun `gcl/migrazione.yaml`: il rilascio non ha toccato lo schema di nessun database.
- Il modulo contatti continua a non controllare reCAPTCHA (rilievo aperto dal 16/12).

## 16/12/2026 — rilasciata in produzione `rilascio-a1ad745` (revisione `web-00038`)

Dal 15/12/2026 il sito vero gira su gcl (app01 è spenta): questo è un rilascio di produzione.
Le sezioni più sotto sono del 13/12 e descrivono com'era allora.

| | prima | dopo |
|---|---|---|
| immagine | `sito:adeguamento-6` | **`sito:rilascio-a1ad745`** |
| revisione | `web-00037` | **`web-00038`**, pronta, 0 riavvii |
| ramo | `gcl/adeguamento-2026-12-13` | **`gcl/rilascio-2026-12-16`** = quel ramo + `main` (`7bb8946`) |
| Analytics nell'immagine | `G-EMULATORE000` (finto) | **`G-G3QT8YJTBB`** (quello del README) |

Che cosa porta: la revisione dei testi del sito, l'articolo sulla Clean Architecture riscritto
e i link interni ai due post non scansionati (tutto già su `main`).

Com'è stato fatto, alle 07:10 UTC, dall'utente `cobracco` su Sviluppo:

    git archive a1ad745 | tar -x -C <cartella vuota>/cobracco.it
    docker build --build-arg NEXT_PUBLIC_GA_ID=G-G3QT8YJTBB -t 192.168.0.8:5000/cobracco-it/sito:rilascio-a1ad745 <cartella>
    bin/gcl spingi cobracco-it 192.168.0.8:5000/cobracco-it/sito:rilascio-a1ad745
    bin/gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:rilascio-a1ad745

Verificato: immagine avviata in locale prima di spingerla; registro 200 sull'etichetta nuova e
su `adeguamento-6`; `ksvc web` pronto sulla revisione nuova con l'immagine nuova; dall'esterno,
tre giri su undici indirizzi di `www.cobracco.it` tutti 200; `cobracco.it` e
`solarmatch.cobracco.it` rimandano con 308 come prima; i testi nuovi e i quattro blocchi di
codice dell'articolo si leggono nell'HTML; `opengraph-image` risponde ancora `noindex`.

**Per tornare indietro**: da una cartella pulita estratta da `origin/gcl/adeguamento-2026-12-13`,
`bin/gcl rilascia cobracco-it --da <cartella> --immagine 192.168.0.8:5000/cobracco-it/sito:adeguamento-6`.
Si torna anche all'identificativo Analytics finto.

Cose viste e non toccate:

- **Dallo scambio del 15/12 al rilascio di oggi il sito vero ha girato con `G-EMULATORE000`**:
  due giorni senza dati in Analytics.
- **Google Ads non è nell'immagine**, né prima né ora: `NEXT_PUBLIC_GOOGLE_ADS_ID` e le
  etichette di conversione stavano in `.env.production` su app01. Vanno passate come
  `--build-arg` al prossimo rilascio, da chi le ha.
- **Il modulo contatti non controlla reCAPTCHA** (nel codice non c'è, il README dice il
  contrario). Una richiesta di prova con `curl` è stata accettata e ha spedito una mail vera
  «Test» a `CONTACT_TO`.
- L'avviso di `gcl rilascia` su `requests.cpu` mancante in `gcl/servizio.yaml` c'era già.
- La chiave host di 192.168.0.8 non è in `/etc/ssh/ssh_known_hosts` di Sviluppo (c'è solo
  app01): per l'utente `cobracco` è stata aggiunta a `~/.ssh/known_hosts` dopo conferma
  dell'impronta.
- La richiesta di fusione #4 resta aperta: `main` da solo non è rilasciabile su gcl.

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

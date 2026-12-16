# Revisione per Google Cloud: cobracco.it (cobracco-site), 13/12/2026

Ramo e commit rivisti: main @ 6daafae
Contratto: /home/solarmatch/piattaforma-gcl/plugin/cobracco-gcl/skills/pronto-per-google/contratto.md

## Esito
In ambito. Il sito è una sola app Next.js 16 in modalità `standalone`, senza database, code o lavori a tempo, quindi è vicino a Cloud Run. Il lavoro più grosso è la pubblicazione degli articoli del blog, che scrive su `data/blog.json` sul disco dell'istanza (rilievo 3). Seguono il limite di frequenza dei form tenuto in memoria (rilievo 4), la configurazione SMTP che non fallisce se manca (rilievo 2) e l'avvio, da provare, su `HOSTNAME` (rilievo 1).

## Servizi

| Servizio | Tipo | Come parte | Porta | Dipende da |
|---|---|---|---|---|
| `app` (in `docker-compose.prod.yml`; `web` in `docker-compose.yml`) | web (Next.js standalone, pagine e API) | `CMD ["node","server.js"]` (`Dockerfile:46`), forma exec, senza intermediari | 3000 (`EXPOSE 3000`, `Dockerfile:45`); `PORT` non è mai impostata nei file del progetto | server SMTP esterno (nodemailer, `SMTP_PORT=465` nell'esempio); disco locale per `data/blog.json` |
| `traefik` (`docker-compose.traefik.yml`) | proxy davanti all'app, non da migrare | `traefik:v2.11`, TLS con Let's Encrypt, volume `traefik_letsencrypt` | 80/443 | rete Docker `proxy`, socket Docker |

Non ci sono worker, job, database né Redis. Ci sono tre domini instradati verso l'app: `www.cobracco.it`, `cobracco.it` (redirect verso www) e `solarmatch.cobracco.it` (redirect 301 verso `app.okfotovoltaico.it`).

## Rilievi

| # | Vincolo | Gravità | Dove | Che cosa succede |
|---|---|---|---|---|
| 1 | C01 | blocca (se confermato; **dubbio, da provare in esecuzione**) | `Dockerfile:40-46`, `docker-compose.prod.yml:14-16` | Il `Dockerfile` non imposta `HOSTNAME=0.0.0.0` |
| 2 | C09 | blocca | `src/app/api/contact/route.ts:69`, `src/app/api/candidature/route.ts:166` | `SMTP_HOST` mancante: nessun errore all'avvio, nodemailer ripiega su localhost |
| 3 | C05 | si-rompe-in-due | `src/app/api/blog/publish/route.ts:87-90`, letto in `src/content/blog/index.ts:809-815` | Gli articoli pubblicati restano sul disco di una sola istanza |
| 4 | C08 | si-rompe-in-due | `contact/route.ts:9,19-36,57-66`; `candidature/route.ts:28,45-60,154-155` | Il limite di richieste vale per istanza e si azzera a ogni avvio |
| 5 | C17 | bordo | `contact/route.ts:11-17`, `candidature/route.ts:37-43` | Il primo elemento di `X-Forwarded-For` può essere scelto dal chiamante |
| 6 | C11 | bordo (il contratto dice `blocca` sotto carico; qui lo abbasso perché serve un carico ostile) | `candidature/route.ts:72-84`, `contact/route.ts:40`, `candidature/route.ts:~100` | Il corpo della richiesta viene letto tutto in memoria prima di ogni controllo di dimensione |
| 7 | C09 | bordo | `Dockerfile:16-37`, `.dockerignore:39-41`, `layout.tsx:86-89`, `head.tsx:3-4`, `next.config.ts:37-47` | Identificativi legati all'immagine e ripiego su un valore fisso |
| 8 | C19 | bordo | `scripts/deploy/ubuntu/release.sh` | Controlli di rilascio da tradurre |
| 9 | C10 | consiglio | `contact/route.ts:171`, `candidature/route.ts:316` | Log di testo libero, non JSON |

### 1 — Ascolto su `HOSTNAME`, non su `0.0.0.0` (DUBBIO)
Dove: `Dockerfile:40-46` (nessun `ENV HOSTNAME`, nessun `PORT`); `docker-compose.prod.yml:14-16`.
Scenario: il server standalone di Next ascolta sull'indirizzo indicato da `HOSTNAME`. Il commento a `docker-compose.prod.yml:14-15` dice che oggi si lega al nome/IP del container e non al loopback. Su Cloud Run il valore di `HOSTNAME` dipende dall'ambiente e non ho potuto leggerlo. Se il server non ascolta su `0.0.0.0` o sull'interfaccia raggiunta dal proxy di Google, il controllo di avvio TCP fallisce e la revisione non parte. `PORT`, invece, è letta dal server (default 3000): su 8080 funziona senza modifiche.
Che cosa servirebbe: fissare `HOSTNAME=0.0.0.0` nell'immagine e provarlo con la batteria di conformità, con una porta casuale in `PORT`.

### 2 — Un `SMTP_HOST` mancante ripiega su localhost senza dirlo
Dove: `src/app/api/contact/route.ts:68-76`; stessa classe in `src/app/api/candidature/route.ts:165-173`. Il controllo che c'è (`to`/`from` mancanti → "Configurazione email mancante.") è a `contact:78-85` e `candidature:175-182`. Non copre `SMTP_HOST`, `SMTP_USER` e `SMTP_PASS`.
Scenario: se la variabile non arriva (secret non montato, nome sbagliato), `createTransport` riceve `host: undefined` e usa localhost. Ogni invio fallisce con l'errore generico, ma l'istanza risulta sana e `/health` risponde "ok". La falla si scopre quando un cliente ha scritto e nessuno ha ricevuto niente. Su Cloud Run, a differenza di oggi con `env_file`, la configurazione passa da Secret Manager e un nome sbagliato è un errore plausibile.
Che cosa servirebbe: un controllo esplicito delle variabili SMTP obbligatorie, con messaggio che dica quale manca, in un punto solo per le due rotte.

### 3 — La pubblicazione degli articoli scrive su disco
Dove: `src/app/api/blog/publish/route.ts:20-21,87-90,122-139`; letto a ogni richiesta da `src/content/blog/index.ts:809-815`, chiamato da `blog/page.tsx:25,75` (`force-dynamic`), `blog/[slug]/page.tsx:10,32,179`, `blog/[slug]/opengraph-image.tsx:14`, `sitemap.ts:45`. Il file committato `data/blog.json` contiene `[]`.
Scenario: un `POST` con la chiave API scrive `data/blog.json` nel filesystem dell'istanza, che sta in memoria e sparisce con lei. Con due istanze, l'articolo compare solo dove è arrivato il `POST`: l'altra mostra il blog senza, e anche `sitemap.xml` cambia da istanza a istanza. Con scale-to-zero o a ogni nuovo rilascio l'articolo sparisce. Anche oggi `Dockerfile:42-44` non copia `data/` nello stadio finale, quindi un ricreo del container perde quanto pubblicato (non ho potuto verificare se il tracciamento di Next includa `data/blog.json` nello standalone). Lettura, modifica e scrittura sono separate da `await` (righe 122-139): due `POST` insieme perdono uno dei due articoli.
Che cosa servirebbe: un archivio condiviso per gli articoli pubblicati (database o Cloud Storage) al posto del file locale.

### 4 — Limite di frequenza dei form in memoria, copiato in due rotte
Dove: `src/app/api/contact/route.ts:9,19-36,57-66` e `src/app/api/candidature/route.ts:28,45-60,154-155`: stessa `Map` a livello di modulo, stessa `isRateLimited`, stessa `getClientIp`, due copie indipendenti.
Scenario: il limite è 10 richieste al minuto per IP (`CONTACT_RATE_LIMIT_MAX`). Con tre istanze diventa 30; a ogni avvio a freddo i contatori ripartono da zero. Per ogni rotta c'è un conteggio separato. Ogni invio manda due email (a Cobracco e di conferma all'indirizzo scritto nel form): il limite è l'unica difesa contro chi usa il form per spedire posta a terzi. La `Map` non viene mai ripulita (vedi anche 5).
Che cosa servirebbe: un contatore condiviso e un'unica implementazione per le due rotte.

### 5 — L'IP del client si prende dal primo elemento di `X-Forwarded-For`
Dove: `contact/route.ts:11-17`, `candidature/route.ts:37-43` (stessa classe).
Scenario: oggi dietro Traefik il primo elemento è l'IP vero. Dietro Google, il chiamante può mettere un proprio valore in testa e l'infrastruttura aggiunge in coda: cambiando l'intestazione a ogni richiesta si aggira il limite e si riempie la `Map` di chiavi false, che non scadono mai (la scadenza è controllata solo quando la stessa chiave ritorna). Se l'intestazione manca, tutti finiscono nel bucket `"unknown"` e condividono un solo contatore. Questa regola su Google **non ha una pagina letta**: è il ragionamento del contratto (C17), da confermare nella fase di prova.
Che cosa servirebbe: stabilire da quale posizione dell'intestazione leggere l'IP dietro Google, e tenere in un posto solo la regola.

### 6 — Corpo della richiesta letto per intero prima di rifiutarlo
Dove: `src/app/api/candidature/route.ts:72` (`request.formData()`), con il controllo di dimensione dopo, a riga 76-77; `contact/route.ts:40` e `candidature/route.ts` (ramo JSON) con `request.json()`, nessun tetto.
Scenario: il limite di 5 MB sull'allegato interviene dopo che l'intero corpo è già in memoria. Un upload molto più grande, senza autenticazione, occupa memoria per la durata della lettura; con la concorrenza di un'istanza (80 per vCPU come valore di partenza) pochi caricamenti ostili superano il limite di 512 MiB e l'istanza muore con 500 per le richieste in corso. In uso normale, con allegati entro 5 MB (`Buffer.from(await attachment.arrayBuffer())` alla riga 84), il picco resta modesto.
Che cosa servirebbe: un tetto alla dimensione del corpo prima di leggerlo (intestazione `Content-Length` o lettura a flusso), e il numero massimo di istanze dichiarato.

### 7 — Valori legati all'immagine, ripiego sul valore fisso
Dove: `Dockerfile:6-37`, `.dockerignore:39-41`, `src/app/layout.tsx:86-89`, `src/app/head.tsx:3-4`, `next.config.ts:37-47`, `src/content/siteContent.ts:7`.
- `NEXT_PUBLIC_GA_ID` e le etichette Ads sono incorporati nell'immagine al build. L'immagine vale per un solo ambiente.
- Il `Dockerfile` li legge dal file `.env.production` se i build argument mancano (righe 16-37). Quel file è ignorato da git (`.gitignore`) ma non escluso dal contesto di build: fuori dalla macchina di rilascio, senza i build argument, il build si ferma con "NEXT_PUBLIC_GA_ID missing". Va passato come argomento di build in Cloud Build. Chi lo ha sulla macchina lo porta nello stadio `builder` insieme a `SMTP_PASS` e `BLOG_API_KEY` (lo stadio finale non lo copia).
- `layout.tsx:86-89` e `head.tsx:3-4` hanno un ripiego scritto nel sorgente (`DEFAULT_GA_ID = "G-G3QT8YJTBB"`): una variabile mancante non si vede. Mitigato dal controllo `prebuild` (`package.json`), che però non copre `GA_ID` a runtime.
- I domini sono scritti nel codice (`next.config.ts:37-47`, `siteContent.ts:7`): il `redirects()` dipende dall'intestazione `Host`, quindi funziona solo se i domini cobracco.it e solarmatch.cobracco.it puntano ancora al servizio.
Che cosa servirebbe: build argument passati dal rilascio, ripiego sul valore fisso tolto, e la regola "chi risponde sui tre domini" decisa dove vivranno i domini.

### 8 — Difese del rilascio da tradurre
Dove: `scripts/deploy/ubuntu/release.sh`. Inventario per l'agente del rilascio:
- righe 151-157 e 146-149: `docker compose config` per validare il file, avviso se `DB_HOST=sqlserver` senza profilo (residuo di un altro progetto: qui non esiste un servizio `sqlserver`);
- righe 137-144: controllo dei file obbligatori (`DEPLOY_REQUIRED_FILES`, vuoto nell'esempio);
- riga 161: `build --pull`;
- righe 173-186: attesa fino a 60 s (30 tentativi × 2 s) di `DEPLOY_HEALTHCHECK_URL` (nell'esempio `https://www.cobracco.it/health`), solo se la variabile è impostata;
- righe 106-128: ripiego su `TMPDIR` (problema della macchina, non serve più);
- riga 132-135: creazione della rete `proxy` (non serve più).
Mancano oggi: un ritorno indietro, una guardia sul ramo, un controllo di rotte oltre `/health`. Il README parla di `{ "status": "ok" }`, ma `src/app/health/route.ts:1-9` risponde testo `ok`.
Che cosa servirebbe: per ciascuna riga sopra, un equivalente o la ragione per cui non serve.

### 9 — Log di testo
Dove: `contact/route.ts:171`, `candidature/route.ts:316` (`console.error` con testo e oggetto errore). Altri `console.*` nel sorgente: nessuno.
Scenario: su Cloud Logging l'errore finisce in un campo unico senza livello. Il contratto lo tratta come consiglio.

## Vincolo per vincolo

| Codice | Esito | Che cosa ho cercato |
|---|---|---|
| C01 | rilievo (1, dubbio) | Porte nel sorgente e nel `Dockerfile` (solo `EXPOSE 3000`, `PORT` mai letta nel codice dell'app); `HOSTNAME`/`0.0.0.0` in `Dockerfile` e compose: non impostati. Non ho letto `server.js` di Next: `node_modules` non è nella copia |
| C02 | cercato, non trovato | Lavoro prima di `listen`: `CMD node server.js` su build già compilato, nessun migrate, nessun `tsx`/`ts-node`. Tempo di avvio a freddo non misurato (non avvio nulla) |
| C03 | non guardato (in parte) | `CMD` in forma exec, nessun intermediario (`Dockerfile:46`); nessun gestore `SIGTERM` nel sorgente (grep su `src` e `next.config.ts`). Non ho potuto leggere il codice di Next per sapere se gestisce `SIGTERM` nello standalone: `node_modules` assente. Non lo do per a posto |
| C04 | cercato, non trovato (oltre C08) | `Map`/`Set`/array a livello di modulo: solo `rateLimitStore` (due copie, trattate in C08), `ALLOWED_MIME_TYPES` (costante), `mergePosts` (locale alla funzione). Nessuna sessione né coda |
| C05 | rilievo (3) | `writeFile`/`mkdir` in `blog/publish/route.ts`; `readFileSync` in `content/blog/index.ts` e `readFile` in `slideDeck.ts:45-50` (letture di `public/linkedin/`, che il `Dockerfile:42` copia: a posto). Nessun `createWriteStream`, nessun volume nel compose dell'app (solo `traefik_letsencrypt`, del proxy) |
| C06 | cercato, non trovato | `setInterval`/`setTimeout`/`node-cron`/BullMQ/`process.on`/figli: solo `GoogleAnalytics.tsx:39` e `PageView.tsx:86`, entrambi componenti client (girano nel browser). Le due rotte email attendono `sendMail` prima di rispondere |
| C07 | cercato, non trovato | Nessuno scheduler, nessun invio a tempo, nessuna scadenza nel codice |
| C08 | rilievo (4) | `Map` usate come limite di frequenza in due file; nessun altro contatore, tetto di spesa o interruttore |
| C09 | rilievi (2, 7) | Ripieghi su valori fissi (`DEFAULT_GA_ID`), `SMTP_HOST` non controllato, `.env.production` nel contesto di build, `NEXT_PUBLIC_*` nell'immagine. Il file `.env.production` non è in git (solo `.env.production.example`); non ho aperto nessun file di segreti, né ho riportato valori |
| C10 | rilievo (9) | `console.*` nel sorgente (solo i due `console.error`); nessun logger, nessun log su file |
| C11 | rilievo (6) | Corpi e allegati letti in memoria; nessuna cache senza tetto (la sola `Map` di dati è in `mergePosts`, per richiesta). Pagine e `sitemap.ts` leggono `blog.json` in modo sincrono a ogni richiesta, ma il file è piccolo |
| C12 | cercato, non trovato | Rotte che attendono elaborazioni lunghe: le tre API fanno al massimo due `sendMail` in sequenza. I timeout di nodemailer non sono impostati nel codice (valori di default della libreria, non verificati: il caso peggiore ha due invii a un server SMTP bloccato). Nessun SSE/WebSocket |
| C13 | cercato, non trovato | Nessun database, quindi nessun pool. Numero massimo di istanze: non dichiarato, nulla di Google nel repository. Lettura-modifica-scrittura non protetta in `blog/publish/route.ts:122-139` (vedi 3) |
| C14 | cercato, non trovato | Nessun client di lunga durata: `nodemailer.createTransport` è creato a ogni richiesta (`contact:68`, `candidature:165`) |
| C15 | cercato, non trovato | Il codice usa `SMTP_PORT` o 587 come default (`contact:70`, `candidature:167`), `secure` se 465; l'esempio dichiara 465. Nessuna porta 25 nel progetto. Vale ancora il limite della fonte, da provare in fase 5 |
| C16 | cercato, non trovato | `fetch(` nel sorgente: solo nei componenti client, verso `/api/contact` e `/api/candidature` dello stesso sito. Nessuna chiamata server verso altri servizi |
| C17 | rilievo (5) + inventario sotto | Etichette Traefik, intestazioni di sicurezza, redirect, `x-forwarded-for` |
| C18 | cercato, non trovato | `migrate` nel comando d'avvio e nel codice: assente, non c'è database |
| C19 | rilievo (8) | `release.sh` e `.deploy/deploy.env.example` |

Inventario C17, cioè ciò che fa Traefik oggi (`docker-compose.prod.yml:21-57`, `docker-compose.traefik.yml`):
- Instradamento per host verso l'app: `www.cobracco.it`, `cobracco.it`, `solarmatch.cobracco.it`.
- TLS con Let's Encrypt e redirect http→https (`docker-compose.traefik.yml:12-17`): su Google va riassegnato ai domini personalizzati.
- Redirect `cobracco.it` → www (`prod.yml:48-50`): fatto anche dall'app (`next.config.ts:36-40`).
- Redirect `solarmatch.cobracco.it` → `app.okfotovoltaico.it`: fatto dall'app (`next.config.ts:41-48`).
- Intestazioni di sicurezza (`prod.yml:52-57`): le stesse quattro sono già in `next.config.ts:3-17`, più la CSP. Doppione, non perdita.
- Compressione: nessuna regola nel proxy né nell'app; il comportamento predefinito di Next non è stato verificato (non ho il codice di Next).
- Elenchi di percorsi pubblici nel proxy: nessuno; ogni rotta è raggiungibile (compresa `/api/blog/publish`, protetta dalla sola chiave `x-api-key`).
- Test che leggono la configurazione di Traefik: nessuno (non esistono test nel repository).

## Regge già
- `CMD ["node","server.js"]` in forma exec, senza `npm start` né script di shell: i segnali arrivano al processo.
- Nessun lavoro prima di `listen`, nessuna migrazione, nessun lavoro in sottofondo lato server.
- `/health` è statico, non dipende da niente, risponde subito (`src/app/health/route.ts`).
- Il codice della posta usa 587 di default e 465 con TLS; nessuna porta 25.
- Le due API email rispondono solo dopo l'invio: nessun lavoro lanciato senza attendere.
- Le intestazioni di sicurezza e i redirect di dominio sono già nell'applicazione, non solo nel proxy.
- `public/linkedin/` è copiata nell'immagine finale (`Dockerfile:42`) e le rotte `lp/linkedin-servizi/*` leggono da lì: coerente.
- Nello stadio finale non entrano `.env.production` né i sorgenti.

## Non ho potuto guardare
- Il comportamento di `server.js` di Next (ascolto, `SIGTERM`, compressione): `node_modules` non è nella copia e il progetto non va avviato.
- Se il tracciamento dello standalone includa `data/blog.json` nell'immagine finale (rilievo 3).
- Il valore reale di `HOSTNAME` su Cloud Run (rilievo 1).
- I file `.env*` con i valori reali: non aperti; ho letto solo i nomi delle variabili e il valore di `SMTP_PORT` dall'esempio (`.env.production.example`).
- Tempi di avvio a freddo e consumo di memoria: richiedono esecuzione.
- Non ho letto tutte le pagine (`src/app/**/page.tsx`, componenti, `public/linkedin/*.html`, `data/linkedin-posts.md`) riga per riga: ho cercato i modelli del contratto con grep su tutto `src/` e `next.config.ts` (processi, timer, file, ambiente, rete, log) e letto per intero solo i file con un riscontro. Un difetto che non assomigli a quei modelli può esserci sfuggito.

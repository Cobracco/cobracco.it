import fs from "node:fs";
import path from "node:path";

export type BlogBodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string }
  | { type: "cta"; text: string; href: string; label: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  readingTime: string;
  keywords: string[];
  body: BlogBodyBlock[];
};

const seedPosts: BlogPost[] = [
  {
    slug: "home-assistant-termogea-integrazione-locale-zone-policy",
    title:
      "Home Assistant Termogea: integrazione locale con policy presenza e gestione zone",
    description:
      "Analisi tecnica del repository Cobracco/home-assistant-termogea: climate per zona, policy presenza, persistenza nativa e servizi operativi in Home Assistant.",
    date: "2026-03-11",
    readingTime: "7 min",
    keywords: [
      "Home Assistant",
      "Termogea",
      "custom integration",
      "climate zone",
      "presenza",
      "automazione",
    ],
    body: [
      {
        type: "paragraph",
        text: "Il repository `home-assistant-termogea` è una custom integration Home Assistant nata da un caso reale: controllare impianti Termogea in locale, con logica di presenza delle persone e gestione multi-zona persistente. Ha config flow, storage e servizi dedicati: è una base operativa più che un prototipo.",
      },
      {
        type: "paragraph",
        text: "### Architettura: integrazione locale e polling controllato",
      },
      {
        type: "paragraph",
        text: "Nel `manifest.json` l'integrazione dichiara `integration_type: hub` e `iot_class: local_polling`. Il dialogo con il controller avviene quindi sulla rete locale, e lo stato si aggiorna con un ciclo di polling configurabile (default 30 secondi, range 10-300).",
      },
      {
        type: "paragraph",
        text: "In esercizio vuol dire dipendere meno da cloud esterni e avere un comportamento più prevedibile, in casa come in ufficio.",
      },
      {
        type: "paragraph",
        text: "### Entità esposte: climate, sensor e binary_sensor",
      },
      {
        type: "list",
        items: [
          "Entità `climate` per ogni zona con mapping completo",
          "Supporto a target temperature e modalità heat/off dove disponibile",
          "Sensori di policy per capire target effettivo, modalità attiva e zone configurate",
          "Binary sensor per stato presenza persone, presenza rilevata e abilitazione zona",
        ],
      },
      {
        type: "paragraph",
        text: "Oltre al controllo della temperatura hai quindi la telemetria che serve per le dashboard e per il troubleshooting della logica di automazione.",
      },
      {
        type: "paragraph",
        text: "### Config flow e persistenza: meno YAML, più governance",
      },
      {
        type: "paragraph",
        text: "Il progetto usa `config_flow` e `options flow` per gestire connessione, impostazioni globali, zone, schedule e mapping registri. La persistenza è gestita da uno storage interno (`TermogeaStorageManager`) e include anche import legacy da YAML.",
      },
      {
        type: "paragraph",
        text: "Questo approccio riduce gli errori manuali, rende le modifiche più tracciabili e facilita la manutenzione quando il numero di zone cresce.",
      },
      {
        type: "paragraph",
        text: "### Policy di zona: persone, sensori e fallback termici",
      },
      {
        type: "paragraph",
        text: "Il motore di policy è il punto più interessante: ogni zona può combinare persone assegnate, sensore di presenza e parametri come common area, manual override e preset termici (comfort, eco, away, night, inactive).",
      },
      {
        type: "paragraph",
        text: "Quando l'integrazione applica una policy, calcola decisione e target effettivo e poi scrive i registri necessari sul controller (setpoint e, se previsto, stato HVAC).",
      },
      {
        type: "paragraph",
        text: "### Servizi utili in esercizio",
      },
      {
        type: "list",
        items: [
          "`termogea.apply_zone_policy` per applicare la policy a una singola zona",
          "`termogea.apply_all_zone_policies` per riallineare tutte le zone",
          "`termogea.force_relogin` per forzare una nuova autenticazione",
          "`termogea.import_legacy_yaml` per migrazione configurazioni pregresse",
        ],
      },
      {
        type: "paragraph",
        text: "Tornano utili in fase di commissioning e nel supporto, perché permettono di verificare in fretta il comportamento e la coerenza dello stato.",
      },
      {
        type: "paragraph",
        text: "### Perché questo repository è rilevante per progetti reali",
      },
      {
        type: "paragraph",
        text: "Per chi integra automazione edificio e software su misura, `home-assistant-termogea` mostra un pattern solido: logica locale, configurazione via UI, policy esplicite, telemetria leggibile e migrazione da legacy. È una base da cui partire per ridurre l'attrito operativo e tenere l'impianto sotto controllo nel tempo.",
      },
      {
        type: "paragraph",
        text: "Repository: https://github.com/Cobracco/home-assistant-termogea",
      },
      {
        type: "cta",
        text: "Vuoi integrare impianti e processi operativi in modo più robusto con Home Assistant?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
  {
    slug: "vantaggi-odoo-crm-per-la-direzione-commerciale",
    title: "Odoo CRM: vantaggi concreti per la direzione commerciale",
    description:
      "Pipeline più controllata, forecasting più affidabile e processi vendita più efficienti: i vantaggi pratici di Odoo CRM per team commerciali.",
    date: "2026-03-02",
    readingTime: "6 min",
    keywords: ["Odoo CRM", "direzione commerciale", "pipeline vendite", "forecast", "CRM"],
    body: [
      {
        type: "paragraph",
        text: "Molti team commerciali lavorano ancora tra fogli di calcolo, inbox e strumenti separati. Il risultato è una pipeline poco leggibile, previsioni instabili e troppo tempo perso in attività manuali. Odoo CRM riduce questa frammentazione.",
      },
      {
        type: "paragraph",
        text: "### 1) Pipeline visibile e decisioni più rapide",
      },
      {
        type: "paragraph",
        text: "Con una pipeline unica e aggiornata in tempo reale, la direzione commerciale vede subito dove si bloccano le trattative, quali opportunità stanno rallentando e su quali deal concentrare il team.",
      },
      {
        type: "paragraph",
        text: "### 2) Forecast commerciale più affidabile",
      },
      {
        type: "paragraph",
        text: "Quando fasi, probabilità e attività sono tracciate in modo coerente, il forecast smette di dipendere da stime soggettive: le riunioni commerciali migliorano e a fine trimestre ci sono meno sorprese.",
      },
      {
        type: "paragraph",
        text: "### 3) Meno lavoro amministrativo, più tempo vendita",
      },
      {
        type: "list",
        items: [
          "Automazione follow-up e promemoria",
          "Task assegnati per fase opportunità",
          "Storico completo di note, email e appuntamenti",
          "Template e attività ricorrenti per il team",
        ],
      },
      {
        type: "paragraph",
        text: "In pratica: meno operazioni ripetitive e più tempo per le trattative che valgono di più.",
      },
      {
        type: "paragraph",
        text: "### 4) Allineamento vendite-marketing",
      },
      {
        type: "paragraph",
        text: "Odoo CRM facilita la gestione lead dal primo contatto alla conversione. La direzione commerciale può distinguere meglio lead qualificati, performance dei canali e contributo reale delle campagne.",
      },
      {
        type: "paragraph",
        text: "### 5) Scalabilità del processo commerciale",
      },
      {
        type: "paragraph",
        text: "Quando il team cresce, processi non standardizzati diventano un collo di bottiglia. Odoo CRM permette di definire regole, passaggi e responsabilità in modo ripetibile, mantenendo controllo anche su volumi più alti. Al crescere dei volumi diventa centrale anche il dialogo con il gestionale: su questo fronte abbiamo raccolto gli [errori più comuni nelle integrazioni API tra CRM ed ERP](/blog/integrazioni-api-crm-erp).",
      },
      {
        type: "paragraph",
        text: "### Conclusione",
      },
      {
        type: "paragraph",
        text: "Odoo CRM serve a governare il processo commerciale, oltre che a registrare contatti. Usato con un processo chiaro, aiuta la direzione commerciale a migliorare conversioni, prevedibilità e produttività.",
      },
      {
        type: "cta",
        text: "Vuoi valutare se Odoo CRM è adatto al tuo processo commerciale?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
  {
    slug: "stripe-lab-webhook-stripe-locale",
    title: "Stripe Lab: testare webhook Stripe locali su più app senza caos",
    description:
      "Panoramica pratica del repository Cobracco/stripe-lab: registry centralizzato, listener dedicati e workflow PowerShell per test webhook in locale.",
    date: "2026-02-26",
    readingTime: "5 min",
    keywords: ["Stripe", "webhook", "PowerShell", "Windows Server", "testing"],
    body: [
      {
        type: "paragraph",
        text: "Quando un team lavora su più applicazioni che dipendono da Stripe, il testing locale dei webhook può diventare fragile: listener sovrapposti, chiavi non isolate e segreti sparsi. `stripe-lab` nasce per standardizzare questo flusso in modo ripetibile.",
      },
      {
        type: "paragraph",
        text: "### Cosa risolve stripe-lab",
      },
      {
        type: "list",
        items: [
          "Registry centralizzato delle app in `config/apps.json`",
          "Listener Stripe CLI dedicato per ogni applicazione",
          "Start/stop singolo o batch con script PowerShell",
          "Estrazione del webhook secret runtime in file locale",
          "Log e PID separati per ogni app",
        ],
      },
      {
        type: "paragraph",
        text: "### Sicurezza e confini del progetto",
      },
      {
        type: "paragraph",
        text: "Il repository è dichiaratamente demo/local testing: usa solo chiavi `sk_test_*`, blocca le `sk_live_*` e non versiona segreti. Questo riduce errori operativi quando si onboardano nuovi repo o ambienti di test.",
      },
      {
        type: "paragraph",
        text: "### Flusso operativo tipico",
      },
      {
        type: "list",
        items: [
          "Installazione Stripe CLI",
          "Inizializzazione cartelle di lavoro",
          "Configurazione app in `apps.json`",
          "Avvio listener per app target",
          "Trigger eventi test (es. `checkout.session.completed`)",
          "Controllo stato globale e log",
        ],
      },
      {
        type: "paragraph",
        text: "Per team che sviluppano software su misura o MVP con pagamenti Stripe, questo approccio evita configurazioni ad hoc su ogni macchina e rende il debugging webhook molto più veloce.",
      },
      {
        type: "paragraph",
        text: "Repository: https://github.com/Cobracco/stripe-lab",
      },
      {
        type: "cta",
        text: "Vuoi integrare Stripe in modo robusto nel tuo prodotto?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
  {
    slug: "home-assistant-aruba-ddns-addon",
    title: "Home Assistant + Aruba DDNS: add-on pronto per DNS dinamico e certificati",
    description:
      "Panoramica pratica del repository Cobracco per aggiornare Aruba DDNS e gestire Let's Encrypt via DNS-01.",
    date: "2026-02-14",
    readingTime: "5 min",
    keywords: ["Home Assistant", "Aruba", "DDNS", "Let's Encrypt"],
    body: [
      {
        type: "paragraph",
        text: "Quando ospiti servizi in casa o in ufficio, IP dinamico e certificati SSL sono due problemi ricorrenti. Il repository `home-assistant-aruba-ddns` nasce per risolverli in modo operativo dentro Home Assistant.",
      },
      {
        type: "paragraph",
        text: "### Cosa fa l'add-on Aruba DDNS",
      },
      {
        type: "paragraph",
        text: "L'add-on incluso aggiorna automaticamente il DNS dinamico su Aruba e integra la gestione certificati Let's Encrypt con challenge DNS-01. In pratica: dominio sempre aggiornato e certificati rinnovabili senza passaggi manuali.",
      },
      {
        type: "paragraph",
        text: "### Installazione rapida in Home Assistant",
      },
      {
        type: "list",
        items: [
          "Aggiungi il repository custom negli Add-ons di Home Assistant",
          "Seleziona e installa l'add-on `Aruba DDNS`",
          "Configura credenziali e parametri dominio",
          "Verifica log e primo aggiornamento DNS",
        ],
      },
      {
        type: "paragraph",
        text: "Il repository è strutturato in modo essenziale: `repository.yaml` per i metadata del catalogo add-on e cartella `aruba-ddns/` con la logica dell'add-on.",
      },
      {
        type: "paragraph",
        text: "### Compatibilità e target",
      },
      {
        type: "paragraph",
        text: "Il progetto è pensato per installazioni Home Assistant OS/Supervised e dichiara supporto multi-architettura (`aarch64`, `amd64`, `armv7`, `armhf`, `i386`).",
      },
      {
        type: "paragraph",
        text: "### Perché è utile",
      },
      {
        type: "paragraph",
        text: "Riduce gli errori manuali su DNS e certificati, migliora la continuità dei servizi esposti e semplifica la manutenzione.",
      },
      {
        type: "paragraph",
        text: "Repository: https://github.com/Cobracco/home-assistant-aruba-ddns",
      },
    ],
  },
  {
    slug: "mvp-vertical-slice-example",
    title: "Building an MVP without painting yourself into a corner",
    description:
      "Perché un MVP può restare manutenibile: un esempio pratico di vertical slice e trade-off chiari.",
    date: "2026-01-29",
    readingTime: "6 min",
    keywords: ["MVP", "architettura", "vertical slice", "startup"],
    body: [
      {
        type: "paragraph",
        text: "Un MVP spesso si rompe prima di trovare il product-market fit: feature fatte in fretta, confini sfocati e un primo refactor che diventa riscrittura. Questo post mostra come evitarlo senza rallentare il time-to-market.",
      },
      {
        type: "paragraph",
        text: "### Il problema: MVP che invecchiano in settimane",
      },
      {
        type: "paragraph",
        text: "Quando tutto vive nello stesso modulo e le dipendenze sono casuali, ogni nuova feature diventa più costosa. Il risultato è che l'MVP non scala nemmeno a se stesso.",
      },
      {
        type: "paragraph",
        text: "### Perché una Vertical Slice Architecture",
      },
      {
        type: "paragraph",
        text: "Nel repository ogni feature è una slice verticale: API, logica e UI sono organizzate per caso d'uso. Invece di costruire una base generica, si cresce per funzionalità reali, con confini chiari e meno accoppiamento.",
      },
      {
        type: "paragraph",
        text: "### Trade-off intenzionali",
      },
      {
        type: "list",
        items: [
          "Semplicità rispetto a completezza: pochi casi d'uso ben delimitati",
          "Coerenza dei confini invece di astrazioni premature",
          "Test mirati sulle slice, non su ogni strato astratto",
        ],
      },
      {
        type: "paragraph",
        text: "### Stack e riferimento",
      },
      {
        type: "paragraph",
        text: "Lo stack è leggero (Python, FastAPI, Vite, React) e serve solo a mostrare le scelte architetturali. Il repository non è un boilerplate: è un riferimento ragionato per impostare MVP solidi.",
      },
      {
        type: "paragraph",
        text: "Repository: https://github.com/Cobracco/cobracco-mvp-saas-example",
      },
      {
        type: "paragraph",
        text: "Per Cobracco un MVP valido è un prodotto minimo ma strutturato: abbastanza semplice per validare rapidamente, abbastanza chiaro da non vincolare la crescita futura. È l'impostazione del nostro [piano MVP per startup](/mvp-startup); quando il dominio cresce e la logica di business deve durare, i confini si irrigidiscono come nell'[esempio di Clean Architecture in .NET](/blog/clean-architecture-dotnet-example).",
      },
    ],
  },
  {
    slug: "clean-architecture-dotnet-example",
    title: "Clean Architecture in practice: a concrete .NET example",
    description:
      "Clean Architecture in .NET 9 su un esempio che si legge tutto: tre progetti, due interfacce, dipendenze verificate dal compilatore e i limiti dichiarati.",
    date: "2026-01-28",
    updated: "2026-12-16",
    readingTime: "8 min",
    keywords: ["Clean Architecture", ".NET", "architettura", "ports and adapters", "Minimal API", "DDD"],
    body: [
      {
        type: "paragraph",
        text: "Di Clean Architecture si parla quasi sempre per diagrammi: cerchi concentrici perfetti e poco codice. Abbiamo pubblicato un repository piccolo, `cobracco-architecture-example`, per mostrare la stessa idea su un caso che si legge per intero in pochi minuti: un'API di note in .NET 9 con due endpoint, `GET /api/notes` e `POST /api/notes`, e un frontend React che la usa.",
      },
      {
        type: "paragraph",
        text: "### Tre progetti e una regola sulle dipendenze",
      },
      {
        type: "paragraph",
        text: "Il backend è diviso in tre progetti. `Cobracco.ArchExample.Core` contiene il dominio e i casi d'uso, `Cobracco.ArchExample.Infrastructure` le implementazioni sostituibili, `Cobracco.ArchExample.Api` il livello HTTP e il punto in cui tutto viene composto.",
      },
      {
        type: "paragraph",
        text: "La regola è che le dipendenze puntano verso l'interno, e a farla rispettare è il compilatore. Il progetto Core non ha nessun `ProjectReference`; Infrastructure ne ha uno solo, verso Core. Chi prova a usare da Core una classe di Infrastructure ottiene un errore di compilazione, e la discussione su dove mettere le cose si chiude lì.",
      },
      {
        type: "paragraph",
        text: "### Il dominio: una regola e un orologio",
      },
      {
        type: "code",
        language: "csharp",
        code: "public sealed record Note(Guid Id, string Title, string Content, DateTime CreatedAt)\n{\n    public static Note Create(string title, string content, IClock clock)\n    {\n        if (string.IsNullOrWhiteSpace(title))\n        {\n            throw new ArgumentException(\"Title is required.\", nameof(title));\n        }\n\n        var now = clock.UtcNow;\n        return new Note(Guid.NewGuid(), title.Trim(), content?.Trim() ?? string.Empty, now);\n    }\n}",
      },
      {
        type: "paragraph",
        text: "L'unica regola di business dell'esempio è che una nota deve avere un titolo, e vive qui. La data di creazione arriva da `IClock`, un'interfaccia con la sola proprietà `UtcNow`, invece che da `DateTime.UtcNow`. Sembra un eccesso di zelo finché non si scrive il primo test.",
      },
      {
        type: "paragraph",
        text: "### Il caso d'uso e la sua porta",
      },
      {
        type: "code",
        language: "csharp",
        code: "public interface INoteRepository\n{\n    Task<IReadOnlyList<Note>> ListAsync(CancellationToken cancellationToken = default);\n    Task<Note?> GetAsync(Guid id, CancellationToken cancellationToken = default);\n    Task AddAsync(Note note, CancellationToken cancellationToken = default);\n}\n\npublic sealed class CreateNote\n{\n    private readonly INoteRepository _repository;\n    private readonly IClock _clock;\n\n    public CreateNote(INoteRepository repository, IClock clock)\n    {\n        _repository = repository;\n        _clock = clock;\n    }\n\n    public async Task<Note> ExecuteAsync(string title, string content, CancellationToken cancellationToken = default)\n    {\n        var note = Note.Create(title, content, _clock);\n        await _repository.AddAsync(note, cancellationToken);\n        return note;\n    }\n}",
      },
      {
        type: "paragraph",
        text: "`CreateNote` ha un solo metodo pubblico e non conosce HTTP, JSON o database: riceve due stringhe, crea la nota e la passa a `INoteRepository`. L'interfaccia è dichiarata nel progetto Core, accanto al caso d'uso, perché è il caso d'uso a dire di che cosa ha bisogno.",
      },
      {
        type: "paragraph",
        text: "L'implementazione sta in Infrastructure ed è volutamente banale: `InMemoryNoteRepository` tiene le note in una lista protetta da un `lock`. Per passare a un database basta scrivere un'altra classe che implementa la stessa interfaccia e cambiare una riga di registrazione. In tutto il progetto le interfacce sono due, `INoteRepository` e `IClock`: ogni astrazione in più andrebbe giustificata allo stesso modo.",
      },
      {
        type: "paragraph",
        text: "### L'API come punto di composizione",
      },
      {
        type: "code",
        language: "csharp",
        code: "builder.Services.AddSingleton<INoteRepository, InMemoryNoteRepository>();\nbuilder.Services.AddSingleton<IClock, SystemClock>();\nbuilder.Services.AddScoped<CreateNote>();\nbuilder.Services.AddScoped<ListNotes>();",
      },
      {
        type: "paragraph",
        text: "`Program.cs` è l'unico file che conosce tutti e tre i progetti. Registra le implementazioni, espone i due endpoint con Minimal API e traduce le note in `NoteResponse`, così il formato JSON può cambiare senza toccare il dominio.",
      },
      {
        type: "paragraph",
        text: "Il controllo sul titolo vuoto compare due volte: l'endpoint risponde 400 prima di chiamare il caso d'uso, e `Note.Create` lancia comunque l'eccezione. I due controlli fanno lavori diversi. Quello nell'endpoint dà al client una risposta leggibile; quello nel dominio impedisce che una nota senza titolo esista anche se domani la richiesta arriva da una coda o da un job invece che da HTTP.",
      },
      {
        type: "paragraph",
        text: "### Che cosa si guadagna: test senza web server",
      },
      {
        type: "code",
        language: "csharp",
        code: "[Fact]\npublic void Create_Sets_CreatedAt_From_Clock()\n{\n    var expected = new DateTime(2025, 2, 2, 12, 30, 0, DateTimeKind.Utc);\n    var clock = new FakeClock(expected);\n\n    var note = Note.Create(\"Title\", \"Content\", clock);\n\n    Assert.Equal(expected, note.CreatedAt);\n}\n\nprivate sealed class FakeClock : IClock\n{\n    public FakeClock(DateTime utcNow)\n    {\n        UtcNow = utcNow;\n    }\n\n    public DateTime UtcNow { get; }\n}",
      },
      {
        type: "paragraph",
        text: "I test del dominio non avviano l'applicazione e non usano librerie di mocking. Il finto orologio sta in poche righe e permette di verificare che `CreatedAt` sia esattamente l'istante atteso.",
      },
      {
        type: "paragraph",
        text: "### I limiti dell'esempio",
      },
      {
        type: "list",
        items: [
          "Dominio e casi d'uso stanno nello stesso progetto Core, in due cartelle: il compilatore non impedisce al dominio di usare un caso d'uso. È un compromesso per restare a tre progetti.",
          "L'API referenzia Infrastructure perché deve registrare le implementazioni. Niente impedisce a un endpoint di usare `InMemoryNoteRepository` direttamente: qui serve la review.",
          "La persistenza è in memoria e le note spariscono al riavvio.",
          "La porta espone anche `GetAsync`, che nessun endpoint usa ancora.",
          "I test coprono solo il dominio.",
        ],
      },
      {
        type: "paragraph",
        text: "### Quando ha senso (e quando no)",
      },
      {
        type: "paragraph",
        text: "Questo approccio funziona per domini con logica centrale e team che devono far evolvere la base nel tempo. È sovradimensionato per prototipi usa-e-getta o micro-servizi banali, e anche per un'API di note tre progetti sono troppi: l'esempio serve a far vedere la struttura su qualcosa di abbastanza piccolo da leggere tutto.",
      },
      {
        type: "paragraph",
        text: "È il modo in cui impostiamo i progetti di [sviluppo software su misura](/sviluppo-software) quando la logica di business deve durare più del framework. Per un MVP è spesso più adatta la struttura a vertical slice descritta in [come costruire un MVP senza chiudersi in un angolo](/blog/mvp-vertical-slice-example).",
      },
      {
        type: "paragraph",
        text: "Repository: https://github.com/Cobracco/cobracco-architecture-example",
      },
      {
        type: "cta",
        text: "Hai un sistema in cui non è più chiaro dove vive la logica di business?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
  {
    slug: "sviluppo-software-su-misura-pmi",
    title: "Sviluppo software su misura per medie e grandi imprese: quando conviene davvero",
    description:
      "Capire se costruire un software su misura ha senso: segnali, costi nascosti e vantaggi per organizzazioni con processi complessi.",
    date: "2026-01-15",
    readingTime: "6 min",
    keywords: ["software su misura", "medie e grandi imprese", "sviluppo", "processi"],
    body: [
      {
        type: "paragraph",
        text: "Molte organizzazioni iniziano con strumenti generici: fogli di calcolo, software verticali non adattabili, processi manuali. Funziona fino a quando la crescita rende evidente il costo nascosto di inefficienze ed errori.",
      },
      {
        type: "paragraph",
        text: "Lo sviluppo su misura conviene quando il processo centrale del business non è coperto bene da software standard o quando le [integrazioni tra CRM ed ERP](/blog/integrazioni-api-crm-erp) diventano una giungla di workaround.",
      },
      {
        type: "paragraph",
        text: "Un'altra situazione tipica: un gestionale storico frena l'operatività. Qui un progetto su misura permette di migrare step by step, riducendo il rischio.",
      },
      {
        type: "paragraph",
        text: "Non serve un software enorme: basta costruire ciò che serve per ridurre i tempi, aumentare il controllo e dare un'esperienza migliore a clienti e team interni.",
      },
      {
        type: "list",
        items: [
          "Processi critici manuali o duplicati",
          "Scarsa visibilità sui dati operativi",
          "Integrazioni instabili tra CRM ed ERP",
          "Tempo perso in riconciliazioni e controlli",
        ],
      },
      {
        type: "paragraph",
        text: "Spesso un MVP interno o un modulo mirato dà risultati subito e apre la strada alle evoluzioni successive.",
      },
      {
        type: "paragraph",
        text: "Se sei a Roma o lavori in tutta Italia con team distribuiti, il modello remote-first riduce i costi e accelera le decisioni, a patto che il progetto sia governato bene.",
      },
      {
        type: "paragraph",
        text: "In sintesi: conviene quando il software diventa una leva strategica. Se i processi sono il tuo vantaggio, vale la pena possedere il software che li fa girare.",
      },
      {
        type: "cta",
        text: "Vuoi capire se un progetto su misura ha senso per la tua organizzazione?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
  {
    slug: "quanto-costa-un-mvp",
    title: "Quanto costa un MVP? Come stimare budget e tempi senza sprechi",
    description:
      "Guida pratica per startup: come stimare un MVP, evitare scope creep e ottenere un preventivo realistico.",
    date: "2026-01-18",
    readingTime: "7 min",
    keywords: ["MVP", "startup", "budget", "tempi"],
    body: [
      {
        type: "paragraph",
        text: "Il costo di un MVP dipende dalle funzionalità e, ancora di più, dalla chiarezza con cui definisci il problema. Un MVP nasce per validare ipotesi, non per coprire tutto.",
      },
      {
        type: "paragraph",
        text: "Il primo passo è definire un perimetro minimo: chi è l'utente, quale azione compie, quale valore ottiene. Tutto il resto è nice-to-have.",
      },
      {
        type: "paragraph",
        text: "La stima realistica include discovery, UX, sviluppo, QA e un minimo di analytics per misurare l'uso. Se salti questi passaggi, paghi dopo.",
      },
      {
        type: "paragraph",
        text: "Per evitare sprechi, lavora per fasi e chiedi rilasci frequenti. Un MVP che non si testa con utenti reali è solo un software incompleto.",
      },
      {
        type: "list",
        items: [
          "Scope essenziale e misurabile",
          "Priorità condivise con il team tecnico",
          "Budget con margine per iterazioni",
          "Timeline 4-6 settimane per un piano minimale",
        ],
      },
      {
        type: "paragraph",
        text: "Il range può variare molto. Un preventivo serio parte da una call, da requisiti scritti e da un prototipo semplice: così si evita il classico extra di fine progetto.",
      },
      {
        type: "paragraph",
        text: "Se stai validando la tua idea, un piano MVP competitivo ti permette di testare il mercato prima di investire tutto.",
      },
      {
        type: "paragraph",
        text: "Conclusione: non cercare il prezzo più basso, cerca il partner che ti aiuta a definire cosa serve davvero per validare.",
      },
      {
        type: "cta",
        text: "Vuoi un piano MVP chiaro e rapido?",
        href: "/mvp-startup",
        label: "Scopri il piano MVP",
      },
    ],
  },
  {
    slug: "ai-in-azienda-casi-uso-pmi",
    title: "AI in azienda: 5 casi d'uso concreti per medie e grandi imprese",
    description:
      "Dalla ricerca documentale alla classificazione ticket: casi d'uso concreti per portare AI nei processi aziendali.",
    date: "2026-01-21",
    readingTime: "6 min",
    keywords: ["AI", "medie e grandi imprese", "automazioni", "RAG"],
    body: [
      {
        type: "paragraph",
        text: "L'AI funziona quando automatizza compiti ripetitivi o accelera decisioni basate sui dati. Nelle medie e grandi imprese il ritorno è spesso immediato.",
      },
      {
        type: "paragraph",
        text: "Il primo caso d'uso è la ricerca documentale: con un motore RAG puoi trovare risposte in policy, manuali o contratti in pochi secondi.",
      },
      {
        type: "paragraph",
        text: "Secondo: estrazione dati da PDF e email. Qui si riduce il lavoro manuale di inserimento e si aumenta la qualità dei dati.",
      },
      {
        type: "paragraph",
        text: "Terzo: assistenti operativi per team commerciali e customer care. Un assistente interno riduce il tempo per rispondere a richieste standard.",
      },
      {
        type: "list",
        items: [
          "RAG documentale per FAQ e manuali",
          "Estrazione dati da documenti",
          "Classificazione ticket e richieste",
          "Assistenti per vendite e supporto",
          "Workflow intelligenti tra sistemi",
        ],
      },
      {
        type: "paragraph",
        text: "Quarto e quinto: classificazione ticket e workflow intelligenti. Qui l'AI agisce come orchestratore, non come sostituto.",
      },
      {
        type: "paragraph",
        text: "Su tutti e cinque pesa la sicurezza: dati chiari, accessi controllati e scelte tecnologiche trasparenti.",
      },
      {
        type: "paragraph",
        text: "Conclusione: parti da un caso d'uso concreto, misura il risultato e poi scala.",
      },
      {
        type: "cta",
        text: "Vuoi capire dove l'AI crea valore nella tua azienda?",
        href: "/ai",
        label: "Scopri le soluzioni AI",
      },
    ],
  },
  {
    slug: "integrazioni-api-crm-erp",
    title: "Integrazioni API tra CRM ed ERP: errori comuni e come evitarli",
    description:
      "Master data, monitoraggio, versioning e gestione degli errori: i cinque errori che fanno fallire le integrazioni API tra CRM ed ERP e come evitarli.",
    date: "2026-01-24",
    updated: "2026-12-07",
    readingTime: "8 min",
    keywords: [
      "integrazioni API",
      "CRM",
      "ERP",
      "master data",
      "middleware",
      "sincronizzazione dati",
      "API versioning",
    ],
    body: [
      {
        type: "paragraph",
        text: "Integrare CRM ed ERP sembra un problema di trasporto dati: prendere anagrafiche, ordini e pagamenti da una parte e scriverli dall'altra. Nella pratica il punto critico non è il trasporto, ma la differenza di modello tra i due sistemi. Il CRM ragiona per contatti e opportunità, l'ERP per documenti contabili e articoli di magazzino. Quando questa distanza non viene governata con regole esplicite, l'integrazione diventa una fonte continua di dati incoerenti e di lavoro manuale di riconciliazione.",
      },
      {
        type: "paragraph",
        text: "## Perché le integrazioni CRM-ERP falliscono",
      },
      {
        type: "paragraph",
        text: "Nella maggior parte dei casi il progetto non si blocca per limiti tecnologici: le API esistono, i connettori anche. Si blocca perché nessuno ha deciso chi comanda su un dato, cosa succede quando una chiamata fallisce e come ci si accorge che il flusso si è fermato. Ecco i cinque errori che ricorrono più spesso nei progetti di [sviluppo software su misura](/sviluppo-software) che toccano CRM ed ERP, con il correttivo pratico per ciascuno.",
      },
      {
        type: "paragraph",
        text: "## Errore 1: non definire il master data",
      },
      {
        type: "paragraph",
        text: "La prima domanda da mettere a verbale è semplice: per ogni entità condivisa, qual è il sistema che detiene la verità? Se sia il CRM sia l'ERP possono modificare l'anagrafica cliente, prima o poi due persone aggiorneranno lo stesso record negli stessi minuti e il risultato dipendera dall'ordine di arrivo dei messaggi.",
      },
      {
        type: "paragraph",
        text: "La risposta non è tecnica ma organizzativa, e va fissata entità per entità.",
      },
      {
        type: "list",
        items: [
          "Anagrafica cliente: di norma il CRM fino alla firma, l'ERP dopo la prima fattura",
          "Listini e condizioni commerciali: quasi sempre ERP, in sola lettura lato CRM",
          "Articoli e disponibilità: ERP, replicati in CRM senza possibilità di modifica",
          "Opportunità e trattative: CRM, mai scritte dall'ERP",
          "Ordine confermato: passaggio di consegne esplicito dal CRM all'ERP",
        ],
      },
      {
        type: "paragraph",
        text: "Dove la doppia scrittura è inevitabile serve una regola di conflitto scritta: vince il sistema master, vince il timestamp più recente, oppure il record finisce in una coda di revisione manuale. La terza opzione è spesso la più onesta: meglio dieci record da controllare che mille sovrascritti in silenzio.",
      },
      {
        type: "paragraph",
        text: "## Errore 2: integrazione senza monitoraggio",
      },
      {
        type: "paragraph",
        text: "Un'integrazione che funziona è invisibile, ed è esattamente questo il problema. Senza osservabilità, il primo ad accorgersi che il flusso ordini è fermo da tre giorni è il cliente che chiama per chiedere la conferma. Il monitoraggio non è un extra da aggiungere alla fine: fa parte del perimetro minimo.",
      },
      {
        type: "list",
        items: [
          "Log strutturati per ogni messaggio, con identificativo univoco e payload tracciato",
          "Retry automatici con backoff per gli errori temporanei di rete",
          "Coda di dead letter per i messaggi che falliscono in modo definitivo",
          "Alert su soglie: volume anomalo, latenza oltre il limite, tasso di errore",
          "Una dashboard leggibile anche da chi non è tecnico",
        ],
      },
      {
        type: "paragraph",
        text: "Il criterio di accettazione è concreto: chi gestisce le operations deve poter rispondere da solo alla domanda \"l'ordine 4812 è arrivato in ERP?\" senza aprire un ticket.",
      },
      {
        type: "paragraph",
        text: "## Errore 3: API non versionate",
      },
      {
        type: "paragraph",
        text: "Molte integrazioni vengono costruite contro l'API così com'è il giorno in cui si inizia. Poi l'ERP viene aggiornato, un campo cambia tipo o diventa obbligatorio, e la pipeline si ferma senza preavviso. Il versioning delle interfacce serve proprio a trasformare un incidente in una migrazione pianificata.",
      },
      {
        type: "list",
        items: [
          "Versione esplicita nel contratto di ogni interfaccia esposta",
          "Contratti dati documentati e validati a runtime, non solo a parole",
          "Periodo di sovrapposizione tra due versioni prima della dismissione",
          "Test di contratto in pipeline, eseguiti a ogni rilascio dei due sistemi",
        ],
      },
      {
        type: "paragraph",
        text: "Lo stesso vale per i connettori di terze parti: vanno trattati come dipendenze versionate, con un piano di aggiornamento, non come scatole nere che funzionano finché funzionano.",
      },
      {
        type: "paragraph",
        text: "## Errore 4: sincronizzare tutto invece degli eventi utili",
      },
      {
        type: "paragraph",
        text: "Il batch notturno che riallinea l'intero database è la scelta più semplice da implementare e la più costosa da mantenere. Cresce con il volume dei dati anziché con il numero di modifiche, e rende difficile capire quale esecuzione ha introdotto un errore.",
      },
      {
        type: "paragraph",
        text: "Un'integrazione guidata dagli eventi trasferisce solo ciò che è cambiato: cliente creato, ordine confermato, pagamento registrato. Il carico resta proporzionale all'attività reale e ogni messaggio è riconducibile a un fatto preciso. Il batch resta utile, ma come rete di sicurezza periodica per verificare l'allineamento, non come meccanismo principale.",
      },
      {
        type: "paragraph",
        text: "## Errore 5: nessuna strategia per i dati parziali",
      },
      {
        type: "paragraph",
        text: "Un ordine arriva in ERP ma il cliente collegato non esiste ancora. Un pagamento si riferisce a una fattura non ancora sincronizzata. In un sistema distribuito sono situazioni normali, non eccezioni rare, e l'integrazione deve prevederle fin dal disegno.",
      },
      {
        type: "paragraph",
        text: "Le operazioni vanno rese idempotenti, così che riprocessare lo stesso messaggio non crei duplicati, e i messaggi fuori ordine vanno messi in attesa finché la dipendenza non è soddisfatta, invece di essere scartati. Senza queste due proprietà ogni retry rischia di peggiorare lo stato dei dati anziché ripararlo.",
      },
      {
        type: "paragraph",
        text: "## Middleware o integrazione punto a punto?",
      },
      {
        type: "paragraph",
        text: "Con due soli sistemi e pochi flussi, una connessione diretta è spesso la scelta giusta: meno componenti, meno costi di esercizio. Il punto di svolta arriva al terzo o quarto sistema collegato, quando il numero di connessioni da mantenere cresce più in fretta del numero di applicativi.",
      },
      {
        type: "paragraph",
        text: "A quel punto un middleware leggero, anche solo un servizio di orchestrazione con una coda, centralizza mappature, log e gestione degli errori. È spesso la risposta migliore quando il gestionale è legacy: si isola il sistema storico dietro un'interfaccia stabile senza riscriverlo, con lo stesso approccio incrementale descritto in [quando conviene lo sviluppo su misura](/blog/sviluppo-software-su-misura-pmi).",
      },
      {
        type: "paragraph",
        text: "## Come capire se l'integrazione sta funzionando",
      },
      {
        type: "paragraph",
        text: "Prima di considerare chiuso il progetto conviene fissare poche metriche osservabili nel tempo.",
      },
      {
        type: "list",
        items: [
          "Percentuale di messaggi elaborati al primo tentativo",
          "Tempo medio tra evento nel sistema di origine e disponibilità a destinazione",
          "Numero di record in coda di revisione manuale per settimana",
          "Ore di riconciliazione manuale risparmiate rispetto al punto di partenza",
        ],
      },
      {
        type: "paragraph",
        text: "Sono numeri che rendono leggibile il valore dell'integrazione anche fuori dal reparto IT. Se il progetto parte dal lato commerciale, può essere utile leggere anche come cambia il lavoro del team vendite con un [CRM governato in modo coerente](/blog/vantaggi-odoo-crm-per-la-direzione-commerciale).",
      },
      {
        type: "paragraph",
        text: "## Checklist prima di partire",
      },
      {
        type: "list",
        items: [
          "Mappa delle entità condivise, con il sistema master indicato per ciascuna",
          "Regole di conflitto scritte e approvate dal business, non solo dall'IT",
          "Elenco degli eventi che generano sincronizzazione",
          "Contratti dati versionati e validati automaticamente",
          "Log, retry, dead letter e alert previsti nel perimetro iniziale",
          "Ambiente di test con dati realistici su entrambi i sistemi",
          "Piano di rollback per ogni flusso critico",
        ],
      },
      {
        type: "paragraph",
        text: "## Conclusione",
      },
      {
        type: "paragraph",
        text: "Un'integrazione CRM-ERP è un progetto di governance prima che di trasporto dati. La tecnica si risolve quasi sempre; è più difficile decidere chi comanda su un dato, cosa succede quando qualcosa fallisce e come ce ne accorgiamo. Partire da un flusso solo, portarlo in produzione con monitoraggio completo e poi estendere resta il modo più rapido per arrivare a un sistema che regge nel tempo. Le [integrazioni e le API](/servizi) sono una delle aree su cui lavoriamo più spesso, proprio perché il costo degli errori si accumula in silenzio.",
      },
      {
        type: "cta",
        text: "Hai bisogno di integrare CRM ed ERP in modo sicuro?",
        href: "/contatti",
        label: "Parla con noi",
      },
    ],
  },
];

function getGeneratedPosts(): BlogPost[] {
  if (typeof process === "undefined") {
    return [];
  }

  try {
    const filePath = path.join(process.cwd(), "data", "blog.json");

    if (!fs.existsSync(filePath)) {
      return [];
    }

    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mergePosts(seed: BlogPost[], generated: BlogPost[]) {
  const map = new Map<string, BlogPost>();

  seed.forEach((post) => map.set(post.slug, post));
  generated.forEach((post) => map.set(post.slug, post));

  return Array.from(map.values());
}

export function getAllPosts() {
  const generated = getGeneratedPosts();
  return mergePosts(seedPosts, generated).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string) {
  const generated = getGeneratedPosts();
  return mergePosts(seedPosts, generated).find((post) => post.slug === slug);
}

export { seedPosts };

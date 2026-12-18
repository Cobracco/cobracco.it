// Un indirizzo solo per tutto il sito: finisce nel footer, in Lavora con noi, nelle due
// informative come contatto del titolare e nei dati strutturati. Tenerne due faceva
// divergere le pagine legali dal resto (visto il 18/12/2026).
const EMAIL = "costantino@cobracco.it";

export const siteContent = {
  brand: {
    name: "Cobracco",
    tagline: "AI engineering partner per imprese con sistemi complessi.",
    description:
      "Sviluppiamo software ad alte prestazioni per imprese con sistemi complessi: usiamo l'AI in tutte le fasi del progetto, automatizziamo il coding e affidiamo la governance a sviluppatori senior.",
    siteUrl: "https://www.cobracco.it",
  },
  seo: {
    primaryKeywords: [
      "sviluppo software",
      "sviluppo software su misura",
      "sviluppo software enterprise",
      "software house",
      "software house roma",
      "software enterprise",
      "sviluppo applicazioni web",
      "sviluppo app mobile",
      "integrazioni API",
      "integrazione sistemi aziendali",
      "modernizzazione applicativa",
      "sviluppo software con AI",
      "ai engineering",
      "governance AI sviluppo software",
      "automazione coding",
      "quality gate software",
      "orchestrazione AI",
      "piattaforma orchestrazione LLM",
      "LLM on-premise",
      "AI on-premise aziendale",
      "governance LLM multi-provider",
      "sovranità del dato AI",
    ],
    startupKeywords: [
      "mvp startup",
      "sviluppo mvp",
      "sviluppo prodotto digitale",
      "software per startup",
      "team tecnico startup",
    ],
    freelanceKeywords: [
      "sviluppatore software freelance",
      "freelance sviluppo software",
      "consulente software freelance",
      "sviluppatore freelance startup",
      "freelance full stack",
    ],
  },
  navigation: [
    { label: "Servizi", href: "/servizi" },
    { label: "Sviluppo Software", href: "/sviluppo-software" },
    { label: "AI", href: "/ai" },
    { label: "MVP Startup", href: "/mvp-startup" },
    { label: "Migrazione a Shopify", href: "/migrazione-shopify" },
    { label: "Freelance Software", href: "/freelance-sviluppatore-software" },
    { label: "Metodo", href: "/metodo" },
    { label: "Progetti strategici", href: "/progetti-strategici" },
    { label: "Chi siamo", href: "/chi-siamo" },
    { label: "Lavora con noi", href: "/lavora-con-noi" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
  ],
  navigationGroups: [
    {
      label: "Servizi",
      href: "/servizi",
      items: [
        { label: "Sviluppo Software", href: "/sviluppo-software" },
        { label: "AI", href: "/ai" },
        { label: "MVP Startup", href: "/mvp-startup" },
        { label: "Migrazione a Shopify", href: "/migrazione-shopify" },
        { label: "Freelance Software", href: "/freelance-sviluppatore-software" },
      ],
    },
    {
      label: "Azienda",
      href: "/chi-siamo",
      items: [
        { label: "Chi siamo", href: "/chi-siamo" },
        { label: "Metodo", href: "/metodo" },
        { label: "Progetti strategici", href: "/progetti-strategici" },
        { label: "Lavora con noi", href: "/lavora-con-noi" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    { label: "Blog", href: "/blog" },
  ],
  footer: {
    headline: "Cobracco, software house.",
    copy: "Engineering rigoroso. Soluzioni che durano.",
    address: "Roma (operativi in tutta Italia)",
    email: EMAIL,
    // In formato internazionale E.164, prefisso compreso. Questo valore finisce solo nel campo
    // `telephone` dei dati strutturati, in cinque punti: nessun testo visibile e nessun link
    // tel: lo usa (verificato in produzione il 18/12/2026), quindi cambiarne la forma non
    // cambia niente di ciò che si legge sul sito. Prima era "3933370960", il numero nazionale
    // 393 337 0960 senza prefisso: schema.org e Google si aspettano il formato internazionale,
    // e senza prefisso la scheda è ambigua per chi la legge da fuori Italia.
    phone: "+393933370960",
  },
  // Dati legali del titolare: Cobracco è un marchio, non una società.
  // La ragione sociale va scritta esattamente così (verifica aziendale Meta).
  legal: {
    name: "Costantino Brachini",
    streetAddress: "Via Luciano Salce, 15",
    postalCode: "00128",
    city: "Roma",
    province: "RM",
    country: "IT",
    vatId: "18346361001",
    email: EMAIL,
  },
  pages: {
    home: {
      meta: {
        title: "Cobracco",
        description:
          "Software ad alte prestazioni con AI sotto controllo esperto: sviluppo su misura, integrazioni complesse, test rigorosi e delivery end-to-end.",
      },
      hero: {
        title: "Software ad alte prestazioni, con AI sotto controllo esperto.",
        subtitle:
          "Lavoriamo per imprese con sistemi complessi. Usiamo l'intelligenza artificiale in tutte le fasi del progetto e automatizziamo il coding; architettura, qualità e sicurezza restano sotto il controllo di sviluppatori senior.",
        ctaLabel: "Parla con noi",
        ctaHref: "/contatti",
        secondaryLabel: "Scopri i servizi",
        secondaryHref: "/servizi",
      },
      highlights: [
        {
          title: "Governance AI senior",
          text: "Ogni decisione tecnica critica è guidata da sviluppatori senior che rispondono direttamente del risultato: al modello non si delega alla cieca.",
        },
        {
          title: "Tooling custom ad alte prestazioni",
          text: "Lavoriamo in ambienti eterogenei con strumenti custom, progettati per rendere più veloci delivery e manutenzione.",
        },
        {
          title: "Qualità verificata",
          text: "Tutto il software che consegniamo è testato, verificato e scritto secondo le best practice; ogni rilascio passa prima da quality gate definiti.",
        },
      ],
      services: {
        title: "Servizi principali",
        text:
          "Seguiamo imprese con sistemi complessi dalla strategia alla manutenzione evolutiva, con un modello operativo AI-first e rigoroso, a costi competitivi e trasparenti.",
        items: [
          {
            title: "Sviluppo web app",
            text: "Piattaforme mission-critical con processi complessi, progettate per performance, continuità operativa e scalabilità.",
          },
          {
            title: "App mobile",
            text: "Applicazioni iOS e Android integrate ai sistemi esistenti, con pipeline di delivery automatizzata e controlli qualità continui.",
          },
          {
            title: "Integrazioni e API",
            text: "Connessioni sicure tra CRM, ERP, legacy e servizi esterni, con un'orchestrazione affidabile dei flussi di dati.",
          },
          {
            title: "Modernizzazione",
            text: "Facciamo evolvere i sistemi legacy per gradi, per ridurre i rischi e i fermi operativi.",
          },
          {
            title: "Data & analytics",
            text: "Rendiamo i dati usabili in tempo reale per decisioni operative, forecast e controllo dei KPI.",
          },
          {
            title: "AI applicata",
            text: "AI lungo tutto il ciclo di delivery: discovery, design, coding, test e ottimizzazione continua.",
          },
        ],
      },
      seoLinks: {
        title: "Percorsi consigliati per imprese con sistemi complessi",
        text: "Scegli il percorso in base alla maturità del progetto: delivery enterprise AI-governed, iniziativa MVP o supporto specialistico senior.",
      },
      plans: {
        title: "Percorsi operativi",
        text: "Tre modalità di collaborazione con governance chiara, quality gate e avanzamento misurabile.",
        items: [
          {
            title: "Software enterprise su misura",
            description:
              "Soluzioni chiavi in mano per processi critici, integrazioni complesse e performance elevate.",
            bullets: [
              "governance tecnica senior",
              "integrazione sistemi complessi",
              "manutenzione evolutiva",
            ],
            href: "/sviluppo-software",
            ctaLabel: "Vai ai dettagli",
          },
          {
            title: "AI nelle applicazioni",
            description:
              "Pipeline AI governate da sviluppatori senior, senza delega cieca ai modelli.",
            bullets: [
              "policy e guardrail",
              "automazione coding",
              "quality gate software",
            ],
            href: "/ai",
            ctaLabel: "Scopri l'AI",
          },
          {
            title: "MVP per Startup",
            description:
              "Un piano minimale per validare l'idea in tempi rapidi con un prodotto solido.",
            bullets: ["4-6 settimane", "scope essenziale", "pronto per validare"],
            href: "/mvp-startup",
            ctaLabel: "Scopri il piano",
          },
        ],
      },
      methodSummary: {
        title: "Metodo operativo, AI governata, risultati misurabili",
        text: "Mappiamo i processi, definiamo la strategia AI per fase, automatizziamo il coding e validiamo ogni rilascio con test, review e metriche condivise.",
      },
      aiSummary: {
        title: "AI in tutte le fasi, senza delega cieca",
        text: "Usiamo l'AI in discovery, design, sviluppo e test. Il coding è automatizzato per intero, ma sempre seguito dai nostri sviluppatori senior.",
      },
      callToAction: {
        title: "Raccontaci il tuo progetto",
        text: "Siamo a Roma e lavoriamo in tutta Italia. Fissiamo una call per definire obiettivi, governance tecnica e un piano con costi competitivi e trasparenti.",
        buttonLabel: "Richiedi una consulenza",
        buttonHref: "/contatti",
      },
    },
    servizi: {
      meta: {
        title: "Servizi",
        description:
          "Servizi di AI engineering e sviluppo software: governance senior, automazione coding, quality gate e delivery ad alte prestazioni.",
      },
      hero: {
        title: "Servizi completi per imprese con sistemi complessi.",
        subtitle:
          "Dalla discovery al supporto dopo il lancio usiamo l'AI in tutte le fasi, e il controllo tecnico resta a un team senior, con standard elevati e costi competitivi e trasparenti.",
      },
      sections: [
        {
          title: "Consulenza e discovery",
          text: "Mappiamo processi, vincoli e sistemi esistenti. Definiamo roadmap, casi d'uso AI e guardrail operativi prima di iniziare lo sviluppo.",
        },
        {
          title: "Progettazione e architettura",
          text: "Disegniamo flussi, architettura e integrazioni con attenzione a performance, sicurezza, scalabilità e governabilità del codice.",
        },
        {
          title: "Delivery e supporto",
          text: "Automazione completa sul coding, test sistematici, rilascio controllato e manutenzione evolutiva con metriche e osservabilità continue.",
        },
      ],
      serviceList: [
        {
          title: "Applicazioni web",
          text: "Gestionali e portali ad alte prestazioni per vendite, operations e customer care in ambienti complessi.",
        },
        {
          title: "App mobile",
          text: "Soluzioni mobile integrate ai sistemi aziendali, con cicli rapidi di rilascio e qualità verificata.",
        },
        {
          title: "Integrazioni e API",
          text: "Flussi affidabili tra software interni, ERP, CRM e servizi esterni, con controllo completo su dati e resilienza.",
        },
        {
          title: "Modernizzazione software",
          text: "Refactoring, migrazioni e aggiornamento stack con piano incrementale, rischio controllato e continuità operativa.",
        },
        {
          title: "Data & BI",
          text: "KPI e dashboard per decisioni operative rapide, con modelli dati governati e tracciabilità end-to-end.",
        },
        {
          title: "AI engineering applicata",
          text: "Orchestrazione AI con policy, guardrail e controllo degli output, per portare l'AI nei processi senza perdere affidabilità tecnica.",
        },
      ],
      plans: {
        title: "Percorsi di delivery",
        text: "Scegli la modalità più adatta a obiettivi, maturità tecnica e livello di governance richiesto.",
        items: [
          {
            title: "Software enterprise su misura",
            description:
              "Delivery end-to-end per processi critici e sistemi complessi con ownership tecnica completa.",
            bullets: [
              "governance senior",
              "integrazioni critiche",
              "quality gate continui",
            ],
            href: "/sviluppo-software",
            ctaLabel: "Vai ai dettagli",
          },
          {
            title: "AI nelle applicazioni",
            description:
              "AI governata con guardrail e osservabilità, integrata nei processi dove ha un effetto concreto.",
            bullets: [
              "strategia per fase",
              "automazione coding",
              "controllo output",
            ],
            href: "/ai",
            ctaLabel: "Scopri l'AI",
          },
          {
            title: "MVP per Startup",
            description:
              "Un piano minimale per validare l'idea in tempi rapidi con un prodotto solido.",
            bullets: ["4-6 settimane", "scope essenziale", "pronto per validare"],
            href: "/mvp-startup",
            ctaLabel: "Scopri il piano",
          },
        ],
      },
    },
    sviluppoSoftware: {
      meta: {
        title: "Sviluppo Software",
        description:
          "Sviluppo software enterprise su misura: team senior full-stack, delivery chiavi in mano e integrazione di sistemi complessi.",
      },
      hero: {
        title: "Sviluppo software chiavi in mano per medie e grandi imprese.",
        subtitle:
          "Dalla strategia al rilascio: un team full-stack senior che segue il progetto dall'inizio alla fine, a Roma o da remoto in tutta Italia.",
      },
      whenNeeded: {
        title: "Quando serve",
        text: "Hai un processo critico gestito con Excel, tool frammentati o software obsoleti. Vuoi un'unica applicazione su misura che centralizzi dati e operazioni.",
      },
      includes: {
        title: "Cosa include chiavi in mano",
        items: [
          "Analisi dei processi e definizione requisiti",
          "UX/UI design e prototipi condivisi",
          "Sviluppo full-stack e integrazioni",
          "Test funzionali e sicurezza",
          "Rilascio in produzione e onboarding",
          "Supporto e manutenzione evolutiva",
        ],
      },
      approach: {
        title: "Approccio",
        text: "Lavoriamo in modo iterativo, con rilasci frequenti e validazioni continue con il team del cliente. Tempi, costi e priorità sono sempre condivisi in chiaro.",
      },
      timing: {
        title: "Tempi",
        text: "Un primo rilascio solido richiede spesso 6-12 settimane. I progetti più complessi li pianifichiamo per fasi, con risultati a ogni fase.",
      },
      technologies: {
        title: "Tecnologie",
        text: "Uno stack moderno e collaudato, scelto guardando a scalabilità, sicurezza e manutenzione nel tempo: preferiamo gli strumenti che durano a quelli di moda.",
      },
      faq: {
        title: "Domande frequenti",
        items: [
          {
            question: "Lavorate solo su Roma?",
            answer:
              "No. La sede è a Roma, ma lavoriamo remote-first con organizzazioni in tutta Italia, con call regolari e presenza quando serve.",
          },
          {
            question: "Qual è il budget minimo per un progetto?",
            answer:
              "Dipende dalla complessità. Proponiamo sempre una roadmap con priorità, così il progetto cresce per gradi e la spesa resta sostenibile.",
          },
          {
            question: "Chi gestisce il progetto?",
            answer:
              "Hai un referente unico senior che coordina design, sviluppo e delivery, così non devi rincorrere più interlocutori.",
          },
          {
            question: "Quanto tempo serve per andare online?",
            answer:
              "Spesso 6-12 settimane per un MVP, poi miglioramenti iterativi basati sul feedback di chi lo usa.",
          },
          {
            question: "Potete integrare software esistenti?",
            answer:
              "Sì, integriamo ERP, CRM e servizi terzi tramite API e automazioni su misura.",
          },
          {
            question: "Offrite assistenza dopo il rilascio?",
            answer:
              "Sì, con piani di manutenzione evolutiva, monitoraggio e supporto continuativo.",
          },
        ],
      },
    },
    mvpStartup: {
      meta: {
        title: "MVP per Startup",
        description:
          "Sviluppo MVP per startup con team senior e supporto freelance: piano minimale, tempi rapidi, costo competitivo e base tecnica solida.",
      },
      hero: {
        title: "MVP per startup, senza sprechi.",
        subtitle:
          "Un piano minimale per validare il prodotto in tempi rapidi e con la qualità di un team senior. Pensato per i founder che vogliono lanciare in fretta ma bene.",
      },
      perChi: {
        title: "Per chi è pensato",
        items: [
          "Startup early-stage",
          "Team non tecnico",
          "Founder che devono validare",
        ],
      },
      cosaInclude: {
        title: "Cosa include",
        items: [
          "Discovery light e definizione MVP",
          "UX essenziale con prototipo navigabile",
          "Sviluppo full-stack e API",
          "Deploy e ambienti pronti",
          "Analytics base per misurare uso",
          "Handoff e documentazione minima",
        ],
      },
      pianoMinimale: {
        title: "Cosa ottieni in 4-6 settimane",
        text: "Un MVP funzionante, pronto da mostrare a investitori o primi utenti, con le funzionalità essenziali e i dati di utilizzo. Non promettiamo più di questo: un prodotto solido per validare l'idea.",
      },
      pricing: {
        title: "Piano MVP",
        text: "Range indicativo da 9k a 25k, in base a scope e complessità. Dopo una call, prepariamo una proposta chiara con tempi e priorità.",
      },
      comeLavoriamo: {
        title: "Come lavoriamo",
        steps: [
          {
            title: "Settimana 1-2: Discovery e prototipo",
            text: "Allineamento obiettivi, definizione scope, wireframe e prototipo condiviso.",
          },
          {
            title: "Settimana 3-4: Build",
            text: "Sviluppo full-stack con rilasci incrementali e demo settimanali.",
          },
          {
            title: "Settimana 5: QA e refine",
            text: "Test, rifiniture UX e verifica dei flussi principali.",
          },
          {
            title: "Settimana 6: Release",
            text: "Deploy, monitoraggio iniziale e handoff operativo.",
          },
        ],
      },
      stack: {
        title: "Stack",
        text: "Stack moderno, Docker per ambienti riproducibili e CI/CD per rilasci veloci e sicuri.",
      },
      faq: {
        title: "FAQ",
        items: [
          {
            question: "Il codice è di mia proprietà?",
            answer:
              "Sì, il codice è tuo. Consegniamo repository, documentazione di base e tutti gli accessi.",
          },
          {
            question: "Quanto tempo serve per un MVP?",
            answer:
              "Di norma 4-6 settimane per un piano minimale, con scope ben definito.",
          },
          {
            question: "Supportate il post-MVP?",
            answer:
              "Sì, possiamo evolvere il prodotto con iterazioni e supporto continuativo.",
          },
          {
            question: "Accettate equity?",
            answer:
              "No, lavoriamo a progetto. Valutiamo solo collaborazioni con budget chiaro.",
          },
          {
            question: "Possiamo iterare durante lo sviluppo?",
            answer:
              "Sì, ma gestiamo le modifiche con una roadmap chiara, per non sforare i tempi e non perdere il focus.",
          },
          {
            question: "È possibile integrare l'AI?",
            answer:
              "Sì, se serve alla validazione. Valutiamo l'impatto e la integriamo solo dove è utile.",
          },
        ],
      },
      callToAction: {
        title: "Prenota una call con il team",
        text: "Raccontaci la tua idea e valutiamo insieme scope, tempi e budget per il tuo MVP.",
        buttonLabel: "Prenota una call",
        buttonHref: "/contatti",
      },
    },
    migrazioneShopify: {
      meta: {
        title: "Migrazione a Shopify",
        description:
          "Portiamo su Shopify il tuo e-commerce PrestaShop, Magento, OpenCart o WooCommerce: catalogo, clienti, ordini, tema e reindirizzamenti. Porting standard gratuito.",
      },
      hero: {
        title: "Il tuo e-commerce su Shopify, senza rifarlo da capo.",
        subtitle:
          "Portiamo su Shopify i negozi nati su piattaforme PHP ormai datate. Il porting del perimetro standard è gratuito: catalogo, clienti, storico ordini, tema e reindirizzamenti dai vecchi indirizzi.",
      },
      perChi: {
        title: "Per chi è pensato",
        items: [
          "Negozi su PrestaShop 1.6 o 1.7",
          "Negozi su Magento 1",
          "Negozi su OpenCart o WooCommerce",
          "Carrelli sviluppati su misura in PHP",
          "Chi oggi spende in server, aggiornamenti e moduli più di quanto vorrebbe",
        ],
      },
      cosaInclude: {
        title: "Cosa comprende il porting",
        items: [
          "Catalogo: prodotti, varianti, immagini, categorie, prezzi e dati SEO",
          "Clienti: anagrafiche, indirizzi e consenso al marketing",
          "Ordini: lo storico, importato come archivio",
          "Tema: un tema Shopify con il tuo logo, i tuoi colori e i tuoi menu",
          "Reindirizzamenti: dai vecchi indirizzi di prodotti, categorie e pagine",
          "Pagine informative e legali già presenti sul tuo sito",
        ],
      },
      perche: {
        title: "Perché cambiare piattaforma",
        text: "Una piattaforma datata non smette di funzionare da un giorno all'altro: diventa ogni anno più costosa da tenere in piedi.",
        items: [
          {
            title: "Sicurezza e aggiornamenti",
            text: "Le versioni non più mantenute non ricevono correzioni di sicurezza. Su Shopify piattaforma, server e aggiornamenti sono gestiti da Shopify.",
          },
          {
            title: "Costi prevedibili",
            text: "Un abbonamento mensile al posto di server, manutenzione, moduli da rinnovare e interventi d'urgenza.",
          },
          {
            title: "Cassa e pagamenti",
            text: "La cassa di Shopify è già pronta per i metodi di pagamento più usati e per l'acquisto da telefono.",
          },
          {
            title: "Autonomia",
            text: "Prodotti, prezzi, promozioni e contenuti si gestiscono da un pannello pensato per chi vende, non per chi programma.",
          },
        ],
      },
      limiti: {
        title: "Cosa non possiamo promettere",
        text: "Un porting non è una copia identica, e preferiamo dirlo prima.",
        items: [
          "L'aspetto del negozio parte da un tema Shopify adattato alla tua identità: non è la riproduzione grafica fedele del vecchio sito.",
          "Le funzioni sviluppate su misura sul vecchio sito vanno rifatte con app o con sviluppo dedicato: le valutiamo una per una e le quotiamo a parte.",
          "La cassa di Shopify si personalizza a fondo solo con il piano Plus.",
          "Gli indirizzi delle pagine cambiano: per questo carichiamo i reindirizzamenti dai vecchi ai nuovi.",
          "Le password dei clienti non si possono trasferire: al primo accesso ogni cliente ne imposta una nuova.",
          "Integrazioni con gestionali, magazzino, corrieri e marketplace, listini B2B e più negozi collegati sono fuori dal perimetro standard.",
        ],
      },
      comeLavoriamo: {
        title: "Come funziona",
        steps: [
          {
            title: "1. Anteprima del tuo negozio",
            text: "Su richiesta prepariamo un'anteprima privata su Shopify con una selezione dei tuoi prodotti, protetta da password: vedi il risultato prima di decidere.",
          },
          {
            title: "2. Analisi",
            text: "Verifichiamo piattaforma e versione di partenza, contiamo prodotti, clienti e ordini e ti diciamo per iscritto che cosa rientra nel perimetro standard e che cosa no.",
          },
          {
            title: "3. Porting",
            text: "Trasferiamo catalogo, clienti e ordini, prepariamo il tema e i reindirizzamenti. Il vecchio negozio resta in linea e continua a vendere.",
          },
          {
            title: "4. Collaudo",
            text: "Controlliamo insieme conteggi, prezzi, immagini, pagamenti e spedizioni con un ordine di prova completo.",
          },
          {
            title: "5. Passaggio",
            text: "Il negozio Shopify viene intestato a te. Riallineiamo gli ultimi ordini e clienti e spostiamo il dominio nel momento concordato.",
          },
        ],
      },
      costi: {
        title: "Quanto costa",
        porting: {
          title: "Porting standard",
          text: "Gratuito, per ciò che rientra nel perimetro standard. Le parti su misura sono escluse oppure quotate a parte, prima di cominciare.",
        },
        shopify: {
          title: "Abbonamento Shopify",
          text: "Lo paghi direttamente a Shopify, con il piano che scegli tu. Il negozio e i suoi dati sono intestati a te.",
        },
        assistenza: {
          title: "Assistenza",
          text: "Facoltativa. Un canone mensile che comprende manutenzione ed evoluzioni del negozio entro limiti concordati, con una durata minima contrattuale.",
        },
      },
      faq: {
        title: "Domande frequenti",
        items: [
          {
            question: "Perché il porting è gratuito?",
            answer:
              "Cobracco aderisce al programma Partner di Shopify, che riconosce un compenso a chi porta nuovi negozi sulla piattaforma. In più offriamo un'assistenza a canone a chi la desidera. Questo ci permette di non far pagare il porting del perimetro standard.",
          },
          {
            question: "Che cosa resta a mio carico?",
            answer:
              "L'abbonamento a Shopify, le eventuali app a pagamento che scegli di usare e le parti su misura che decidi di farci realizzare. Il canone di assistenza solo se lo sottoscrivi.",
          },
          {
            question: "Il negozio è mio?",
            answer:
              "Sì. Creiamo il negozio e, a lavoro finito, lo trasferiamo a te: abbonamento, dominio e dati sono intestati alla tua azienda.",
          },
          {
            question: "Il vecchio sito resta attivo durante il porting?",
            answer:
              "Sì. Lavoriamo su un negozio separato e protetto da password. Il vecchio sito continua a vendere fino al giorno del passaggio.",
          },
          {
            question: "Perdo il posizionamento sui motori di ricerca?",
            answer:
              "Trasferiamo titoli e descrizioni e carichiamo i reindirizzamenti dai vecchi indirizzi ai nuovi. Un cambio di piattaforma può comunque causare oscillazioni temporanee: nessuno può garantire il contrario.",
          },
          {
            question: "Che cosa succede ai miei clienti e ai loro ordini?",
            answer:
              "Anagrafiche e storico ordini vengono trasferiti. Le password no, per ragioni tecniche: ogni cliente ne imposta una nuova al primo accesso.",
          },
          {
            question: "Quanto tempo serve?",
            answer:
              "Dipende dalle dimensioni del catalogo e da quante parti su misura ci sono. Te lo diciamo dopo l'analisi, insieme all'elenco di ciò che rientra nel perimetro.",
          },
          {
            question: "L'anteprima mi impegna a qualcosa?",
            answer:
              "No. È privata, non compare sui motori di ricerca e la cancelliamo se ce lo chiedi.",
          },
        ],
      },
      callToAction: {
        title: "Chiedi un'anteprima del tuo negozio su Shopify",
        text: "Scrivici l'indirizzo del tuo e-commerce: ti diciamo se rientra nel perimetro standard e ti prepariamo un'anteprima.",
        buttonLabel: "Richiedi l'anteprima",
        buttonHref: "/contatti",
      },
    },
    ai: {
      meta: {
        title: "AI",
        description:
          "AI sotto controllo esperto: discovery, pipeline, automazione coding e quality gate per software affidabile in ambienti complessi.",
      },
      hero: {
        title: "AI governata da senior engineer.",
        subtitle:
          "Usiamo l'AI in tutte le fasi del progetto, ma di decisioni, output e qualità risponde sempre una persona. Il coding è automatizzato per intero; su tutto il resto la governance è continua.",
      },
      items: [
        {
          title: "Discovery AI e guardrail",
          text: "Valutiamo casi d'uso, rischi e policy operative prima dell'implementazione, per evitare adozioni superficiali o non sostenibili.",
        },
        {
          title: "Pipeline AI e integrazioni",
          text: "Progettiamo pipeline robuste collegate a ERP, CRM, documenti e servizi esterni, con tracciabilità end-to-end.",
        },
        {
          title: "Automazione coding supervisionata",
          text: "Automatizziamo il coding con strumenti avanzati; la review di architettura, sicurezza e manutenibilità resta ai senior.",
        },
        {
          title: "Test, quality gate e osservabilità",
          text: "Applichiamo test automatici, verifiche strutturate e monitoraggio continuo per mantenere stabilità e qualità del software.",
        },
        {
          title: "Orchestrazione AI con Nexus",
          text: "Portiamo in progetto Nexus, la piattaforma di orchestrazione che sviluppiamo internamente: un solo gateway verso più modelli, instradamento guidato dalla sensibilità del dato e tracciabilità completa di ogni chiamata.",
        },
        {
          title: "Assistenti operativi su misura",
          text: "Costruiamo assistenti e workflow intelligenti per ridurre tempi operativi senza perdere controllo su dati e decisioni.",
        },
      ],
      security: {
        title: "Sicurezza e dati",
        text: "Privacy, sicurezza e conformità le definiamo a monte. I dati restano sotto controllo con policy chiare, accessi limitati e flussi verificabili.",
      },
    },
    metodo: {
      meta: {
        title: "Metodo",
        description:
          "Il metodo Cobracco: discovery, strategia AI per fase, automazione coding e quality gate con governance senior continua.",
      },
      hero: {
        title: "Metodo strutturato con AI sotto controllo esperto.",
        subtitle:
          "Ogni fase serve a ridurre il rischio e ad andare più veloci: usiamo l'AI dove accelera il lavoro e la competenza senior dove servono controllo, qualità e responsabilità tecnica.",
      },
      steps: [
        {
          title: "1. Discovery",
          text: "Analisi di processi, sistemi, vincoli e stakeholder per definire perimetro, obiettivi e criteri di successo misurabili.",
        },
        {
          title: "2. Strategia AI per fase",
          text: "Definiamo dove usare AI in discovery, design, coding e test, con policy, guardrail e responsabilità operative chiare.",
        },
        {
          title: "3. Automazione coding con quality gate",
          text: "Automazione completa del coding, con revisione senior, standard condivisi e verifiche prima dell'integrazione.",
        },
        {
          title: "4. Verifica, hardening e rilascio",
          text: "Test funzionali e tecnici, hardening di sicurezza e performance e rilascio controllato su ambienti reali.",
        },
        {
          title: "5. Miglioramento continuo su metriche",
          text: "Monitoriamo stabilità, performance e impatto business per guidare evoluzioni progressive senza regressioni.",
        },
      ],
    },
    progettiStrategici: {
      meta: {
        title: "Progetti strategici",
        description:
          "Una selezione dei progetti strategici sviluppati da Cobracco: piattaforme e prodotti ad alto valore tecnologico, con requisiti elevati.",
      },
      hero: {
        title: "Progetti strategici",
        subtitle:
          "Realizziamo piattaforme e prodotti con alto valore tecnologico e strategico: sistemi che devono scalare, integrarsi e restare affidabili nel tempo.",
      },
      pillars: {
        title: "Cosa significa “strategico” per noi",
        text:
          "Un progetto è strategico quando deve durare, pesa sul business e chiede responsabilità end-to-end sulle scelte tecniche.",
        items: [
          {
            title: "Robustezza e qualità",
            text: "Architetture solide, standard elevati e attenzione alle performance.",
          },
          {
            title: "Integrazioni e dati",
            text: "API, flussi critici e governance dei dati per sistemi che devono dialogare.",
          },
          {
            title: "Evoluzione continua",
            text: "Roadmap, osservabilità e manutenzione evolutiva per risultati che durano.",
          },
        ],
      },
      projects: {
        title: "Progetti",
        text: "Alcuni esempi di iniziative su cui mettiamo competenza e responsabilità.",
        items: [
          {
            title: "Nexus",
            href: "https://nexus.cobracco.it",
            linkLabel: "Visita Nexus",
            image: {
              src: "/projects/nexus.svg",
              alt: "Schema dell'architettura di Nexus: gateway unico tra applicazioni e fornitori di modelli",
            },
            description:
              "Piattaforma di orchestrazione AI governata da policy, sviluppata internamente da Cobracco: core in Rust, instradamento verso più fornitori di modelli linguistici, quality gate automatici e tracciabilità completa di ogni decisione presa dai modelli.",
            highlights: [
              "Gateway unico verso i principali fornitori di LLM, con instradamento guidato dai dati invece che da regole fisse",
              "Instradamento per livello di sensibilità: embedding, reranking e classificazione restano in locale, verso il cloud esce solo la generazione",
              "Oscuramento dei dati personali su ogni payload in uscita e registro strutturato di ogni chiamata ai modelli",
              "Portabilità on-premise: lo stesso impianto gira su modelli self-hosted cambiando configurazione, non codice applicativo",
              "Quality gate automatici sul codice prodotto: nessuna modifica entra nel ramo principale senza superare la verifica completa",
              "Motore agenti nativo in Rust con IDE web, CLI ed estensione per editor; dati su PostgreSQL, Redis e database vettoriale",
            ],
          },
          {
            title: "SuperAI",
            href: "https://ai.cobracco.it",
            linkLabel: "Visita SuperAI",
            description:
              "Piattaforma AI chat-first con API OpenAI-compatible, console admin separata e governance completa di provider, billing, configurazioni e workflow operativi.",
            image: {
              src: "/projects/superai.png",
              alt: "Screenshot piattaforma SuperAI",
            },
            highlights: [
              "Web app chat-first e sessioni utente tenant-scoped",
              "API OpenAI-compatible per chat, responses, embeddings e models",
              "Admin console per configurazioni, provider health, billing e governance",
              "Workflow documenti, deck generation e copilot in streaming SSE",
              "Source of truth persistente su SQL Server con audit e policy versionate",
            ],
          },
          {
            title: "FullEngage",
            href: "https://fullengage.it",
            linkLabel: "Visita FullEngage",
            description:
              "Piattaforma di recruiting intelligente basata su architettura monorepo e microservizi: sito pubblico, dashboard candidato, hub recruiter e console superadmin con autenticazione cross-domain e workflow AI sui dati profilo.",
            image: {
              src: "/projects/fullengage.png",
              alt: "Logo piattaforma FullEngage",
            },
            highlights: [
              "Monorepo npm workspaces con libreria UI condivisa e quattro frontend distinti",
              "Dashboard candidato con profilo, documenti, LinkedIn integration e smart processing",
              "Recruiter hub per progetti, selezioni e gestione team",
              "Sistema pubblico profili con permessi granulari, tracking visualizzazioni e notifiche",
              "Feature operative su WhatsApp Business, analisi documentale AI e superadmin governance",
            ],
          },
          {
            title: "Redemptor",
            href: "https://www.redemptor.it",
            linkLabel: "Visita Redemptor",
            description:
              "Marketplace AI per talenti tech: pubblicazione progetti, selezione professionisti e monitoraggio continuo del delivery software.",
            image: {
              src: "/projects/redemptor.png",
              alt: "Screenshot piattaforma Redemptor",
            },
            highlights: [
              "Assistente AI per definizione requisiti e roadmap",
              "Monitoraggio GitHub su commit, CI/CD e avanzamento",
              "Controlli automatici su qualità e compliance del codice",
              "Workflow legali e NDA integrati in piattaforma",
              "Pagamenti a tranche basati su SAL",
            ],
          },
        ],
      },
      callToAction: {
        title: "Hai un progetto strategico?",
        text: "Raccontaci obiettivi e vincoli: definiamo insieme un percorso chiaro e realizzabile.",
        buttonLabel: "Parla con noi",
        buttonHref: "/contatti",
      },
    },
    faq: {
      meta: {
        title: "Domande frequenti",
        description:
          "Risposte dirette su Cobracco: sviluppo software su misura, uso dell'AI nello sviluppo, piattaforma di orchestrazione Nexus, trattamento dei dati, tempi e modalità di avvio di un progetto.",
      },
      hero: {
        title: "Domande frequenti su Cobracco",
        subtitle:
          "Risposte brevi e verificabili alle domande che riceviamo più spesso: come lavoriamo, come usiamo l'AI, come trattiamo i dati, quanto dura un progetto e come si parte.",
      },
      groups: [
        {
          title: "Cobracco in breve",
          items: [
            {
              question: "Che cosa fa Cobracco?",
              answer:
                "Cobracco è una software house italiana che sviluppa software su misura per imprese con sistemi complessi. Le aree principali sono applicazioni web e mobile, integrazioni tra ERP, CRM e servizi esterni, modernizzazione di gestionali legacy, dashboard di analisi dati e soluzioni di intelligenza artificiale applicata. Ogni progetto è seguito da sviluppatori senior che mantengono la responsabilità tecnica sulle decisioni di architettura.",
            },
            {
              question: "Dove ha sede Cobracco e in quali aree lavora?",
              answer:
                "Cobracco ha sede a Roma e lavora con clienti in tutta Italia, operando da remoto con incontri in presenza quando il progetto lo richiede. La distanza non cambia il metodo: discovery strutturata, rilasci incrementali, demo periodiche e un referente tecnico senior costante per tutta la durata del progetto.",
            },
            {
              question: "Qual è la differenza tra Cobracco e uno sviluppatore freelance?",
              answer:
                "Cobracco porta un team e un metodo, non una singola persona: continuità quando qualcuno non è disponibile, revisione del codice fatta da chi non lo ha scritto, quality gate automatici prima di ogni integrazione e responsabilità sull'architettura oltre che sulla singola funzionalità. Cobracco offre comunque figure freelance senior dedicate quando il cliente cerca quel tipo di collaborazione.",
            },
          ],
        },
        {
          title: "Intelligenza artificiale e piattaforma Nexus",
          items: [
            {
              question: "Come usa l'intelligenza artificiale Cobracco nello sviluppo software?",
              answer:
                "Cobracco usa l'AI in tutte le fasi del progetto: analisi dei requisiti, progettazione, scrittura del codice e test. L'automazione è completa sul coding, mentre le decisioni di architettura, sicurezza e manutenibilità restano in mano a sviluppatori senior. Nessun output di un modello arriva in produzione senza revisione umana e senza aver superato i controlli automatici di qualità.",
            },
            {
              question: "Che cos'è Nexus, la piattaforma di Cobracco?",
              answer:
                "Nexus è la piattaforma di orchestrazione AI che Cobracco sviluppa internamente. Mette un gateway unico davanti ai principali fornitori di modelli linguistici, sceglie il modello in base al tipo di richiesta e alla sensibilità del dato, applica policy di oscuramento sui dati personali e registra ogni chiamata in un audit trail consultabile. Il core è scritto in Rust e comprende un motore agenti nativo, IDE web, CLI ed estensione per editor.",
            },
            {
              question: "Nexus può funzionare con modelli installati in azienda, senza cloud?",
              answer:
                "Sì. Nexus è progettato perché il codice applicativo non sappia quale fornitore sta usando: tutto passa da un gateway unificato. Spostare il carico su modelli self-hosted installati nell'infrastruttura del cliente richiede un cambio di configurazione e dell'adattatore del fornitore, non una riscrittura. Embedding, reranking, OCR e classificatori leggeri girano già in locale per impostazione predefinita.",
            },
            {
              question: "Come viene controllata la qualità del codice scritto con l'AI?",
              answer:
                "Ogni modifica deve superare un quality gate automatico prima di entrare nel ramo principale: compilazione, analisi statica, linting, test automatici sui componenti impattati e verifiche di sicurezza. Il gate è vincolante: una modifica che non lo supera non viene integrata. Sopra ai controlli automatici resta la revisione di uno sviluppatore senior sulle scelte di architettura.",
            },
          ],
        },
        {
          title: "Dati, sicurezza e conformità",
          items: [
            {
              question: "I dati aziendali finiscono nei modelli di intelligenza artificiale?",
              answer:
                "No, non per impostazione predefinita. Cobracco definisce a monte quali dati possono uscire verso un fornitore esterno e quali restano all'interno. I dati personali vengono oscurati prima dell'invio, le elaborazioni che non richiedono un modello di grandi dimensioni restano in locale e ogni chiamata viene registrata. Nei contesti più rigidi l'intera elaborazione può restare su infrastruttura del cliente.",
            },
            {
              question: "Cobracco può lavorare su dati soggetti al GDPR?",
              answer:
                "Sì. Privacy, sicurezza e conformità vengono definite nella fase di discovery, prima di scrivere codice: quali dati servono davvero, dove risiedono, chi può accedervi e per quanto tempo vengono conservati. Cobracco applica minimizzazione dei dati, accessi limitati per ruolo, oscuramento delle informazioni personali verso servizi esterni e tracciabilità dei flussi, così da rendere verificabili le scelte fatte.",
            },
          ],
        },
        {
          title: "Progetti, tempi e avvio",
          items: [
            {
              question: "Quanto tempo serve per realizzare un MVP con Cobracco?",
              answer:
                "Per un MVP con perimetro ben definito Cobracco lavora di norma su 4-6 settimane: una o due settimane di discovery e prototipo, poi sviluppo con demo settimanali, controllo qualità e rilascio. Un primo rilascio solido su un prodotto più articolato richiede più spesso 6-12 settimane. I progetti complessi vengono divisi in fasi, ciascuna con un risultato utilizzabile.",
            },
            {
              question: "Quanto costa sviluppare un software su misura?",
              answer:
                "Il costo dipende dal perimetro, dalle integrazioni richieste e dal livello di affidabilità atteso, quindi Cobracco non pubblica listini: dopo una prima call viene definito il perimetro e proposto un piano con costi espliciti per fase. L'approccio è incrementale, così il cliente vede risultati utilizzabili prima di impegnare l'intero budget.",
            },
            {
              question: "Cobracco si integra con ERP e CRM già in uso?",
              answer:
                "Sì, le integrazioni sono una delle aree principali di Cobracco. I casi tipici sono ERP e CRM che non si parlano, dati duplicati tra sistemi e processi in cui qualcuno ricopia a mano informazioni da un gestionale all'altro. Cobracco costruisce connessioni sicure tra sistemi interni, applicativi legacy e servizi esterni, con orchestrazione dei flussi e tracciabilità di ciò che viene scambiato.",
            },
            {
              question: "Si può modernizzare un gestionale legacy senza fermare l'operatività?",
              answer:
                "Sì, ed è il percorso che Cobracco adotta di norma. Il sistema esistente resta in funzione mentre le parti vengono sostituite per gradi: prima si isolano i confini del vecchio applicativo, poi si spostano i flussi uno alla volta verso i nuovi componenti, mantenendo le due versioni allineate finché la migrazione non è completa. Il servizio non si interrompe e non servono mesi di blocco.",
            },
            {
              question: "Come si inizia un progetto con Cobracco?",
              answer:
                "Si parte da una call senza impegno in cui si raccontano obiettivi, vincoli e sistemi già in uso. Da lì Cobracco propone un perimetro, un piano per fasi e i relativi costi. Scrivendo dalla pagina contatti del sito la risposta arriva entro 1-2 giorni lavorativi.",
            },
          ],
        },
      ],
      callToAction: {
        title: "Non hai trovato la risposta che cercavi?",
        text: "Raccontaci contesto e vincoli del tuo progetto: ti rispondiamo con una valutazione concreta, non con una brochure.",
        buttonLabel: "Parla con noi",
        buttonHref: "/contatti",
      },
    },
    chiSiamo: {
      meta: {
        title: "Chi siamo",
        description:
          "Cobracco è una software house di Roma con team senior full-stack e operatività in tutta Italia.",
      },
      hero: {
        title: "Un team senior per sistemi ad alta responsabilità.",
        subtitle:
          "Lavoriamo con un metodo strutturato su progetti su misura, con standard elevati, e rispondiamo direttamente di ogni consegna.",
      },
      values: [
        {
          title: "Trasparenza",
          text: "Comunicazione chiara su costi, tempi e scelte tecniche.",
        },
        {
          title: "Qualità",
          text: "Codice solido, testato e pensato per durare nel tempo.",
        },
        {
          title: "Responsabilità",
          text: "Rispondiamo del risultato finale, oltre che dei singoli task.",
        },
      ],
      location: {
        title: "Roma e tutta Italia",
        text: "La sede è a Roma, ma lavoriamo remote-first con medie e grandi imprese su tutto il territorio nazionale, con governance condivisa e presenza quando serve.",
      },
    },
    contatti: {
      meta: {
        title: "Contatti",
        description:
          "Contatta Cobracco per il tuo progetto software: siamo a Roma e operiamo in tutta Italia.",
      },
      hero: {
        title: "Parliamo del tuo progetto.",
        subtitle:
          "Raccontaci esigenze e obiettivi: rispondiamo con tempi, modalità e una proposta chiara.",
      },
      info: {
        title: "Dove siamo",
        text: "Roma, con operatività in tutta Italia e un approccio remote-first.",
      },
      form: {
        title: "Inviaci una richiesta",
        helper:
          "Compila il form e raccontaci cosa vuoi costruire. Ti rispondiamo entro 1-2 giorni lavorativi.",
      },
    },

    lavoraConNoi: {
      meta: {
        title: "Lavora con noi",
        description:
          "Lavora con Cobracco: cerchiamo professionisti senior e ad alto profilo per progetti software complessi e di valore.",
      },
      hero: {
        title: "Lavora con noi",
        subtitle:
          "Cerchiamo persone di altissimo livello: autonomia, responsabilità e standard elevati. Se vuoi giocare una partita difficile, è il posto giusto.",
        text:
          "Costruiamo software critico per medie e grandi imprese. Lavoriamo con chi porta esperienza reale, disciplina operativa e visione tecnica e di prodotto.",
        points: [
          "Seniority vera, che non si misura solo in anni di lavoro.",
          "Capacità di decisione tecnica e ownership end-to-end.",
          "Comunicazione chiara con team e stakeholder.",
        ],
        highlight: {
          title: "Profilo alto, impatto reale",
          text:
            "Cerchiamo chi alza il livello del team, del codice e dei risultati, e non si limita a eseguire.",
          items: [
            "Architetture complesse e sistemi integrati",
            "Qualità del codice, test e performance",
            "Responsabilità diretta sui risultati",
          ],
        },
      },
      profile: {
        title: "Il profilo che cerchiamo",
        text: "Se ti riconosci in questi punti, vogliamo parlare con te.",
        items: [
          {
            title: "Senior full-stack o tech lead",
            text: "Esperienza solida su web app, API e integrazioni. Sai scegliere e motivare le scelte.",
          },
          {
            title: "Product mindset",
            text: "Capisci il business e trasformi le esigenze in soluzioni chiare e misurabili.",
          },
          {
            title: "Qualità e disciplina",
            text: "Test, review, documentazione essenziale e attenzione alle performance.",
          },
          {
            title: "Comunicazione efficace",
            text: "Parli chiaro, riduci le ambiguità e gestisci le aspettative con maturità.",
          },
        ],
      },
      roles: {
        title: "Ruoli tipici che valutiamo",
        items: [
          {
            title: "Senior Full-Stack Engineer",
            text: "Costruisci feature end-to-end e guidi decisioni tecniche.",
          },
          {
            title: "Tech Lead / Solution Architect",
            text: "Definisci architetture, roadmap tecniche e standard di qualità.",
          },
          {
            title: "Product & UX Specialist",
            text: "Progetti flussi e interfacce con rigore e sensibilità al business.",
          },
          {
            title: "AI / Data Engineer",
            text: "Porti l'AI dove serve davvero, con metriche e governance chiare.",
          },
        ],
      },
      process: {
        title: "Come valutiamo",
        steps: [
          {
            title: "1. Colloquio conoscitivo",
            text: "Parliamo di esperienza, progetti e modo di lavorare.",
          },
          {
            title: "2. Challenge pratica mirata",
            text: "Un esercizio breve, orientato a decisioni e qualità.",
          },
          {
            title: "3. Review tecnica",
            text: "Ragioniamo su scelte, trade-off e impatto reale.",
          },
          {
            title: "4. Allineamento finale",
            text: "Obiettivi, modalità e aspettative chiare da entrambe le parti.",
          },
        ],
      },

      offer: {
        title: "Cosa offriamo",
        items: [
          {
            title: "Progetti ad alta complessità",
            text: "Sistemi integrati, processi critici, clienti con obiettivi seri.",
          },
          {
            title: "Autonomia e ownership",
            text: "Le decisioni tecniche contano, e chi decide si prende la responsabilità.",
          },
          {
            title: "Team senior e selettivo",
            text: "Collabori con persone competenti che alzano il livello.",
          },
          {
            title: "Remote-first con ritmi sostenibili",
            text: "Focus, profondità, poche riunioni e lavoro ben pianificato.",
          },
        ],
      },
      form: {
        title: "Invia la tua candidatura",
        helper:
          "Raccontaci i progetti più complessi che hai guidato, responsabilità e risultati. Puoi allegare il CV (PDF/DOC). Rispondiamo entro 1-2 giorni lavorativi.",
        note:
          "Valutiamo solo profili senior con forte autonomia e senso di ownership.",
      },
      callToAction: {
        title: "Se ti riconosci, scrivici",
        text: "Raccontaci i tuoi progetti più complessi e il tuo livello di responsabilità. Valutiamo solo profili davvero senior.",
        buttonLabel: "Candidati ora",
        buttonHref: "/contatti",
      },
    },
  },
};

export type SiteContent = typeof siteContent;




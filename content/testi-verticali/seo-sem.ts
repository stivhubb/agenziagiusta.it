import type { Testi } from "../tipi";
import { gruppo } from "./gruppo";

export const seoSem: Testi = {
  intro: [
    "Un'agenzia SEO, o SEO agency, lavora sulla visibilità di un sito nei motori di ricerca. La SEO (Search Engine Optimization) è l'insieme degli interventi che migliorano il posizionamento nei risultati organici, cioè non a pagamento. Le agenzie SEO seguono spesso anche gli annunci a pagamento su Google e Bing, e molte web agency offrono la SEO tra i loro servizi.",
    "SEO e campagne a pagamento insieme formano la SEM (Search Engine Marketing), cioè il marketing sui motori di ricerca. La parte a pagamento, gli annunci nelle pagine dei risultati, si chiama propriamente SEA (Search Engine Advertising), ma nel linguaggio comune viene spesso chiamata anch'essa SEM, oppure PPC (pay per click). Le due attività sono complementari: entrambe intercettano utenti che stanno già cercando un prodotto, un servizio o un'informazione.",
  ],
  sezioni: [
    {
      titolo: "Cosa fa un'agenzia SEO",
      blocchi: [
        "L'attività SEO si articola in tre ambiti. La SEO tecnica interviene sulla struttura del sito perché i motori di ricerca possano scansionarlo e indicizzarlo correttamente: velocità, compatibilità con i dispositivi mobili, architettura delle pagine. La SEO on-page riguarda i contenuti: attraverso la ricerca delle parole chiave l'agenzia individua le ricerche effettuate dagli utenti e ottimizza testi, titoli e struttura delle pagine per rispondere a quell'intento. La SEO off-page lavora sull'autorevolezza del sito, in particolare attraverso i collegamenti provenienti da altri siti (link building).",
        "La SEA consiste nella gestione delle campagne sulle piattaforme pubblicitarie dei motori di ricerca: scelta delle parole chiave, redazione degli annunci, definizione delle offerte e delle pagine di destinazione, controllo del costo per clic e del costo per conversione.",
        "Il lavoro inizia con un audit, un'analisi dello stato del sito, del suo posizionamento e dei concorrenti, da cui deriva un piano di interventi ordinati per priorità. La SEO produce risultati progressivi e richiede un'attività continuativa di ottimizzazione e di produzione di contenuti; le campagne a pagamento hanno effetto immediato e durano quanto l'investimento. Entrambe sono misurate con report periodici su posizionamenti, traffico e conversioni.",
        "Le figure coinvolte sono il SEO specialist; il SEO copywriter, che redige i contenuti ottimizzati; lo specialista delle campagne sui motori di ricerca (SEA, SEM o PPC specialist); il web analyst; per gli interventi tecnici, lo sviluppatore.",
      ],
    },
  ],
  mercato: {
    testo: [
      "La ricerca a pagamento vale il 24% della pubblicità online in Italia ed è prevista in crescita del 9% nel 2026, secondo l'Osservatorio Internet Media del Politecnico di Milano.",
      "Nello stesso tempo cambia il modo in cui si cerca. Da marzo 2025 Google mostra anche in Italia gli AI Overviews, le risposte generate dall'intelligenza artificiale in cima ai risultati, e da ottobre 2025 l'AI Mode, la ricerca in forma di conversazione. Una parte delle domande trova risposta direttamente nella pagina di Google: in un'analisi del Pew Research Center sulle ricerche di 900 utenti statunitensi, chi vedeva una risposta generata cliccava su un risultato nell'8% delle visite, contro il 15% di chi non la vedeva. Anche gli assistenti come ChatGPT, Gemini o Perplexity rispondono a domande su prodotti e fornitori citando fonti dal web.",
      "Per questo accanto alla SEO si parla di AEO (answer engine optimization) e GEO (generative engine optimization): il lavoro per fare in modo che un'azienda compaia e venga citata nelle risposte generate dall'intelligenza artificiale. Le basi restano quelle della SEO, perché le risposte di Google attingono dalle pagine indicizzate, ma cambiano le priorità: contenuti che rispondono in modo diretto e completo a domande precise, dati strutturati che descrivono azienda, prodotti e recensioni, informazioni coerenti su tutti i siti in cui l'azienda è citata, autorevolezza riconosciuta da fonti esterne. I risultati si misurano anche nelle citazioni e nelle menzioni dentro le risposte, non solo in posizioni e clic.",
      "Per un'azienda la visibilità nelle ricerche si gioca quindi su tre fronti: i risultati organici, le risposte generate dall'intelligenza artificiale e gli annunci a pagamento.",
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate su Google con le ricerche più comuni in dieci città (ottobre 2026), circa il 65% delle agenzie analizzate offre SEO o pubblicità sui motori di ricerca, e circa il 95% di queste realizza anche siti. È uno dei servizi più orientati alle piccole imprese: guardando i clienti dichiarati sui siti, circa il 55% delle agenzie SEO serve in prevalenza PMI.",
    ],
    fonti: [
      { nome: "Osservatorio Internet Media del Politecnico di Milano, luglio 2026", url: "https://www.osservatori.net/blog/internet-media-advertising/15-statistiche-sul-digital-advertising-in-italia-nel-2026-tutto-quello-che-devi-sapere/" },
      { nome: "Pew Research Center, Google users are less likely to click on links when an AI summary appears in the results, luglio 2025", url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" },
      { nome: "Google, AI Mode arriva anche in Italia, ottobre 2025", url: "https://blog.google/intl/it-it/ai-mode-arriva-anche-in-italia/" },
    ],
  },
  costi: {
    testo: [
      "La SEO è remunerata con un canone mensile, perché richiede un lavoro continuativo. Per una piccola impresa o per un progetto locale il canone va in genere da 500 a 1.500 euro al mese; per un'azienda strutturata, un e-commerce o un settore molto competitivo si parte in genere da 2.500 euro al mese. L'analisi iniziale del sito (audit), se acquistata da sola, costa in genere tra 500 e 2.000 euro.",
      "Gli annunci sui motori di ricerca (SEA) si pagano in un altro modo: all'agenzia va un importo per l'avvio e poi una cifra mensile per seguirli, a cui di solito si somma una quota in percentuale della spesa in annunci. La sola gestione costa in genere da 500 a 2.500 euro mensili, a seconda di quante campagne ci sono, di quanto sono complesse e di quanto si investe; la spesa in annunci si versa direttamente a Google o a Microsoft.",
    ],
    nota: "Fasce elaborate da AgenziaGiusta.it, ottobre 2026: sono solo indicative e possono variare a seconda delle specifiche del servizio richiesto e dell'agenzia coinvolta.",
  },
  preventivo: [
    { termine: "Analisi iniziale.", testo: "Audit tecnico, analisi delle keyword e dei concorrenti." },
    { termine: "Attività mensili.", testo: "Cosa viene fatto ogni mese su tecnica, contenuti e link, e da chi." },
    { termine: "Indicatori.", testo: "Traffico organico, contatti e posizioni; meglio diffidare di chi garantisce il primo posto su Google." },
    { termine: "SEM.", testo: "Budget delle campagne separato dalla fee e account intestato all'azienda." },
    { termine: "Risposte AI.", testo: "Se viene seguita anche la presenza nelle risposte dei motori di ricerca con intelligenza artificiale, e come viene misurata." },
  ],
  domande: [
    {
      domanda: "In quanto tempo si vedono i risultati?",
      risposta: "I primi risultati della SEO arrivano in genere tra tre e sei mesi dall'inizio del lavoro; per le ricerche più competitive ne servono da sei a dodici. Le campagne a pagamento producono visite dal giorno dell'attivazione e si fermano quando termina il budget.",
    },
    {
      domanda: "È meglio investire in SEO o in SEM?",
      risposta: "Qui SEM sta per gli annunci a pagamento, cioè la SEA. Le due attività rispondono a esigenze diverse e spesso si usano insieme. La SEA dà visibilità immediata e misurabile, a un costo per ogni clic. La SEO richiede tempo ma costruisce un traffico che non dipende dalla spesa pubblicitaria. Una scelta frequente è avviare le campagne a pagamento mentre il lavoro SEO matura.",
    },
    {
      domanda: "Un'agenzia può garantire la prima posizione su Google?",
      risposta: "No. L'ordine dei risultati organici è deciso dagli algoritmi dei motori di ricerca, che cambiano di frequente e non sono controllabili dall'esterno. Un'agenzia può impegnarsi sulle attività da svolgere e su obiettivi di traffico e di conversioni, non su una posizione. Negli annunci a pagamento la posizione dipende da un'asta, in cui contano l'offerta e la qualità dell'annuncio.",
    },
    {
      domanda: "Come scegliere tra le agenzie SEO?",
      risposta: "Conviene chiedere casi concreti con i dati di traffico prima e dopo l'intervento, un'analisi iniziale del sito, un piano con le attività mensili e report chiari. AgenziaGiusta.it pubblica, città per città, l'elenco delle agenzie SEO con sede in zona.",
    },
  ],
  attivita: {
    titolo: "Attività e lavorazioni di un'agenzia SEO e SEM",
    gruppi: [
      gruppo("Analisi", [
        ["Audit SEO", "Analisi tecnica, dei contenuti e dell'autorevolezza del sito."],
        ["Ricerca delle parole chiave", "Individuazione delle ricerche rilevanti e dei relativi volumi."],
        ["Analisi dei concorrenti", "Quali siti si posizionano sulle stesse ricerche, per quali parole chiave, con quali contenuti e quanti link ricevono."],
        ["Analisi dell'intento di ricerca", "Che cosa si aspetta di trovare l'utente per ciascuna ricerca."],
      ]),
      gruppo("SEO tecnica", [
        ["Scansione e indicizzazione", "Verifica che i motori di ricerca leggano correttamente le pagine."],
        ["Prestazioni", "Velocità di caricamento e stabilità delle pagine."],
        ["Architettura del sito", "Struttura delle sezioni e dei collegamenti interni."],
        ["Dati strutturati", "Marcatura che aiuta i motori a interpretare i contenuti."],
        ["Migrazioni", "Passaggio a un nuovo sito o dominio senza perdita di posizionamento."],
        ["SEO internazionale", "Configurazione di siti in più lingue e per più paesi."],
      ]),
      gruppo("Contenuti", [
        ["Ottimizzazione on-page", "Titoli, descrizioni, intestazioni e testi delle pagine."],
        ["Piano editoriale SEO", "Programmazione dei contenuti da produrre."],
        ["SEO copywriting", "Redazione di testi ottimizzati per utenti e motori di ricerca."],
        ["SEO per e-commerce", "Ottimizzazione di categorie e schede prodotto."],
        ["Visibilità nelle risposte AI (AEO e GEO)", "Contenuti, dati strutturati e citazioni esterne per comparire nelle risposte di AI Overviews, AI Mode e degli assistenti come ChatGPT."],
      ]),
      gruppo("Autorevolezza", [
        ["Link building", "Acquisizione di collegamenti da siti pertinenti e autorevoli."],
        ["Digital PR", "Citazioni e menzioni su testate e siti di settore."],
        ["Analisi del profilo di link", "Controllo della qualità dei collegamenti in ingresso."],
      ]),
      gruppo("SEO locale", [
        ["Scheda dell'attività", "Profilo con sede, orari e servizi sui motori di ricerca e sulle mappe."],
        ["Citazioni locali", "Presenza coerente dei dati aziendali su mappe ed elenchi."],
        ["Gestione delle recensioni", "Monitoraggio e risposta alle recensioni degli utenti."],
      ]),
      gruppo("SEA (annunci a pagamento)", [
        ["Campagne sulla rete di ricerca", "Annunci testuali nei risultati di ricerca."],
        ["Campagne Shopping", "Annunci di prodotto con immagine e prezzo."],
        ["Remarketing", "Annunci mostrati di nuovo, nelle ricerche e sui siti partner, a chi ha già visto il sito."],
        ["Landing page", "Pagine di destinazione costruite per la conversione.", "/web-agency/#attivita"],
        ["Gestione delle offerte", "Controllo del costo per clic e del budget."],
      ]),
      gruppo("Misurazione", [
        ["Tracciamento delle conversioni", "Configurazione degli strumenti di analisi."],
        ["Monitoraggio dei posizionamenti", "Andamento delle parole chiave nel tempo."],
        ["Citazioni nelle risposte AI", "Verifica periodica di quando e come l'azienda viene citata nelle risposte generate dall'intelligenza artificiale."],
        ["Report periodici", "Andamento delle posizioni, del traffico organico, delle conversioni e della spesa in annunci, con il confronto rispetto al mese precedente."],
      ]),
    ],
  },
};

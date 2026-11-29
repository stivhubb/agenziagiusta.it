import type { Testi } from "../tipi";
import { gruppo } from "./gruppo";

export const socialMedia: Testi = {
  intro: [
    "Un'agenzia di social media marketing, o social media agency, gestisce la presenza di un'azienda sulle piattaforme social: definisce la strategia, produce i contenuti, cura il rapporto con gli utenti e pianifica le campagne a pagamento. Si cercano anche come agenzie social, agenzie di social media advertising quando il lavoro riguarda soprattutto le campagne a pagamento, o agenzie per influencer quando servono collaborazioni con i creator.",
    "L'attività comprende una componente organica, cioè i contenuti pubblicati sui profili senza investimento pubblicitario, e una componente a pagamento, il social advertising, che ne estende la diffusione verso pubblici definiti.",
  ],
  sezioni: [
    {
      titolo: "Cosa fa un'agenzia di social media marketing",
      blocchi: [
        "Il punto di partenza è la strategia: l'agenzia analizza i profili esistenti, i concorrenti e il pubblico, e stabilisce su quali piattaforme essere presenti, con quali obiettivi e con quale linea editoriale. Da qui deriva il piano editoriale, il calendario che programma temi, formati e frequenza delle pubblicazioni.",
        "Seguono la produzione dei contenuti, cioè testi, grafiche, fotografie e video nei formati richiesti da ciascuna piattaforma, e il community management: la moderazione dei commenti e la risposta ai messaggi, che incidono sulla reputazione dell'azienda e, in molti settori, sul servizio al cliente. Molte agenzie gestiscono anche l'influencer marketing, le collaborazioni con creator seguiti dal pubblico di riferimento.",
        "Le campagne a pagamento vengono pianificate sulle piattaforme pubblicitarie dei singoli social: l'agenzia definisce obiettivo, pubblico, budget e creatività, e ottimizza la campagna in base ai risultati. Il lavoro procede per cicli mensili: pianificazione, produzione, pubblicazione, analisi dei dati. Il report periodico misura l'andamento rispetto agli indicatori concordati, come copertura, interazioni, contatti generati e vendite.",
        "Le figure coinvolte sono il social media strategist; il social media manager, che coordina le attività quotidiane; il content creator e il graphic designer; il community manager; l'advertising specialist, che gestisce le campagne.",
      ],
    },
  ],
  mercato: {
    testo: [
      "Secondo l'Istat, nel 2025 il 59% delle imprese italiane con almeno 10 addetti usa i social media.",
      "Cresce anche la collaborazione con i creator: UPA e UNA stimano gli investimenti in influencer marketing a 490 milioni di euro nel 2025 (+5%) e a 550 milioni nel 2026 (+12%). Gli influencer iscritti all'elenco tenuto dall'Autorità per le garanzie nelle comunicazioni (AGCOM) sono più di 5.200.",
      "La gestione dei social è uno dei servizi più offerti: secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate su Google con le ricerche più comuni in dieci città (ottobre 2026), circa l'80% delle agenzie analizzate la propone, ma quasi nessuna si occupa solo di quello: circa il 90% realizza anche siti e circa l'85% offre web marketing. Circa il 50%, a giudicare dai clienti presentati online, segue soprattutto aziende di piccole dimensioni.",
    ],
    fonti: [
      { nome: "Istat, Imprese e Ict, dicembre 2025", url: "https://www.istat.it/comunicato-stampa/imprese-e-ict-anno-2025/" },
      { nome: "UPA e UNA, stima sull'influencer marketing, marzo 2026", url: "https://www.upa.it/static/upload/cs-/cs-im26.pdf" },
    ],
  },
  costi: {
    testo: [
      "La gestione dei social media è remunerata con un canone mensile. Per una piccola impresa si colloca in genere tra 900 e 2.000 euro al mese; per un'azienda strutturata, con più piattaforme e produzione video, si parte in genere da 2.000 euro al mese.",
      "Il canone non comprende il budget pubblicitario, cioè la spesa per le inserzioni, che viene pagata a parte alle piattaforme.",
    ],
    nota: "Fasce elaborate da AgenziaGiusta.it, ottobre 2026: sono solo indicative e possono variare a seconda delle specifiche del servizio richiesto e dell'agenzia coinvolta.",
  },
  preventivo: [
    { termine: "Contenuti.", testo: "Quanti contenuti al mese e chi produce foto e video." },
    { termine: "Sponsorizzazioni.", testo: "Il budget delle campagne separato dalla fee dell'agenzia." },
    { termine: "Indicatori.", testo: "Copertura, interazioni, contatti e costo per contatto, non solo follower." },
    { termine: "Account.", testo: "Pagine e account pubblicitari intestati all'azienda, non all'agenzia." },
    { termine: "Moderazione.", testo: "Chi risponde a commenti e messaggi, e in quali orari." },
  ],
  domande: [
    {
      domanda: "Il canone comprende la pubblicità a pagamento?",
      risposta: "No. Il canone remunera il lavoro dell'agenzia: strategia, contenuti, pubblicazione e moderazione. La spesa per le inserzioni è un budget separato, pagato alle piattaforme. La gestione delle campagne può essere compresa nel canone oppure quotata a parte: va chiarito nel preventivo.",
    },
    {
      domanda: "Di chi sono i profili e i contenuti pubblicati?",
      risposta: "I profili devono essere intestati all'azienda, che assegna all'agenzia un ruolo di gestione: in questo modo restano all'azienda anche alla fine del rapporto. Per i contenuti prodotti dall'agenzia la titolarità dei diritti va stabilita nel contratto.",
    },
    {
      domanda: "Come si misurano i risultati dei social media?",
      risposta: "Con le metriche fornite dalle piattaforme: copertura, cioè le persone raggiunte, interazioni, crescita della community, visite al sito. Per le campagne a pagamento si aggiungono contatti generati, vendite e costo per risultato. È utile distinguere le metriche di visibilità da quelle che indicano un effetto sul business.",
    },
    {
      domanda: "Come scegliere un'agenzia social media?",
      risposta: "Conviene guardare i profili che l'agenzia gestisce già, chiedere chi produce i contenuti e con quale frequenza, se le campagne a pagamento sono comprese e come vengono misurati i risultati. Per l'influencer marketing conviene chiedere come vengono scelti i creator e come si rispettano le regole AGCOM. AgenziaGiusta.it pubblica, città per città, l'elenco delle agenzie social media con sede in zona.",
    },
  ],
  attivita: {
    titolo: "Attività e lavorazioni di un'agenzia social media",
    gruppi: [
      gruppo("Strategia", [
        ["Audit dei profili", "Analisi dello stato attuale dei canali e dei risultati."],
        ["Analisi dei concorrenti", "Su quali piattaforme sono presenti i concorrenti, cosa pubblicano, con che frequenza e quali contenuti ottengono più interazioni."],
        ["Scelta delle piattaforme", "Su quali social essere presenti, e con quali obiettivi."],
        ["Linea editoriale", "Temi, rubriche e tone of voice."],
        ["Social media policy", "Regole per la gestione dei profili e delle situazioni critiche."],
      ]),
      gruppo("Contenuti", [
        ["Piano editoriale", "Calendario delle pubblicazioni per ciascuna piattaforma."],
        ["Copywriting", "Didascalie, testi delle storie e risposte ai commenti, scritti per la piattaforma e per il formato di ciascun contenuto.", "/creativita/#attivita"],
        ["Grafiche", "Immagini statiche, caroselli e modelli."],
        ["Video brevi", "Reel, short e video verticali."],
        ["Servizi fotografici e riprese", "Produzione di materiale originale."],
        ["Dirette", "Organizzazione e gestione di trasmissioni in diretta."],
      ]),
      gruppo("Gestione", [
        ["Apertura e configurazione dei profili", "Pagine, account pubblicitari e cataloghi."],
        ["Pubblicazione", "Programmazione e uscita dei contenuti."],
        ["Community management", "Moderazione dei commenti e risposta ai messaggi."],
        ["Social customer care", "Gestione delle richieste di assistenza."],
        ["Gestione delle crisi", "Intervento in caso di critiche o segnalazioni diffuse."],
      ]),
      gruppo("Advertising", [
        ["Strategia delle campagne", "Obiettivi, pubblici e ripartizione del budget."],
        ["Creatività per gli annunci", "Formati e messaggi pensati per la pubblicità."],
        ["Gestione delle campagne", "Attivazione e ottimizzazione sulle piattaforme pubblicitarie."],
        ["Remarketing", "Annunci rivolti a chi ha già interagito con l'azienda.", "/seo-sem/#attivita"],
        ["Tracciamento", "Pixel delle piattaforme ed eventi sul sito, per sapere quali post e quali sponsorizzate portano contatti e vendite.", "/web-marketing/#attivita"],
      ]),
      gruppo("Influencer marketing", [
        ["Selezione dei creator", "Individuazione dei profili coerenti con marca e target."],
        ["Accordi e contratti", "Definizione di compensi, contenuti e obblighi di trasparenza."],
        ["Coordinamento delle collaborazioni", "Brief ai creator e controllo delle pubblicazioni."],
      ]),
      gruppo("Misurazione", [
        ["Social listening", "Rilevazione di ciò che viene detto online su marca e settore."],
        ["Report periodici", "Crescita della community, copertura, interazioni e risultati delle sponsorizzate, confrontati con i KPI concordati."],
      ]),
    ],
  },
};

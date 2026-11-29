// Quiz + brief: sei schermate, ognuna con i suoi campi.
// Per cambiare una domanda, una voce o l'ordine si modifica questo file.
//
// Tipi di campo:
// - singola / multipla: voci tra cui scegliere (multipla con "max" limita le scelte)
// - testo / testo-lungo / email / telefono / url: campi da scrivere
// - provincia: testo con i suggerimenti delle province
// - casella: una spunta da accettare
// La voce "Altro" apre un campo per specificare.
// "assente" aggiunge sotto un campo da scrivere una casella per dire che la cosa non esiste
// (es. "Non esiste un sito aziendale"): spuntata, il campo non è più obbligatorio.

export type Campo = {
  id: string;
  etichetta: string;
  tipo:
    | "singola"
    | "multipla"
    | "testo"
    | "testo-lungo"
    | "email"
    | "telefono"
    | "url"
    | "provincia"
    | "casella";
  opzioni?: string[];
  max?: number;
  aiuto?: string;
  facoltativo?: boolean;
  // Suggerimento per la compilazione automatica del browser (name, email, tel...).
  completamento?: string;
  // Testo della casella "non esiste" (vedi sopra). La risposta si salva in `${id}Assente`.
  assente?: string;
};

export type Passo = { nome: string; testo: string; campi: Campo[] };

export const ALTRO = "Altro";

// Fasce di budget annuo, usate in due campi.
const fasce = [
  "Meno di 5.000 €",
  "5.000-10.000 €",
  "10.000-20.000 €",
  "20.000-50.000 €",
  "50.000-100.000 €",
  "100.000-150.000 €",
  "Oltre 150.000 €",
];

// Voci del tone of voice, uguali per quello attuale e per quello desiderato.
const toni = [
  "Istituzionale e formale",
  "Tecnico e specialistico",
  "Autorevole",
  "Rassicurante ed empatico",
  "Amichevole e informale",
  "Ironico e leggero",
  "Ispirazionale",
  "Diretto ed essenziale",
  "Premium ed esclusivo",
];

export const passi: Passo[] = [
  {
    nome: "L'azienda",
    testo: "Partiamo da chi sei: settore, dimensione e cosa offri.",
    campi: [
      {
        id: "settore",
        etichetta: "Settore merceologico",
        tipo: "singola",
        opzioni: [
          "Food & beverage",
          "Moda e lusso",
          "Arredo e design",
          "Turismo e hospitality",
          "Ho.Re.Ca.",
          "Salute e benessere",
          "Servizi professionali",
          "Tecnologia e software",
          "Industria e manifattura",
          "Edilizia e real estate",
          "Retail e GDO",
          "Formazione",
          "No profit",
          ALTRO,
        ],
      },
      {
        id: "modelloBusiness",
        etichetta: "Modello di business",
        tipo: "singola",
        aiuto: "A chi vendi.",
        opzioni: ["Consumer", "Azienda", "Entrambi"],
      },
      {
        id: "classeDimensionale",
        etichetta: "Classe dimensionale",
        tipo: "singola",
        opzioni: [
          "Microimpresa (fino a 9 addetti)",
          "Piccola (10-49)",
          "Media (50-249)",
          "Grande (250 e oltre)",
        ],
      },
      {
        id: "mercato",
        etichetta: "Mercato di riferimento",
        tipo: "multipla",
        opzioni: ["Locale", "Regionale", "Nazionale", "Internazionale"],
      },
      { id: "sede", etichetta: "Sede", tipo: "provincia", aiuto: "La provincia della sede." },
      {
        id: "prodottoPosizionamento",
        etichetta: "Prodotto e posizionamento",
        tipo: "testo-lungo",
        aiuto: "Cosa offre l'azienda e cosa la distingue dai concorrenti.",
      },
      {
        id: "concorrenti",
        etichetta: "Concorrenti",
        tipo: "testo-lungo",
        aiuto: "I principali concorrenti, diretti e indiretti.",
      },
      {
        id: "sitoWeb",
        etichetta: "Sito web",
        tipo: "url",
        completamento: "url",
        assente: "Non esiste un sito aziendale",
      },
      {
        id: "profiloSocial",
        etichetta: "Profilo social di riferimento",
        tipo: "testo",
        aiuto: "Il profilo che l'azienda usa di più (Instagram, Facebook, LinkedIn, TikTok...): il link o il nome del profilo.",
        assente: "Non esiste un profilo social aziendale",
      },
    ],
  },
  {
    nome: "Comunicazione attuale",
    testo: "Cosa fate oggi e chi se ne occupa.",
    campi: [
      {
        id: "canali",
        etichetta: "Canali presidiati",
        tipo: "multipla",
        opzioni: [
          "Sito web",
          "E-commerce",
          "Social media organico",
          "Advertising online (search, social, display)",
          "Advertising offline (stampa, tv, radio, affissioni)",
          "Email marketing e CRM",
          "PR e ufficio stampa",
          "Eventi e fiere",
          "Materiali below the line",
          "Nessuna attività strutturata",
          ALTRO,
        ],
      },
      {
        id: "gestione",
        etichetta: "Gestione della comunicazione",
        tipo: "multipla",
        opzioni: [
          "Risorsa interna dedicata",
          "Team marketing interno",
          "Freelance",
          "Agenzia",
          "Nessun presidio",
        ],
      },
      {
        id: "toneAttuale",
        etichetta: "Tone of voice attuale",
        tipo: "multipla",
        max: 3,
        opzioni: [...toni, "Non definito", ALTRO],
      },
      {
        id: "investimentoAnnuo",
        etichetta: "Investimento annuo in comunicazione",
        tipo: "singola",
        aiuto: "Quanto spendete oggi in un anno.",
        opzioni: fasce,
        facoltativo: true,
      },
    ],
  },
  {
    nome: "Obiettivi",
    testo: "Cosa vuoi ottenere e a chi ti rivolgi.",
    campi: [
      {
        id: "obiettiviMarketing",
        etichetta: "Obiettivi di marketing",
        tipo: "multipla",
        max: 3,
        opzioni: [
          "Lead generation",
          "Incremento delle vendite",
          "Acquisizione di nuovi clienti",
          "Fidelizzazione e retention",
          "Lancio di prodotto o servizio",
          "Ingresso in nuovi mercati",
          "Sviluppo del canale e-commerce",
        ],
      },
      {
        id: "obiettiviComunicazione",
        etichetta: "Obiettivi di comunicazione",
        tipo: "multipla",
        max: 3,
        opzioni: [
          "Brand awareness",
          "Posizionamento o riposizionamento",
          "Rebranding",
          "Reputazione",
          "Engagement della community",
          "Employer branding",
          "Comunicazione corporate",
        ],
      },
      {
        id: "toneDesiderato",
        etichetta: "Tone of voice desiderato",
        tipo: "multipla",
        max: 3,
        opzioni: [...toni, "Da definire con l'agenzia", ALTRO],
      },
      {
        id: "target",
        etichetta: "Target",
        tipo: "testo-lungo",
        aiuto: "A chi si rivolge l'azienda: segmenti, profilo dei clienti.",
      },
      {
        id: "kpi",
        etichetta: "KPI principali",
        tipo: "testo-lungo",
        aiuto: "Gli indicatori su cui misurare il risultato.",
        facoltativo: true,
      },
    ],
  },
  {
    nome: "Servizi ricercati",
    testo: "Di cosa hai bisogno e con quale budget.",
    campi: [
      {
        id: "areeServizio",
        etichetta: "Aree di servizio",
        tipo: "multipla",
        opzioni: [
          "Advertising e pianificazione media",
          "Strategia di marketing",
          "Digital marketing e performance",
          "Sito web ed e-commerce",
          "Brand identity e design",
          "Social media e influencer marketing",
          "PR e media relations",
          "SEO e SEM",
          "Produzione video e foto",
          "Da definire con l'agenzia",
          ALTRO,
        ],
      },
      {
        id: "budgetAgenzia",
        etichetta: "Budget annuo per l'agenzia",
        tipo: "singola",
        opzioni: [...fasce, "Da definire"],
      },
      {
        id: "localizzazione",
        etichetta: "Localizzazione dell'agenzia",
        tipo: "singola",
        opzioni: ["Stessa provincia", "Stessa regione", "Indifferente"],
      },
      {
        id: "vincoli",
        etichetta: "Guidelines e mandatory",
        tipo: "testo-lungo",
        aiuto: "Brand guideline esistenti, elementi obbligatori, vincoli normativi o interni.",
      },
    ],
  },
  {
    nome: "Considerazioni",
    testo: "Lo spazio per quello che le domande non ti hanno chiesto.",
    campi: [
      {
        id: "considerazioni",
        etichetta: "Considerazioni",
        tipo: "testo-lungo",
        aiuto:
          "Cosa ritieni più importante per questo progetto? Cosa dovrebbe sapere l'agenzia che le domande precedenti non ti hanno chiesto?",
      },
    ],
  },
  {
    nome: "Contatti",
    testo: "Dove ti mandiamo il brief.",
    campi: [
      {
        id: "referente",
        etichetta: "Referente",
        tipo: "testo",
        aiuto: "Nome e cognome.",
        completamento: "name",
      },
      {
        id: "funzione",
        etichetta: "Funzione aziendale",
        tipo: "singola",
        opzioni: ["Titolare o amministratore", "Direzione marketing", "Direzione commerciale", ALTRO],
      },
      {
        id: "ragioneSociale",
        etichetta: "Ragione sociale",
        tipo: "testo",
        completamento: "organization",
      },
      { id: "email", etichetta: "Email", tipo: "email", completamento: "email" },
      { id: "telefono", etichetta: "Telefono", tipo: "telefono", completamento: "tel" },
      // Richiesta del servizio (art. 6.1.b GDPR), non un consenso: per questo può essere obbligatoria.
      {
        id: "consensoAgenzia",
        etichetta:
          "Voglio essere contattato da un'agenzia adatta al mio progetto, selezionata da AgenziaGiusta.it, a cui verranno inviati il brief e i miei contatti.",
        tipo: "casella",
      },
      // Il testo di questa casella, con il link alla privacy, è nel componente del quiz.
      { id: "privacy", etichetta: "Informativa privacy", tipo: "casella" },
    ],
  },
];

export const quiz = {
  // Passi mostrati in cima alla pagina del brief (le pagine servizio + città hanno solo il pulsante).
  passiBrief: [
    "Rispondi alle domande sul tuo progetto",
    "Ricevi il brief via email, in PDF",
    "Ti contatta un'agenzia adatta al tuo progetto",
  ],
  seo: {
    title: "Crea il brief per la tua agenzia",
    description:
      "Crea il brief per la tua agenzia in pochi minuti: rispondi a poche domande e ricevilo via email, pronto da usare.",
  },
  // Schermata tra le domande e i contatti: i contatti si chiedono solo a chi vuole il brief.
  genera: {
    titolo: "Vuoi generare il tuo brief?",
    testo:
      "Hai risposto a tutte le domande. Per generare il brief e mandartelo via email ci servono i tuoi contatti. Poi lo inviamo a un'agenzia adatta al tuo progetto, che ti contatterà.",
    pulsante: "Genera il brief",
  },
  pulsanteFine: "Ricevi il brief",
  invioInCorso: "Invio in corso…",
  // Schermata finale: il brief scritto da content/brief.ts.
  fine: {
    titolo: "Il tuo brief è pronto.",
    testo:
      "Te l'abbiamo inviato via email in PDF e lo trovi anche qui sotto. Ora lo giriamo a un'agenzia adatta al tuo progetto, che ti contatterà.",
  },
  brief: {
    titolo: "Il tuo brief prende forma",
    nota: "Alla fine ricevi il brief via email e vieni contattato da un'agenzia adatta al tuo progetto.",
  },
  errori: {
    obbligatorio: "Campo obbligatorio.",
    altro: "Specifica la voce Altro.",
    email: "Inserisci un indirizzo email valido.",
    casella: "Seleziona la casella per proseguire.",
    invio: "Invio non riuscito. Riprova tra qualche minuto.",
  },
};

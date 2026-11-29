import type { Testi } from "../tipi";
import { gruppo } from "./gruppo";

export const comunicazione: Testi = {
  intro: [
    "Un'agenzia di comunicazione è la struttura a cui un'azienda affida la gestione della propria immagine e delle attività con cui si fa conoscere dal mercato: posizionamento, messaggi, campagne e canali. Si parla anche di studio, società o azienda di comunicazione: sono nomi diversi per lo stesso tipo di fornitore.",
    "Agenzie di comunicazione, agenzie di marketing e agenzie pubblicitarie offrono spesso servizi simili, ma partono da punti diversi: l'agenzia di marketing dagli obiettivi commerciali, l'agenzia di pubblicità dalla campagna, l'agenzia di comunicazione dall'immagine e dai messaggi dell'azienda. Il suo tratto distintivo è la regia: un interlocutore unico che traduce gli obiettivi in un piano di comunicazione integrato, cioè coordinato su più mezzi.",
  ],
  sezioni: [
    {
      titolo: "Cosa fa un'agenzia di comunicazione",
      blocchi: [
        "L'attività parte dalla fase di analisi: l'agenzia esamina l'azienda, il mercato di riferimento, i concorrenti e il pubblico, e definisce una strategia di comunicazione, cioè che cosa comunicare, a chi e attraverso quali canali. Su questa base sviluppa o aggiorna la brand identity, l'insieme degli elementi che rendono riconoscibile il marchio, elabora il concept creativo delle campagne e produce i materiali: annunci stampa, spot, sito, contenuti per i social media.",
        "La seconda area è la diffusione. L'agenzia pianifica e acquista gli spazi pubblicitari, online e sui mezzi tradizionali, gestisce i canali proprietari dell'azienda, cura le relazioni con i media e organizza eventi. Alcune strutture svolgono tutte le lavorazioni al proprio interno; altre coordinano fornitori specializzati per le attività più tecniche, come la produzione video o lo sviluppo web.",
        "Un progetto si articola di norma in quattro fasi. Il punto di partenza è il brief, il documento con cui l'azienda indica obiettivi, target e budget. L'agenzia risponde con una proposta strategica e creativa, che viene discussa e affinata con il cliente. Seguono la produzione dei materiali e la loro pubblicazione sui canali previsti. L'ultima fase è la misurazione dei risultati rispetto agli indicatori concordati (KPI), da cui dipendono le decisioni successive.",
        "Al progetto lavorano figure con competenze diverse: l'account, referente del cliente e responsabile del coordinamento; lo strategist, che imposta il piano; chi scrive i testi e chi cura la parte visiva; il pianificatore dei mezzi, che sceglie canali e tempi delle uscite; gli specialisti dei singoli canali.",
      ],
    },
  ],
  mercato: {
    testo: [
      "Secondo le stime di UNA, l'associazione delle aziende della comunicazione, nel 2026 il mercato italiano della comunicazione vale 17,8 miliardi di euro, il 4,4% in più del 2025. Il 71% è pubblicità sui mezzi, circa 12,6 miliardi; il restante 29%, pari a 5,2 miliardi, comprende eventi, sponsorizzazioni, influencer marketing e branded content, che sono le voci in maggiore crescita.",
      "Il nome \"agenzia di comunicazione\" è il più diffuso: secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate su Google con le ricerche più comuni in dieci città (rilevazione di ottobre 2026), circa il 70% delle agenzie analizzate indica la comunicazione tra i propri servizi. Quasi sempre è un'etichetta ampia: circa l'85% di queste agenzie offre anche grafica e branding e circa l'80% siti web e gestione dei social media.",
      "Tra le agenzie che rendono pubblici i propri clienti, circa il 45% si rivolge in prevalenza a PMI e circa il 40% ad aziende di ogni dimensione. Per una PMI significa che il nome dice poco: conviene guardare quali servizi l'agenzia segue davvero e per quali clienti.",
    ],
    fonti: [
      { nome: "UNA, Media Hub: stime sul mercato della comunicazione, giugno 2026", url: "https://www.primaonline.it/wp-content/uploads/2026/06/Una-chart.pdf" },
    ],
  },
  costi: {
    testo: [
      "Un'agenzia di comunicazione è remunerata con un canone mensile (retainer) per le attività continuative e con un compenso a progetto per gli incarichi che hanno un inizio e una fine, come una campagna o il rinnovo dell'identità. Per una piccola o media impresa il canone di un incarico continuativo su più canali si colloca in genere tra 2.000 e 5.000 euro al mese.",
      "Il canone remunera il lavoro dell'agenzia. Restano a parte il budget pubblicitario, cioè quanto si spende per comprare spazi su giornali, TV, radio e online, e i costi di produzione di video, fotografie e materiali stampati.",
    ],
    nota: "Fasce elaborate da AgenziaGiusta.it, ottobre 2026: sono solo indicative e possono variare a seconda delle specifiche del servizio richiesto e dell'agenzia coinvolta.",
  },
  preventivo: [
    { termine: "Chi segue il lavoro.", testo: "Nomi e ruoli delle persone che lavoreranno davvero sul progetto e quanto tempo ci dedicano." },
    { termine: "Cosa comprende la fee.", testo: "Strategia, ore di lavoro, numero di materiali o di uscite; e cosa resta a parte, come produzioni, stampa e acquisto di spazi." },
    { termine: "Costi dei fornitori.", testo: "Se fotografi, video, stampa e mezzi sono fatturati al costo o con una percentuale per l'agenzia." },
    { termine: "Come si misura.", testo: "Indicatori concordati all'inizio e ogni quanto arrivano i report." },
    { termine: "Durata e recesso.", testo: "Durata minima del contratto e preavviso per interromperlo." },
  ],
  domande: [
    {
      domanda: "Meglio un'agenzia unica o più fornitori specializzati?",
      risposta: "Un'agenzia di comunicazione coordina strategia, creatività e canali con un solo referente: è la soluzione adatta quando gli obiettivi coinvolgono più mezzi e serve una regia comune. Un fornitore specializzato è preferibile quando il bisogno è circoscritto, per esempio la sola SEO o il solo ufficio stampa. Spesso l'agenzia affida a sua volta alcune lavorazioni a specialisti, mantenendone il coordinamento.",
    },
    {
      domanda: "Che cosa deve contenere il brief per un'agenzia di comunicazione?",
      risposta: "Gli obiettivi commerciali e di comunicazione, il pubblico a cui ci si rivolge, il posizionamento dell'azienda e i principali concorrenti, le attività di comunicazione già svolte, il budget disponibile e i tempi. È utile distinguere nel budget il compenso dell'agenzia dall'investimento sui mezzi.",
    },
    {
      domanda: "Come si misurano i risultati?",
      risposta: "Con indicatori (KPI) definiti all'inizio dell'incarico e coerenti con gli obiettivi: copertura e ricordo per la notorietà, traffico e interazioni per l'interesse, contatti e vendite per la conversione. L'agenzia li riporta in report periodici.",
    },
    {
      domanda: "Agenzia di marketing e comunicazione, agenzia di comunicazione digitale: che differenza c'è?",
      risposta: "Sono denominazioni che dicono su cosa si concentra l'agenzia. Un'agenzia di marketing e comunicazione unisce ai messaggi gli obiettivi commerciali; un'agenzia di comunicazione digitale lavora soprattutto online; un'agenzia grafica e di comunicazione parte dall'identità visiva. Il servizio di base è lo stesso: conviene guardare le attività offerte più del nome.",
    },
    {
      domanda: "Come scegliere tra le agenzie di comunicazione?",
      risposta: "Una graduatoria ufficiale delle agenzie di comunicazione in Italia non c'è. Conviene confrontarne tre o quattro partendo dallo stesso brief: esperienza nel settore, lavori per aziende simili, persone che seguiranno il progetto e chiarezza del preventivo. AgenziaGiusta.it pubblica, città per città, l'elenco delle agenzie di comunicazione con sede in zona.",
    },
  ],
  attivita: {
    titolo: "Attività e lavorazioni di un'agenzia di comunicazione",
    gruppi: [
      gruppo("Strategia", [
        ["Analisi di mercato e dei concorrenti", "Studio del settore, dei competitor e della loro comunicazione."],
        ["Posizionamento del marchio", "Definizione di ciò che distingue il marchio e di come deve essere percepito."],
        ["Piano di marketing", "Obiettivi commerciali, leve e attività per raggiungerli.", "/marketing/#attivita"],
        ["Piano di comunicazione", "Messaggi, canali, tempi e budget delle attività."],
        ["Definizione del target", "Chi sono le persone da raggiungere e come parlare a ciascun gruppo."],
        ["Tone of voice", "Il registro con cui il marchio si esprime su tutti i canali.", "/branding/#attivita"],
      ]),
      gruppo("Identità del marchio", [
        ["Naming", "Il nome di un'azienda o di un prodotto, scelto insieme al resto della comunicazione.", "/branding/#attivita"],
        ["Logo e identità visiva", "Marchio, colori, caratteri e stile grafico."],
        ["Brand guideline", "Le regole che tengono coerenti logo, colori e caratteri in tutti i materiali.", "/branding/#attivita"],
        ["Payoff", "La frase che accompagna il marchio e ne sintetizza la promessa.", "/branding/#attivita"],
        ["Packaging", "Progettazione grafica delle confezioni.", "/branding/#attivita"],
      ]),
      gruppo("Campagne pubblicitarie", [
        ["Concept creativo", "L'idea centrale che tiene insieme messaggi e materiali.", "/creativita/#attivita"],
        ["Campagne stampa", "Pagine pubblicitarie su giornali e riviste, generaliste o specializzate.", "/creativita/#attivita"],
        ["Spot tv e radio", "Ideazione e realizzazione di comunicati video e audio."],
        ["Affissioni", "Manifesti e impianti pubblicitari esterni (out of home).", "/media/#attivita"],
        ["Campagne digitali e social", "Annunci su motori di ricerca, siti e piattaforme social."],
      ]),
      gruppo("Pianificazione media", [
        ["Piano mezzi", "Quali canali usare e come dividere l'investimento tra loro.", "/media/#attivita"],
        ["Acquisto degli spazi", "Negoziazione e prenotazione con editori e concessionarie.", "/media/#attivita"],
        ["Monitoraggio e ottimizzazione", "Controllo delle uscite e correzione della campagna in corso."],
      ]),
      gruppo("Digital", [
        ["Sito web", "Progettazione, contenuti e sviluppo del sito aziendale."],
        ["E-commerce", "Realizzazione e gestione del negozio online.", "/web-agency/#attivita"],
        ["SEO", "Ottimizzazione per il posizionamento sui motori di ricerca.", "/seo-sem/#attivita"],
        ["Campagne sui motori di ricerca", "Annunci a pagamento nei risultati di ricerca (SEM)."],
        ["Email marketing", "Newsletter e comunicazioni automatiche a clienti e contatti.", "/web-marketing/#attivita"],
      ]),
      gruppo("Social media", [
        ["Piano editoriale", "Programmazione dei contenuti per ciascuna piattaforma.", "/social-media/#attivita"],
        ["Gestione dei profili", "Pubblicazione, moderazione e risposta agli utenti."],
        ["Influencer marketing", "Collaborazioni con creator seguiti dal pubblico di riferimento."],
      ]),
      gruppo("Contenuti e produzione", [
        ["Copywriting", "Testi coerenti tra campagne, sito, brochure e comunicati, con lo stesso tono su tutti i canali.", "/creativita/#attivita"],
        ["Video", "Spot, video aziendali e contenuti brevi per il web."],
        ["Fotografia", "Servizi fotografici di prodotto, aziendali e di campagna."],
        ["Brochure e cataloghi", "Materiali istituzionali e commerciali, stampati o digitali."],
        ["Materiali per il punto vendita", "Vetrofanie, totem ed elementi d'arredo per il negozio.", "/creativita/#attivita"],
      ]),
      gruppo("PR ed eventi", [
        ["Ufficio stampa", "Comunicati e rapporti con giornalisti e testate."],
        ["Eventi", "Ideazione e organizzazione di eventi aziendali e di lancio."],
        ["Fiere", "Progettazione dello stand e comunicazione della partecipazione."],
        ["Sponsorizzazioni", "Selezione e gestione delle iniziative da sostenere."],
      ]),
      gruppo("Misurazione", [
        ["Report periodici", "Un quadro unico, di solito mensile o trimestrale, di tutte le attività: campagne, social, ufficio stampa, eventi."],
        ["Analisi dei risultati", "Cosa ha funzionato tra canali e messaggi, e come spostare budget e sforzi nel periodo successivo."],
      ]),
    ],
  },
};

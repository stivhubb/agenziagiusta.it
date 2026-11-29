import type { Pagina, Seo } from "./tipi";
import { percorsi } from "./sito";

// Testi della guida alla scelta dell'agenzia.

export const guida: Pagina & { seo: Seo } = {
  titolo: { testo: "Come scegliere un'agenzia:", evidenza: "cosa chiedere e come confrontare le proposte." },
  seo: {
    title: "Come scegliere un'agenzia e confrontare le proposte",
    description:
      "Cosa chiarire prima di cercare un'agenzia, cosa chiederle e come confrontare le proposte. Con il brief guidato da compilare online.",
  },
  intro: [
    "Scegliere un'agenzia è più semplice se sai già cosa chiedere. Il brief serve a questo: mette per iscritto cosa ti serve, con quale budget e in quali tempi, così ogni agenzia risponde alla stessa domanda.",
    "Molte collaborazioni tra aziende e agenzie partono male per un motivo semplice: la richiesta iniziale è vaga. L'azienda chiede \"un preventivo per la comunicazione\", ogni agenzia interpreta a modo suo e le proposte che arrivano non si possono confrontare, perché rispondono a domande diverse. Si finisce per scegliere in base al prezzo o alla simpatia, e i problemi emergono dopo qualche mese.",
    "Un buon brief evita tutto questo. Non serve che sia lungo né scritto in gergo tecnico: deve dire chi sei, cosa vuoi ottenere, quanto puoi investire e in che tempi. Con queste informazioni un'agenzia capisce subito se il progetto fa per lei, e tu ricevi proposte costruite sulle tue esigenze invece che su un modello standard.",
    "Questa guida segue l'ordine in cui conviene muoversi: prima chiarire cosa ti serve, poi scrivere il brief, poi valutare le proposte. In fondo trovi gli errori più frequenti, che sono quasi sempre gli stessi.",
  ],
  sezioni: [
    {
      titolo: "Prima di cercare: chiarisci cosa ti serve",
      blocchi: [
        "Parti dall'obiettivo, non dal servizio. \"Voglio più richieste di preventivo\" è un obiettivo; \"voglio una campagna social\" è già una soluzione, e forse non la migliore. Un'agenzia seria ti aiuta a scegliere la strada, ma ha bisogno di sapere dove vuoi arrivare.",
        // Dati della rilevazione di ottobre 2026 (929 agenzie in dieci città; servizi contati senza
        // la voce generica "comunicazione"). Prima era ripetuto in tutte le pagine di tipologia.
        "I nomi con cui si presentano le agenzie, come agenzia di comunicazione, web agency, digital agency o agenzia di marketing, raramente corrispondono a un solo servizio. Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate in dieci città, ciascuna offre in media circa sei servizi diversi, e meno del 5% delle agenzie analizzate si dedica a un'unica attività. Tra le agenzie analizzate che realizzano siti, circa l'85% segue anche campagne online e circa l'85% gestisce i social; quasi tutte le agenzie SEO realizzano anche siti. Per questo conviene scegliere un'agenzia guardando i servizi effettivamente offerti e i lavori già realizzati, più che il nome con cui si presenta.",
      ],
    },
    {
      titolo: "Metti la richiesta in un brief",
      blocchi: [
        "Prima di contattare le agenzie, scrivi un brief: chi sei, cosa vuoi ottenere, a chi ti rivolgi, cosa chiedi e con quale budget. Ogni agenzia risponderà alla stessa richiesta, e le proposte si potranno confrontare.",
        { link: { testo: "Cos'è un brief e come farlo", href: percorsi.guidaBrief } },
      ],
    },
    {
      titolo: "Come confrontare le proposte",
      blocchi: [
        "Se tutte le agenzie partono dallo stesso brief, puoi confrontarle sugli stessi punti: cosa propongono, chi ci lavora, cosa è incluso nel prezzo e come misurano i risultati. Diffida delle proposte che promettono numeri senza spiegare come ci arrivano.",
      ],
    },
    {
      titolo: "Gli errori più comuni",
      blocchi: [
        "Non dichiarare il budget, chiedere preventivi a troppe agenzie insieme e scegliere solo in base al prezzo. In tutti e tre i casi ricevi proposte difficili da confrontare e rischi di ripartire da capo dopo pochi mesi.",
      ],
    },
  ],
};

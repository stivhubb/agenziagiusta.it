import type { Testi } from "../tipi";
import { gruppo } from "./gruppo";

export const videoFoto: Testi = {
  intro: [
    "Una società di produzione video e foto, o casa di produzione, realizza i contenuti audiovisivi e fotografici di un'azienda: spot pubblicitari, video istituzionali, contenuti per il web e i social media, servizi fotografici di prodotto e di campagna. Per gli spot pubblicitari e gli shooting fotografici ci si rivolge di solito a una società di produzione; per le sole fotografie ci sono anche studi e agenzie fotografiche.",
    "Segue l'intero processo, dall'ideazione alla consegna dei file definitivi, oppure interviene sulla sola realizzazione, a partire da un progetto creativo già definito dall'azienda o dalla sua agenzia.",
  ],
  sezioni: [
    {
      titolo: "Cosa fa una società di produzione video e foto",
      blocchi: [
        "Il lavoro si svolge in tre fasi. La pre-produzione comprende tutto ciò che precede le riprese: sviluppo del soggetto e della sceneggiatura, storyboard, scelta del regista o del fotografo, selezione degli interpreti (casting) e dei luoghi (location scouting), piano di lavorazione e preventivo.",
        "La produzione è la fase delle riprese o degli scatti, in studio o in esterni, con una troupe dimensionata sul progetto: regia, direzione della fotografia, operatori, fonici, scenografia, trucco e costumi. La post-produzione trasforma il materiale girato nel prodotto finito: montaggio, correzione del colore (color grading), grafica animata, effetti visivi, sonorizzazione e, per le fotografie, selezione e ritocco.",
        "Il progetto parte da un brief che indica obiettivo, pubblico, canali di diffusione e budget: la destinazione del contenuto determina durata, formato e modalità di ripresa. La società di produzione presenta un trattamento, il documento che descrive l'impostazione creativa e tecnica, e un preventivo. Dopo l'approvazione procede alla realizzazione, sottopone al cliente le versioni di lavorazione e consegna i file definitivi nei formati richiesti, con le licenze d'uso di musiche, immagini e interpreti.",
        "Le figure coinvolte sono il producer, responsabile dell'organizzazione e del budget; il regista o il fotografo; il direttore della fotografia; il montatore; il motion designer, che realizza le animazioni; il sound designer.",
      ],
    },
  ],
  mercato: {
    testo: [
      "Secondo il 7° Rapporto di APA, l'associazione dei produttori audiovisivi, nel 2024 il settore audiovisivo italiano ha raggiunto un valore di 16,3 miliardi di euro (+9%) e coinvolge oltre 124.000 professionisti. Il dato riguarda l'intero settore, dalla televisione al cinema alle piattaforme: la produzione per le aziende ne è una parte.",
      "La domanda di video da parte delle aziende è sostenuta dalla pubblicità online: secondo l'Osservatorio Internet Media del Politecnico di Milano, nel 2026 gli investimenti in video online raggiungono 2,9 miliardi di euro (+16%), il 41% della pubblicità su Internet.",
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate su Google con le ricerche più comuni in dieci città (ottobre 2026), circa il 50% delle agenzie analizzate produce video o foto, e circa il 90% di queste offre anche siti, grafica e social media: il video è spesso parte di un servizio più ampio. Le società di produzione specializzate si cercano con altre parole e compaiono poco in quei risultati. Nei lavori mostrati sui siti, circa il 45% ha come committenti soprattutto aziende piccole e medie.",
      "Secondo l'Istat, Roma ha 1.524 delle 6.241 sedi italiane di imprese di produzione cinematografica e video (codice ATECO 59.11), circa il 24%, e quasi metà degli addetti, per il peso di cinema e televisione.",
    ],
    fonti: [
      { nome: "APA, 7° Rapporto sulla produzione audiovisiva nazionale, ottobre 2025", url: "https://www.apaonline.it/news/apa-presenta-il-7-rapporto-sulla-produzione-audiovisiva-nazionale/" },
      { nome: "Osservatorio Internet Media del Politecnico di Milano, giugno 2026", url: "https://www.osservatori.net/comunicato/internet-media/internet-advertising-italia-in-crescita/" },
      { nome: "Istat, Registro statistico delle unità locali delle imprese (ASIA), dati 2024", url: "https://esploradati.istat.it/databrowser/" },
    ],
  },
  costi: {
    testo: [
      "La produzione di video e fotografie è remunerata a progetto, e il costo dipende soprattutto dal tipo di video e da come viene realizzato. Un video aziendale, per presentare l'azienda, i prodotti o un evento, costa in genere tra 1.000 e 4.000 euro; uno spot per il web e i social, breve e pensato per le campagne online, tra 2.000 e 10.000 euro. Dentro queste fasce il prezzo cambia con la complessità: quante riprese originali servono, quanto si usano clip da archivi di immagini (stock) e quante parti si generano con l'intelligenza artificiale. Le possibilità si sono ampliate molto: immagini, brevi clip e animazioni oggi si possono descrivere a parole e produrre con strumenti di intelligenza artificiale generativa o direttamente in codice, in tempi più brevi rispetto alla produzione tradizionale.",
      "Uno spot televisivo parte in genere da 25.000-30.000 euro. Il costo sale con le giornate di produzione, perché ogni giornata impegna regista, troupe e attrezzature; con la complessità delle scene; con gli attori, che hanno compensi e diritti d'immagine; con le location, tra affitti e permessi; e con la post-produzione. Anche qui l'intelligenza artificiale generativa cambia i conti: sfondi, effetti o intere scene possono essere generati invece che girati, con meno giornate e meno location. La qualità richiesta in televisione e il controllo sui diritti lasciano però centrale la produzione tradizionale.",
      "I primi due tipi sono spesso realizzati anche dalle agenzie di comunicazione e dalle web agency, che hanno al loro interno operatori, montatori e motion designer. Per uno spot televisivo l'agenzia mantiene l'ideazione e la strategia e sceglie il regista insieme al cliente, ma affida la realizzazione a una casa di produzione, che prepara il preventivo con il regista e segue riprese e post-produzione.",
      "I servizi fotografici sono quotati di norma a giornata o a numero di immagini consegnate. In ogni caso il preventivo dovrebbe indicare che cosa è compreso: riprese, montaggio, musiche, revisioni e diritti d'uso.",
    ],
    nota: "Fasce per i video elaborate da AgenziaGiusta.it, ottobre 2026: sono solo indicative e possono variare a seconda delle specifiche del servizio richiesto e della società di produzione coinvolta.",
  },
  preventivo: [
    { termine: "Riprese.", testo: "Quante giornate di ripresa e quali persone della troupe sono comprese." },
    { termine: "Post-produzione.", testo: "Montaggio, musica, grafica, voce e numero di revisioni." },
    { termine: "Formati.", testo: "Versioni consegnate per sito, social in verticale e televisione." },
    { termine: "Diritti.", testo: "Musiche, attori, location e durata d'uso delle immagini." },
    { termine: "Materiale grezzo.", testo: "Se le riprese non montate vengono consegnate." },
  ],
  domande: [
    {
      domanda: "Che cosa incide di più sul costo di un video?",
      risposta: "Il numero di giornate di ripresa e la dimensione della troupe, la presenza di attori o speaker, le location, e la complessità della post-produzione: montaggio, grafica animata, correzione del colore, musiche. Un soggetto definito con precisione prima delle riprese riduce tempi e costi.",
    },
    {
      domanda: "Di chi sono i diritti su video e fotografie?",
      risposta: "Sono stabiliti dal contratto. Di norma l'azienda riceve una licenza d'uso per determinati mezzi, territori e periodi; per usi ulteriori può essere richiesto un compenso aggiuntivo. Musiche e interpreti hanno diritti propri, regolati da licenze e liberatorie. La consegna del girato originale non è sempre compresa e va concordata.",
    },
    {
      domanda: "Che cosa deve contenere il brief per un video?",
      risposta: "L'obiettivo del video e il pubblico a cui è destinato, il messaggio principale, i canali di diffusione con i relativi formati e durate, eventuali esempi di riferimento, il budget e la data di consegna. Sapere fin dall'inizio su quali canali uscirà il video permette di girare una sola volta i materiali per tutti i formati.",
    },
    {
      domanda: "Come scegliere una società di produzione video?",
      risposta: "Il criterio principale è lo showreel, cioè la raccolta dei lavori: conviene cercare video o shooting fotografici simili a quelli che servono, per formato e settore. Poi chiedere un preventivo con giornate di ripresa, troupe, post-produzione e diritti d'uso. AgenziaGiusta.it pubblica, città per città, l'elenco delle società di produzione video e foto con sede in zona.",
    },
  ],
  attivita: {
    titolo: "Attività e lavorazioni di una società di produzione",
    gruppi: [
      gruppo("Pre-produzione", [
        ["Soggetto e sceneggiatura", "L'idea e il testo del video."],
        ["Storyboard", "La sequenza disegnata delle inquadrature."],
        ["Casting", "Selezione di attori, modelli e speaker."],
        ["Location scouting", "Ricerca e scelta dei luoghi delle riprese."],
        ["Piano di lavorazione", "Organizzazione di giornate, troupe e attrezzature."],
        ["Permessi e liberatorie", "Autorizzazioni per luoghi, persone e marchi ripresi."],
      ]),
      gruppo("Produzione video", [
        ["Spot pubblicitari", "Film per televisione, cinema e web."],
        ["Video istituzionali", "Presentazione dell'azienda, della sua storia e delle sue attività."],
        ["Video di prodotto", "Dimostrazioni, tutorial e presentazioni."],
        ["Contenuti per i social media", "Video brevi nei formati delle piattaforme."],
        ["Interviste e testimonianze", "Racconti di clienti, dipendenti e vertici aziendali."],
        ["Riprese di eventi", "Documentazione e dirette streaming."],
        ["Riprese aeree", "Immagini realizzate con drone."],
      ]),
      gruppo("Fotografia", [
        ["Still life e prodotto", "Fotografie per cataloghi ed e-commerce."],
        ["Fotografia di campagna", "Immagini per pubblicità e comunicazione."],
        ["Ritratti aziendali", "Fotografie di persone e gruppi di lavoro."],
        ["Reportage", "Documentazione di sedi, impianti e processi produttivi."],
        ["Fotografia di eventi", "Documentazione di convegni, fiere e inaugurazioni."],
      ]),
      gruppo("Post-produzione", [
        ["Montaggio", "Selezione e composizione delle riprese."],
        ["Color grading", "Correzione e uniformazione del colore."],
        ["Motion graphics", "Grafica animata, titoli e infografiche."],
        ["Animazione 2D e 3D", "Video realizzati interamente in animazione."],
        ["Effetti visivi", "Interventi digitali sulle immagini."],
        ["Sound design e musiche", "Sonorizzazione, voce fuori campo e colonna sonora."],
        ["Fotoritocco", "Selezione e lavorazione delle fotografie."],
      ]),
      gruppo("Consegna", [
        ["Adattamenti", "Versioni per formati, durate e piattaforme diverse."],
        ["Sottotitoli e versioni in lingua", "Sottotitolazione e doppiaggio."],
        ["Licenze d'uso", "Gestione dei diritti di musiche, immagini e interpreti."],
      ]),
    ],
  },
};

import type { Testi } from "../tipi";
import { gruppo } from "./gruppo";

export const media: Testi = {
  intro: [
    "Un'agenzia media, detta anche centro media o media agency, è la struttura specializzata nella pianificazione e nell'acquisto degli spazi pubblicitari: stabilisce su quali mezzi, in quali periodi e con quale investimento una campagna deve uscire per raggiungere il pubblico previsto. Le agenzie media più grandi si presentano come centri media; quelle che lavorano solo online come media agency digitali.",
    "Non realizza i contenuti della campagna, che restano di competenza dell'agenzia creativa o dell'azienda: interviene sulla loro diffusione, con l'obiettivo di ottenere la massima efficacia dal budget disponibile.",
  ],
  sezioni: [
    {
      titolo: "Cosa fa un'agenzia media",
      blocchi: [
        "Il lavoro si divide in due aree. La prima è il media planning, la pianificazione: l'agenzia analizza il target, le sue abitudini di fruizione dei mezzi e gli investimenti dei concorrenti, e definisce il media mix, cioè la combinazione di mezzi più adatta agli obiettivi, tra televisione, radio, stampa, affissioni, cinema e canali digitali. Il risultato è il piano mezzi, che indica per ciascun mezzo formati, date, frequenza delle uscite e costi.",
        "La seconda area è il media buying, l'acquisto. L'agenzia negozia gli spazi con editori e concessionarie, le società che vendono la pubblicità per conto dei mezzi, e li prenota. Per i canali digitali l'acquisto avviene in larga parte attraverso piattaforme automatizzate (programmatic advertising) e direttamente sulle piattaforme pubblicitarie dei motori di ricerca e dei social media.",
        "Un progetto parte dal brief, in cui l'azienda indica obiettivi, target, periodo e budget. L'agenzia elabora la strategia media e il piano, lo sottopone all'approvazione del cliente e procede all'acquisto. Durante la campagna verifica che le uscite avvengano come previsto e interviene sulla pianificazione digitale per migliorarne il rendimento. Al termine consegna un report con i risultati rispetto agli indicatori concordati, come copertura (la quota di pubblico raggiunta), frequenza e costo per contatto.",
        "Le figure coinvolte sono il media strategist, che imposta la strategia; il media planner, che costruisce il piano; il media buyer, che negozia e acquista gli spazi; gli specialisti delle piattaforme digitali; l'analista, che elabora i dati di campagna.",
      ],
    },
  ],
  mercato: {
    testo: [
      "Nel 2025, rileva l'Osservatorio Internet Media del Politecnico di Milano, gli investimenti pubblicitari in Italia hanno raggiunto 11,8 miliardi di euro (+5%) e nel 2026 sono previsti a 12,7 miliardi, circa 900 milioni in più. UPA, l'associazione delle aziende che investono in pubblicità, è più prudente e prevede per il 2026 una crescita dell'1,2%.",
      "Nelle stime di UNA, che per questo dato non considerano le piccole imprese, nel 2026 la televisione tra lineare e advanced TV raccoglie il 46,3% della spesa, il digitale il 36,1%, la pubblicità esterna il 7,5% e la radio il 5%. Il confine tra i mezzi si assottiglia: la pubblicità sulle TV connesse vale circa 832 milioni (+19%), il 18% del video visto sul televisore, e quasi metà delle aziende gestisce ormai il budget video in modo unico tra televisione e online.",
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/) sulle circa 930 agenzie trovate su Google con le ricerche più comuni in dieci città (ottobre 2026), circa il 15% delle agenzie analizzate offre anche pianificazione e acquisto media. Il dato riguarda agenzie che offrono più servizi: i centri media specializzati si cercano con altre parole e compaiono poco in quei risultati. Tra quelle che mostrano i clienti, circa il 30% lavora soprattutto con grandi marchi, una delle quote più alte tra i servizi.",
      "Il settore è concentrato a Milano: secondo l'Istat la provincia ha 427 delle 2.147 sedi italiane di concessionarie e centri media (codice ATECO 73.12), circa il 20%, e circa il 40% degli addetti.",
    ],
    fonti: [
      { nome: "Osservatorio Internet Media del Politecnico di Milano, luglio 2026", url: "https://www.osservatori.net/blog/internet-media-advertising/15-statistiche-sul-digital-advertising-in-italia-nel-2026-tutto-quello-che-devi-sapere/" },
      { nome: "UNA, Media Hub: stime sul mercato della comunicazione, giugno 2026", url: "https://www.primaonline.it/wp-content/uploads/2026/06/Una-chart.pdf" },
      { nome: "UPA, luglio 2026", url: "https://www.upa.it/static/upload/com/0000/comunicato-stampa-upa26.pdf" },
      { nome: "Istat, Registro statistico delle unità locali delle imprese (ASIA), dati 2024", url: "https://esploradati.istat.it/databrowser/" },
    ],
  },
  costi: {
    testo: [
      "Un centro media guadagna in due modi, che di solito si combinano. Il primo è un compenso per il lavoro: un importo all'avvio per impostare strategia e piano, poi una cifra concordata ogni mese. Il secondo è una commissione in percentuale sugli spazi acquistati: più cresce l'investimento sui mezzi, più questa voce pesa, ed è la prima da negoziare quando il budget è consistente.",
      "Per seguire le campagne digitali di una PMI il compenso mensile va in genere da 500 a 2.500 euro; commissione e acquisto degli spazi restano fuori da questa cifra. L'importo dipende da quanti mezzi entrano nel piano, da quanto è articolata la pianificazione e dalla dimensione dell'investimento. Per televisione, radio, stampa e affissioni il compenso si concorda piano per piano.",
    ],
    nota: "Fasce elaborate da AgenziaGiusta.it, ottobre 2026: sono solo indicative e possono variare a seconda delle specifiche del servizio richiesto e dell'agenzia coinvolta.",
  },
  preventivo: [
    { termine: "Come è pagato il centro media.", testo: "Percentuale sugli acquisti o compenso fisso, e su quali voci si applica." },
    { termine: "Sconti dei mezzi.", testo: "Se sconti e bonus ottenuti dagli editori vanno al cliente." },
    { termine: "Obiettivi della pianificazione.", testo: "Copertura e frequenza dichiarate prima, non solo il numero di uscite." },
    { termine: "Verifica.", testo: "Report di messa in onda e, per il digitale, strumenti di verifica di terzi su visibilità degli annunci e traffico fraudolento." },
    { termine: "Dati e account.", testo: "A chi restano gli account pubblicitari e i dati delle campagne." },
  ],
  domande: [
    {
      domanda: "Che differenza c'è tra agenzia media e agenzia creativa?",
      risposta: "L'agenzia creativa idea e realizza il messaggio; l'agenzia media decide dove, quando e con quale investimento diffonderlo, e acquista gli spazi. Le due attività possono essere svolte da strutture diverse o da reparti della stessa agenzia.",
    },
    {
      domanda: "Il budget pubblicitario viene pagato all'agenzia?",
      risposta: "Dipende dal contratto. L'agenzia può acquistare gli spazi per conto del cliente e rifatturarli, oppure il cliente paga direttamente editori e piattaforme e riconosce all'agenzia il solo compenso. In entrambi i casi il piano mezzi dovrebbe indicare separatamente la spesa sui mezzi e il compenso dell'agenzia.",
    },
    {
      domanda: "Come si valuta l'efficacia di una pianificazione?",
      risposta: "Con indicatori definiti prima della campagna. Sui mezzi tradizionali si misurano la copertura, cioè la quota del pubblico raggiunta, la frequenza media di esposizione e il costo per contatto. Sui canali digitali si aggiungono impression visibili, clic e conversioni. A campagna conclusa l'agenzia confronta quanto pianificato con quanto erogato (post-valutazione).",
    },
    {
      domanda: "Come scegliere un'agenzia media?",
      risposta: "Conviene chiedere su quali mezzi l'agenzia ha esperienza, con quali dati pianifica, se acquista gli spazi direttamente e come è calcolato il compenso. Per budget contenuti e solo digitali può bastare una media agency specializzata nelle campagne online; per campagne su televisione, radio e affissioni serve un centro media. AgenziaGiusta.it pubblica, città per città, l'elenco delle agenzie media con sede in zona.",
    },
  ],
  attivita: {
    titolo: "Attività e lavorazioni di un'agenzia media",
    gruppi: [
      gruppo("Strategia e analisi", [
        ["Analisi del target e dei consumi media", "Quali mezzi utilizza il pubblico di riferimento, e in quali momenti."],
        ["Analisi degli investimenti dei concorrenti", "Dove e quanto investono in pubblicità le altre aziende del settore."],
        ["Strategia media", "Obiettivi della campagna in termini di copertura, frequenza e periodo."],
        ["Media mix", "Ripartizione del budget tra i diversi mezzi."],
      ]),
      gruppo("Pianificazione", [
        ["Piano mezzi", "Calendario delle uscite con formati, frequenze e costi."],
        ["Stima dei risultati", "Previsione di copertura, frequenza e contatti prima dell'uscita."],
        ["Pianificazione locale", "Campagne concentrate su aree geografiche definite."],
      ]),
      gruppo("Acquisto sui mezzi tradizionali", [
        ["Televisione", "Spot sulle reti nazionali, locali e sulla tv connessa."],
        ["Radio", "Comunicati su emittenti nazionali e locali."],
        ["Stampa", "Spazi su quotidiani, periodici e riviste di settore."],
        ["Affissioni e out of home", "Manifesti, impianti digitali, pubblicità su mezzi di trasporto e nelle stazioni."],
        ["Cinema", "Spot proiettati nelle sale."],
        ["Negoziazione", "Trattativa su prezzi e posizioni con editori e concessionarie."],
      ]),
      gruppo("Acquisto digitale", [
        ["Search advertising", "Annunci a pagamento sui motori di ricerca.", "/web-marketing/#attivita"],
        ["Social advertising", "Campagne sulle piattaforme social.", "/web-marketing/#attivita"],
        ["Display e video online", "Banner e video su siti e piattaforme di streaming."],
        ["Programmatic advertising", "Acquisto automatizzato degli spazi in base ai dati sul pubblico."],
        ["Digital audio", "Annunci su podcast e piattaforme di streaming musicale."],
        ["Retail media", "Spazi pubblicitari sui siti e nelle app dei rivenditori."],
      ]),
      gruppo("Controllo e misurazione", [
        ["Monitoraggio delle uscite", "Verifica che gli spazi acquistati escano come previsto."],
        ["Ottimizzazione", "Correzione della pianificazione durante la campagna."],
        ["Tracciamento", "Pixel, tag e parametri che collegano ogni uscita digitale ai risultati, per confrontare i mezzi tra loro.", "/web-marketing/#attivita"],
        ["Reportistica", "Risultati per mezzo rispetto ai KPI concordati."],
        ["Analisi post-campagna", "Valutazione complessiva e indicazioni per le pianificazioni successive."],
      ]),
    ],
  },
};

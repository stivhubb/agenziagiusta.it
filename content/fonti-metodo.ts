import { guidaAi } from "./guida-ai";
import { fonteTerritorio } from "./territorio";
import type { Fonte, Sezione } from "./tipi";
import { verticali } from "./verticali";

// Pagina "Fonti e metodo": tutte le fonti e il metodo dei dati del sito.
// Le pagine servizio, città e servizio + città rimandano qui con il link «l'analisi di AgenziaGiusta.it».

// Fonti di enti e associazioni citate nelle pagine dei servizi e nella guida sull'AI, senza doppioni.
function fontiDiSettore(): Fonte[] {
  const tutte: Fonte[] = [];
  for (const v of verticali) tutte.push(...(v.pagina?.mercato?.fonti ?? []));
  for (const s of guidaAi.sezioni ?? []) {
    for (const b of s.blocchi) if (typeof b === "object" && "fonti" in b) tutte.push(...b.fonti);
  }
  const viste = new Set<string>([fonteTerritorio.url]);
  return tutte.filter((f) => (viste.has(f.url) ? false : (viste.add(f.url), true)));
}

export const fontiMetodo = {
  seo: {
    title: "Fonti e metodo dei dati | AgenziaGiusta.it",
    description:
      "Come AgenziaGiusta.it ha analizzato circa 930 agenzie in dieci città, come legge i dati Istat, i volumi di ricerca e i bandi, e quali fonti cita.",
  },
  titolo: "Fonti e metodo",
  intro: [
    "Le pagine di AgenziaGiusta.it usano quattro tipi di fonti: un'analisi propria dei siti di circa 930 agenzie, i dati Istat sulle imprese, i volumi di ricerca su Google e le pubblicazioni di enti e associazioni. Qui spieghiamo come sono stati raccolti i dati, come sono calcolati i numeri e come vanno letti.",
    "Quando una pagina scrive «circa il 45% delle agenzie analizzate», il dato viene da questa analisi e vale per le agenzie che abbiamo esaminato, non per tutte le agenzie della città.",
  ],
  sezioni: [
    {
      titolo: "L'analisi delle agenzie: quali agenzie",
      blocchi: [
        "Nell'ottobre 2026 AgenziaGiusta.it ha esaminato le prime dieci pagine dei risultati di Google per quattro ricerche in ognuna di dieci città (Milano, Torino, Bologna, Padova, Verona, Roma, Firenze, Napoli, Bari e Palermo): «agenzia di comunicazione», «agenzia pubblicitaria», «agenzia marketing» e «web agency» seguite dal nome della città. Tra i siti trovati sono state tenute le agenzie con sede nel comune o in provincia, 929 in tutto, da 66 a Palermo a 133 a Milano.",
        "Le quattro ricerche trovano soprattutto agenzie che offrono più servizi. Le agenzie specializzate, come centri media, agenzie di PR, società di produzione video o agenzie SEO, si cercano con altre parole e sono meno rappresentate: per questi servizi i dati descrivono le agenzie che li offrono insieme ad altri.",
        "I risultati di Google cambiano nel tempo e da un utente all'altro: i dati descrivono le agenzie visibili su Google in quel momento.",
      ],
    },
    {
      titolo: "Quanta parte del mercato copre l'analisi",
      blocchi: [
        "Per ogni provincia confrontiamo le agenzie analizzate con le imprese registrate all'Istat come agenzie pubblicitarie (codice ATECO 73.11). La copertura va da meno del 5% a Milano e Roma, dove le agenzie registrate sono migliaia, a circa il 15% a Verona. Il confronto è indicativo: molte agenzie di comunicazione sono registrate con altri codici, per esempio come studi di grafica o di pubbliche relazioni.",
        "Dove la copertura è bassa l'analisi vede soprattutto le agenzie più strutturate e visibili; dove è alta descrive meglio l'insieme del mercato. Le pagine delle città ne tengono conto quando spiegano i propri dati.",
      ],
    },
    {
      titolo: "L'analisi delle agenzie: cosa abbiamo letto nei siti",
      blocchi: [
        "Per ogni agenzia sono stati letti i testi del sito e registrati quattro elementi.",
        {
          elenco: [
            {
              termine: "Servizi.",
              testo:
                "Ogni agenzia è classificata su dodici servizi: comunicazione, pubblicità, marketing, pianificazione media, siti ed e-commerce, web marketing, grafica e branding, servizi creativi, gestione dei social, ufficio stampa e PR, SEO e SEM, produzione video e foto. Un servizio conta quando il sito lo dichiara tra quelli offerti, anche senza una pagina dedicata. Comunicazione, pubblicità e marketing sono etichette ampie e ricavate soprattutto dalle parole usate sui siti: sono le stime meno precise.",
            },
            {
              termine: "Clienti.",
              testo:
                "Dai clienti, dai casi e dai lavori mostrati sul sito ogni agenzia è assegnata a uno di tre gruppi: soprattutto piccole e medie imprese, clienti di ogni dimensione, soprattutto grandi marchi. Le agenzie che non mostrano clienti non sono classificate e non entrano nelle percentuali sui clienti.",
            },
            {
              termine: "Sede.",
              testo: "Nel comune capoluogo o in un altro comune della provincia.",
            },
            {
              termine: "Anno di fondazione.",
              testo:
                "Quando il sito indica l'anno di fondazione o gli anni di attività. Da qui vengono l'età media e la quota di agenzie nate in ogni decennio. Indicano l'anno soprattutto le agenzie più affermate, quindi quelle nate di recente sono sottorappresentate.",
            },
          ],
        },
        "Da questi elementi vengono i numeri delle pagine: la quota di agenzie che offre un servizio, il tipo di clienti, i servizi offerti più spesso insieme, quanti servizi offre ogni agenzia (al massimo tre, sette o più), la quota con sede in provincia, l'età delle agenzie.",
      ],
    },
    {
      titolo: "Come presentiamo i numeri",
      blocchi: [
        "Le percentuali sono arrotondate al 5% e precedute da «circa»: 47 agenzie su 66 diventano «circa il 70%». Sotto il 5% scriviamo «meno del 5%», sopra il 97,5% «quasi tutte». Ogni percentuale dichiara la sua base: «delle agenzie analizzate» quando riguarda tutte le agenzie della città, «delle agenzie analizzate che offrono…» quando riguarda solo quelle di un servizio.",
        "I dati sui clienti, sui servizi abbinati e sull'età compaiono solo quando si basano su almeno 15 agenzie. Sotto questa soglia la pagina dà il numero di casi e dice che non permette una percentuale.",
        "Nelle pagine delle città e dei servizi nelle città non diamo il numero totale delle agenzie esistenti: diamo quante agenzie abbiamo analizzato e quante offrono il servizio.",
      ],
    },
    {
      titolo: "Le medie delle dieci città",
      blocchi: [
        "Quando i dati delle dieci città vengono messi insieme, ogni città pesa in base a quante volte, ogni mese, su Google si cercano agenzie di quel servizio in quella città. Succede in due casi: nei numeri delle pagine dei singoli servizi, che riguardano le dieci città nel loro insieme, e nella media delle dieci città con cui le pagine delle città confrontano il proprio dato (sopra la media, in linea, sotto la media). Per media, video e social, che hanno poche ricerche, e per i dati generali delle pagine città, il peso è il totale delle ricerche di agenzie della città.",
        "Un esempio. A Napoli circa il 15% delle agenzie analizzate offre relazioni pubbliche. Con una media semplice, in cui Milano e Palermo contano allo stesso modo, la media delle dieci città sarebbe anch'essa di circa il 15% e Napoli risulterebbe in linea. Con la media pesata Milano e Roma, dove si cercano molte più agenzie e dove le relazioni pubbliche sono più diffuse, contano di più: la media sale a circa il 20% e Napoli risulta sotto la media. Il dato di Napoli resta lo stesso; cambia il termine di confronto, che così rispecchia meglio dove si concentra la domanda di agenzie in Italia.",
        "Le classifiche tra città (prima, seconda, ultima) sono calcolate sui valori prima dell'arrotondamento: per questo due città con la stessa percentuale arrotondata possono avere posizioni diverse. Quando lo scarto è di pochi punti, le pagine lo dicono.",
      ],
    },
    {
      titolo: "I dati Istat sulle imprese",
      blocchi: [
        "Il numero di sedi (unità locali) e di addetti per settore viene dal registro statistico delle unità locali delle imprese (ASIA) dell'Istat, dati 2024, per provincia e codice di attività ATECO. Il registro comprende le imprese dell'industria e dei servizi: non comprende l'agricoltura e la pubblica amministrazione.",
        "Per le agenzie sono usati i codici 73.11 agenzie pubblicitarie, 73.12 concessionarie e centri media, 70.21 pubbliche relazioni e comunicazione, 74.10.2 grafica, 59.11 produzione video e 74.20.1 fotografia. Il codice è quello dell'attività principale dichiarata al Registro delle imprese, quindi un'agenzia di comunicazione può comparire, per esempio, come agenzia pubblicitaria o come studio di grafica.",
        { fonti: [fonteTerritorio] },
      ],
    },
    {
      titolo: "Come scegliamo i settori di ogni provincia",
      blocchi: [
        "Nelle pagine delle città i settori raccontati sono quelli grandi e caratteristici della provincia. Il criterio ha due condizioni. Il settore deve essere tra i venti con più addetti in provincia, contati per divisione ATECO (le prime due cifre del codice). E deve pesare sugli addetti della provincia più di quanto pesa sugli addetti italiani. Tra i settori che rispettano entrambe le condizioni mostriamo i tre più grandi.",
        "Un esempio. A Torino la fabbricazione di autoveicoli è tra i venti settori con più addetti e pesa sugli addetti della provincia molto più che in Italia: entra. Le costruzioni sono tra i settori più grandi, ma pesano meno che in Italia: restano fuori, anche se danno lavoro a molte persone.",
        "In fondo alla tabella aggiungiamo il settore più tipico della provincia: quello con il rapporto più alto tra il peso in provincia e il peso in Italia, a qualunque dimensione (divisione a due cifre o classe a quattro cifre), con almeno 30 sedi, perché un settore con poche imprese descriverebbe un'azienda sola. Può essere piccolo: è indicato come tale.",
      ],
    },
    {
      titolo: "I bandi ricorrenti",
      blocchi: [
        "Nelle pagine delle città elenchiamo i bandi per le imprese che finanziano anche spese di comunicazione: siti, e-commerce, campagne, fiere, materiali promozionali. Sono bandi di Camere di commercio, Regioni e altri enti pubblici, trovati sui loro siti e ripetuti in più edizioni. La verifica è del novembre 2026.",
        "Non indichiamo scadenze, importi e percentuali di contributo, che cambiano a ogni edizione: per ogni bando c'è il link alla pagina dell'ente, dove va controllata l'edizione in corso prima di contarci.",
      ],
    },
    {
      titolo: "I volumi di ricerca e il costo per clic",
      blocchi: [
        "Per ogni città seguiamo 17 ricerche di agenzie su Google, una o due per servizio: per esempio «agenzia comunicazione milano», «web agency milano», «agenzia seo milano», «centro media milano», «fotografo aziendale milano». Le ricerche mensili sono la media da ottobre 2025 a settembre 2026, come le stima Google per gli inserzionisti. Le pagine citano sempre la ricerca esatta tra virgolette.",
        "I volumi sono a fasce: le differenze piccole non sono significative. Quando le ricerche sono meno di una decina al mese il dato non viene indicato, e in quel caso non si commentano i mesi di punta. Quando una pagina dice quanto pesa una ricerca, il peso è calcolato sul totale delle 17 ricerche di agenzie della città.",
        "Il costo per clic è la stima di Google di quanto paga in media un inserzionista per un clic su un annuncio mostrato con quella ricerca, nello stesso periodo. Su queste ricerche gli inserzionisti sono quasi sempre agenzie: un costo alto indica che molte agenzie si contendono la ricerca con la pubblicità, uno basso o assente che quasi nessuna compra annunci. Le spiegazioni che diamo di questi valori, città per città, sono ipotesi e sono indicate come tali.",
      ],
    },
    {
      titolo: "Le fasce di costo",
      blocchi: [
        "Le fasce di costo delle pagine dei servizi sono stime indicative elaborate da AgenziaGiusta.it mettendo insieme più fonti. Una fascia è pubblicata solo se la sostengono almeno cinque fonti; il minimo è la mediana dei minimi e il massimo la mediana dei massimi, arrotondati a 100 euro sotto i 2.000 euro e a 500 euro sopra. Dove le fonti non bastano, la pagina spiega come si forma il compenso senza dare cifre.",
      ],
    },
    {
      titolo: "Letture e ipotesi",
      blocchi: [
        "Nelle pagine, le sezioni «La nostra lettura» e «I confronti» mettono in relazione i dati e propongono spiegazioni. Sono interpretazioni di AgenziaGiusta.it e non dati: quando una frase propone una causa, lo dice («è un'ipotesi») e indica su quali dati si basa.",
      ],
    },
    {
      titolo: "I limiti dei dati",
      blocchi: [
        {
          elenco: [
            { termine: "Una parte del mercato.", testo: "L'analisi descrive le agenzie con un sito e visibili su Google per le quattro ricerche, non tutte le agenzie della città." },
            { termine: "Quello che le agenzie dichiarano.", testo: "Servizi e clienti sono quelli presentati sui siti: un'agenzia può offrire servizi che non scrive o mostrare solo i clienti migliori." },
            { termine: "Un momento preciso.", testo: "Rilevazione di ottobre 2026, dati Istat 2024, volumi da ottobre 2025 a settembre 2026, bandi verificati a novembre 2026." },
            { termine: "Numeri piccoli.", testo: "In alcune combinazioni di servizio e città le agenzie sono poche: lì diamo i casi e non le percentuali, e le differenze di pochi punti vanno lette con cautela." },
          ],
        },
      ],
    },
    {
      titolo: "Le fonti citate nel sito",
      blocchi: [
        "Oltre all'analisi di AgenziaGiusta.it e ai dati Istat, le pagine citano solo pubblicazioni di enti, associazioni, istituti di ricerca e testi di legge. Ogni pagina indica le proprie fonti accanto ai dati.",
        { fonti: [fonteTerritorio, ...fontiDiSettore()] },
      ],
    },
  ] satisfies Sezione[],
};

import type { Sezione } from "./tipi";
import { fonteTerritorio } from "./territorio";

// Pagina "Fonti e metodo": tutte le fonti e il metodo dei dati delle pagine servizio + città.
// Le pagine servizio + città hanno solo una riga con il link qui.
export const fontiMetodo = {
  seo: {
    title: "Fonti e metodo dei dati | AgenziaGiusta.it",
    description:
      "Da dove vengono i dati delle pagine sulle agenzie nelle città: rilevazione AgenziaGiusta.it, Istat e volumi di ricerca, con il metodo usato per le stime.",
  },
  titolo: "Fonti e metodo",
  intro: [
    "Le pagine sulle agenzie nelle città usano tre fonti: una rilevazione di AgenziaGiusta.it sui siti delle agenzie, i dati Istat sulle imprese e i volumi di ricerca su Google. Qui spieghiamo come sono stati raccolti e come vanno letti.",
  ],
  sezioni: [
    {
      titolo: "La rilevazione di AgenziaGiusta.it",
      blocchi: [
        "Nell'ottobre 2026 AgenziaGiusta.it ha esaminato le prime dieci pagine dei risultati di Google per quattro ricerche in ognuna delle dieci città: agenzia di comunicazione, agenzia pubblicitaria, agenzia marketing e web agency seguite dal nome della città. Tra i siti trovati sono state considerate le agenzie con sede nella città o in provincia, 929 in tutto.",
        "Le quattro ricerche trovano soprattutto agenzie che offrono più servizi. Le agenzie specializzate, come centri media, agenzie di PR, società di produzione video o agenzie SEO, si cercano con altre parole e sono meno rappresentate: per questi servizi i dati descrivono le agenzie che li offrono insieme ad altri.",
        "Per ogni agenzia sono stati letti i testi del sito: servizi dichiarati, tipo di clienti, sede, anno di fondazione quando indicato. Da qui vengono le stime delle pagine: la quota di agenzie che offre un servizio, il tipo di clienti, i servizi offerti più spesso insieme, l'età delle agenzie.",
        "Le quote sono arrotondate al 5%. I dati sui clienti, sui servizi abbinati e sull'età compaiono solo quando si basano su almeno 15 agenzie. L'età è calcolata solo sulle agenzie che indicano sul sito l'anno di fondazione o gli anni di attività: sono soprattutto le agenzie più affermate, e quelle nate di recente sono sottorappresentate.",
        "Quando i dati delle dieci città vengono messi insieme, ogni città pesa in base a quante volte, ogni mese, su Google si cercano agenzie di quel servizio in quella città. Succede in due casi: nei numeri delle pagine dei singoli servizi, che riguardano le dieci città nel loro insieme, e nella media delle dieci città con cui le pagine delle città confrontano il proprio dato (sopra la media, in linea, sotto la media). Per media, video e social, che hanno poche ricerche, e per i dati generali delle pagine città, il peso è il totale delle ricerche di agenzie della città.",
        "Un esempio. A Napoli circa il 15% delle agenzie analizzate offre relazioni pubbliche. Con una media semplice, in cui Milano e Palermo contano allo stesso modo, la media delle dieci città sarebbe anch'essa di circa il 15% e Napoli risulterebbe in linea. Con la media pesata Milano e Roma, dove si cercano molte più agenzie e dove le relazioni pubbliche sono più diffuse, contano di più: la media sale a circa il 20% e Napoli risulta sotto la media. Il dato di Napoli resta lo stesso; cambia il termine di confronto, che così rispecchia meglio dove si concentra la domanda di agenzie in Italia.",
        "I risultati di Google cambiano nel tempo e da un utente all'altro: i dati descrivono le agenzie visibili su Google in quel momento, non l'intero mercato cittadino.",
      ],
    },
    {
      titolo: "I dati Istat",
      blocchi: [
        "Il numero di sedi e di addetti per settore viene dal registro statistico delle unità locali delle imprese (ASIA) dell'Istat, dati 2024, per provincia e codice di attività ATECO. Per i servizi che hanno un codice proprio sono stati usati: 73.11 agenzie pubblicitarie, 73.12 concessionarie e centri media, 70.21 pubbliche relazioni e comunicazione, 74.10.2 grafica, 59.11 produzione video e 74.20.1 fotografia.",
        "I settori di ogni città sono scelti tra i più grandi per numero di imprese e quelli in cui la provincia ha più addetti rispetto alla media italiana. Sono esclusi i settori pubblici e quelli che non acquistano servizi di agenzia.",
        { fonti: [fonteTerritorio] },
      ],
    },
    {
      titolo: "I volumi di ricerca",
      blocchi: [
        "Le ricerche mensili sono la media da ottobre 2025 a settembre 2026 della ricerca principale di ogni servizio nella città, per esempio agenzia SEO Firenze. I volumi sono a fasce: le differenze piccole non sono significative. Quando le ricerche sono meno di una decina al mese il dato non viene indicato, e in quel caso non si commentano i mesi di punta.",
        "Il costo per clic è la stima di Google di quanto paga in media un inserzionista per un clic su un annuncio mostrato con quella ricerca, nello stesso periodo. Su queste ricerche gli inserzionisti sono quasi sempre agenzie: un costo alto indica che molte agenzie si contendono la ricerca con la pubblicità, uno basso o assente che quasi nessuna compra annunci. Le spiegazioni che diamo di questi valori, città per città, sono ipotesi e sono indicate come tali.",
      ],
    },
    {
      titolo: "Letture e confronti",
      blocchi: [
        "Nelle pagine, le sezioni «La nostra lettura» e «I confronti» mettono in relazione i dati e propongono spiegazioni. Sono interpretazioni di AgenziaGiusta.it, scritte come ipotesi, e non dati.",
      ],
    },
  ] satisfies Sezione[],
};

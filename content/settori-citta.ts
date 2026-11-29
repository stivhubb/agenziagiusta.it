// Testi delle pagine città (/agenzie/[citta]/) che non nascono dal generatore delle statistiche.
// - posizione: spiega la quota di agenzie che lavorano soprattutto con PMI e la posizione tra le dieci città.
//   Due cause: il mercato (addetti per sede delle imprese e delle agenzie, Istat) e la rilevazione
//   (agenzie analizzate rispetto a quelle registrate con il codice Ateco 73.11).
// - settori: tre settori tra i venti con più addetti in provincia che pesano più che in Italia, con dati Istat 2024 (unità locali e addetti,
//   file istat.csv) e il tipo di comunicazione che comprano.
//   addetti, quota = peso sugli addetti della provincia, italia = peso sugli addetti italiani,
//   nazionale = quota degli addetti italiani del settore che lavorano in provincia.
// - tipico: in più, il settore che pesa di più rispetto all'Italia, a qualunque dimensione (codice a 2 o 4 cifre),
//   con almeno 30 sedi per non descrivere una sola impresa, escluso quanto già in tabella.

export type Settore = {
  nome: string;
  ateco: string;
  sedi: number;
  addetti: number;
  quota: number;
  italia: number;
  nazionale: number;
  testo: string;
  tipico?: boolean;
};

// Bandi ricorrenti: solo quelli trovati in più edizioni sui siti degli enti (verifica del 29 novembre 2026),
// descritti per quello che finanziano di comunicazione, senza date né importi che cambiano a ogni edizione.
export type Bando = { ente: string; nome: string; cosa: string; url: string };

export type TestiCitta = { posizione: string[]; settori: Settore[]; camera: string; bandi: Bando[] };

export const testiCitta: Record<string, TestiCitta> = {
  milano: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), circa il 30% delle agenzie analizzate a Milano lavora soprattutto con piccole e medie imprese: è la quota più bassa delle dieci città, dove la media è circa il 50%. Al contrario, circa il 25% lavora soprattutto con grandi marchi, la quota più alta.",
      "Pesano due cause. La prima è il mercato. In provincia di Milano le imprese hanno in media 4,4 addetti per sede, contro 3,65 in Italia, perché qui hanno sede banche, assicurazioni e molti grandi gruppi. Anche le agenzie pubblicitarie sono più grandi: 5,7 addetti in media, più del doppio di Torino (2,4) e di Roma (2,1). La seconda è la rilevazione. Le agenzie pubblicitarie registrate in provincia sono circa 4.400 e AgenziaGiusta.it ne ha analizzate 133: sono le più visibili su Google, di solito anche le più grandi e strutturate, che lavorano più spesso con grandi aziende.",
      "Per capire quale delle due cause pesa di più basta guardare Roma. Anche lì la rilevazione copre una parte piccola del mercato, 117 agenzie su circa 3.100, eppure circa il 55% delle agenzie analizzate lavora soprattutto con PMI. La copertura bassa da sola non basta a spiegare il dato di Milano: conta soprattutto la struttura del mercato milanese.",
    ],
    settori: [
      { nome: "Finanza e assicurazioni", ateco: "64-66", sedi: 14961, addetti: 93109, quota: 0.054, italia: 0.028, nazionale: 0.174, testo: "Banche, assicurazioni e società di gestione del risparmio comprano comunicazione istituzionale e di prodotto in un quadro regolato: ogni messaggio su rendimenti, costi e rischi passa dalla funzione di compliance. Per questo scelgono agenzie abituate a tempi di approvazione lunghi, a campagne su più mezzi e a contenuti pensati sia per i clienti sia per le reti di consulenti." },
      { nome: "Software e servizi digitali", ateco: "62-63", sedi: 13951, addetti: 100435, quota: 0.059, italia: 0.027, nazionale: 0.194, testo: "Le software house e le società di servizi informatici vendono quasi sempre ad altre imprese, con decisioni d'acquisto lente e prese da più persone. La comunicazione che comprano serve a generare contatti qualificati: contenuti tecnici, webinar, campagne su LinkedIn e Google, siti costruiti per raccogliere richieste di demo." },
      { nome: "Design, fotografia e altri servizi professionali", ateco: "74", sedi: 22589, addetti: 33175, quota: 0.019, italia: 0.013, nazionale: 0.137, testo: "Sono in gran parte professionisti e piccoli studi, con 1,5 addetti per sede. Per le agenzie sono insieme clienti e fornitori: comprano siti, portfolio e visibilità sui social, e lavorano in subappalto per le agenzie su progetti di design, fotografia e traduzione." },
      { nome: "Editoria di riviste e periodici", ateco: "58.14", sedi: 399, addetti: 4305, quota: 0.0025, italia: 0.0005, nazionale: 0.491, tipico: true, testo: "Milano concentra circa la metà degli addetti italiani che lavorano alle riviste: pesa più di cinque volte la media. Gli editori sono insieme clienti e concorrenti delle agenzie: comprano comunicazione per abbonamenti, eventi e lancio dei nuovi prodotti digitali, e vendono alle aziende contenuti sponsorizzati ed eventi, un servizio vicino a quello delle agenzie." },
    ],
    camera: "Camera di commercio di Milano Monza Brianza Lodi",
    bandi: [
      { ente: "Camera di commercio di Milano Monza Brianza Lodi", nome: "Bando Connessi", cosa: "Contributi per strategie di marketing digitale rivolte ai mercati esteri, per le PMI che hanno un sito o un negozio online proprio.", url: "https://www.milomb.camcom.it" },
      { ente: "Regione Lombardia", nome: "Contributi per le fiere internazionali in Lombardia", cosa: "Partecipazione delle PMI come espositori alle fiere internazionali che si tengono in Lombardia.", url: "https://www.regione.lombardia.it" },
      { ente: "Regione Lombardia e Unioncamere Lombardia", nome: "Export su Misura", cosa: "Percorsi di accompagnamento sui mercati esteri, con servizi specialistici e incontri con buyer.", url: "https://www.regione.lombardia.it" },
    ],
  },
  torino: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Torino circa il 45% delle agenzie analizzate lavora soprattutto con piccole e medie imprese, poco sotto la media delle dieci città (circa 50%). La città è settima, ma la posizione dice poco: Firenze, Padova, Torino e Bologna, dalla quinta all'ottava, sono separate da circa un punto percentuale. Più significativa è la quota di agenzie che lavorano soprattutto con grandi marchi, circa il 15%: la seconda dopo Milano.",
      "Il mercato spiega questo dato. La provincia concentra circa il 21% degli addetti italiani della fabbricazione di autoveicoli, in poche sedi molto grandi (65 addetti in media), e attorno a questi gruppi lavora una filiera di fornitori. Nel complesso, invece, le imprese torinesi hanno 3,8 addetti per sede, vicino alla media italiana, e anche le agenzie pubblicitarie (2,4 addetti) sono nella media.",
      "La rilevazione copre circa il 9% delle agenzie registrate, 114 su circa 1.300: più che a Milano e a Roma, meno che nelle città medie. Spinge quindi verso le agenzie più strutturate meno che a Milano, ma più che a Bologna o a Verona. Il risultato è un mercato a due livelli: tante agenzie che lavorano con piccole imprese e un gruppo più ristretto legato all'industria.",
    ],
    settori: [
      { nome: "Automotive", ateco: "29", sedi: 525, addetti: 34128, quota: 0.045, italia: 0.008, nazionale: 0.214, testo: "Costruttori e fornitori di componenti vendono in gran parte ad altre imprese. La comunicazione che comprano è fatta di fiere di settore, cataloghi tecnici, siti in più lingue, video di prodotto e comunicazione per attirare tecnici e ingegneri. Avendo spesso i centri decisionali fuori dall'Italia, i grandi marchi automobilistici decidono probabilmente lì le campagne rivolte al pubblico: è un'ipotesi, non un dato." },
      { nome: "Prodotti in metallo", ateco: "25", sedi: 4086, addetti: 33093, quota: 0.043, italia: 0.034, nazionale: 0.052, testo: "Carpenterie, stampaggio e minuterie, con circa 8 addetti per sede: gran parte delle imprese lavora come fornitore dell'automotive. Dovendo cercare clienti anche in altri settori mentre l'auto cambia, è probabile che investano sempre di più in siti che mostrino lavorazioni e certificazioni, cataloghi, fiere della subfornitura e campagne su LinkedIn: è un'ipotesi." },
      { nome: "Software e servizi informatici", ateco: "62-63", sedi: 5603, addetti: 35446, quota: 0.046, italia: 0.027, nazionale: 0.068, testo: "La provincia, dove a Ivrea è nata l'Olivetti, ha una lunga tradizione informatica, cresciuta accanto all'industria: molte software house lavorano per l'automotive, le banche e la pubblica amministrazione. Vendendo ad altre imprese, comprano soprattutto contenuti tecnici, casi di studio, presenza a eventi di settore e comunicazione per attirare sviluppatori, che le imprese si contendono." },
      { nome: "Aerospazio", ateco: "30.30", sedi: 35, addetti: 7565, quota: 0.0099, italia: 0.0023, nazionale: 0.174, tipico: true, testo: "Pochi stabilimenti molto grandi, oltre 200 addetti per sede, con circa il 17% degli addetti italiani del settore. Lavorando per agenzie spaziali, difesa e grandi committenti, comprano soprattutto relazioni istituzionali, ufficio stampa e presenza a fiere ed eventi di settore, più che pubblicità." },
    ],
    camera: "Camera di commercio di Torino",
    bandi: [
      { ente: "Regione Piemonte", nome: "Voucher digitalizzazione PMI", cosa: "Tecnologie, beni e servizi digitali, consulenza specialistica e formazione.", url: "https://www.regione.piemonte.it" },
      { ente: "Regione Piemonte e Unioncamere Piemonte", nome: "Bando fiere per le imprese artigiane", cosa: "Partecipazione delle imprese artigiane piemontesi a fiere in Italia e all'estero.", url: "https://pie.camcom.it" },
    ],
  },
  bologna: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Bologna circa il 45% delle agenzie analizzate lavora soprattutto con piccole e medie imprese, poco sotto la media delle dieci città (circa 50%): è ottava, ma con uno scarto di circa un punto dalla quinta. La differenza vera è altrove: circa il 45% delle agenzie analizzate dichiara clienti di ogni dimensione, una delle quote più alte.",
      "La rilevazione qui pesa poco: AgenziaGiusta.it ha analizzato 85 agenzie su circa 560 registrate, circa il 15%, una copertura tra le più ampie. Conta di più il mercato. Le imprese della provincia hanno in media 4,1 addetti per sede, il valore più alto dopo Milano, e la fabbricazione di macchinari pesa sugli addetti due volte e mezza la media italiana, con stabilimenti da circa 30 addetti.",
      "Le agenzie, però, sono piccole: 2,25 addetti in media. È questo incontro tra agenzie piccole e clienti industriali di dimensione media a spiegare la quota alta di clienti misti: le agenzie bolognesi lavorano sia con il negozio sia con l'azienda manifatturiera da cento dipendenti, ma raramente con i grandi marchi di consumo.",
    ],
    settori: [
      { nome: "Macchinari e packaging", ateco: "28", sedi: 918, addetti: 27396, quota: 0.066, italia: 0.026, nazionale: 0.056, testo: "È il distretto delle macchine automatiche, a partire da quelle per l'imballaggio. Le imprese esportano gran parte della produzione e comprano comunicazione per i mercati esteri: fiere internazionali, cataloghi e siti in più lingue, video delle macchine in funzione, contenuti tecnici per i buyer." },
      { nome: "Software e servizi informatici", ateco: "62-63", sedi: 2773, addetti: 16438, quota: 0.039, italia: 0.027, nazionale: 0.032, testo: "Bologna ha un polo informatico legato all'università e al Tecnopolo, che ospita il supercalcolatore Leonardo e il data center del Centro europeo per le previsioni meteorologiche. Lavorando molto per l'industria della regione, le software house comprano soprattutto casi di studio sui progetti per le imprese manifatturiere, contenuti tecnici, eventi e comunicazione per attirare sviluppatori." },
      { nome: "Logistica", ateco: "52", sedi: 667, addetti: 11381, quota: 0.027, italia: 0.022, nazionale: 0.028, testo: "Bologna è uno snodo tra il Nord e il Centro, con l'Interporto e i magazzini dei grandi operatori. Le imprese di magazzinaggio e dei servizi ai trasporti vendono contratti lunghi ad altre aziende: la comunicazione serve a farsi scegliere dai committenti, con siti, presentazioni aziendali, risultati ambientali documentati e presenza alle fiere del settore." },
      { nome: "Motocicli", ateco: "30.91", sedi: 36, addetti: 2365, quota: 0.0057, italia: 0.0006, nazionale: 0.216, tipico: true, testo: "È il cuore della cosiddetta Motor Valley emiliana: il settore pesa quasi dieci volte la media italiana. È uno dei pochi settori industriali della provincia che parla direttamente al pubblico: comprano comunicazione di marca, video, contenuti per gli appassionati, eventi e sponsorizzazioni sportive." },
    ],
    camera: "Camera di commercio di Bologna",
    bandi: [
      { ente: "Unioncamere Emilia-Romagna e Regione Emilia-Romagna", nome: "Digital Export", cosa: "Promozione digitale per l'estero delle PMI manifatturiere: commercio elettronico in più lingue, SEO e SEM, pubblicità digitale, campagne social, CRM.", url: "https://www.ucer.camcom.it" },
      { ente: "Regione Emilia-Romagna", nome: "Bando per l'internazionalizzazione delle PMI", cosa: "Progetti di internazionalizzazione e di promozione sui mercati esteri, anche per gruppi di imprese.", url: "https://fesr.regione.emilia-romagna.it" },
      { ente: "Camera di commercio di Bologna", nome: "Contributi per le fiere internazionali in Italia", cosa: "Partecipazione delle imprese bolognesi alle fiere internazionali che si tengono in Italia.", url: "https://www.bo.camcom.gov.it" },
    ],
  },
  padova: {
    posizione: [
      "A Padova circa il 45% delle agenzie analizzate lavora soprattutto con piccole e medie imprese, poco sotto la media delle dieci città (circa 50%). La città è sesta, in un gruppo di quattro città separate da circa un punto. Il dato più netto è un altro: solo circa il 5% delle agenzie analizzate lavora soprattutto con grandi marchi, la quota più bassa del Centro-Nord dopo Verona.",
      "La rilevazione non altera molto il quadro: 84 agenzie analizzate su circa 540 registrate, circa il 15%. Il mercato, invece, è fatto di imprese di dimensione media: 3,9 addetti per sede, sopra la media italiana, con lavorazioni dei metalli e della plastica che pesano più che nel resto d'Italia. Le agenzie sono tra le più piccole delle dieci città, 1,7 addetti in media.",
      "Agenzie piccole e clienti manifatturieri medi danno lo stesso risultato visto a Bologna: molte agenzie dichiarano clienti di ogni dimensione (circa il 45%) e pochissime lavorano con grandi marchi. In più, circa il 40% delle agenzie analizzate ha sede in provincia, vicino ai distretti, e non nel comune.",
    ],
    settori: [
      { nome: "Prodotti in metallo", ateco: "25", sedi: 2108, addetti: 19028, quota: 0.052, italia: 0.034, nazionale: 0.03, testo: "Carpenterie, minuterie e lavorazioni conto terzi: molte imprese lavorano per altre aziende e spesso non hanno mai avuto una comunicazione organizzata. Comprano per prima cosa un sito che presenti le lavorazioni, poi cataloghi, presenza a fiere e campagne su LinkedIn, usate sempre più spesso anche per cercare personale." },
      { nome: "Gomma e plastica", ateco: "22", sedi: 327, addetti: 6028, quota: 0.016, italia: 0.01, nazionale: 0.032, testo: "Stampaggio e trasformazione per l'industria, con circa 18 addetti per sede. La comunicazione è simile a quella della meccanica, tecnica e rivolta ad altre imprese, ma con un tema in più: riciclo e materiali riciclati, da raccontare con dati verificabili per non rischiare affermazioni ambientali generiche." },
      { nome: "Commercio all'ingrosso", ateco: "46", sedi: 8920, addetti: 28107, quota: 0.076, italia: 0.059, nazionale: 0.025, testo: "Distributori e grossisti vendono a negozi, artigiani e altre imprese. Comprano comunicazione per farsi trovare e per seguire i clienti: cataloghi online, negozi online riservati alle imprese, newsletter e materiali per gli agenti di vendita." },
      { nome: "Refrigerazione e ventilazione industriale", ateco: "28.25", sedi: 114, addetti: 4812, quota: 0.0131, italia: 0.0021, nazionale: 0.12, tipico: true, testo: "Impianti per la refrigerazione commerciale e industriale e per la ventilazione, con circa 42 addetti per sede: il settore pesa sei volte la media italiana. Vendendo a installatori, catene della distribuzione e industrie, comprano cataloghi tecnici, siti con documentazione scaricabile, fiere internazionali e formazione per i tecnici." },
    ],
    camera: "Camera di commercio di Padova",
    bandi: [
      { ente: "Regione del Veneto", nome: "Bando per l'internazionalizzazione delle PMI", cosa: "Contributi per consulenze, marketing, certificazioni, fiere internazionali e showroom all'estero, per le imprese delle filiere individuate dalla Regione.", url: "https://www.regione.veneto.it" },
      { ente: "Camera di commercio di Padova", nome: "Iniziative per l'internazionalizzazione", cosa: "Progetti per i mercati esteri realizzati con VenicePromex, la società per l'internazionalizzazione delle Camere di commercio venete.", url: "https://www.pd.camcom.it" },
    ],
  },
  verona: {
    posizione: [
      "A Verona circa il 40% delle agenzie analizzate lavora soprattutto con piccole e medie imprese: è nona tra le dieci città, dove la media è circa il 50%. In compenso circa il 55% dichiara clienti di ogni dimensione, la quota più alta, mentre i grandi marchi restano intorno al 5%.",
      "Qui la rilevazione pesa meno che altrove: AgenziaGiusta.it ha analizzato 86 agenzie su circa 510 registrate, circa il 17%, la copertura più ampia delle dieci città. Il dato dipende quindi soprattutto dal mercato. Le imprese della provincia hanno 4,1 addetti per sede, come a Bologna, e logistica e industria alimentare hanno sedi da circa 20 addetti, molto sopra la media.",
      "Sono imprese medie, spesso esportatrici e abituate alle fiere internazionali che si tengono in città. Le agenzie veronesi, piccole (1,9 addetti in media), lavorano con loro e con le piccole imprese insieme: per questo la quota di clienti misti è alta e quella di clienti solo PMI è bassa, senza che le agenzie lavorino con grandi marchi.",
    ],
    settori: [
      { nome: "Logistica", ateco: "52", sedi: 697, addetti: 14622, quota: 0.04, italia: 0.022, nazionale: 0.036, testo: "Verona è un nodo tra l'asse del Brennero e quello est-ovest, con l'interporto Quadrante Europa. Le imprese di magazzinaggio e dei servizi ai trasporti vendono ad altre imprese: comprano siti, comunicazione istituzionale e contenuti su LinkedIn, e con la carenza di autisti e magazzinieri sempre più comunicazione per trovare personale." },
      { nome: "Industria alimentare e delle bevande", ateco: "10-11", sedi: 796, addetti: 16059, quota: 0.044, italia: 0.025, nazionale: 0.034, testo: "Vino, dolciario, lavorazione delle carni. Tra i tre settori è quello che comunica di più al consumatore finale: confezioni, fotografie e video di prodotto, social, fiere come Vinitaly e, per chi vende nella grande distribuzione, anche campagne pubblicitarie." },
      { nome: "Macchinari", ateco: "28", sedi: 584, addetti: 14974, quota: 0.041, italia: 0.026, nazionale: 0.031, testo: "Stabilimenti di dimensione media, circa 26 addetti per sede. Molte imprese lavorano probabilmente per le filiere del territorio, come l'agricoltura e l'industria alimentare, ed è un'ipotesi coerente con fiere come Fieragricola, che si tiene a Verona. Comprano video delle macchine in funzione, cataloghi e manuali tradotti, siti per i rivenditori esteri." },
      { nome: "Parchi di divertimento", ateco: "93.21", sedi: 52, addetti: 1023, quota: 0.0028, italia: 0.0004, nazionale: 0.154, tipico: true, testo: "Sul Lago di Garda si concentra circa il 15% degli addetti italiani dei parchi di divertimento: il settore pesa otto volte la media. È comunicazione rivolta al pubblico e stagionale: campagne pubblicitarie, social, video, promozioni e accordi con il turismo del lago." },
    ],
    camera: "Camera di commercio di Verona",
    bandi: [
      { ente: "Camera di commercio di Verona", nome: "Incentivi per l'internazionalizzazione", cosa: "Partecipazione a fiere internazionali in Italia e all'estero e altre attività per entrare in nuovi mercati.", url: "https://www.vr.camcom.it" },
      { ente: "Regione del Veneto", nome: "Bando per l'internazionalizzazione delle PMI", cosa: "Contributi per consulenze, marketing, certificazioni, fiere internazionali e showroom all'estero, per le imprese delle filiere individuate dalla Regione.", url: "https://www.regione.veneto.it" },
    ],
  },
  roma: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Roma circa il 55% delle agenzie analizzate lavora soprattutto con piccole e medie imprese: è quarta tra le dieci città, sopra la media (circa 50%). Allo stesso tempo circa il 15% lavora soprattutto con grandi marchi, come a Torino e dietro solo a Milano.",
      "Il dato è interessante perché va contro la rilevazione. AgenziaGiusta.it ha analizzato 117 agenzie su circa 3.100 registrate, meno del 4%: come a Milano, si vedono soprattutto le agenzie più visibili e strutturate, che dovrebbero spingere verso i grandi clienti. Eppure la quota di PMI resta sopra la media. Il motivo è il mercato: le imprese romane hanno 3,5 addetti per sede, sotto la media italiana, e le agenzie 2,1.",
      "I grandi clienti ci sono, ma sono concentrati in pochi settori: telecomunicazioni, audiovisivo, grandi aziende con sede direzionale a Roma. Ne nasce un mercato in cui convivono molte agenzie piccole che lavorano con PMI e professionisti e un gruppo di agenzie più grandi legato a questi committenti.",
    ],
    settori: [
      { nome: "Software e servizi informatici", ateco: "62-63", sedi: 12540, addetti: 82774, quota: 0.057, italia: 0.027, nazionale: 0.16, testo: "È il più grande dei tre settori: circa 82.800 addetti, il 16% degli addetti italiani. Molte imprese lavorano per la pubblica amministrazione e per le grandi aziende con sede a Roma, attraverso gare e accordi quadro. Vendendo soprattutto con le gare, è probabile che comprino più comunicazione istituzionale, casi di studio, eventi di settore e comunicazione per il personale che pubblicità: è un'ipotesi." },
      { nome: "Servizi di supporto alle imprese", ateco: "82", sedi: 13859, addetti: 48990, quota: 0.034, italia: 0.017, nazionale: 0.156, testo: "Comprende call center, organizzazione di convegni e fiere e servizi amministrativi per conto terzi. Per le agenzie sono insieme clienti e partner: chi organizza eventi compra grafica, allestimenti, video e comunicazione degli eventi; i call center vendono ad altre aziende e comprano soprattutto siti, materiali commerciali e comunicazione per trovare personale." },
      { nome: "Studi legali e commercialisti", ateco: "69", sedi: 33734, addetti: 48828, quota: 0.033, italia: 0.027, nazionale: 0.094, testo: "È il più numeroso dei tre settori: circa 33.700 sedi, quasi tutte molto piccole. Gli avvocati possono comunicare entro i limiti del codice deontologico forense, che chiede un'informazione corretta e non comparativa. Studi e professionisti comprano soprattutto siti, articoli di approfondimento, profili LinkedIn e schede su Google." },
      { nome: "Cinema e audiovisivo", ateco: "59", sedi: 2643, addetti: 12289, quota: 0.0084, italia: 0.0017, nazionale: 0.376, tipico: true, testo: "Roma concentra più di un terzo degli addetti italiani del settore. Case di produzione e distribuzione comprano il lancio di film e serie: ufficio stampa, contenuti per i social, materiali promozionali. E sono a loro volta fornitori delle agenzie, per la produzione di spot e video." },
    ],
    camera: "Camera di commercio di Roma",
    bandi: [
      { ente: "Regione Lazio", nome: "Voucher digitalizzazione PMI", cosa: "Tecnologie digitali, compresi i sistemi di commercio elettronico e di coinvolgimento dei clienti, con contributi a importo fisso.", url: "https://www.regione.lazio.it" },
      { ente: "Regione Lazio", nome: "Voucher internazionalizzazione PMI", cosa: "Sostegno alle PMI con almeno una sede nel Lazio che vogliono crescere sui mercati esteri.", url: "https://www.regione.lazio.it" },
    ],
  },
  firenze: {
    posizione: [
      "A Firenze circa il 45% delle agenzie analizzate lavora soprattutto con piccole e medie imprese, appena sotto la media delle dieci città (circa 50%): è quinta, la prima di un gruppo di quattro città del Centro-Nord separate da circa un punto. Circa il 10% lavora soprattutto con grandi marchi.",
      "La rilevazione copre circa il 14% delle agenzie registrate, 86 su circa 640, quindi altera poco il quadro. Il mercato ha due facce. Da una parte le agenzie sono molto piccole, 1,6 addetti in media, e la provincia vive di turismo, commercio e studi professionali. Dall'altra c'è il distretto della pelletteria, che pesa sugli addetti otto volte e mezza la media italiana e lavora in gran parte per le grandi case di moda.",
      "Avendo le direzioni marketing a Milano o all'estero, i grandi marchi della moda scelgono probabilmente lì le loro agenzie, lasciando a quelle fiorentine le imprese del distretto, gli alberghi e i professionisti. È un'ipotesi, ma spiega perché la quota di grandi clienti resta bassa nonostante un settore legato a marchi internazionali.",
    ],
    settori: [
      { nome: "Pelletteria", ateco: "15", sedi: 2818, addetti: 25643, quota: 0.063, italia: 0.007, nazionale: 0.184, testo: "Il distretto produce in gran parte per le grandi case di moda, spesso come terzista. Le imprese che lavorano per i marchi comunicano poco al pubblico: comprano siti e cataloghi per farsi conoscere dai committenti, presenza a fiere e comunicazione per trovare artigiani. Chi ha un marchio proprio compra invece fotografia, social e commercio elettronico." },
      { nome: "Alberghi", ateco: "55", sedi: 2061, addetti: 10164, quota: 0.025, italia: 0.019, nazionale: 0.029, testo: "Con un turismo in gran parte internazionale, gli alberghi comprano soprattutto visibilità online: siti con prenotazione diretta, per pagare meno commissioni ai portali, fotografie, social e campagne su Google, spesso in più lingue." },
      { nome: "Studi di architettura e ingegneria", ateco: "71", sedi: 6294, addetti: 11686, quota: 0.029, italia: 0.019, nazionale: 0.032, testo: "Piccoli studi, con 1,9 addetti per sede, che lavorano su reputazione e concorsi. Comprano portfolio, siti, fotografia di architettura e contenuti sui social per mostrare i progetti realizzati." },
      { nome: "Apparecchi elettromedicali e laser", ateco: "26.60", sedi: 40, addetti: 1479, quota: 0.0036, italia: 0.0007, nazionale: 0.108, tipico: true, testo: "Laser medicali ed estetici, apparecchi per la diagnostica e la terapia, con circa 37 addetti per sede: il settore pesa cinque volte la media italiana, con circa l'11% dei suoi addetti. Vendono a ospedali, cliniche e centri estetici, in Italia e all'estero. Comprano cataloghi tecnici, siti in più lingue, video che mostrano i trattamenti, congressi medici e fiere; la comunicazione dei dispositivi medici deve rispettare regole precise su cosa si può promettere." },
    ],
    camera: "Camera di commercio di Firenze",
    bandi: [
      { ente: "Camera di commercio di Firenze", nome: "Intervento per l'internazionalizzazione", cosa: "Partecipazione a fiere e altre azioni per aumentare le vendite all'estero.", url: "https://www.fi.camcom.gov.it" },
      { ente: "Regione Toscana", nome: "Bando internazionalizzazione", cosa: "Progetti per vendere fuori dall'Unione europea, per imprese della manifattura, del turismo e del commercio.", url: "https://www.regione.toscana.it" },
    ],
  },
  napoli: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Napoli circa il 70% delle agenzie analizzate lavora soprattutto con piccole e medie imprese: è seconda tra le dieci città, molto sopra la media (circa 50%). Le agenzie che lavorano soprattutto con grandi marchi sono meno del 5%.",
      "Napoli è il caso più utile per capire quanto pesa il mercato. La rilevazione copre circa il 6% delle agenzie registrate, 95 su circa 1.600, una copertura bassa come quella di Milano e Roma: anche qui si vedono soprattutto le agenzie più visibili. Eppure il risultato è l'opposto di Milano.",
      "Il motivo è nel tessuto delle imprese: 3,2 addetti per sede, tra i valori più bassi delle dieci città, con il commercio al dettaglio che da solo occupa circa il 13% degli addetti della provincia. Le agenzie seguono la stessa dimensione: 1,5 addetti in media, il valore più basso. Anche le agenzie più visibili, a Napoli, lavorano con negozi, professionisti e piccole imprese.",
    ],
    settori: [
      { nome: "Commercio al dettaglio", ateco: "47", sedi: 37259, addetti: 94591, quota: 0.132, italia: 0.101, nazionale: 0.05, testo: "È il settore con più sedi e più addetti della provincia. Negozi e piccole catene comprano gestione dei social, schede su Google, campagne locali sui social e, sempre più spesso, negozi online. Sono clienti con budget contenuti, che misurano la comunicazione in visite al negozio e vendite." },
      { nome: "Abbigliamento e sartoria", ateco: "14", sedi: 2323, addetti: 13217, quota: 0.018, italia: 0.01, nazionale: 0.069, testo: "Sartorie e laboratori lavorano sia con marchi propri sia per conto di altri. Chi ha un marchio compra fotografia di moda, social, commercio elettronico e presenza a fiere come Pitti Uomo; chi produce per terzi comunica soprattutto con i committenti, attraverso sito e cataloghi." },
      { nome: "Scuole e formazione", ateco: "85", sedi: 2064, addetti: 11368, quota: 0.016, italia: 0.008, nazionale: 0.075, testo: "Scuole paritarie, enti di formazione, centri di preparazione a test e concorsi: il settore pesa il doppio della media italiana. Comprano campagne per raccogliere iscrizioni, concentrate nei mesi che precedono i corsi, social e siti con moduli di contatto: una comunicazione misurata sul numero di richieste." },
      { nome: "Manutenzione di treni", ateco: "33.17", sedi: 52, addetti: 1306, quota: 0.0018, italia: 0.0003, nazionale: 0.266, tipico: true, testo: "Officine che riparano e revisionano treni e altri mezzi su rotaia: circa un quarto degli addetti italiani del settore, sette volte la media. Lavorando per le imprese ferroviarie con gare e contratti, comprano poca comunicazione: siti, presentazioni aziendali, certificazioni e comunicazione per trovare tecnici." },
    ],
    camera: "Camera di commercio di Napoli",
    bandi: [
      { ente: "Camera di commercio di Napoli", nome: "Bando internazionalizzazione", cosa: "Voucher per la partecipazione a fiere come espositore e per servizi a supporto delle vendite all'estero.", url: "https://www.na.camcom.gov.it" },
      { ente: "Camera di commercio di Napoli", nome: "Bando turismo", cosa: "Voucher per le imprese del settore turistico.", url: "https://www.na.camcom.gov.it" },
      { ente: "Regione Campania", nome: "Avvisi per gli spazi regionali in fiere ed eventi", cosa: "Partecipazione delle imprese campane agli spazi della Regione in eventi internazionali, con un avviso per ogni evento.", url: "https://www.regione.campania.it" },
    ],
  },
  bari: {
    posizione: [
      "Bari ha la quota più alta di agenzie che lavorano soprattutto con piccole e medie imprese: circa il 70% di quelle analizzate, contro una media di circa il 50%. Napoli e Palermo sono subito dietro, a meno di tre punti: le tre città del Sud formano un gruppo a sé.",
      "La rilevazione copre circa il 13% delle agenzie registrate, 80 su circa 600, e quindi conta poco. Il mercato, invece, spiega il risultato solo in parte: le imprese della provincia hanno in media 3,65 addetti per sede, esattamente come in Italia. A fare la differenza è la composizione: il commercio pesa molto e le imprese manifatturiere, come quelle del mobile, sono in gran parte piccole.",
      "Il dato Istat sulle agenzie, 4,3 addetti in media, sembra contraddire questo quadro. Essendo le agenzie analizzate in gran parte piccole e legate a clienti locali, il valore è probabilmente alzato da poche imprese grandi registrate con lo stesso codice: è un'ipotesi, perché l'Istat non mostra le singole imprese.",
    ],
    settori: [
      { nome: "Mobili e arredo", ateco: "31", sedi: 598, addetti: 5796, quota: 0.016, italia: 0.007, nazionale: 0.045, testo: "In provincia c'è il distretto del mobile imbottito, tra Altamura e Santeramo in Colle, che produce divani e poltrone anche per l'estero. Le imprese comprano fotografia e video di prodotto, cataloghi, presenza a fiere come il Salone del Mobile e, chi vende al pubblico, social e commercio elettronico." },
      { nome: "Industria alimentare e delle bevande", ateco: "10-11", sedi: 1591, addetti: 11948, quota: 0.033, italia: 0.025, nazionale: 0.025, testo: "Pasta, olio, vino, conserve: molte imprese esportano o puntano a farlo. Comprano confezioni, fotografia, siti in più lingue, presenza a fiere internazionali e, per i prodotti a denominazione d'origine, comunicazione che racconti il territorio." },
      { nome: "Software e servizi informatici", ateco: "62-63", sedi: 2007, addetti: 12782, quota: 0.035, italia: 0.027, nazionale: 0.025, testo: "Il settore pesa circa una volta e un terzo la media italiana, con sedi da circa 6 addetti. Avendo aperto qui negli ultimi anni centri di sviluppo diversi gruppi informatici, è probabile che una parte importante della comunicazione comprata serva a trovare personale: siti per le candidature, contenuti su LinkedIn, eventi con le università. È un'ipotesi. Le software house locali più piccole cercano invece clienti tra le imprese e gli enti pubblici della regione, con siti, casi di studio e presenza a eventi." },
      { nome: "Commercio all'ingrosso di frutta e verdura", ateco: "46.31", sedi: 352, addetti: 5641, quota: 0.0156, italia: 0.0028, nazionale: 0.106, tipico: true, testo: "Grossisti e commercianti di ortofrutta, che portano i prodotti della Puglia sui mercati italiani ed esteri: il settore pesa più di cinque volte la media. Vendono alla grande distribuzione e agli importatori: comprano fiere internazionali come Macfrut e Fruit Logistica, cataloghi e siti in più lingue, confezioni e marchi per i prodotti." },
    ],
    camera: "Camera di commercio di Bari",
    bandi: [
      { ente: "Camera di commercio di Bari", nome: "Voucher internazionalizzazione", cosa: "Fiere in presenza e digitali, commercio elettronico in più lingue, vendita su marketplace internazionali, missioni all'estero.", url: "https://www.ba.camcom.it" },
      { ente: "Camera di commercio di Bari", nome: "Voucher turismo", cosa: "Strumenti e consulenze per nuove forme di commercializzazione delle imprese turistiche.", url: "https://www.ba.camcom.it" },
    ],
  },
  palermo: {
    posizione: [
      "Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Palermo circa il 65% delle agenzie analizzate lavora soprattutto con piccole e medie imprese: è terza tra le dieci città, nel gruppo con Bari e Napoli, a meno di tre punti dalla prima. La media delle dieci città è circa il 50%.",
      "Qui le due cause vanno nella stessa direzione. Il mercato è il più piccolo delle dieci città: le imprese hanno 3,1 addetti per sede, il valore più basso, il commercio al dettaglio occupa circa il 15% degli addetti, la quota più alta, e le agenzie hanno 1,6 addetti in media. La rilevazione, poi, copre circa il 15% delle agenzie registrate, 66 su circa 430: arriva quindi anche alle agenzie meno strutturate.",
      "Con clienti così piccoli e una copertura ampia, la quota alta di PMI è il risultato atteso. Che Palermo sia terza e non prima dipende da poche agenzie: su 48 agenzie con clienti classificati, una in più o in meno sposta la quota di circa due punti.",
    ],
    settori: [
      { nome: "Studi medici e sanità privata", ateco: "86", sedi: 7711, addetti: 15737, quota: 0.067, italia: 0.035, nazionale: 0.024, testo: "Studi medici, odontoiatrici e poliambulatori: il settore pesa quasi il doppio della media italiana. La pubblicità sanitaria è consentita ma deve restare informativa e rispettare il codice deontologico. Il settore compra siti, schede su Google, contenuti divulgativi e sistemi di prenotazione online." },
      { nome: "Costruzione di edifici", ateco: "41", sedi: 2562, addetti: 8126, quota: 0.035, italia: 0.024, nazionale: 0.018, testo: "Imprese che costruiscono e ristrutturano edifici, con circa 3 addetti per sede. Chi costruisce per vendere compra la comunicazione dei progetti: rendering, siti dedicati, cartelloni di cantiere e campagne per raccogliere contatti di possibili acquirenti. Chi ristruttura per i privati compra soprattutto un sito e una scheda su Google curata." },
      { nome: "Commercio al dettaglio", ateco: "47", sedi: 12232, addetti: 35726, quota: 0.153, italia: 0.101, nazionale: 0.019, testo: "Pesa più che in ogni altra delle dieci province. Negozi e piccole catene comprano social, schede su Google e campagne locali; nelle zone turistiche si aggiunge la comunicazione rivolta ai visitatori, anche in più lingue." },
      { nome: "Musei, biblioteche e luoghi storici", ateco: "91", sedi: 35, addetti: 1916, quota: 0.0082, italia: 0.0007, nazionale: 0.142, tipico: true, testo: "Imprese che gestiscono musei, monumenti, archivi e siti storici o i loro servizi: il settore pesa più di undici volte la media italiana. Comprano comunicazione rivolta ai visitatori, anche stranieri: siti con biglietteria, social, campagne turistiche, grafica delle mostre e comunicazione degli eventi." },
    ],
    camera: "Camera di commercio di Palermo ed Enna",
    bandi: [
      { ente: "Regione Siciliana", nome: "Piano fiere e mercati internazionali", cosa: "Partecipazione delle imprese siciliane a un calendario di fiere internazionali, con domande evento per evento.", url: "https://www.regione.sicilia.it" },
    ],
  },
};

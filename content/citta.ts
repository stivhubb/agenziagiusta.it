import { datiCitta } from "./dati-citta";
import { clienti } from "./territorio";
import type { Seo, TestiLocali, Titolo } from "./tipi";
import type { Verticale } from "./verticali";

// Le città. Ogni città ha una pagina sotto ogni tipo di agenzia:
// /comunicazione/milano/, /web-agency/milano/, /seo-sem/milano/...
// Aggiungere una città significa aggiungere una voce a questo elenco. Ci sono solo le città con
// i dati della rilevazione: le altre (Brescia, Bergamo, Genova, Treviso, Bolzano, Udine, Ancona,
// Pescara, Catania, Cagliari) sono state tolte il 20 ottobre 2026 e si aggiungono quando sono pronte.
// - slug: l'ultima parte dell'indirizzo
// - nome: usato nel titolo e nel percorso di navigazione
// - footer: se la città compare nel footer (con il link alla pagina sotto Comunicazione)
// - pagine: i contenuti, uno per tipo di agenzia (la chiave è lo slug del verticale):
//   il testo sul mercato locale, le fonti e l'elenco delle agenzie.
//   Una pagina senza testo o senza agenzie mostra i segnaposto e non viene indicizzata.
// Struttura della pagina: intro (mercato locale e costi); blocco quiz; cosa fa e domande;
// elenco delle agenzie. Costi, cosa fa e domande vengono dai testi del verticale.

export type Citta = {
  slug: string;
  nome: string;
  footer?: boolean;
  // Paragrafi scritti a mano sulla città, in testa alla pagina /agenzie/[citta]/.
  intro?: string[];
  pagine?: Record<string, TestiLocali>;
};

// "a Milano", "ad Ancona".
export function a(nome: string): string {
  return `${/^a/i.test(nome) ? "ad" : "a"} ${nome}`;
}

// Una pagina è completa, e quindi va su Google, quando ha sia il testo sia le agenzie.
export function completa(pagina?: TestiLocali): boolean {
  return Boolean(pagina && pagina.testo.length > 0 && pagina.agenzie.length > 0);
}

// Pagina della città: i dati che riguardano tutta la città, con i link alle pagine servizio + città.
export function percorsoCitta(c: Citta): string {
  return `/agenzie/${c.slug}/`;
}

export function percorsoLocale(verticale: Verticale, c: Citta): string {
  return `/${verticale.slug}/${c.slug}/`;
}

// Titolo, title e description seguono lo stesso schema per tutte le pagine tipo + città:
// il singolare in title e H1, il plurale nella description.
export function titoloLocale(verticale: Verticale, c: Citta): Titolo {
  return { testo: `${verticale.locale.nome} ${a(c.nome)}: come trovare`, evidenza: "quella giusta." };
}

export function seoLocale(verticale: Verticale, c: Citta): Seo {
  const plurale = verticale.locale.plurale;
  return {
    title: `${verticale.locale.nome} ${a(c.nome)}`,
    description: `Cerchi tra le ${plurale[0].toLowerCase()}${plurale.slice(1)} ${a(c.nome)}? Compila il brief online e fatti contattare da un'agenzia adatta al tuo progetto.`,
  };
}

const elenco: Citta[] = [
  {
    slug: "milano",
    nome: "Milano",
    footer: true,
    // Testo scritto a mano sulla città: sta nella pagina /agenzie/milano/.
    intro: [
      "Chi cerca un'agenzia di comunicazione a Milano trova il principale mercato italiano della comunicazione, con agenzie di ogni dimensione e specializzazione.",
      "In città hanno sede le filiali italiane dei grandi gruppi internazionali della pubblicità, molte agenzie indipendenti di medie dimensioni e una rete fitta di studi specializzati in un solo servizio: branding, social media, ufficio stampa, produzione video. A questi si aggiungono i freelance, che spesso lavorano per le agenzie stesse.",
    ],
  },
  { slug: "roma", nome: "Roma", footer: true, intro: ["A Roma si cercano agenzie più che in ogni altra delle dieci città: circa 5.100 ricerche al mese sulle keyword che seguiamo, e quasi la metà è «web agency roma», circa 2.400. Le agenzie pubblicitarie registrate sono circa 3.100, seconde solo a Milano, ma con 2,1 addetti in media: un mercato ampio fatto di strutture piccole."] },
  { slug: "padova", nome: "Padova", footer: true, intro: ["Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), a Padova circa il 40% delle agenzie analizzate ha sede in provincia e non nel comune, la quota più alta tra le dieci città: il mercato segue la distribuzione delle imprese sul territorio. La manifattura pesa circa il 10% delle sedi, contro circa l'8% in Italia, e le agenzie pubblicitarie, circa 540, hanno in media 1,7 addetti."] },
  { slug: "torino", nome: "Torino", intro: ["A Torino «agenzia comunicazione torino» è la ricerca di agenzie più frequente: circa 880 volte al mese, quanto a Roma e più che a Milano, e vale quasi il 40% delle ricerche di agenzie in città. Le agenzie pubblicitarie registrate in provincia sono circa 1.300, con 2,4 addetti in media, un valore vicino a quello nazionale. Tra i settori, solo i servizi alle imprese pesano più della media italiana."] },
  { slug: "napoli", nome: "Napoli", intro: ["In provincia di Napoli il commercio vale quasi il 30% delle sedi d'impresa, contro circa il 21% in Italia: è il tratto che più distingue il tessuto produttivo napoletano. Le agenzie pubblicitarie registrate sono circa 1.600, terze dopo Milano e Roma, con 1,5 addetti in media, il valore più basso delle dieci città."] },
  { slug: "bologna", nome: "Bologna", intro: ["Bologna è la città in cui la ricerca generica pesa di più: «agenzia comunicazione bologna», circa 590 ricerche al mese, vale circa il 45% delle ricerche di agenzie in città. In provincia pesano più della media italiana le attività professionali e tecniche, la sanità e l'immobiliare, e le imprese hanno in media 4,1 addetti per sede, il valore più alto dopo Milano."] },
  { slug: "firenze", nome: "Firenze", intro: ["Firenze ha meno ricerche di agenzie delle altre città del Centro-Nord, circa 1.000 al mese. La provincia unisce manifattura e attività professionali sopra la media italiana, e le agenzie pubblicitarie hanno in media 1,6 addetti. Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), circa il 25% delle agenzie analizzate offre sette servizi o più, la quota più bassa delle dieci città: qui ogni agenzia offre in media meno servizi."] },
  { slug: "verona", nome: "Verona", intro: ["In provincia di Verona pesano più della media italiana la manifattura e l'immobiliare, in un territorio che ospita fiere internazionali come Vinitaly e Marmomac. Le agenzie pubblicitarie registrate sono circa 510, con 1,9 addetti in media. Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), circa il 40% delle agenzie analizzate lavora soprattutto con piccole e medie imprese, la seconda quota più bassa dopo Milano."] },
  { slug: "bari", nome: "Bari", intro: ["Secondo [l'analisi di AgenziaGiusta.it](/fonti-e-metodo/), Bari ha la quota più alta di agenzie che lavorano soprattutto con piccole e medie imprese: circa il 70% di quelle analizzate. Il commercio pesa circa il 26% delle sedi d'impresa. Le agenzie pubblicitarie registrate (circa 600) hanno in media 4,3 addetti, secondo valore dopo Milano: probabilmente lo alzano poche imprese di grandi dimensioni registrate con questo codice."] },
  { slug: "palermo", nome: "Palermo", intro: ["Palermo è la città con meno ricerche di agenzie tra le dieci, circa 650 al mese, e con il mercato più piccolo: circa 430 agenzie pubblicitarie registrate in provincia. Commercio e sanità pesano più della media italiana, e le imprese hanno in media 3,1 addetti per sede, il valore più basso delle dieci città."] },
];

// Testi ed elenchi delle agenzie della rilevazione (content/dati-citta.ts): il testo si aggiunge
// dopo quello già scritto nella pagina, l'elenco delle agenzie lo sostituisce.
export const citta: Citta[] = elenco.map((c) => {
  const dati = datiCitta(c.slug);
  if (!dati) return c;
  const pagine: Record<string, TestiLocali> = { ...c.pagine };
  for (const [verticale, d] of Object.entries(dati)) {
    const prima = pagine[verticale];
    // La frase sui clienti delle agenzie (content/territorio.ts) va dopo i dati sui servizi,
    // prima dell'eventuale rimando all'elenco ("Più in basso trovi…").
    const testo = [...d.testo];
    const frase = clienti[c.slug]?.[verticale];
    if (frase) {
      const i = testo.findIndex((p) => p.startsWith("Più in basso"));
      testo.splice(i === -1 ? testo.length : i, 0, frase);
    }
    pagine[verticale] = { ...prima, ...d, testo: [...(prima?.testo ?? []), ...testo] };
  }
  return { ...c, pagine };
});

// Città con le pagine complete (quelle della rilevazione): sono le uniche linkate in menu e footer.
export const cittaComplete: Citta[] = citta.filter((c) => completa(c.pagine?.comunicazione));

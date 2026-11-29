import Link from "next/link";
import { percorsi } from "@/content/sito";
import { Freccia } from "./Icone";

// Riquadro del brief ridotto al solo pulsante: si usa nelle pagine servizio + città, dove le
// spiegazioni ripetute in ogni pagina pesavano sulla somiglianza tra pagine. Le spiegazioni
// stanno nella pagina del brief.
export function BloccoBrief() {
  return (
    <section id="quiz-brief" className="contenitore">
      <div className="blocco-compatto blocco-compatto--solo">
        <Link href={percorsi.quiz} className="pulsante pulsante--nero">
          Costruisci il tuo brief
          <Freccia />
        </Link>
      </div>
    </section>
  );
}

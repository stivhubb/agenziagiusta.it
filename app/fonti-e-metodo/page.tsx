import type { Metadata } from "next";
import { PulsanteContatti } from "@/components/PulsanteContatti";
import { Intro, Testo } from "@/components/Testo";
import { fontiMetodo } from "@/content/fonti-metodo";
import { metadati } from "@/content/metadati";
import { percorsi } from "@/content/sito";

export const metadata: Metadata = metadati({
  titolo: fontiMetodo.seo.title,
  titoloIntero: true,
  descrizione: fontiMetodo.seo.description,
  percorso: percorsi.fontiMetodo,
});

export default function FontiMetodo() {
  return (
    <>
      <Intro occhiello="Fonti e metodo" titolo={{ testo: fontiMetodo.titolo }} intro={fontiMetodo.intro} />
      <Testo sezioni={fontiMetodo.sezioni} />
      <PulsanteContatti />
    </>
  );
}

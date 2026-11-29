"""Genera content/testi-citta.ts dai testi delle 120 pagine servizio + città.

Uso: python3 scripts/genera_testi_citta.py scripts/testi_citta.md > content/testi-citta.ts
Il file Markdown ha una sezione "## Città · Servizio" per pagina, con sottosezioni "### Titolo";
le righe "**Settore.** testo" diventano voci (settore, testo).
"""
import json, re, sys

SERVIZI = {
    "Agenzia di comunicazione": "comunicazione", "Agenzia pubblicitaria": "pubblicita",
    "Agenzia di marketing": "marketing", "Agenzia media": "media", "Web agency": "web-agency",
    "Agenzia di web marketing": "web-marketing", "Agenzia di grafica e branding": "branding",
    "Agenzia creativa": "creativita", "Agenzia di gestione social": "social-media",
    "Ufficio stampa e PR": "pr-ufficio-stampa", "Agenzia SEO": "seo-sem",
    "Società di produzione video e foto": "societa-produzione-video-foto",
}

testo = open(sys.argv[1], encoding="utf-8").read()
out = {}
for blocco in re.split(r"\n## ", testo)[1:]:
    titolo, corpo = blocco.split("\n", 1)
    citta, servizio = [x.strip() for x in titolo.split("·")]
    corpo = corpo.split("\n---")[0]
    sezioni = []
    for sez in re.split(r"\n### ", "\n" + corpo)[1:]:
        tit, resto = sez.split("\n", 1)
        paragrafi, voci = [], []
        for p in [x.strip() for x in resto.split("\n\n") if x.strip()]:
            m = re.match(r"\*\*(.+?)\.\*\*\s*(.+)", p, re.S)
            if m:
                voci.append([m.group(1), m.group(2).strip()])
            else:
                paragrafi.append(p)
        s = {"titolo": tit.strip(), "paragrafi": paragrafi}
        if voci:
            s["voci"] = voci
        sezioni.append(s)
    out[f"{SERVIZI[servizio]}/{citta.lower()}"] = sezioni

assert len(out) == 120, len(out)
print("// File generato da scripts/genera_testi_citta.py: non modificarlo a mano.")
print("// Testi delle pagine servizio + città: dati, lettura, confronti e settori della città.")
print("export type SezioneTesto = { titolo: string; paragrafi: string[]; voci?: [string, string][] };")
print("export const testiCitta: Record<string, SezioneTesto[]> = " + json.dumps(out, ensure_ascii=False, indent=1) + ";")

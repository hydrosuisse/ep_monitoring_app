# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad (DE / FR)

Interaktive Web-App mit EP2050+-Produktionsszenarien, Restwasser-Minderproduktion Sz1–Sz4 und den
Zielwerten des Mantelerlasses (2035, 2050). Statische Seite (HTML + JavaScript + plotly.js), daher lädt sie
in rund einer Sekunde und lässt sich direkt per iframe einbetten. Hosting: GitHub Pages.

## Ansichten
* **Jahresauswahl** oben (bleibt beim Scrollen sichtbar): Play-Knopf, Jahresanzeige, Schieberegler 2025–2050.
* **Zeitverlauf** (3 Panels, je mit eigener Legende), **kumuliert** (Zerlegung 2025 → Jahr), **Matrix** (alle Szenarien × Sz).
* Alle Grafiken im Format 16:9; Download als PNG, PDF (Vektor) und SVG in 1920×1080 für PowerPoint.
* Links unten: Beschreibung des gewählten Produktionsszenarios und der KKW-Laufzeit.
* Pro Tab: Hinweise, Quellen und Lesehilfe (zugeklappt).

## Dateien (`site/`)
| Datei | Inhalt |
|---|---|
| `index.html`, `style.css` | Seite und Layout |
| `app.js` | Berechnungen und Grafiken |
| `i18n.js` | **alle Texte DE/FR**: Beschriftungen, Szenariobeschreibungen, Restwasser-Texte (`SZ_TEXT`, noch leer), Hinweise, Quellen |
| `data.csv` | Daten (Jahr, Indikator, Wert) |
| `vendor/` | plotly.js (cartesian), jsPDF + svg2pdf (werden nur beim PDF-Export geladen) |

## Daten aktualisieren
```
Rscript tools/update_data.R "Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx"
```
Danach `site/data.csv` committen und pushen.

## Lokal ansehen
Im Ordner `site/`: `python -m http.server 8000`, dann http://localhost:8000 öffnen
(direktes Öffnen von index.html per Doppelklick lädt data.csv aus Sicherheitsgründen nicht).

## Einbetten
```html
<iframe src="https://jonasschmid404.github.io/ep_monitoring_app/?embed=1"
        style="width:100%;height:1400px;border:0" loading="lazy"></iframe>
```
URL-Parameter: `embed=1` (ohne Titelleiste), `lang=fr`, `proj=Zero_A_KKW50`, `sz=Sz3_erhoehte_Anforderungen_Auen`,
`tab=time|bridge|matrix`, `year=2035`.

## Veröffentlichen
Push auf `main` → der Workflow `.github/workflows/deploy.yml` veröffentlicht den Ordner `site/` (Settings → Pages → Source: GitHub Actions).

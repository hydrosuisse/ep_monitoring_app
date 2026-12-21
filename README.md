# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad (DE / FR)

Interaktive Web-App mit EP2050+-Produktionsszenarien, Restwasser-Minderproduktion Sz1–Sz4 und den
Zielwerten des Mantelerlasses (2035, 2050). Statische Seite (HTML + JavaScript + plotly.js), daher lädt sie
in rund einer Sekunde und lässt sich direkt per iframe einbetten. Hosting: GitHub Pages.

## Ansichten
* **Jahresauswahl** oben (bleibt beim Scrollen sichtbar): Play-Knopf, Jahresanzeige, Schieberegler 2025–2050.
* **Zeitverlauf** (2 Panels, je mit eigener Legende; Kennzahlen darüber), **kumuliert** (Zerlegung 2025 → Jahr), **Matrix** (alle Szenarien × Sz).
* Alle Grafiken im Format 16:9; ein Download-Knopf öffnet einen Dialog für Format (PNG, PDF, SVG), Jahr und Hover-Overlay (1920×1080 für PowerPoint).
* Farben und Schrift nach hydrosuisse.ch (Navy #00335D, Petrol #007896, Grün #63BC94, Cyan #19BADE, Mint #B9E0D9, Gelb #E0E054; Parkinsans).
* Kennzahlen: Fahren Sie darüber (Touch: antippen), um Definition bzw. Rechenweg und die passende Darstellung in der Grafik zu sehen.
* Links unten: Beschreibung des gewählten Produktionsszenarios, der KKW-Laufzeit und des Restwasser-Szenarios.
* Startansicht: Zero Basis KKW-60 und Sz1 «Anforderungen wie bisher».
* Pro Tab: Hinweise, Quellen und Lesehilfe (zugeklappt).

## Dateien (`site/`)
| Datei | Inhalt |
|---|---|
| `index.html`, `style.css` | Seite und Layout |
| `app.js` | Berechnungen und Grafiken |
| `i18n.js` | **alle Texte DE/FR**: Beschriftungen, Szenariobeschreibungen, Restwasser-Texte (`SZ_TEXT`), Hinweise, Quellen |
| `data.csv` | wird automatisch aus `data/*.xlsx` erzeugt (nicht von Hand ändern) |
| `vendor/` | plotly.js (cartesian), jsPDF + svg2pdf (nur beim PDF-Export geladen), Schrift Parkinsans (SIL OFL, lokal eingebunden) |

## Daten aktualisieren – direkt auf GitHub
Die Daten kommen aus der Excel-Datei im Ordner **`data/`** (Blatt `main_table`, Spalten `Jahr`, `Indicatori`, `Values`).
Bei jedem Push wandelt GitHub Actions sie automatisch in `site/data.csv` um und veröffentlicht die Seite neu.

So aktualisierst du die Daten im Browser:
1. Auf GitHub den Ordner `data/` öffnen → **Add file → Upload files**.
2. Die neue Excel-Datei mit **genau demselben Dateinamen** hineinziehen (ersetzt die alte) → **Commit changes**.
3. Unter **Actions** läuft „Deploy to GitHub Pages“; nach rund einer Minute ist die Seite aktuell.

Hat die Datei einen anderen Namen, vorher die alte in `data/` löschen: Im Ordner darf genau eine `.xlsx` liegen.
Sicherheitsprüfung: Fehlen Blatt, Spaltenköpfe oder eine von der App benötigte Reihe, bricht der Lauf mit einer
Meldung ab (rotes ✗ unter Actions) und die Seite bleibt auf dem letzten Stand.

Hinweis: Ist das Repo öffentlich, kann jede Person die Excel-Datei herunterladen, inklusive aller Blätter.

## Lokal ansehen
Zuerst `pip install openpyxl` und `python tools/xlsx_to_csv.py` (erzeugt `site/data.csv`), dann im Ordner `site/`: `python -m http.server 8000` und http://localhost:8000 öffnen
(direktes Öffnen von index.html per Doppelklick lädt data.csv aus Sicherheitsgründen nicht).

## Einbetten
```html
<iframe src="https://jonasschmid404.github.io/ep_monitoring_app/?embed=1"
        style="width:100%;height:1400px;border:0" loading="lazy"></iframe>
```
URL-Parameter: `embed=1` (ohne Titelleiste), `lang=fr`, `proj=Zero_A_KKW50`, `sz=Sz3_erhoehte_Anforderungen_Auen`,
`tab=time|bridge|matrix`, `year=2035`.

## Veröffentlichen
Push auf `main` → der Workflow `.github/workflows/deploy.yml` erzeugt `site/data.csv` aus der Excel-Datei und veröffentlicht den Ordner `site/` (Settings → Pages → Source: GitHub Actions).

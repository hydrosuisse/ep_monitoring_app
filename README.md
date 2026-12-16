# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad (DE / FR)

Interaktive Shiny-App (plotly) mit EP2050+-Produktionsszenarien, Restwasser-Minderproduktion Sz1–Sz4
und den Zielwerten des Mantelerlasses. Der Verlauf 2000–2025 ist immer sichtbar; mit ▶ läuft eine
vertikale Linie ab 2025 nach rechts und baut die Szenarien Jahr für Jahr auf (keine Vorschau auf Folgejahre).
Die App läuft ohne Server im Browser (Shinylive / webR) auf GitHub Pages.

## Ansichten
* **Jahresauswahl oben** (bleibt beim Scrollen sichtbar): Play-Knopf, grosse Jahresanzeige, Schieberegler 2025–2060.
  Die Animation läuft direkt im Browser (ca. 9 s für 2025–2060), unabhängig von R.
* **Zeitverlauf**
  * **1:** Szenario Produktion (absolut, verankert auf Produktion 2025) mit den Zielwerten des Mantelerlasses.
  * **2:** Produktionsszenario vs. minderproduktionskorrigiertes Produktionsszenario.
  * **3:** Zielpfad Mantelerlass ab 2025 vs. korrigiertes Szenario, die Lücke als rote Fläche.
  * Legende direkt unter jedem Panel; darunter nötiger jährlicher Zubau und Steigung des Zielpfads.
* **kumuliert:** Zerlegung 2025 → Produktionsszenario → Minderproduktions-Szenario → korrigiert → Lücke zum Zielpfad.
* **Matrix:** Lücke im gewählten Jahr für alle 10 Produktionsszenarien × Sz1–Sz4.
* Pro Tab: Hinweise, Quellen und Lesehilfe (zugeklappt). Export je Grafik als PNG, PDF (Vektor) und SVG.
* Sprache DE/FR; direkter Link auf Französisch: `…/?lang=fr`.

## Dateien
| Datei | Inhalt |
|---|---|
| `app/app.R` | App-Logik und Grafiken |
| `app/i18n.R` | **alle Texte DE/FR**, Szenarionamen, Hinweise und Quellen pro Tab |
| `app/data.csv` | Daten (Jahr, Indikator, Wert) |
| `app/www/anim.js` | flüssige Jahres-Animation im Browser |
| `app/www/export.js` | PNG/PDF/SVG-Export (mit jsPDF + svg2pdf, lokal gebündelt) |
| `app/www/plotlyjs/` | plotly.js 2.35 (für eine Legende pro Panel) |

## Lokal starten
```r
install.packages(c("shiny", "bslib", "plotly"))
shiny::runApp("app")
```

## Daten aktualisieren
```r
d <- readxl::read_excel("Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx", sheet = "main_table")[, 1:3]
write.csv(d[!is.na(d$Values), ], "app/data.csv", row.names = FALSE)
```

## Auf GitHub Pages veröffentlichen
1. Repo anlegen, Inhalt pushen (Branch `main`).
2. **Settings → Pages → Source: GitHub Actions**.
3. Der Workflow `.github/workflows/deploy.yml` baut bei jedem Push; URL: `https://<user>.github.io/<repo>/`.

Hinweise: Beim ersten Aufruf lädt der Browser R (webR) und die Pakete; das dauert je nach Verbindung 20–40 s.
GitHub Pages ist öffentlich; `data.csv` ist für alle mit dem Link einsehbar.

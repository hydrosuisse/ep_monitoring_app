# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad (DE / FR)

Interaktive Shiny-App (plotly) mit EP2050+-Produktionsszenarien, Restwasser-Minderproduktion Sz1–Sz4
und den Zielwerten ES2050 / Mantelerlass. Der Verlauf 2000–2025 ist immer sichtbar; mit ▶ läuft eine
vertikale Linie ab 2025 nach rechts und baut die Szenarien Jahr für Jahr auf (keine Vorschau auf Folgejahre).
Die App läuft ohne Server im Browser (Shinylive / webR) auf GitHub Pages.

## Ansichten
* **Zeitverlauf**
  * **1:** Szenario Produktion (absolut, TWh) mit den Zielwerten (Punkte, ohne Minderproduktion).
  * **2:** Produktionsszenario vs. minderproduktionskorrigiertes Produktionsszenario (ausblendbar).
  * **3:** Zielpfad ab 2025 vs. korrigiertes Szenario. Die Lücke ist rot, ein Überschuss grün.
  * **Darunter:** nötiger jährlicher Zubau bis zum nächsten Zieljahr und mittlerer Zubau gemäss Zielpfad (Steigung 2025–2035 / 2035–2050).
* **Brücke:** Wasserfall 2025 → Zubau → Minderproduktion → korrigiert → Lücke zum Zielpfad.
* **Szenario-Matrix:** Lücke im gewählten Jahr für alle 10 Szenarien × Sz1–Sz4.
* Tooltips in allen Grafiken; Export je Grafik als **PNG, PDF (Vektor) und SVG**, mit Titel, Kennzahlen und Quellenzeile.
* Sprache umschaltbar, direkter Link auf Französisch: `…/?lang=fr`.
* Hinweise, Quellen und Lesehilfe unter der Grafik, standardmässig offen.

## Dateien
| Datei | Inhalt |
|---|---|
| `app/app.R` | App-Logik und Grafiken |
| `app/i18n.R` | **alle Texte DE/FR**, Szenarionamen, Hinweise/Quellen (hier anpassen) |
| `app/data.csv` | Blatt `main_table` aus `Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx` |
| `app/www/` | Export-Skript, jsPDF + svg2pdf (lokal gebündelt, kein CDN) |

Offene Platzhalter in `i18n.R`: Quellen der Restwasser-Szenarien und der Produktionsreihe 2000–2025 (`[Quelle ergänzen]`).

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

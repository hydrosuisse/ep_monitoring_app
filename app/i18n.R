# Texte / textes  (DE + FR)
# Edit labels here. {x} placeholders are filled in by tr(lang, key, x = ...).

STUDY <- list(de = "EP2050+", fr = "PE2050+")   # used in "Szenario Produktion EP2050+: ..."

TR <- list(
  de = list(
    title        = "Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad",
    proj         = "Produktionsszenario (Energieperspektiven 2050+)",
    sz           = "Minderproduktion nach Restwasser-Szenario",
    sz_rel       = "Minderproduktion erst ab 2025 zählen",
    sz_note      = "Sz-Werte sind kumulierte GWh; 2025 sind bereits rund 0.91 TWh enthalten.",
    year         = "Jahr",
    play         = "Abspielen",
    pause        = "Pause",
    tab_time     = "Zeitverlauf",
    tab_bridge   = "kumuliert",
    tab_matrix   = "Matrix",
    # series
    hist         = "Mittlere erw. Produktion (zielwertbereinigt)",
    proj1        = "Szenario Produktion {study}: {name}",
    proj2        = "Produktionsszenario",
    corr         = "Minderproduktionskorrigiertes Produktionsszenario",
    tdot         = "Zielwert Mantelerlass",
    tline        = "Zielpfad Mantelerlass (linear ab 2025)",
    short        = "Lücke zum Zielpfad",
    minder       = "Minderproduktion",
    gap          = "Differenz zum Zielpfad",
    # panels
    p1           = "1 · Szenario Produktion {study} und Zielwerte Mantelerlass",
    p2           = "2 · Projektion korrigiert für Minderproduktion nach Szenario {sz}",
    p3           = "3 · Zielpfad ab 2025 vs. minderproduktionskorrigiertes Produktionsszenario",
    # boxes
    vb_proj      = "Szenario Produktion",
    vb_loss      = "Szenario Minderproduktion",
    vb_gap       = "Gesamtlücke 2025–{yr}",
    req_title    = "Nötiger Zubau pro Jahr bis {T}, um linear auf Ziel zu kommen",
    req_sub      = "netto {net} + Ausgleich weiterer Minderproduktion {loss} · Szenario sieht vor: {scen}",
    req_done     = "Letztes Zieljahr ({T}) erreicht",
    req_done_sub = "Differenz zum Zielwert: {gap}",
    slope_title  = "Mittlerer Zubau pro Jahr gemäss Zielpfad (Steigung)",
    slope_none   = "nach {T}: Zielwert gehalten",
    per_year     = "TWh/a",
    # cumulative (bridge)
    b_start      = "Produktion 2025",
    b_corr       = "Minderproduktionskorrigiertes Produktionsszenario {yr}",
    b_target     = "Zielpfad Mantelerlass {yr}",
    b_title      = "Kumuliert 2025–{yr}",
    m_title      = "Differenz minderproduktionskorrigiertes Szenario minus Zielpfad Mantelerlass, Jahr {yr} (TWh)",
    notes        = "Hinweise, Quellen und Lesehilfe",
    target_name  = "Zielwerte Mantelerlass",
    src_short    = "Quellen: BFE Monitoringberichte und Energieperspektiven 2050+; EnG Art. 2 Abs. 2; Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2)"
  ),
  fr = list(
    title        = "Force hydraulique : scénarios de production, pertes de production et trajectoire cible",
    proj         = "Scénario de production (Perspectives énergétiques 2050+)",
    sz           = "Perte de production selon scénario débits résiduels",
    sz_rel       = "Compter la perte de production à partir de 2025",
    sz_note      = "Les valeurs Sz sont des GWh cumulés ; 2025 contient déjà env. 0,91 TWh.",
    year         = "Année",
    play         = "Lecture",
    pause        = "Pause",
    tab_time     = "Évolution",
    tab_bridge   = "cumulé",
    tab_matrix   = "Matrice",
    hist         = "Production moyenne attendue (corrigée selon la valeur cible)",
    proj1        = "Scénario production {study} : {name}",
    proj2        = "Scénario de production",
    corr         = "Scénario de production corrigé des pertes",
    tdot         = "Valeur cible acte modificateur unique",
    tline        = "Trajectoire cible acte modificateur unique (linéaire dès 2025)",
    short        = "Écart par rapport à la trajectoire",
    minder       = "Perte de production",
    gap          = "Écart par rapport à la trajectoire",
    p1           = "1 · Scénario production {study} et valeurs cibles de l'acte modificateur unique",
    p2           = "2 · Projection corrigée des pertes de production selon le scénario {sz}",
    p3           = "3 · Trajectoire cible dès 2025 vs scénario de production corrigé des pertes",
    vb_proj      = "Scénario de production",
    vb_loss      = "Scénario perte de production",
    vb_gap       = "Écart total 2025–{yr}",
    req_title    = "Ajout annuel nécessaire jusqu'en {T} pour rejoindre la cible de manière linéaire",
    req_sub      = "net {net} + compensation des pertes futures {loss} · le scénario prévoit : {scen}",
    req_done     = "Dernière année cible ({T}) atteinte",
    req_done_sub = "Écart par rapport à la cible : {gap}",
    slope_title  = "Ajout annuel moyen selon la trajectoire cible (pente)",
    slope_none   = "après {T} : valeur cible maintenue",
    per_year     = "TWh/an",
    b_start      = "Production 2025",
    b_corr       = "Scénario de production corrigé des pertes {yr}",
    b_target     = "Trajectoire cible {yr}",
    b_title      = "Cumulé 2025–{yr}",
    m_title      = "Écart scénario corrigé des pertes moins trajectoire cible, année {yr} (TWh)",
    notes        = "Remarques, sources et aide à la lecture",
    target_name  = "Valeurs cibles acte modificateur unique",
    src_short    = "Sources : OFEN rapports de monitoring et Perspectives énergétiques 2050+ ; LEne art. 2 al. 2 ; Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2)"
  )
)

PROJ_LABELS <- list(
  de = c(WWB_KKW50 = "WWB KKW-50", WWB_KKW60 = "WWB KKW-60",
         Zero_Basis_KKW50 = "Zero Basis KKW-50", Zero_Basis_KKW60 = "Zero Basis KKW-60",
         Zero_A_KKW50 = "Zero A KKW-50", Zero_A_KKW60 = "Zero A KKW-60",
         Zero_B_KKW50 = "Zero B KKW-50", Zero_B_KKW60 = "Zero B KKW-60",
         Zero_C_KKW50 = "Zero C KKW-50", Zero_C_KKW60 = "Zero C KKW-60"),
  fr = c(WWB_KKW50 = "PPA CN-50", WWB_KKW60 = "PPA CN-60",
         Zero_Basis_KKW50 = "ZÉRO Base CN-50", Zero_Basis_KKW60 = "ZÉRO Base CN-60",
         Zero_A_KKW50 = "ZÉRO A CN-50", Zero_A_KKW60 = "ZÉRO A CN-60",
         Zero_B_KKW50 = "ZÉRO B CN-50", Zero_B_KKW60 = "ZÉRO B CN-60",
         Zero_C_KKW50 = "ZÉRO C CN-50", Zero_C_KKW60 = "ZÉRO C CN-60")
)

SZ_LABELS <- list(
  de = c(Sz1_Anforderungen_wie_bisher = "Sz1: Anforderungen wie bisher",
         Sz2_erhoehte_Anforderung_Mindestwassertiefe = "Sz2: erhöhte Anforderung Mindestwassertiefe",
         Sz3_erhoehte_Anforderungen_Auen = "Sz3: erhöhte Anforderungen Auen",
         Sz4_simultan_dynamische_Dotation = "Sz4: simultan dynamische Dotation"),
  fr = c(Sz1_Anforderungen_wie_bisher = "Sz1 : exigences inchangées",
         Sz2_erhoehte_Anforderung_Mindestwassertiefe = "Sz2 : exigences accrues de profondeur d'eau minimale",
         Sz3_erhoehte_Anforderungen_Auen = "Sz3 : exigences accrues pour les zones alluviales",
         Sz4_simultan_dynamische_Dotation = "Sz4 : dotation dynamique simultanée")
)

# ---- Notes (closed by default, one set per tab; sources second last) ---------
SRC <- list(
  de = list(title = "Quellen", body = '
<ul>
<li><b>Produktion 2000–2025</b> (mittlere erwartete Produktion, zielwertbereinigt): Bundesamt für Energie BFE,
Monitoringberichte Energiestrategie 2050.
<a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieversorgung-07044-07058-index.html" target="_blank">pubdb.bfe.admin.ch</a></li>
<li><b>Produktionsszenarien</b> (WWB, Zero Basis/A/B/C; KKW-Laufzeit 50 bzw. 60 Jahre): BFE, Energieperspektiven 2050+,
detaillierte Szenarienergebnisse (Prognos, TEP Energy, INFRAS, 2020/2021).
<a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieperspektiven2050plus" target="_blank">pubdb.bfe.admin.ch</a></li>
<li><b>Minderproduktion Sz1–Sz4</b> (Restwasser): Blum, Manuel; Weinberg, Lia; Lanz, Sarah (2026).
Produktionsminderungen aufgrund Restwasserbestimmungen: Aktualisierung der Studie aus dem Jahr 2018.
<i>hydrosuisse Journal</i> 118 (2), S. 5–16.</li>
<li><b>Zielwerte Mantelerlass</b>: Bundesgesetz über eine sichere Stromversorgung mit erneuerbaren Energien
(Volksabstimmung 9.6.2024); Energiegesetz (EnG, SR 730.0) Art. 2 Abs. 2: mindestens 37 900 GWh (2035) und 39 200 GWh (2050).
<a href="https://www.fedlex.admin.ch/eli/cc/2017/762/de" target="_blank">fedlex.admin.ch</a></li>
</ul>'),
  fr = list(title = "Sources", body = '
<ul>
<li><b>Production 2000–2025</b> (production moyenne attendue, corrigée selon la valeur cible) : Office fédéral de l\'énergie OFEN,
rapports de monitoring de la Stratégie énergétique 2050.
<a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieversorgung-07044-07058-index.html" target="_blank">pubdb.bfe.admin.ch</a></li>
<li><b>Scénarios de production</b> (PPA, ZÉRO Base/A/B/C ; durée d\'exploitation des centrales nucléaires 50 ou 60 ans) :
OFEN, Perspectives énergétiques 2050+, résultats détaillés des scénarios (Prognos, TEP Energy, INFRAS, 2020/2021).
<a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieperspektiven2050plus" target="_blank">pubdb.bfe.admin.ch</a></li>
<li><b>Pertes de production Sz1–Sz4</b> (débits résiduels) : Blum, Manuel ; Weinberg, Lia ; Lanz, Sarah (2026).
Produktionsminderungen aufgrund Restwasserbestimmungen: Aktualisierung der Studie aus dem Jahr 2018.
<i>hydrosuisse Journal</i> 118 (2), p. 5–16.</li>
<li><b>Valeurs cibles de l\'acte modificateur unique</b> : loi fédérale relative à un approvisionnement en électricité sûr reposant
sur des énergies renouvelables (votation populaire du 9.6.2024) ; loi sur l\'énergie (LEne, RS 730.0) art. 2 al. 2 :
au moins 37 900 GWh (2035) et 39 200 GWh (2050).
<a href="https://www.fedlex.admin.ch/eli/cc/2017/762/fr" target="_blank">fedlex.admin.ch</a></li>
</ul>')
)

ASSUME <- list(
  de = list(title = "Annahmen", body = '
<ul>
<li>Die Produktionsszenarien sind auf die mittlere erwartete Produktion 2025 (36.724 TWh) verankert: Ab 2025 wird nur der
Zuwachs des Szenarios übernommen.</li>
<li>Sz-Werte sind kumulierte GWh und werden in TWh umgerechnet. Standard: nur die zusätzliche Minderproduktion ab 2025 wird abgezogen.</li>
<li>Der Zielpfad ist eine Gerade von der Produktion 2025 zu den Zielwerten des Mantelerlasses (2035, 2050), danach konstant.</li>
</ul>'),
  fr = list(title = "Hypothèses", body = '
<ul>
<li>Les scénarios de production sont ancrés sur la production moyenne attendue 2025 (36,724 TWh) : seule la croissance du
scénario dès 2025 est reprise.</li>
<li>Les valeurs Sz sont des GWh cumulés, convertis en TWh. Par défaut, seule la perte supplémentaire depuis 2025 est déduite.</li>
<li>La trajectoire cible est une droite reliant la production 2025 aux valeurs cibles de l\'acte modificateur unique (2035, 2050),
constante ensuite.</li>
</ul>')
)

NOTES <- list(
  de = list(
    time = list(
      list(title = "Lesehilfe Panel 1", body = '
<p>Absolute Jahresproduktion in TWh. Schwarz: mittlere erwartete Produktion 2000–2025. Blau: das gewählte Produktionsszenario
der Energieperspektiven 2050+, ohne Abzug der Restwasser-Minderproduktion. Die Punkte sind die Zielwerte des Mantelerlasses
(2035 und 2050). Liegt die blaue Linie unter einem Punkt, verfehlt das Szenario den Zielwert schon vor jeder Minderproduktion.</p>'),
      list(title = "Lesehilfe Panel 2", body = '
<p>Hellblau: Produktionsszenario wie in Panel 1. Dunkelblau: dasselbe Szenario minus die Minderproduktion des gewählten
Restwasser-Szenarios (Sz1–Sz4). Der vertikale Abstand der beiden Linien ist die Minderproduktion im jeweiligen Jahr (Tooltip).</p>'),
      list(title = "Lesehilfe Panel 3", body = '
<p>Orange: gerade Linie von der Produktion 2025 zu den Zielwerten (Zielpfad), nach 2050 konstant. Dunkelblau:
minderproduktionskorrigiertes Produktionsszenario. Rote Fläche: Lücke zwischen Szenario und Zielpfad; sie wird mit dem
Play-Knopf Jahr für Jahr aufgebaut. Die Box „Gesamtlücke“ zeigt die Differenz im gewählten Jahr.</p>
<p>Darunter: der jährliche Zubau (Produktion, TWh/a), der ab dem gewählten Jahr nötig wäre, um den nächsten Zielwert
linear zu erreichen, inklusive Ausgleich der noch folgenden Minderproduktion; daneben die Steigung des Zielpfads.</p>')),
    bridge = list(
      list(title = "Lesehilfe", body = '
<p>Die Grafik zerlegt die Entwicklung von 2025 bis zum gewählten Jahr: Ausgangspunkt ist die Produktion 2025; hinzu kommt der
Zuwachs des Produktionsszenarios, abgezogen wird die Minderproduktion des Restwasser-Szenarios. Das Ergebnis ist das
minderproduktionskorrigierte Produktionsszenario. Der Pfeil zeigt die Differenz zum Zielpfad im selben Jahr.</p>')),
    matrix = list(
      list(title = "Lesehilfe", body = '
<p>Jede Zelle zeigt für das gewählte Jahr die Differenz zwischen dem minderproduktionskorrigierten Produktionsszenario und dem
Zielpfad, für alle Kombinationen aus Produktionsszenario (Zeilen) und Restwasser-Szenario (Spalten). Rot: unter dem Zielpfad.
Die gewählte Kombination ist schwarz umrandet. Mit dem Play-Knopf lässt sich verfolgen, wie sich die Lücken über die Zeit entwickeln.</p>'))
  ),
  fr = list(
    time = list(
      list(title = "Aide à la lecture, panneau 1", body = '
<p>Production annuelle absolue en TWh. Noir : production moyenne attendue 2000–2025. Bleu : le scénario de production choisi des
Perspectives énergétiques 2050+, sans déduction des pertes liées aux débits résiduels. Les points sont les valeurs cibles de l\'acte
modificateur unique (2035 et 2050). Si la ligne bleue passe sous un point, le scénario manque la cible avant même toute perte.</p>'),
      list(title = "Aide à la lecture, panneau 2", body = '
<p>Bleu clair : scénario de production comme au panneau 1. Bleu foncé : le même scénario moins les pertes du scénario débits
résiduels choisi (Sz1–Sz4). L\'écart vertical entre les deux lignes correspond à la perte de production de l\'année (infobulle).</p>'),
      list(title = "Aide à la lecture, panneau 3", body = '
<p>Orange : droite reliant la production 2025 aux valeurs cibles (trajectoire cible), constante après 2050. Bleu foncé : scénario
de production corrigé des pertes. Surface rouge : écart entre le scénario et la trajectoire ; elle se construit année après année
avec le bouton lecture. La case « Écart total » indique la différence pour l\'année choisie.</p>
<p>En dessous : l\'ajout annuel (production, TWh/an) nécessaire dès l\'année choisie pour atteindre linéairement la prochaine
valeur cible, y compris la compensation des pertes encore à venir ; à côté, la pente de la trajectoire cible.</p>')),
    bridge = list(
      list(title = "Aide à la lecture", body = '
<p>Le graphique décompose l\'évolution de 2025 à l\'année choisie : point de départ, la production 2025 ; s\'y ajoute la croissance
du scénario de production, puis on déduit la perte de production du scénario débits résiduels. Le résultat est le scénario de
production corrigé des pertes. La flèche montre l\'écart par rapport à la trajectoire cible la même année.</p>')),
    matrix = list(
      list(title = "Aide à la lecture", body = '
<p>Chaque cellule montre, pour l\'année choisie, l\'écart entre le scénario de production corrigé des pertes et la trajectoire cible,
pour toutes les combinaisons de scénario de production (lignes) et de scénario débits résiduels (colonnes). Rouge : sous la
trajectoire. La combinaison choisie est encadrée en noir. Le bouton lecture montre l\'évolution des écarts dans le temps.</p>'))
  )
)
for (l in c("de", "fr")) for (tb in names(NOTES[[l]]))
  NOTES[[l]][[tb]] <- c(NOTES[[l]][[tb]], list(SRC[[l]], ASSUME[[l]]))   # sources second last

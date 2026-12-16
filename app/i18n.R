# Texte / textes  (DE + FR)
# Edit labels here. {x} placeholders are filled in by tr(key, x = ...).

STUDY <- list(de = "ES2050+", fr = "SE2050+")   # label used in "Szenario Produktion ES2050+: ..."

TR <- list(
  de = list(
    title        = "Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad",
    lang         = "Sprache / Langue",
    proj         = "Produktionsszenario (Energieperspektiven 2050+)",
    sz           = "Minderproduktion nach Restwasser-Szenario",
    target       = "Zielwert",
    target_p     = "Ziel inkl. Minderproduktion (+1.47 TWh)",
    target_p_note= "Die Sz-Korrektur zieht die Minderproduktion bereits ab. Mit +1.47 TWh würde sie doppelt gezählt.",
    year         = "Jahr",
    mid          = "Panel 2 anzeigen",
    sz_rel       = "Minderproduktion erst ab 2025 zählen",
    anchor       = "Szenario auf Produktion 2025 verankern",
    sz_note      = "Sz-Werte sind kumulierte GWh; 2025 sind bereits rund 0.91 TWh enthalten.",
    tab_time     = "Zeitverlauf",
    tab_bridge   = "Brücke",
    tab_matrix   = "Szenario-Matrix",
    download     = "Download",
    # series
    hist         = "Mittlere erw. Produktion (zielwertbereinigt)",
    proj1        = "Szenario Produktion {study}: {name}",
    proj2        = "Produktionsszenario",
    corr         = "Minderproduktionskorrigiertes Produktionsszenario",
    tdot         = "Zielwert {t}",
    tline        = "Zielpfad {t} (linear ab 2025)",
    short        = "Lücke zum Zielpfad",
    surplus      = "Über Zielpfad",
    minder       = "Minderproduktion",
    gap          = "Differenz zum Zielpfad",
    # panels
    p1           = "1 · Szenario Produktion {study} und Zielwerte",
    p2           = "2 · Projektion korrigiert für Minderproduktion nach Szenario {sz}",
    p3           = "3 · Zielpfad ab 2025 vs. minderproduktionskorrigiertes Produktionsszenario",
    # boxes
    vb_proj      = "Szenario Produktion",
    vb_loss      = "Minderproduktion",
    vb_corr      = "Korrigiert / Zielpfad",
    vb_short     = "Lücke zum Zielpfad",
    vb_surplus   = "Über Zielpfad",
    req_title    = "Nötiger Zubau pro Jahr bis {T}, um linear auf Ziel zu kommen",
    req_sub      = "netto {net} + Ausgleich weiterer Minderproduktion {loss} · Szenario sieht vor: {scen}",
    req_done     = "Letztes Zieljahr ({T}) erreicht",
    req_done_sub = "Differenz zum Zielwert: {gap}",
    slope_title  = "Mittlerer Zubau pro Jahr gemäss Zielpfad (Steigung)",
    slope_none   = "nach {T}: Zielwert gehalten",
    per_year     = "TWh/a",
    # bridge
    b_start      = "Produktion 2025",
    b_start_a    = "Ist 2025",
    b_growth     = "Zubau Szenario",
    b_loss       = "Minderproduktion",
    b_corr       = "Korrigiert {yr}",
    b_target     = "Zielpfad {yr}",
    b_title      = "Von 2025 bis {yr}: {proj} · {sz} · Ziel {t}",
    m_title      = "Differenz korrigiertes Szenario minus Zielpfad {t}, Jahr {yr} (TWh)",
    notes        = "Hinweise, Quellen und Lesehilfe",
    src_short    = "Quellen: BFE Energieperspektiven 2050+; EnG Art. 2 Abs. 2; Restwasser-Szenarien Sz1-Sz4 [Quelle ergänzen]"
  ),
  fr = list(
    title        = "Force hydraulique : scénarios de production, pertes de production et trajectoire cible",
    lang         = "Sprache / Langue",
    proj         = "Scénario de production (Perspectives énergétiques 2050+)",
    sz           = "Perte de production selon scénario débits résiduels",
    target       = "Valeur cible",
    target_p     = "Cible incl. perte de production (+1,47 TWh)",
    target_p_note= "La correction Sz déduit déjà la perte de production. Avec +1,47 TWh, elle serait comptée deux fois.",
    year         = "Année",
    mid          = "Afficher le panneau 2",
    sz_rel       = "Compter la perte de production à partir de 2025",
    anchor       = "Ancrer le scénario sur la production 2025",
    sz_note      = "Les valeurs Sz sont des GWh cumulés ; 2025 contient déjà env. 0,91 TWh.",
    tab_time     = "Évolution",
    tab_bridge   = "Pont",
    tab_matrix   = "Matrice des scénarios",
    download     = "Télécharger",
    hist         = "Production moyenne attendue (corrigée selon la valeur cible)",
    proj1        = "Scénario production {study} : {name}",
    proj2        = "Scénario de production",
    corr         = "Scénario de production corrigé des pertes",
    tdot         = "Valeur cible {t}",
    tline        = "Trajectoire cible {t} (linéaire dès 2025)",
    short        = "Écart par rapport à la trajectoire",
    surplus      = "Au-dessus de la trajectoire",
    minder       = "Perte de production",
    gap          = "Écart par rapport à la trajectoire",
    p1           = "1 · Scénario production {study} et valeurs cibles",
    p2           = "2 · Projection corrigée des pertes de production selon le scénario {sz}",
    p3           = "3 · Trajectoire cible dès 2025 vs scénario de production corrigé des pertes",
    vb_proj      = "Scénario de production",
    vb_loss      = "Perte de production",
    vb_corr      = "Corrigé / trajectoire",
    vb_short     = "Écart par rapport à la trajectoire",
    vb_surplus   = "Au-dessus de la trajectoire",
    req_title    = "Ajout annuel nécessaire jusqu'en {T} pour rejoindre la cible de manière linéaire",
    req_sub      = "net {net} + compensation des pertes futures {loss} · le scénario prévoit : {scen}",
    req_done     = "Dernière année cible ({T}) atteinte",
    req_done_sub = "Écart par rapport à la cible : {gap}",
    slope_title  = "Ajout annuel moyen selon la trajectoire cible (pente)",
    slope_none   = "après {T} : valeur cible maintenue",
    per_year     = "TWh/an",
    b_start      = "Production 2025",
    b_start_a    = "Effectif 2025",
    b_growth     = "Développement scénario",
    b_loss       = "Perte de production",
    b_corr       = "Corrigé {yr}",
    b_target     = "Trajectoire {yr}",
    b_title      = "De 2025 à {yr} : {proj} · {sz} · cible {t}",
    m_title      = "Écart scénario corrigé moins trajectoire {t}, année {yr} (TWh)",
    notes        = "Remarques, sources et aide à la lecture",
    src_short    = "Sources : OFEN Perspectives énergétiques 2050+ ; LEne art. 2 al. 2 ; scénarios débits résiduels Sz1-Sz4 [source à compléter]"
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

TARGET_LABELS <- list(
  de = c(ES2050 = "ES2050", Mantelerlass = "Mantelerlass"),
  fr = c(ES2050 = "SE2050", Mantelerlass = "Acte modificateur unique")
)

# ---- Notes panel (HTML) ----------------------------------------------------
NOTES <- list(
  de = list(
    list(title = "Quellen", body = '
<ul>
<li><b>Produktionsszenarien</b> (WWB, Zero Basis/A/B/C; KKW-Laufzeit 50 bzw. 60 Jahre):
Bundesamt für Energie BFE, <i>Energieperspektiven 2050+</i>, Prognos AG, TEP Energy GmbH, INFRAS AG, 2020/2021.
<a href="https://www.bfe.admin.ch/bfe/de/home/politik/energieperspektiven-2050-plus.html" target="_blank">bfe.admin.ch</a></li>
<li><b>Zielwert ES2050</b>: Richtwert 37 400 GWh im Jahr 2035, Energiegesetz (EnG, SR 730.0) vom 30.9.2016, Art. 2 Abs. 2 (ursprüngliche Fassung).</li>
<li><b>Zielwert Mantelerlass</b>: Bundesgesetz über eine sichere Stromversorgung mit erneuerbaren Energien
(Parlament 29.9.2023, Volksabstimmung 9.6.2024); EnG Art. 2 Abs. 2: mindestens 37 900 GWh (2035) und 39 200 GWh (2050).
<a href="https://www.fedlex.admin.ch/eli/cc/2017/762/de" target="_blank">fedlex.admin.ch</a></li>
<li><b>Minderproduktion Sz1–Sz4</b> (Restwasser): [Studie / Quelle ergänzen].</li>
<li><b>Mittlere erwartete Produktion 2000–2025</b> (zielwertbereinigt): [Quelle ergänzen].</li>
<li>Datengrundlage: <code>Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx</code>, Blatt <code>main_table</code>.</li>
</ul>'),
    list(title = "Lesehilfe Panel 1", body = '
<p>Absolute Jahresproduktion in TWh. Schwarz: mittlere erwartete Produktion 2000–2025.
Blau: das gewählte Produktionsszenario der Energieperspektiven 2050+, ohne Abzug der Restwasser-Minderproduktion.
Die Punkte sind die gesetzlichen Zielwerte ohne Minderproduktion (ES2050 2035; Mantelerlass 2035 und 2050).
Liegt die blaue Linie unter einem Punkt, erreicht das Szenario den Zielwert schon vor jeder Minderproduktion nicht.</p>'),
    list(title = "Lesehilfe Panel 2", body = '
<p>Hellblau: Produktionsszenario wie in Panel 1. Dunkelblau: dasselbe Szenario minus die Minderproduktion des gewählten
Restwasser-Szenarios (Sz1–Sz4). Der vertikale Abstand der beiden Linien ist die Minderproduktion im jeweiligen Jahr (Tooltip).</p>'),
    list(title = "Lesehilfe Panel 3", body = '
<p>Rot: gerade Linie von der Produktion 2025 zu den Zielwerten (Zielpfad), nach dem letzten Zieljahr konstant.
Dunkelblau: minderproduktionskorrigiertes Produktionsszenario. Rote Fläche: das Szenario liegt unter dem Zielpfad (Lücke);
grüne Fläche: darüber. Die Flächen werden mit dem Play-Knopf Jahr für Jahr aufgebaut.</p>'),
    list(title = "Kennzahlen unter der Grafik", body = '
<p><b>Nötiger Zubau pro Jahr</b>: Jahresproduktion, die ab dem gewählten Jahr jedes Jahr dazukommen muss, damit das
korrigierte Szenario linear den nächsten Zielwert erreicht. Netto = (Zielwert − korrigierte Produktion) / verbleibende Jahre;
dazu kommt der Ausgleich der Minderproduktion, die bis zum Zieljahr gemäss Sz-Szenario noch anfällt.
Zum Vergleich: der mittlere jährliche Zuwachs, den das unkorrigierte Szenario im selben Zeitraum vorsieht.
Es handelt sich um Produktion (TWh/a), nicht um installierte Leistung.</p>
<p><b>Mittlerer Zubau gemäss Zielpfad</b>: Steigung der Zielgeraden, getrennt für 2025–2035 und 2035–2050.
Der Abschnitt des aktuellen Jahres ist hervorgehoben.</p>'),
    list(title = "Annahmen", body = '
<ul>
<li>Sz-Werte sind kumulierte GWh und werden in TWh umgerechnet. Standard: nur die zusätzliche Minderproduktion ab 2025 wird abgezogen.</li>
<li>Der Zielpfad startet bei der mittleren erwarteten Produktion 2025 (36.724 TWh).</li>
<li>Die Zielwerte „+1.47 TWh“ zählen die Minderproduktion zusammen mit der Sz-Korrektur doppelt und sind deshalb standardmässig aus.</li>
</ul>')
  ),
  fr = list(
    list(title = "Sources", body = '
<ul>
<li><b>Scénarios de production</b> (PPA, ZÉRO Base/A/B/C ; durée d\'exploitation des centrales nucléaires 50 ou 60 ans) :
Office fédéral de l\'énergie OFEN, <i>Perspectives énergétiques 2050+</i>, Prognos AG, TEP Energy GmbH, INFRAS AG, 2020/2021.
<a href="https://www.bfe.admin.ch/bfe/fr/home/politique/perspectives-energetiques-2050-plus.html" target="_blank">bfe.admin.ch</a></li>
<li><b>Valeur cible SE2050</b> : valeur indicative de 37 400 GWh en 2035, loi sur l\'énergie (LEne, RS 730.0) du 30.9.2016, art. 2 al. 2 (version initiale).</li>
<li><b>Valeur cible acte modificateur unique</b> : loi fédérale relative à un approvisionnement en électricité sûr reposant sur des énergies renouvelables
(Parlement 29.9.2023, votation populaire 9.6.2024) ; LEne art. 2 al. 2 : au moins 37 900 GWh (2035) et 39 200 GWh (2050).
<a href="https://www.fedlex.admin.ch/eli/cc/2017/762/fr" target="_blank">fedlex.admin.ch</a></li>
<li><b>Pertes de production Sz1–Sz4</b> (débits résiduels) : [étude / source à compléter].</li>
<li><b>Production moyenne attendue 2000–2025</b> (corrigée selon la valeur cible) : [source à compléter].</li>
<li>Données : <code>Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx</code>, feuille <code>main_table</code>.</li>
</ul>'),
    list(title = "Aide à la lecture, panneau 1", body = '
<p>Production annuelle absolue en TWh. Noir : production moyenne attendue 2000–2025.
Bleu : le scénario de production choisi des Perspectives énergétiques 2050+, sans déduction des pertes liées aux débits résiduels.
Les points sont les valeurs cibles légales sans pertes (SE2050 2035 ; acte modificateur unique 2035 et 2050).
Si la ligne bleue passe sous un point, le scénario manque la cible avant même toute perte de production.</p>'),
    list(title = "Aide à la lecture, panneau 2", body = '
<p>Bleu clair : scénario de production comme au panneau 1. Bleu foncé : le même scénario moins les pertes du scénario
débits résiduels choisi (Sz1–Sz4). L\'écart vertical entre les deux lignes correspond à la perte de production de l\'année (infobulle).</p>'),
    list(title = "Aide à la lecture, panneau 3", body = '
<p>Rouge : droite reliant la production 2025 aux valeurs cibles (trajectoire cible), constante après la dernière année cible.
Bleu foncé : scénario de production corrigé des pertes. Surface rouge : le scénario est sous la trajectoire (écart) ;
surface verte : au-dessus. Les surfaces se construisent année après année avec le bouton lecture.</p>'),
    list(title = "Indicateurs sous le graphique", body = '
<p><b>Ajout annuel nécessaire</b> : production annuelle à ajouter chaque année à partir de l\'année choisie pour que le
scénario corrigé atteigne linéairement la prochaine valeur cible. Net = (valeur cible − production corrigée) / années restantes ;
s\'y ajoute la compensation des pertes encore attendues jusqu\'à l\'année cible selon le scénario Sz.
À titre de comparaison : la croissance annuelle moyenne prévue par le scénario non corrigé sur la même période.
Il s\'agit de production (TWh/an), pas de puissance installée.</p>
<p><b>Ajout moyen selon la trajectoire</b> : pente de la droite cible, séparément pour 2025–2035 et 2035–2050.
Le segment de l\'année en cours est mis en évidence.</p>'),
    list(title = "Hypothèses", body = '
<ul>
<li>Les valeurs Sz sont des GWh cumulés, convertis en TWh. Par défaut, seule la perte supplémentaire depuis 2025 est déduite.</li>
<li>La trajectoire cible part de la production moyenne attendue 2025 (36,724 TWh).</li>
<li>Les cibles « +1,47 TWh » compteraient les pertes deux fois avec la correction Sz ; elles sont donc désactivées par défaut.</li>
</ul>')
  )
)

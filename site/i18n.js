// Alle Texte DE / FR. {x}-Platzhalter werden im Code ersetzt.
// Toutes les chaînes DE / FR. Les {x} sont remplacés dans le code.

window.STUDY = { de: 'EP2050+', fr: 'PE2050+' };

window.TR = {
  de: {
    title: 'Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad',
    proj: 'Produktionsszenario (Energieperspektiven 2050+)',
    sz: 'Minderproduktion nach Restwasser-Szenario',
    sz_rel: 'Minderproduktion erst ab 2025 zählen',
    sz_note: 'Sz-Werte sind kumulierte GWh; 2025 sind bereits rund 0.91 TWh enthalten.',
    about: 'Zu den gewählten Szenarien',
    about_src: 'Quellen: BFE (2020), Energieperspektiven 2050+, Kurzbericht;',
    about_src2: 'Restwasser-Szenarien: Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2).',
    year: 'Jahr', play: 'Abspielen', pause: 'Pause',
    tab_time: 'Zeitverlauf', tab_bridge: 'kumuliert', tab_matrix: 'Matrix',
    hist: 'Mittlere erw. Produktion (zielwertbereinigt)',
    proj1: 'Szenario Produktion {study}: {name}',
    proj2: 'Produktionsszenario',
    corr: 'Minderproduktionskorrigiertes Produktionsszenario',
    tdot: 'Zielwert Mantelerlass',
    tline: 'Zielpfad Mantelerlass (linear ab 2025)',
    short: 'Lücke zum Zielpfad',
    minder: 'Minderproduktion',
    gap: 'Differenz zum Zielpfad',
    p1: '1 · Produktion: Szenario und minderproduktionskorrigiert',
    p2: '2 · Lücke zum Zielpfad Mantelerlass',
    vb_proj: 'Szenario Produktion',
    vb_loss: 'Minderproduktion im Jahr {yr} ggü. Produktionsszenario',
    vb_gap: 'Gesamtlücke im Jahr {yr}: Zielwert minus minderproduktionskorrigiertes Produktionsszenario',
    req_title: 'Nötiger Zubau pro Jahr bis {T}, um linear auf Ziel zu kommen',
    req_formula: '= (Zielwert {T} - minderproduktionskorrigierter Wert {y}) ÷ ({T} - {y}) + (Minderproduktion {T} - Minderproduktion {y}) ÷ ({T} - {y})',
    req_numbers: '= ({tv} - {cv}) ÷ {n} + ({lT} - {ly}) ÷ {n} = {net} + {add} = <b>{res}</b>',
    req_done: 'Zieljahr {T}: Zielwert minus minderproduktionskorrigiertes Produktionsszenario',
    req_done_formula: '= Zielwert {T} - minderproduktionskorrigierter Wert {T}',
    slope_title: 'Mittlerer Zubau pro Jahr gemäss Zielpfad (Steigung)',
    per_year: 'GWh',
    lab_year: '{yr}',
    lab_cum: 'kumuliert',
    ov_prod_val: '{v} im Jahr {yr}',
    ov_prod_delta: '{d} ggü. 2025',
    ov_prod_base: 'Produktion 2025: {v}',
    ov_loss: '{v} Minderproduktion {yr}<br>(Szenario minus korrigiert)',
    ov_gap: '{v} Gesamtlücke {yr}',
    ov_tpath: 'Zielpfad {yr}: {v}',
    ov_corr: 'korrigiert {yr}: {v}',
    ov_target: 'Zielwert {yr}: {v}',
    ov_steps: '<b>{n} Stufen × {v}</b> = je {net} netto (gelb) + {add} Ausgleich Minderproduktion (dunkelblau)',
    ov_min: 'min: Zielwert {yr} ({v})',
    ov_min0: 'min: Produktion {yr} ({v})',
    ov_max: 'max: Zielwert {yr} ({v})',
    ov_step: '{a}–{b}: {v} (Stufe {k} von {n})',
    ovname_prod: 'Szenario Produktion', ovname_loss: 'Minderproduktion im Jahr', ovname_gap: 'Gesamtlücke',
    ovname_req: 'Nötiger Zubau pro Jahr', ovname_slope: 'Mittlerer Zubau gemäss Zielpfad',
    dlg_title: 'Grafik herunterladen (1920×1080, 16:9)', dlg_current: 'aktuell', dlg_overlay: 'Hover-Overlay',
    dlg_none: 'ohne Overlay', dlg_cancel: 'Abbrechen', dlg_ok: 'Herunterladen',
    b_start: 'Produktion 2025',
    b_corr: 'Minderproduktionskorrigiertes Produktionsszenario {yr}',
    b_target: 'Zielpfad Mantelerlass {yr}',
    b_title: 'Kumuliert 2025–{yr}',
    m_title: 'Differenz minderproduktionskorrigiertes Szenario minus Zielpfad Mantelerlass, Jahr {yr} (TWh)',
    notes: 'Hinweise, Quellen und Lesehilfe',
    target_name: 'Zielwerte Mantelerlass',
    src_short: 'Quellen: BFE Monitoringberichte und Energieperspektiven 2050+; EnG Art. 2 Abs. 2; Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2)',
    download: 'Download',
    more: 'mehr', less: 'weniger', advanced: 'Erweitert',
    hover_hint: 'Fahren Sie über eine Kennzahl, um sie in der Grafik zu sehen.',
    lg_hist: 'Produktion 2000–2025', lg_proj: 'Szenario {study}', lg_corr: 'minderproduktionskorrigiert',
    lg_tdot: 'Zielwert Mantelerlass', lg_tline: 'Zielpfad', lg_short: 'Lücke',
    k_proj: 'Produktion {yr}', k_proj_d: 'Szenario Produktion {study}: {name}, ohne Minderproduktion.',
    k_loss: 'Minderproduktion {yr}', k_loss_d: 'Minderproduktion im Jahr {yr} gegenüber dem Produktionsszenario, nach {sz}.',
    k_gap: 'Lücke zum Zielpfad {yr}', k_gap_d: 'Gesamtlücke im Jahr {yr}: Zielwert minus minderproduktionskorrigiertes Produktionsszenario (positiv = Lücke).',
    k_req: 'Nötiger Zubau pro Jahr bis {T}', k_req_d: 'Um linear auf den Zielwert {T} zu kommen:',
    k_req_done: 'Lücke zum Zielwert {T}',
    k_slope: 'Zubau pro Jahr gemäss Zielpfad', k_slope_d: 'Steigung der Zielgeraden (mittlerer Zubau pro Jahr):',
    dlg_fmt: 'Format'
  },
  fr: {
    title: 'Force hydraulique : scénarios de production, pertes de production et trajectoire cible',
    proj: 'Scénario de production (Perspectives énergétiques 2050+)',
    sz: 'Perte de production selon scénario débits résiduels',
    sz_rel: 'Compter la perte de production à partir de 2025',
    sz_note: 'Les valeurs Sz sont des GWh cumulés ; 2025 contient déjà env. 0,91 TWh.',
    about: 'À propos des scénarios choisis',
    about_src: 'Sources : OFEN (2020), Perspectives énergétiques 2050+, rapport succinct ;',
    about_src2: 'scénarios débits résiduels : Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2).',
    year: 'Année', play: 'Lecture', pause: 'Pause',
    tab_time: 'Évolution', tab_bridge: 'cumulé', tab_matrix: 'Matrice',
    hist: 'Production moyenne attendue (corrigée selon la valeur cible)',
    proj1: 'Scénario production {study} : {name}',
    proj2: 'Scénario de production',
    corr: 'Scénario de production corrigé des pertes',
    tdot: 'Valeur cible acte modificateur unique',
    tline: 'Trajectoire cible acte modificateur unique (linéaire dès 2025)',
    short: 'Écart par rapport à la trajectoire',
    minder: 'Perte de production',
    gap: 'Écart par rapport à la trajectoire',
    p1: '1 · Production : scénario et corrigé des pertes',
    p2: '2 · Écart par rapport à la trajectoire cible',
    vb_proj: 'Scénario de production',
    vb_loss: 'Perte de production en {yr} par rapport au scénario de production',
    vb_gap: 'Écart total en {yr} : valeur cible moins scénario de production corrigé des pertes',
    req_title: "Ajout annuel nécessaire jusqu'en {T} pour rejoindre la cible de manière linéaire",
    req_formula: '= (valeur cible {T} - valeur corrigée des pertes {y}) ÷ ({T} - {y}) + (perte de production {T} - perte de production {y}) ÷ ({T} - {y})',
    req_numbers: '= ({tv} - {cv}) ÷ {n} + ({lT} - {ly}) ÷ {n} = {net} + {add} = <b>{res}</b>',
    req_done: 'Année cible {T} : valeur cible moins scénario de production corrigé des pertes',
    req_done_formula: '= valeur cible {T} - valeur corrigée des pertes {T}',
    slope_title: 'Ajout annuel moyen selon la trajectoire cible (pente)',
    per_year: 'GWh',
    lab_year: '{yr}',
    lab_cum: 'cumulé',
    ov_prod_val: '{v} en {yr}',
    ov_prod_delta: '{d} par rapport à 2025',
    ov_prod_base: 'Production 2025 : {v}',
    ov_loss: '{v} perte de production {yr}<br>(scénario moins corrigé)',
    ov_gap: '{v} écart total {yr}',
    ov_tpath: 'Trajectoire {yr} : {v}',
    ov_corr: 'corrigé {yr} : {v}',
    ov_target: 'Valeur cible {yr} : {v}',
    ov_steps: '<b>{n} paliers × {v}</b> = {net} net (jaune) + {add} compensation des pertes (bleu foncé)',
    ov_min: 'min : valeur cible {yr} ({v})',
    ov_min0: 'min : production {yr} ({v})',
    ov_max: 'max : valeur cible {yr} ({v})',
    ov_step: '{a}–{b} : {v} (palier {k} sur {n})',
    ovname_prod: 'Scénario de production', ovname_loss: "Perte de production de l'année", ovname_gap: 'Écart total',
    ovname_req: 'Ajout annuel nécessaire', ovname_slope: 'Ajout moyen selon la trajectoire',
    dlg_title: 'Télécharger le graphique (1920×1080, 16:9)', dlg_current: 'actuelle', dlg_overlay: 'Superposition (survol)',
    dlg_none: 'sans superposition', dlg_cancel: 'Annuler', dlg_ok: 'Télécharger',
    b_start: 'Production 2025',
    b_corr: 'Scénario de production corrigé des pertes {yr}',
    b_target: 'Trajectoire cible {yr}',
    b_title: 'Cumulé 2025–{yr}',
    m_title: 'Écart scénario corrigé des pertes moins trajectoire cible, année {yr} (TWh)',
    notes: 'Remarques, sources et aide à la lecture',
    target_name: "Valeurs cibles de l'acte modificateur unique",
    src_short: 'Sources : OFEN rapports de monitoring et Perspectives énergétiques 2050+ ; LEne art. 2 al. 2 ; Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2)',
    download: 'Télécharger',
    more: 'plus', less: 'moins', advanced: 'Options',
    hover_hint: 'Survolez un indicateur pour le voir dans le graphique.',
    lg_hist: 'Production 2000–2025', lg_proj: 'Scénario {study}', lg_corr: 'corrigé des pertes',
    lg_tdot: 'Valeur cible', lg_tline: 'Trajectoire cible', lg_short: 'Écart',
    k_proj: 'Production {yr}', k_proj_d: 'Scénario production {study} : {name}, sans pertes de production.',
    k_loss: 'Perte de production {yr}', k_loss_d: 'Perte de production en {yr} par rapport au scénario de production, selon {sz}.',
    k_gap: 'Écart à la trajectoire {yr}', k_gap_d: 'Écart total en {yr} : valeur cible moins scénario de production corrigé des pertes (positif = écart).',
    k_req: "Ajout nécessaire par an jusqu'en {T}", k_req_d: 'Pour rejoindre linéairement la valeur cible {T} :',
    k_req_done: 'Écart à la valeur cible {T}',
    k_slope: 'Ajout annuel selon la trajectoire', k_slope_d: 'Pente de la droite cible (ajout annuel moyen) :',
    dlg_fmt: 'Format'
  }
};

window.PROJ_LABELS = {
  de: { WWB_KKW50: 'WWB KKW-50', WWB_KKW60: 'WWB KKW-60',
        Zero_Basis_KKW50: 'Zero Basis KKW-50', Zero_Basis_KKW60: 'Zero Basis KKW-60',
        Zero_A_KKW50: 'Zero A KKW-50', Zero_A_KKW60: 'Zero A KKW-60',
        Zero_B_KKW50: 'Zero B KKW-50', Zero_B_KKW60: 'Zero B KKW-60',
        Zero_C_KKW50: 'Zero C KKW-50', Zero_C_KKW60: 'Zero C KKW-60' },
  fr: { WWB_KKW50: 'PPA CN-50', WWB_KKW60: 'PPA CN-60',
        Zero_Basis_KKW50: 'ZÉRO Base CN-50', Zero_Basis_KKW60: 'ZÉRO Base CN-60',
        Zero_A_KKW50: 'ZÉRO A CN-50', Zero_A_KKW60: 'ZÉRO A CN-60',
        Zero_B_KKW50: 'ZÉRO B CN-50', Zero_B_KKW60: 'ZÉRO B CN-60',
        Zero_C_KKW50: 'ZÉRO C CN-50', Zero_C_KKW60: 'ZÉRO C CN-60' }
};

window.SZ_LABELS = {
  de: { Sz1_Anforderungen_wie_bisher: 'Sz1: Anforderungen wie bisher',
        Sz2_erhoehte_Anforderung_Mindestwassertiefe: 'Sz2: erhöhte Anforderung Mindestwassertiefe',
        Sz3_erhoehte_Anforderungen_Auen: 'Sz3: erhöhte Anforderungen Auen',
        Sz4_simultan_dynamische_Dotation: 'Sz4: simultan dynamische Dotation' },
  fr: { Sz1_Anforderungen_wie_bisher: 'Sz1 : exigences inchangées',
        Sz2_erhoehte_Anforderung_Mindestwassertiefe: "Sz2 : exigences accrues de profondeur d'eau minimale",
        Sz3_erhoehte_Anforderungen_Auen: 'Sz3 : exigences accrues pour les zones alluviales',
        Sz4_simultan_dynamische_Dotation: 'Sz4 : dotation dynamique simultanée' }
};


// ---- Kurzbeschreibung unter den Auswahlfeldern (eine Zeile) ----------------
window.SCEN_SHORT = {
  de: { Zero_Basis: 'Netto-Null bis 2050, starke Elektrifizierung, rascher Ausbau der Erneuerbaren',
        Zero_A: 'wie ZERO Basis, noch stärkere Elektrifizierung',
        Zero_B: 'wie ZERO Basis, mehr Biogas, synthetische Gase und Wasserstoff',
        Zero_C: 'wie ZERO Basis, mehr Wärmenetze und flüssige erneuerbare Brenn- und Treibstoffe',
        WWB: 'nur bis Ende 2018 beschlossene Massnahmen (Referenz)',
        KKW50: 'KKW-Laufzeit 50 Jahre', KKW60: 'KKW-Laufzeit 60 Jahre',
        Sz1_Anforderungen_wie_bisher: 'bisherige Vollzugspraxis fortgeführt (untere Grenze)',
        Sz2_erhoehte_Anforderung_Mindestwassertiefe: 'zusätzlich Mindestwassertiefe für Forellen (12–15 %)',
        Sz3_erhoehte_Anforderungen_Auen: 'zusätzlich strengere Anforderungen in Auen von nationaler Bedeutung',
        Sz4_simultan_dynamische_Dotation: 'normativ: rund 30 % des natürlichen Abflusses (obere Referenz)' },
  fr: { Zero_Basis: 'zéro net en 2050, forte électrification, développement rapide des renouvelables',
        Zero_A: 'comme ZÉRO Base, électrification encore plus forte',
        Zero_B: "comme ZÉRO Base, plus de biogaz, de gaz synthétiques et d'hydrogène",
        Zero_C: 'comme ZÉRO Base, plus de réseaux de chaleur et de combustibles liquides renouvelables',
        WWB: 'seules les mesures décidées fin 2018 (référence)',
        KKW50: 'centrales nucléaires 50 ans', KKW60: 'centrales nucléaires 60 ans',
        Sz1_Anforderungen_wie_bisher: "pratique d'exécution actuelle prolongée (limite inférieure)",
        Sz2_erhoehte_Anforderung_Mindestwassertiefe: "en plus, profondeur d'eau minimale pour les truites (12–15 %)",
        Sz3_erhoehte_Anforderungen_Auen: "en plus, exigences accrues dans les zones alluviales d'importance nationale",
        Sz4_simultan_dynamische_Dotation: 'normatif : env. 30 % du débit naturel (référence supérieure)' }
};

// ---- Szenariobeschreibungen (Langtext hinter «mehr») -----------------------------------
// Gekürzt nach BFE (2020), Energieperspektiven 2050+, Kurzbericht.
window.SCEN_TEXT = {
  de: {
    Zero_Basis: '<b>ZERO Basis</b> erreicht Netto-Null bis 2050: Die Energieeffizienz wird rasch und umfassend gesteigert, das Energiesystem stark elektrifiziert (Elektrofahrzeuge, Wärmepumpen, erneuerbare Wärmenetze). Biomasse wird deutlich mehr genutzt, strombasierte Energieträger werden ab 2045 bedeutender. Die inländische erneuerbare Stromproduktion wird so schnell ausgebaut, dass 2050 eine ausgeglichene Jahresbilanz erreicht wird. Restemissionen werden mit CO₂-Abscheidung und Negativemissionstechnologien ausgeglichen.',
    Zero_A: '<b>ZERO A</b>: wie ZERO Basis (Netto-Null bis 2050), aber mit einer noch stärkeren Elektrifizierung des Energiesystems.',
    Zero_B: '<b>ZERO B</b>: wie ZERO Basis (Netto-Null bis 2050), aber mit schwächerer Elektrifizierung; Biogas, synthetische Gase und Wasserstoff spielen eine stärkere Rolle.',
    Zero_C: '<b>ZERO C</b>: wie ZERO Basis (Netto-Null bis 2050), aber mit schwächerer Elektrifizierung; Wärmenetze sowie flüssige biogene und synthetische Brenn- und Treibstoffe spielen eine stärkere Rolle.',
    WWB: '<b>Weiter wie bisher (WWB)</b>: Es gelten nur die bis Ende 2018 in Kraft gesetzten Massnahmen der Energie- und Klimapolitik; das totalrevidierte CO₂-Gesetz und neue Instrumente sind nicht berücksichtigt. Die Technik entwickelt sich gemäss autonomem Fortschritt. WWB dient als Vergleich zu ZERO, um den zusätzlichen Handlungsbedarf bis 2050 aufzuzeigen.',
    KKW50: '<b>KKW-50</b>: Die bestehenden Kernkraftwerke werden nach 50 Betriebsjahren stillgelegt; das jüngste (Leibstadt) geht damit um 2034 vom Netz. Die wegfallende Produktion muss früher ersetzt werden.',
    KKW60: '<b>KKW-60</b>: Die bestehenden Kernkraftwerke laufen 60 Jahre; Leibstadt bleibt damit bis um 2044 am Netz, was den Ersatzbedarf zeitlich nach hinten verschiebt.'
  },
  fr: {
    Zero_Basis: '<b>ZÉRO Base</b> atteint le zéro net d\'ici 2050 : l\'efficacité énergétique progresse rapidement et largement, le système énergétique est fortement électrifié (véhicules électriques, pompes à chaleur, réseaux de chaleur renouvelables). La biomasse est nettement plus utilisée, les agents énergétiques à base d\'électricité gagnent en importance dès 2045. La production indigène d\'électricité renouvelable est développée assez vite pour atteindre un bilan annuel équilibré en 2050. Les émissions résiduelles sont compensées par le captage du CO₂ et des technologies d\'émissions négatives.',
    Zero_A: '<b>ZÉRO A</b> : comme ZÉRO Base (zéro net d\'ici 2050), mais avec une électrification encore plus forte du système énergétique.',
    Zero_B: '<b>ZÉRO B</b> : comme ZÉRO Base (zéro net d\'ici 2050), mais avec une électrification plus faible ; le biogaz, les gaz synthétiques et l\'hydrogène jouent un rôle plus important.',
    Zero_C: '<b>ZÉRO C</b> : comme ZÉRO Base (zéro net d\'ici 2050), mais avec une électrification plus faible ; les réseaux de chaleur ainsi que les combustibles et carburants liquides biogènes et synthétiques jouent un rôle plus important.',
    WWB: '<b>Poursuite de la politique actuelle (PPA)</b> : seules les mesures de politique énergétique et climatique en vigueur fin 2018 s\'appliquent ; la loi sur le CO₂ révisée et les nouveaux instruments ne sont pas pris en compte. La technique suit le progrès autonome. Le scénario sert de comparaison avec ZÉRO pour montrer les efforts supplémentaires nécessaires d\'ici 2050.',
    KKW50: '<b>CN-50</b> : les centrales nucléaires existantes sont mises hors service après 50 ans d\'exploitation ; la plus récente (Leibstadt) quitte ainsi le réseau vers 2034. Sa production doit être remplacée plus tôt.',
    KKW60: '<b>CN-60</b> : les centrales nucléaires existantes fonctionnent 60 ans ; Leibstadt reste ainsi en service jusque vers 2044, ce qui repousse le besoin de remplacement.'
  }
};
// Restwasser-Szenarien, gekürzt nach Blum, Weinberg & Lanz (2026), hydrosuisse Journal 118 (2), Kap. 3.6
window.SZ_TEXT = {
  de: {
    Sz1_Anforderungen_wie_bisher: '<b>Sz1 «Anforderungen wie bisher»</b> führt die bisherige Vollzugspraxis bei Konzessionserneuerungen (Art. 31–33 GSchG) fort: Die mittlere Energieeinbusse der 36 seit 1992 umgesetzten Konzessionserneuerungen (rund 9,6 % der betroffenen Jahresproduktion) wird auf alle künftigen Erneuerungen übertragen, inklusive der bisherigen Ausnahmen nach Art. 32 GSchG (z. B. Schutz- und Nutzungsplanungen). Weder Verschärfung noch Lockerung; die Studie wertet Sz1 als untere Grenze der künftig zu erwartenden Minderproduktion.',
    Sz2_erhoehte_Anforderung_Mindestwassertiefe: '<b>Sz2 «Erhöhte Anforderungen Mindestwassertiefe»</b> baut auf Sz1 auf, verlangt aber gemäss den BAFU-Empfehlungen (Dönni 2016) eine ganzjährig durchgehende Mindestwassertiefe für die Wanderung von Bach- und Seeforellen. Für Kraftwerke im (potenziellen) Verbreitungsgebiet wird pauschal eine Minderproduktion von 12 % (Bachforelle) bzw. 15 % (Seeforelle) angesetzt.',
    Sz3_erhoehte_Anforderungen_Auen: '<b>Sz3 «Erhöhte Anforderungen Auen»</b> baut auf Sz1 auf, mit strengeren Anforderungen für Auen von nationaler Bedeutung: Verbleiben heute weniger als 20 % des natürlichen Abflusses, wird für den auenrelevanten Produktionsanteil eine Minderproduktion von 40 % angesetzt, bei 20–40 % eine von 20 %. Wo die Anforderungen aus Sz2 strenger sind, gilt Sz2.',
    Sz4_simultan_dynamische_Dotation: '<b>Sz4 «Simultan dynamische Dotierung»</b> ist ein vereinfachtes, stark normatives Szenario: Bei allen künftigen Konzessionserneuerungen verbleiben ganzjährig rund 30 % des natürlichen Abflusses im Gewässer, was zu einer Minderproduktion von rund 30 % der betroffenen Produktion führt. Keine realistische Prognose, sondern obere Referenzgrösse.'
  },
  fr: {
    Sz1_Anforderungen_wie_bisher: '<b>Sz1 « Exigences actuelles »</b> prolonge la pratique d\'exécution actuelle lors des renouvellements de concession (art. 31–33 LEaux) : la perte d\'énergie moyenne des 36 renouvellements réalisés depuis 1992 (env. 9,6 % de la production annuelle concernée) est appliquée à tous les renouvellements futurs, y compris les dérogations selon l\'art. 32 LEaux (p. ex. planifications de protection et d\'utilisation). Ni durcissement ni assouplissement ; l\'étude considère Sz1 comme la limite inférieure des pertes futures.',
    Sz2_erhoehte_Anforderung_Mindestwassertiefe: '<b>Sz2 « Exigences accrues de profondeur d\'eau minimale »</b> se fonde sur Sz1, mais exige, selon les recommandations de l\'OFEV (Dönni 2016), une profondeur d\'eau minimale continue toute l\'année pour la migration des truites de rivière et de lac. Pour les centrales situées dans l\'aire de répartition (potentielle), une perte forfaitaire de 12 % (truite de rivière) ou 15 % (truite de lac) est retenue.',
    Sz3_erhoehte_Anforderungen_Auen: '<b>Sz3 « Exigences accrues pour les zones alluviales »</b> se fonde sur Sz1, avec des exigences plus strictes pour les zones alluviales d\'importance nationale : s\'il reste aujourd\'hui moins de 20 % du débit naturel, une perte de 40 % est retenue pour la part de production concernée, entre 20 et 40 % une perte de 20 %. Si les exigences de Sz2 sont plus strictes, Sz2 s\'applique.',
    Sz4_simultan_dynamische_Dotation: '<b>Sz4 « Dotation dynamique simultanée »</b> est un scénario simplifié et fortement normatif : lors de tous les renouvellements futurs, env. 30 % du débit naturel restent dans le cours d\'eau toute l\'année, ce qui entraîne une perte d\'env. 30 % de la production concernée. Il ne s\'agit pas d\'une prévision réaliste mais d\'une valeur de référence supérieure.'
  }
};

// ---- Hinweise pro Tab (zugeklappt; Quellen an zweitletzter Stelle) -----------
var SRC = {
  de: { title: 'Quellen', body: '<ul>' +
    '<li><b>Produktion 2000–2025</b> (mittlere erwartete Produktion, zielwertbereinigt): Bundesamt für Energie BFE, Monitoringberichte Energiestrategie 2050. <a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieversorgung-07044-07058-index.html" target="_blank" rel="noopener">pubdb.bfe.admin.ch</a></li>' +
    '<li><b>Produktionsszenarien</b> (WWB, ZERO Basis/A/B/C; KKW-Laufzeit 50 bzw. 60 Jahre): BFE, Energieperspektiven 2050+, detaillierte Szenarienergebnisse (Prognos, TEP Energy, INFRAS, 2020/2021). <a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieperspektiven2050plus" target="_blank" rel="noopener">pubdb.bfe.admin.ch</a></li>' +
    '<li><b>Minderproduktion Sz1–Sz4</b> (Restwasser): Blum, Manuel; Weinberg, Lia; Lanz, Sarah (2026). Produktionsminderung aufgrund Restwasserbestimmungen: Aktualisierung der Studie aus dem Jahr 2018. <i>hydrosuisse Journal</i> 118 (2), S. 5–16.</li>' +
    '<li><b>Zielwerte Mantelerlass</b>: Bundesgesetz über eine sichere Stromversorgung mit erneuerbaren Energien (Volksabstimmung 9.6.2024); Energiegesetz (EnG, SR 730.0) Art. 2 Abs. 2: mindestens 37 900 GWh (2035) und 39 200 GWh (2050). <a href="https://www.fedlex.admin.ch/eli/cc/2017/762/de" target="_blank" rel="noopener">fedlex.admin.ch</a></li>' +
    '</ul>' },
  fr: { title: 'Sources', body: '<ul>' +
    '<li><b>Production 2000–2025</b> (production moyenne attendue, corrigée selon la valeur cible) : Office fédéral de l\'énergie OFEN, rapports de monitoring de la Stratégie énergétique 2050. <a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieversorgung-07044-07058-index.html" target="_blank" rel="noopener">pubdb.bfe.admin.ch</a></li>' +
    '<li><b>Scénarios de production</b> (PPA, ZÉRO Base/A/B/C ; durée d\'exploitation des centrales nucléaires 50 ou 60 ans) : OFEN, Perspectives énergétiques 2050+, résultats détaillés des scénarios (Prognos, TEP Energy, INFRAS, 2020/2021). <a href="https://pubdb.bfe.admin.ch/de/sammlungen/energieperspektiven2050plus" target="_blank" rel="noopener">pubdb.bfe.admin.ch</a></li>' +
    '<li><b>Pertes de production Sz1–Sz4</b> (débits résiduels) : Blum, Manuel ; Weinberg, Lia ; Lanz, Sarah (2026). Produktionsminderung aufgrund Restwasserbestimmungen: Aktualisierung der Studie aus dem Jahr 2018. <i>hydrosuisse Journal</i> 118 (2), p. 5–16.</li>' +
    '<li><b>Valeurs cibles de l\'acte modificateur unique</b> : loi fédérale relative à un approvisionnement en électricité sûr reposant sur des énergies renouvelables (votation populaire du 9.6.2024) ; loi sur l\'énergie (LEne, RS 730.0) art. 2 al. 2 : au moins 37 900 GWh (2035) et 39 200 GWh (2050). <a href="https://www.fedlex.admin.ch/eli/cc/2017/762/fr" target="_blank" rel="noopener">fedlex.admin.ch</a></li>' +
    '</ul>' }
};
var ASSUME = {
  de: { title: 'Annahmen', body: '<ul>' +
    '<li>Die Produktionsszenarien sind auf die mittlere erwartete Produktion 2025 (36.724 TWh) verankert: Ab 2025 wird nur der Zuwachs des Szenarios übernommen.</li>' +
    '<li>Sz-Werte sind kumulierte GWh und werden in TWh umgerechnet. Standard: nur die zusätzliche Minderproduktion ab 2025 wird abgezogen.</li>' +
    '<li>Der Zielpfad ist eine Gerade von der Produktion 2025 zu den Zielwerten des Mantelerlasses 2035 und 2050. Die Auswertung endet 2050, da danach keine Zielwerte bestehen.</li>' +
    '</ul>' },
  fr: { title: 'Hypothèses', body: '<ul>' +
    '<li>Les scénarios de production sont ancrés sur la production moyenne attendue 2025 (36,724 TWh) : seule la croissance du scénario dès 2025 est reprise.</li>' +
    '<li>Les valeurs Sz sont des GWh cumulés, convertis en TWh. Par défaut, seule la perte supplémentaire depuis 2025 est déduite.</li>' +
    '<li>La trajectoire cible est une droite reliant la production 2025 aux valeurs cibles de l\'acte modificateur unique 2035 et 2050. L\'analyse s\'arrête en 2050, faute de valeurs cibles au-delà.</li>' +
    '</ul>' }
};
window.NOTES = {
  de: {
    time: [
      { title: 'Lesehilfe Panel 1', body: '<p>Absolute Jahresproduktion in TWh. Grau: mittlere erwartete Produktion 2000–2025. Türkis: das gewählte Produktionsszenario der Energieperspektiven 2050+. Dunkelblau: dasselbe Szenario minus die Minderproduktion des gewählten Restwasser-Szenarios (Sz1–Sz4); der vertikale Abstand der beiden Linien ist die Minderproduktion im jeweiligen Jahr (Tooltip). Die grünen Punkte sind die Zielwerte des Mantelerlasses (2035 und 2050).</p>' },
      { title: 'Lesehilfe Panel 2', body: '<p>Grün: gerade Linie von der Produktion 2025 zu den Zielwerten 2035 und 2050 (Zielpfad). Dunkelblau: minderproduktionskorrigiertes Produktionsszenario. Gelbe Fläche: Lücke zwischen Szenario und Zielpfad; sie wird mit dem Play-Knopf Jahr für Jahr aufgebaut. Die Kennzahl „Lücke zum Zielpfad“ zeigt im gewählten Jahr Zielpfad minus korrigiertes Szenario (positiv = Lücke).</p><p>Bei den Kennzahlen: der jährliche Zubau (GWh pro Jahr), der ab dem gewählten Jahr nötig wäre, um den nächsten Zielwert linear zu erreichen: die verbleibende Lücke zum Zielwert, verteilt auf die restlichen Jahre, plus die gemäss Restwasser-Szenario bis zum Zieljahr noch anfallende Minderproduktion, ebenfalls pro Jahr. Die Formel mit den aktuellen Werten erscheint, wenn man über die Kennzahl fährt. Daneben die Steigung des Zielpfads.</p>' }
    ],
    bridge: [
      { title: 'Lesehilfe', body: '<p>Die Grafik zerlegt die Entwicklung von 2025 bis zum gewählten Jahr: Ausgangspunkt ist die Produktion 2025; hinzu kommt der Zuwachs des Produktionsszenarios, abgezogen wird die Minderproduktion des Restwasser-Szenarios. Das Ergebnis ist das minderproduktionskorrigierte Produktionsszenario. Der Pfeil zeigt die Differenz zum Zielpfad im selben Jahr.</p>' }
    ],
    matrix: [
      { title: 'Lesehilfe', body: '<p>Jede Zelle zeigt für das gewählte Jahr die Differenz zwischen dem minderproduktionskorrigierten Produktionsszenario und dem Zielpfad, für alle Kombinationen aus Produktionsszenario (Zeilen) und Restwasser-Szenario (Spalten). Dunkelblau: unter dem Zielpfad, grün: darüber. Die gewählte Kombination ist petrolfarben umrandet. Mit dem Play-Knopf lässt sich verfolgen, wie sich die Lücken über die Zeit entwickeln.</p>' }
    ]
  },
  fr: {
    time: [
      { title: 'Aide à la lecture, panneau 1', body: '<p>Production annuelle absolue en TWh. Gris : production moyenne attendue 2000–2025. Turquoise : le scénario de production choisi des Perspectives énergétiques 2050+. Bleu foncé : le même scénario moins les pertes du scénario débits résiduels choisi (Sz1–Sz4) ; l\'écart vertical entre les deux lignes correspond à la perte de production de l\'année (infobulle). Les points verts sont les valeurs cibles de l\'acte modificateur unique (2035 et 2050).</p>' },
      { title: 'Aide à la lecture, panneau 2', body: '<p>Vert : droite reliant la production 2025 aux valeurs cibles 2035 et 2050 (trajectoire cible). Bleu foncé : scénario de production corrigé des pertes. Surface jaune : écart entre le scénario et la trajectoire ; elle se construit année après année avec le bouton lecture. L\'indicateur « Écart à la trajectoire » indique, pour l\'année choisie, la trajectoire cible moins le scénario corrigé (positif = écart).</p><p>Parmi les indicateurs : l\'ajout annuel (GWh par an) nécessaire dès l\'année choisie pour atteindre linéairement la prochaine valeur cible : l\'écart restant réparti sur les années restantes, plus la perte de production encore attendue jusqu\'à l\'année cible selon le scénario débits résiduels, également par an. La formule avec les valeurs actuelles apparaît au survol de l\'indicateur. À côté, la pente de la trajectoire cible.</p>' }
    ],
    bridge: [
      { title: 'Aide à la lecture', body: '<p>Le graphique décompose l\'évolution de 2025 à l\'année choisie : point de départ, la production 2025 ; s\'y ajoute la croissance du scénario de production, puis on déduit la perte de production du scénario débits résiduels. Le résultat est le scénario de production corrigé des pertes. La flèche montre l\'écart par rapport à la trajectoire cible la même année.</p>' }
    ],
    matrix: [
      { title: 'Aide à la lecture', body: '<p>Chaque cellule montre, pour l\'année choisie, l\'écart entre le scénario de production corrigé des pertes et la trajectoire cible, pour toutes les combinaisons de scénario de production (lignes) et de scénario débits résiduels (colonnes). Bleu foncé : sous la trajectoire, vert : au-dessus. La combinaison choisie est encadrée en pétrole. Le bouton lecture montre l\'évolution des écarts dans le temps.</p>' }
    ]
  }
};
['de', 'fr'].forEach(function (l) {
  Object.keys(window.NOTES[l]).forEach(function (tb) { window.NOTES[l][tb].push(SRC[l], ASSUME[l]); });
});

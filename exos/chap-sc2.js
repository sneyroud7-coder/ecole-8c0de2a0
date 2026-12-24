/* Seconde : physique-chimie et SVT, en chapitres. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const PC=[
C('matiere','Corps purs, mélanges et solutions',['Un corps pur ne contient qu\'une espèce chimique ; un mélange en contient plusieurs.','Masse volumique ρ = m / V ; concentration en masse = masse de soluté / volume de solution.'],`
Qu'est-ce qu'un corps pur ?|Une seule espèce chimique|Un mélange homogène|Un produit sans danger|Exemple : l'eau distillée.
L'air est…|un mélange de gaz|un corps pur|un liquide|Surtout diazote et dioxygène.
Quelle est la part approximative du dioxygène dans l'air ?|21 %|78 %|50 %|Le diazote fait environ 78 %.
Comment appelle-t-on un mélange dont on ne voit pas les constituants à l'œil nu ?|homogène|hétérogène|saturé|Exemple : eau salée.
Dans une solution, l'espèce dissoute s'appelle…|le soluté|le solvant|le précipité|Le solvant la dissout.
Dans l'eau sucrée, le solvant est…|l'eau|le sucre|le verre|C'est le liquide majoritaire.
Quelle est la formule de la masse volumique ?|ρ = m / V|ρ = V / m|ρ = m × V|Masse divisée par volume.
La masse volumique de l'eau liquide vaut environ…|1 g/mL|10 g/mL|0,1 g/mL|Soit 1000 kg/m³.
10 g de sel dans 0,5 L de solution : concentration en masse ?|20 g/L|5 g/L|10 g/L|10 / 0,5 = 20.
Que fait-on en diluant une solution ?|On ajoute du solvant|On ajoute du soluté|On enlève du solvant|La concentration diminue.
En diluant 10 fois, la concentration est…|divisée par 10|multipliée par 10|inchangée|Même soluté dans 10 fois plus de volume.
Quel récipient mesure le mieux 100,0 mL pour préparer une solution ?|la fiole jaugée|le bécher|l'erlenmeyer|Elle a un trait de jauge précis.
Que permet une chromatographie ?|Séparer et identifier des espèces|Mesurer une masse|Chauffer un liquide|Les espèces migrent différemment.
La température d'ébullition d'un corps pur sous une pression donnée est…|constante pendant l'ébullition|toujours croissante|nulle|C'est un critère de pureté.
À la pression normale, l'eau pure bout à…|100 °C|90 °C|120 °C|Et fond à 0 °C.
Quel test reconnaît le dioxyde de carbone ?|L'eau de chaux se trouble|Une allumette fait « pop »|Le sulfate de cuivre bleuit|Précipité de carbonate de calcium.
Le sulfate de cuivre anhydre devient bleu en présence…|d'eau|de dioxygène|de dihydrogène|Test de présence d'eau.
Un mélange d'eau et d'huile est…|hétérogène|homogène|un corps pur|On voit deux phases.
Qu'est-ce qu'une solution saturée ?|Une solution qui ne peut plus dissoudre de soluté à cette température|Une solution très diluée|Une solution gazeuse|L'excès reste au fond.
250 mL correspondent à…|0,25 L|2,5 L|0,025 L|1 L = 1000 mL.`),
C('atomes','Atomes, ions et molécules',['Un atome : noyau (protons et neutrons) et électrons. Z = nombre de protons ; A = nombre de nucléons.','Atome neutre : autant d\'électrons que de protons. Un ion a gagné ou perdu des électrons.'],`
De quoi est fait le noyau d'un atome ?|de protons et de neutrons|d'électrons seulement|de molécules|Les électrons sont autour.
Quelle est la charge d'un électron ?|négative|positive|nulle|Le proton est positif.
Que désigne le numéro atomique Z ?|le nombre de protons|le nombre de neutrons seul|le nombre de nucléons|Il identifie l'élément.
Un noyau a A = 23 et Z = 11. Combien de neutrons ?|12|23|34|N = A − Z.
Deux isotopes ont…|le même Z et des A différents|le même A et des Z différents|des charges opposées|Même élément, neutrons différents.
L'ion Na+ a…|perdu un électron|gagné un électron|perdu un proton|Il reste une charge positive en trop.
L'ion Cl− a…|gagné un électron|perdu un électron|gagné un proton|Charge négative en plus.
Un ion positif s'appelle…|un cation|un anion|un isotope|L'anion est négatif.
Quelle est la formule de l'eau ?|H2O|HO2|H2O2|H2O2 est le peroxyde d'hydrogène.
Quelle est la formule du dioxyde de carbone ?|CO2|CO|C2O|CO est le monoxyde de carbone.
Quels éléments contient le méthane CH4 ?|carbone et hydrogène|carbone et hélium|calcium et hydrogène|Un C et quatre H.
Qu'est-ce qu'une mole ?|environ 6,02 × 10²³ entités|un gramme de matière|1000 atomes|Nombre d'Avogadro.
La taille d'un atome est de l'ordre de…|0,1 nanomètre|1 micromètre|1 millimètre|Soit 10⁻¹⁰ m.
La masse d'un atome est concentrée…|dans le noyau|dans les électrons|dans le vide autour|Les électrons sont très légers.
Les gaz nobles sont…|très peu réactifs|très réactifs|des métaux|Leur dernière couche est stable.
Dans le tableau périodique, les éléments d'une même colonne ont souvent…|des propriétés chimiques proches|la même masse|le même Z|Même structure externe.
Configuration électronique du sodium (Z = 11) : combien d'électrons sur la couche externe ?|1|7|8|1s2 2s2 2p6 3s1.
Quelles règles visent une couche externe saturée ?|les règles du duet et de l'octet|la loi d'Ohm|le principe d'inertie|2 ou 8 électrons.
L'ion calcium Ca2+ a…|perdu deux électrons|gagné deux électrons|perdu deux neutrons|Deux charges positives en excès.
Quelle est la formule du chlorure de sodium, le sel de table ?|NaCl|NaCl2|Na2Cl|Un Na+ pour un Cl−.`),
C('transfo','Transformations',['Transformation chimique : de nouvelles espèces apparaissent ; les éléments et la masse se conservent.','Un changement d\'état ne change pas l\'espèce chimique. Transformation nucléaire : les noyaux changent.'],`
La fonte d'un glaçon est une transformation…|physique|chimique|nucléaire|L'espèce reste de l'eau.
La combustion du bois est une transformation…|chimique|physique|nucléaire|De nouvelles espèces se forment.
La fusion dans le Soleil est une transformation…|nucléaire|chimique|physique|Des noyaux s'assemblent.
Le passage de l'état liquide à l'état gazeux s'appelle…|la vaporisation|la condensation|la fusion|Ébullition ou évaporation.
Le passage de l'état solide à l'état liquide s'appelle…|la fusion|la solidification|la sublimation|Exemple : la glace fond.
Le passage direct du solide au gaz s'appelle…|la sublimation|la fusion|la liquéfaction|Exemple : la neige carbonique.
Dans une équation chimique, on ajuste…|les nombres devant les formules|les indices des formules|les noms des espèces|Changer un indice change l'espèce.
2 H2 + O2 → …|2 H2O|H2O2|2 HO|4 H et 2 O de chaque côté.
CH4 + 2 O2 → CO2 + …|2 H2O|H2O|4 H|Il faut 4 H et 4 O.
Le réactif limitant est celui qui…|est consommé entièrement en premier|reste en excès|accélère la réaction|Il arrête la réaction.
Une transformation exothermique…|libère de l'énergie thermique|absorbe de l'énergie thermique|ne change rien|Exemple : une combustion.
Pendant un changement d'état d'un corps pur, la température…|reste constante|monte sans arrêt|tombe à zéro|L'énergie sert au changement d'état.
Quelle grandeur se conserve dans une réaction chimique ?|la masse totale|le nombre de molécules|le volume des gaz|Les atomes sont seulement réarrangés.
La radioactivité concerne…|des noyaux instables|des molécules colorées|des courants électriques|Ils se transforment en émettant un rayonnement.
Une solution acide a, à 25 °C, un pH…|inférieur à 7|égal à 7|supérieur à 7|Solution basique : au-dessus de 7.
La rouille du fer est une transformation…|chimique|physique|nucléaire|Une nouvelle espèce se forme.
La dissolution du sel dans l'eau…|ne fait pas disparaître le sel : on le retrouve en évaporant|transforme le sel en eau|est une réaction nucléaire|L'espèce est conservée.
Dans C + O2 → CO2, les réactifs sont…|C et O2|CO2 seul|C et CO2|Ils sont à gauche de la flèche.
Le produit de la combustion complète du dihydrogène est…|l'eau|le dioxyde de carbone|le méthane|2 H2 + O2 → 2 H2O.
Un gaz qui devient liquide, c'est…|la liquéfaction|la fusion|la sublimation|Exemple : la buée sur une vitre.`),
C('mouvement','Mouvements et forces',['On décrit un mouvement dans un référentiel. Vitesse = distance / durée.','Principe d\'inertie : si les forces se compensent, le corps reste au repos ou en mouvement rectiligne uniforme.'],`
Que faut-il préciser pour décrire un mouvement ?|le référentiel|la couleur de l'objet|la température|Le mouvement en dépend.
Quelle est la formule de la vitesse moyenne ?|v = d / Δt|v = d × Δt|v = Δt / d|Distance divisée par durée.
100 m en 20 s : vitesse moyenne ?|5 m/s|20 m/s|2000 m/s|100 / 20.
36 km/h correspondent à…|10 m/s|36 m/s|100 m/s|On divise par 3,6.
Un mouvement rectiligne uniforme a une vitesse…|constante en ligne droite|croissante|nulle|Direction et valeur constantes.
Si la vitesse augmente, le mouvement est…|accéléré|ralenti|uniforme|La valeur croît.
Quelle est l'unité de la force ?|le newton|le joule|le watt|Symbole N.
Le poids d'un objet se calcule par…|P = m × g|P = m / g|P = m + g|g ≈ 9,8 N/kg sur Terre.
Poids d'un sac de 10 kg sur Terre (g ≈ 10 N/kg) ?|100 N|10 N|1 N|10 × 10.
La masse d'un objet sur la Lune, par rapport à la Terre, est…|la même|six fois plus petite|nulle|C'est le poids qui change.
La gravitation est une force…|attractive entre deux masses|répulsive entre deux masses|qui n'agit qu'au contact|Elle agit à distance.
Un livre immobile sur une table subit…|son poids et la réaction de la table, qui se compensent|seulement son poids|aucune force|Principe d'inertie.
Quand on double la distance entre deux masses, l'attraction est…|divisée par 4|divisée par 2|doublée|Elle varie en 1/d².
Selon le principe des actions réciproques, si A pousse B…|B pousse A avec la même intensité en sens opposé|B ne pousse rien|B pousse A dans le même sens|Troisième loi de Newton.
Une force se représente par…|un vecteur : direction, sens, valeur|un simple nombre|une couleur|Et un point d'application.
La trajectoire d'un point d'une grande roue, vue du sol, est…|circulaire|rectiligne|un point fixe|Le point tourne autour de l'axe.
Un passager assis dans un train qui roule est, par rapport au train…|immobile|en mouvement rapide|accéléré vers le quai|Le référentiel est le train.
Deux forces qui se compensent ont…|même droite d'action, même valeur, sens opposés|même sens|des valeurs différentes|Leur somme est nulle.
Quand on freine, les forces sur le vélo…|ne se compensent pas : la vitesse change|se compensent forcément|disparaissent|Une variation de vitesse révèle une force.
2 minutes correspondent à…|120 secondes|200 secondes|60 secondes|1 min = 60 s.`),
C('ondes','Sons, lumière et électricité',['Le son a besoin d\'un milieu matériel ; la lumière traverse le vide. Fréquence f = 1 / T.','Loi d\'Ohm : U = R × I. En série l\'intensité est la même ; en dérivation la tension est la même.'],`
Le son peut-il se propager dans le vide ?|Non|Oui, plus vite|Oui, moins vite|Il faut un milieu matériel.
La vitesse du son dans l'air est d'environ…|340 m/s|3 400 km/s|300 000 km/s|À température ordinaire.
La vitesse de la lumière dans le vide est d'environ…|300 000 km/s|340 m/s|3 000 km/s|3 × 10⁸ m/s.
La fréquence se mesure en…|hertz|décibels|secondes|1 Hz = 1 par seconde.
Une période de 0,01 s correspond à une fréquence de…|100 Hz|10 Hz|0,01 Hz|f = 1 / T.
Plus un son est aigu, plus sa fréquence est…|élevée|basse|nulle|Grave = basse fréquence.
Le niveau d'intensité sonore se mesure en…|décibels|hertz|newtons|Au-delà de 85 dB, prudence.
Les ultrasons ont une fréquence…|supérieure à 20 000 Hz|inférieure à 20 Hz|égale à 440 Hz|Inaudibles pour l'humain.
La réfraction est…|le changement de direction de la lumière en changeant de milieu|le renvoi par un miroir|l'absorption totale|Exemple : la paille « cassée ».
Au cours d'une réflexion, l'angle de réflexion est…|égal à l'angle d'incidence|double de l'angle d'incidence|nul|Mesurés depuis la normale.
Un prisme décompose la lumière blanche en…|un spectre de couleurs|deux faisceaux noirs|des ultrasons|L'indice dépend de la longueur d'onde.
La loi d'Ohm pour une résistance s'écrit…|U = R × I|U = R / I|I = U × R|Volts, ohms, ampères.
U = 12 V et R = 6 Ω : intensité ?|2 A|72 A|0,5 A|I = U / R.
L'intensité se mesure avec…|un ampèremètre branché en série|un voltmètre en série|un ampèremètre en dérivation|Le courant doit le traverser.
La tension se mesure avec…|un voltmètre branché en dérivation|un voltmètre en série|un ohmmètre sous tension|Entre deux points du circuit.
Dans un circuit en série, l'intensité est…|la même partout|différente dans chaque composant|nulle après la lampe|Loi d'unicité de l'intensité.
Dans un circuit en dérivation, la tension aux bornes de branches en parallèle est…|la même|nulle|toujours différente|Loi d'unicité de la tension.
La puissance électrique reçue se calcule en continu par…|P = U × I|P = U / I|P = I / U|En watts.
Un miroir plan donne d'un objet une image…|symétrique, à la même distance derrière le miroir|renversée de haut en bas|deux fois plus grande|Image virtuelle.
La longueur d'onde de la lumière visible se situe environ entre…|400 et 800 nm|4 et 8 nm|400 et 800 m|Du violet au rouge.`)];
const SV=[
C('cellule','La cellule et le métabolisme',['La cellule est l\'unité du vivant. Les cellules eucaryotes ont un noyau ; les bactéries n\'en ont pas.','La photosynthèse produit de la matière organique à la lumière ; la respiration la dégrade pour libérer de l\'énergie.'],`
Quelle est l'unité de base du vivant ?|la cellule|l'organe|l'atome|Tout être vivant en est fait.
Qu'est-ce qui distingue une bactérie d'une cellule animale ?|Elle n'a pas de noyau|Elle n'a pas de membrane|Elle n'a pas d'ADN|C'est une cellule procaryote.
Quel organite réalise la photosynthèse ?|le chloroplaste|la mitochondrie|le noyau|Il contient la chlorophylle.
Quel organite est le siège principal de la respiration cellulaire ?|la mitochondrie|le chloroplaste|la vacuole|Elle fournit l'énergie.
Que contient surtout le noyau ?|l'ADN|la chlorophylle|le glucose|Le support de l'information génétique.
Qu'est-ce qui entoure toute cellule ?|la membrane plasmique|la paroi de cellulose|la coquille|La paroi n'existe que chez certaines.
Quelle structure une cellule végétale a-t-elle en plus, autour de sa membrane ?|une paroi|un squelette|une peau|Elle contient de la cellulose.
La photosynthèse consomme…|du dioxyde de carbone et de l'eau|du dioxygène et du glucose|de l'azote seulement|Elle rejette du dioxygène.
La respiration cellulaire consomme…|du glucose et du dioxygène|du dioxyde de carbone|de la chlorophylle|Elle rejette CO2 et eau.
Un organisme autotrophe…|fabrique sa matière organique à partir de matière minérale|doit manger d'autres êtres vivants|ne produit aucune matière|Exemple : une plante verte.
Un animal est…|hétérotrophe|autotrophe|un producteur primaire|Il prélève de la matière organique.
La fermentation permet de produire de l'énergie…|sans dioxygène|avec beaucoup de dioxygène|avec la lumière|Exemple : la levure.
Qu'est-ce qu'un tissu ?|un ensemble de cellules assurant une même fonction|une seule molécule|un organite|Exemple : le tissu musculaire.
La matrice extracellulaire se trouve…|entre les cellules|dans le noyau|dans l'ADN|Elle aide à la cohésion.
Une réaction du métabolisme est accélérée par…|une enzyme|un gène seul|la paroi|Les enzymes sont des catalyseurs.
À quoi sert la chlorophylle ?|à capter l'énergie de la lumière|à transporter le dioxygène dans le sang|à copier l'ADN|Elle est dans les chloroplastes.
La levure est un organisme…|d'une seule cellule|sans cellule|de milliards d'organes|C'est un champignon unicellulaire.
Quel gaz une plante rejette-t-elle lors de la photosynthèse ?|le dioxygène|le dioxyde de carbone|le diazote|Il vient de l'eau.
La nuit, une plante verte…|respire mais ne fait pas de photosynthèse|fait de la photosynthèse sans respirer|cesse toute activité|Sans lumière, pas de photosynthèse.
Quel instrument permet d'observer des cellules en classe ?|le microscope optique|le télescope|la boussole|On colore souvent la préparation.`),
C('adn','ADN et information génétique',['L\'ADN est une double hélice de nucléotides A, T, C, G ; A s\'apparie avec T, C avec G.','Un gène est une portion d\'ADN ; une mutation est une modification de la séquence.'],`
Quelle forme a la molécule d'ADN ?|une double hélice|une sphère|un anneau de lipides|Deux brins enroulés.
Avec quelle base l'adénine (A) s'apparie-t-elle dans l'ADN ?|la thymine|la cytosine|la guanine|A–T et C–G.
Avec quelle base la guanine s'apparie-t-elle ?|la cytosine|la thymine|l'adénine|C–G.
Qu'est-ce qu'un gène ?|une portion d'ADN portant une information|une cellule entière|une protéine du sang|Il code un caractère ou un produit.
Qu'est-ce qu'un allèle ?|une version d'un gène|un autre chromosome|une cellule sexuelle|Exemple : allèles des groupes sanguins.
Une mutation est…|une modification de la séquence d'ADN|une division cellulaire normale|une digestion|Elle peut être sans effet.
Combien de chromosomes a une cellule humaine du corps, en général ?|46|23|92|23 paires.
Combien de chromosomes a un gamète humain ?|23|46|22|La fécondation rétablit 46.
La transgénèse consiste à…|introduire un gène d'un autre organisme|observer une cellule|trier des graines|Elle montre l'universalité de l'ADN.
Le code porté par l'ADN est lu selon…|l'ordre des nucléotides|la couleur des brins|la taille de la cellule|La séquence fait l'information.
La mitose donne…|deux cellules identiques à la cellule mère|quatre gamètes|une seule cellule plus grosse|Elle sert à la croissance.
La spécialisation des cellules vient surtout…|de l'expression de gènes différents|de la perte de tout l'ADN|d'un ADN différent dans chaque organe|Le même ADN, des gènes actifs différents.
Une cellule souche peut…|donner des cellules spécialisées|seulement mourir|changer d'espèce|Elle se divise et se différencie.
Les rayons UV peuvent…|provoquer des mutations|réparer tout l'ADN|créer des chromosomes|D'où la protection solaire.
Où se trouve l'essentiel de l'ADN d'une cellule animale ?|dans le noyau|dans la membrane|dans la vacuole|Un peu aussi dans les mitochondries.
Avant de se diviser, la cellule…|copie son ADN|détruit son ADN|perd son noyau|C'est la réplication.
Une mutation transmise aux enfants doit toucher…|les cellules reproductrices|les cellules de la peau|les cheveux|Seuls les gamètes transmettent.
Les jumeaux issus du même œuf ont…|la même information génétique au départ|des ADN sans rapport|chacun la moitié des gènes|On les dit monozygotes.`),
C('evolution','Biodiversité et évolution',['La biodiversité se décrit à trois échelles : écosystèmes, espèces, diversité génétique.','Sélection naturelle et dérive génétique font évoluer les populations.'],`
Quelles sont les trois échelles de la biodiversité ?|écosystèmes, espèces et gènes|air, eau, sol|règne animal, végétal, minéral|De la diversité des milieux à celle des gènes.
Qui a proposé la sélection naturelle au XIXe siècle avec Wallace ?|Darwin|Pasteur|Mendel|L'Origine des espèces, 1859.
La sélection naturelle favorise…|les individus mieux adaptés à leur milieu, qui se reproduisent plus|toujours les plus grands|les plus âgés|Elle agit sur la reproduction.
La dérive génétique est…|une variation due au hasard des fréquences d'allèles|un choix de la population|un déplacement de continent|Forte dans les petites populations.
Une espèce est classiquement définie par…|des individus pouvant se reproduire entre eux et avoir une descendance fertile|la même couleur|le même lieu de vie|Définition usuelle, avec des limites.
Un fossile est…|une trace ancienne d'être vivant conservée dans les roches|un animal actuel rare|une roche sans origine vivante|Il renseigne sur le passé.
Les crises biologiques sont…|des extinctions massives en peu de temps géologique|des épidémies d'une saison|des migrations annuelles|Exemple : la limite Crétacé-Paléogène.
La biodiversité actuelle est menacée surtout par…|les activités humaines|la rotation de la Terre|la Lune|Destruction des habitats, pollution, surexploitation.
Une espèce invasive…|s'installe hors de son aire et nuit aux autres|disparaît toujours vite|est protégée d'office|Exemple : le frelon asiatique en France.
La sélection sexuelle porte sur…|les caractères qui favorisent l'accès à la reproduction|la digestion|la photosynthèse|Exemple : la queue du paon.
La communication entre individus peut influencer l'évolution car…|elle joue sur le choix du partenaire|elle modifie l'ADN à volonté|elle arrête les mutations|Chants, parades.
Des espèces proches partagent…|un ancêtre commun récent|aucun ancêtre|exactement le même ADN|C'est la parenté évolutive.
La diversité génétique désigne…|les différences d'allèles entre individus|le nombre de paysages|la taille des espèces|Elle vient des mutations et de la reproduction.
Qu'est-ce qui crée de nouveaux allèles ?|les mutations|la sélection naturelle seule|l'entraînement sportif|La sélection trie ce qui existe.
Des bactéries résistantes aux antibiotiques deviennent fréquentes car…|l'antibiotique élimine surtout les sensibles|chaque bactérie décide de résister|l'antibiotique les nourrit|Exemple de sélection.
Les caractères acquis par l'entraînement…|ne sont pas transmis par l'ADN aux enfants|sont toujours hérités|créent une nouvelle espèce|Un muscle développé ne se transmet pas.
Un arbre de parenté sert à…|représenter les liens de parenté entre espèces|mesurer la taille des arbres|classer les roches|Les nœuds sont des ancêtres communs.
La séparation géographique de deux populations peut conduire à…|la formation de deux espèces|leur fusion immédiate|l'arrêt de toute mutation|C'est la spéciation.`),
C('sols','Sols, agriculture et écosystèmes',['Un sol vient de l\'altération de la roche et de la décomposition de matière organique ; il se forme très lentement.','Dans un écosystème, les producteurs nourrissent les consommateurs ; les décomposeurs recyclent la matière.'],`
À partir de quoi se forme un sol ?|de la roche altérée et de la matière organique|de sable seulement|d'eau pure|Roche mère et êtres vivants.
Combien de temps faut-il pour former un sol profond ?|des centaines à des milliers d'années|une semaine|un an|C'est une ressource peu renouvelable.
L'humus est…|de la matière organique transformée du sol|une roche dure|un engrais minéral industriel|Il retient eau et ions.
Quel est le rôle des vers de terre ?|mélanger et aérer le sol|détruire les racines utiles|fabriquer la roche|Ils améliorent la structure.
L'érosion des sols est favorisée par…|un sol nu exposé à la pluie|une couverture végétale|des haies|La végétation retient la terre.
Qu'est-ce qu'un agrosystème ?|un écosystème géré par l'humain pour produire|une forêt jamais touchée|un laboratoire|Champs, vergers, élevages.
Pourquoi apporte-t-on des engrais aux champs ?|pour compenser les éléments emportés avec la récolte|pour chauffer le sol|pour éloigner la pluie|La récolte exporte de la matière.
Un excès d'engrais peut provoquer…|une pollution des eaux (eutrophisation)|une baisse de la température|la création de roches|Les algues prolifèrent.
Dans une chaîne alimentaire, les plantes vertes sont…|des producteurs|des consommateurs|des décomposeurs|Elles produisent la matière organique.
Les champignons et bactéries du sol sont souvent…|des décomposeurs|des producteurs par photosynthèse|des grands prédateurs|Ils minéralisent la matière.
La rotation des cultures permet…|de limiter maladies et épuisement du sol|de récolter sans semer|de supprimer l'eau|On alterne les plantes.
Les légumineuses (pois, trèfle) sont utiles car…|leurs nodosités fixent le diazote de l'air|elles n'ont pas besoin de lumière|elles détruisent l'humus|Grâce à des bactéries symbiotiques.
Que devient l'énergie d'un niveau alimentaire au suivant ?|une grande partie de l'énergie est perdue|toute l'énergie passe|l'énergie augmente|Seule une petite part est transmise.
Le compost est…|des déchets organiques en décomposition qui enrichissent le sol|une roche broyée|un produit qui tue les vers|Il apporte de la matière organique.
Une haie dans un champ…|limite l'érosion et abrite des espèces|augmente toujours le ruissellement|stérilise le sol|C'est un réservoir de biodiversité.`),
C('corps','Le corps humain et la santé',['La puberté met en place la capacité de reproduction, sous le contrôle d\'hormones du cerveau et des gonades.','Un microbiote riche aide à la santé ; la vaccination prépare les défenses immunitaires.'],`
Quelle glande à la base du cerveau commande les ovaires et les testicules par ses hormones ?|l'hypophyse|le foie|le pancréas|Elle est sous le contrôle de l'hypothalamus.
Qu'est-ce qu'une hormone ?|un messager transporté par le sang|un os|une cellule nerveuse|Elle agit sur des organes cibles.
Quelle hormone est surtout produite par les testicules ?|la testostérone|l'insuline|l'adrénaline|Elle agit sur la puberté.
Quelles hormones sont surtout produites par les ovaires ?|les œstrogènes et la progestérone|l'insuline et le glucagon|la mélatonine|Elles règlent le cycle.
La fécondation est…|l'union d'un spermatozoïde et d'un ovule|la division d'un ovule seul|la naissance|Elle forme la cellule-œuf.
Quel moyen protège à la fois des grossesses et des infections sexuellement transmissibles ?|le préservatif|la pilule|le stérilet|La pilule ne protège pas des infections.
Le microbiote intestinal est…|l'ensemble des micro-organismes de l'intestin|un organe du corps humain fait de muscle|une maladie|Il participe à la digestion et aux défenses.
Un agent pathogène est…|un organisme ou virus qui peut provoquer une maladie|un médicament|une vitamine|Bactérie, virus, parasite.
Les antibiotiques agissent contre…|les bactéries|les virus|la douleur|Inutiles contre le rhume viral.
La vaccination permet…|de préparer une mémoire immunitaire|de tuer toutes les bactéries du corps|de remplacer le sang|La réponse sera plus rapide ensuite.
Le paludisme est transmis par…|un moustique|une poignée de main|l'air froid|Le parasite est un Plasmodium.
Pour limiter une épidémie transmise par les mains, il faut…|se laver les mains|prendre des antibiotiques à l'avance|boire du café|Geste simple et efficace.
La santé, selon l'Organisation mondiale de la santé, est…|un état de bien-être physique, mental et social|seulement l'absence de fièvre|un bon score sportif|Définition de 1946.
Le stress prolongé peut…|avoir des effets sur la santé et le sommeil|améliorer toujours la mémoire|ne rien changer|Il mobilise des hormones.
La fécondation a lieu le plus souvent dans…|la trompe|l'utérus|le vagin|L'embryon migre ensuite vers l'utérus.`),
C('nerveux','Nerfs, muscles et effort',['Le message nerveux circule le long des neurones ; la moelle épinière et le cerveau sont des centres nerveux.','Pendant l\'effort, les fréquences cardiaque et respiratoire augmentent pour apporter plus de dioxygène aux muscles.'],`
La cellule du tissu nerveux qui conduit les messages est…|le neurone|le globule rouge|la fibre de collagène|Elle possède de longs prolongements.
Une synapse est…|la zone de communication entre deux cellules, dont un neurone|un os du crâne|un vaisseau|Souvent par un messager chimique.
Un réflexe comme le réflexe rotulien passe par…|la moelle épinière|l'estomac|le cœur|Réponse rapide et involontaire.
Que fait un muscle quand il se contracte ?|il se raccourcit et tire sur l'os|il pousse l'os en s'allongeant|il devient de l'os|Les muscles travaillent par paires.
Qu'est-ce qui relie un muscle à un os ?|un tendon|un ligament|un nerf|Le ligament relie deux os.
Pendant l'effort, le débit sanguin vers les muscles actifs…|augmente|diminue fortement|devient nul|Apport de dioxygène et de glucose.
La fréquence cardiaque se mesure en…|battements par minute|litres|degrés|On la prend au poignet.
Quel nutriment est un carburant rapide des muscles ?|le glucose|le calcium|l'eau|Il est stocké sous forme de glycogène.
La plasticité cérébrale désigne…|la capacité du cerveau à se modifier avec l'apprentissage|la forme du crâne|une matière artificielle|Elle dure toute la vie.
Les globules rouges transportent surtout…|le dioxygène|les messages nerveux|les hormones sexuelles seulement|Grâce à l'hémoglobine.
Au repos, un adulte a une fréquence cardiaque d'environ…|60 à 80 battements par minute|5 à 10|300 à 400|Elle varie selon les personnes.
Quel organe envoie l'ordre d'un mouvement volontaire ?|le cerveau|l'estomac|le rein|Le message passe par la moelle et les nerfs.
L'échauffement avant le sport…|prépare les muscles et limite les blessures|fatigue pour ne plus bouger|ralentit le cœur|La température musculaire monte.
L'alcool et le manque de sommeil…|allongent le temps de réaction|le raccourcissent|n'ont aucun effet|Danger sur la route.`)];
const G=typeof window!=='undefined'?window:globalThis,T=G.CHAPITRES=G.CHAPITRES||{};
T['d2:pc']=PC;T['d2:sv']=SV;
})();

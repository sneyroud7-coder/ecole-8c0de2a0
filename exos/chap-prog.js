/* Chapitres ajoutés d'après le programme (Plan d'études romand 2008 V1.2 ; seconde : sommaires non officiels). À relire.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const G=typeof window!=='undefined'?window:globalThis,T=G.CHAPITRES=G.CHAPITRES||{};

/* allemand 5P : la vie de tous les jours */
(T['d5:de']=T['d5:de']||[]).push(C('quotidien','Heure, habits, loisirs, chemin',['Es ist drei Uhr. = Il est trois heures. Ich spiele gern. = J\'aime jouer.','Links = à gauche, rechts = à droite, geradeaus = tout droit.'],`
Que veut dire « Wie spät ist es? » ?|Quelle heure est-il ?|Quel âge as-tu ?|Où es-tu ?|On répond : Es ist … Uhr.
« Es ist acht Uhr. » veut dire…|Il est huit heures.|J'ai huit ans.|Il y a huit livres.|Uhr = heure.
Que veut dire « die Hose » ?|le pantalon|la chaussette|le chapeau|die Socke = la chaussette.
« La veste » se dit…|die Jacke|der Schuh|das Kleid|das Kleid = la robe.
« Les chaussures » se dit…|die Schuhe|die Hosen|die Mützen|Ein Schuh, zwei Schuhe.
Que veut dire « Ich schwimme gern. » ?|J'aime nager.|J'aime chanter.|Je sais dessiner.|gern : on aime le faire.
« Je lis volontiers » se dit…|Ich lese gern.|Ich gern lese.|Ich lesen gern.|Le verbe est en deuxième place.
Que veut dire « Wo ist der Bahnhof? » ?|Où est la gare ?|Où est l'école ?|Quand part le train ?|der Bahnhof = la gare.
Que veut dire « Geh links! » ?|Va à gauche !|Va à droite !|Va tout droit !|links = à gauche.
« Tout droit » se dit…|geradeaus|rechts|hinten|rechts = à droite.
Que veut dire « Was kostet das? » ?|Combien ça coûte ?|Qu'est-ce que c'est ?|Où est-ce ?|kosten = coûter.
Complète : « Mein Zimmer ___ klein. » (ma chambre est petite)|ist|bin|sind|das Zimmer : ist.
Que veut dire « das Bett » ?|le lit|la table|la salle de bain|das Bad = la salle de bain.
Que veut dire « Ich stehe um sieben Uhr auf. » ?|Je me lève à sept heures.|Je me couche à sept heures.|Je mange à sept heures.|aufstehen = se lever.
« Je vais à l'école à pied » se dit…|Ich gehe zu Fuss in die Schule.|Ich fahre mit dem Bus in die Schule.|Ich gehe nach Hause.|zu Fuss = à pied.
Que veut dire « Ich möchte ein Eis. » ?|Je voudrais une glace.|J'ai une glace.|Je n'aime pas la glace.|möchte = voudrais.`));

/* allemand 7P */
T['d7:de']=[
C('moi','Moi et les autres',['Verbe au présent : ich -e, du -st, er/sie -t, wir/sie -en.','kommen aus = venir de ; wohnen in = habiter à.'],`
Complète : « Er ___ aus Genf. » (il vient)|kommt|komme|kommst|er : -t.
Complète : « Wir ___ in Nyon. » (nous habitons)|wohnen|wohnt|wohne|wir : -en.
Complète : « Du ___ gut Fussball. » (tu joues)|spielst|spielt|spiele|du : -st.
Complète : « Sie ___ zwölf Jahre alt. » (elle a douze ans)|ist|sind|bist|sie (elle) : ist.
Complète : « Ihr ___ sehr nett. » (vous êtes)|seid|sind|ist|ihr seid.
Complète : « ___ du Geschwister? »|Hast|Bist|Hat|Geschwister haben = avoir des frères et sœurs.
Que veut dire « Woher kommst du? » ?|D'où viens-tu ?|Où vas-tu ?|Où habites-tu ?|woher = d'où.
Que veut dire « Wohin gehst du? » ?|Où vas-tu ?|D'où viens-tu ?|Quand pars-tu ?|wohin = vers où.
« Mon anniversaire est en mai » se dit…|Ich habe im Mai Geburtstag.|Ich bin im Mai Geburtstag.|Ich habe am Mai Geburtstag.|Pour les mois : im.
Que veut dire « Meine Lieblingsfarbe ist Blau. » ?|Ma couleur préférée est le bleu.|Mes yeux sont bleus.|J'ai un habit bleu.|Lieblings- = préféré.
Que veut dire « Er ist grösser als ich. » ?|Il est plus grand que moi.|Il est aussi grand que moi.|Je suis plus grand que lui.|grösser als = plus grand que.
Complète : « Das ist ___ Bruder. » (son frère, à elle)|ihr|sein|ihre|À elle : ihr ; à lui : sein.
Complète : « Ich ___ Tom. » (je m'appelle)|heisse|heisst|heissen|ich : -e.
Que veut dire « Ich habe keine Geschwister. » ?|Je n'ai pas de frères et sœurs.|J'ai des frères et sœurs.|Je ne suis pas gentil.|keine = pas de.
Complète : « Meine Eltern ___ in Bern. » (mes parents travaillent)|arbeiten|arbeitet|arbeite|Pluriel : -en.
Que veut dire « Er trägt eine Brille. » ?|Il porte des lunettes.|Il cherche un stylo.|Il a une barbe.|die Brille : un seul objet.`),
C('ecole','L\'école et la journée',['Le verbe conjugué est en deuxième place : Um acht Uhr beginnt die Schule.','können = savoir, pouvoir ; müssen = devoir ; l\'infinitif va à la fin.'],`
Dans quel ordre ? « À huit heures commence l'école. »|Um acht Uhr beginnt die Schule.|Um acht Uhr die Schule beginnt.|Die Schule um acht Uhr beginnt.|Verbe en deuxième place.
Complète : « Ich kann gut ___. » (nager)|schwimmen|schwimme|geschwommen|Infinitif à la fin.
Complète : « Du ___ deine Aufgaben machen. » (tu dois)|musst|muss|müsst|du musst.
Complète : « ___ ich das Fenster öffnen? » (puis-je)|Darf|Darfst|Dürfen|ich darf.
Que veut dire « die Pause » ?|la récréation|le devoir|la leçon|die Stunde = la leçon, l'heure.
Que veut dire « das Lieblingsfach » ?|la matière préférée|le cartable préféré|le métier préféré|das Fach = la matière.
« Les mathématiques » se dit…|Mathe|Sport|Kunst|Kunst = arts.
Que veut dire « Um halb acht » ?|à sept heures et demie|à huit heures et demie|à huit heures|halb acht : la moitié vers huit.
Que veut dire « Viertel nach drei » ?|trois heures et quart|trois heures moins le quart|trois heures et demie|nach = après.
Que veut dire « Ich habe am Dienstag Sport. » ?|J'ai sport le mardi.|J'ai sport le jeudi.|Je n'ai pas sport.|am + jour.
Complète : « Nach der Schule ___ ich nach Hause. » (je vais)|gehe|gehen|geht|ich gehe.
Que veut dire « Ich mache zuerst die Hausaufgaben, dann spiele ich. » ?|Je fais d'abord mes devoirs, puis je joue.|Je joue avant de faire mes devoirs.|Je n'ai pas de devoirs.|zuerst… dann = d'abord… puis.
Complète : « Wir ___ heute nicht spielen. » (nous ne pouvons pas)|können|kann|könnt|wir können.
Que veut dire « Ich muss lernen. » ?|Je dois étudier.|Je veux dormir.|Je sais tout.|müssen = devoir.
Complète : « Die Schule ___ um vier Uhr. » (l'école finit)|endet|enden|endest|die Schule : -et.
Que veut dire « der Stundenplan » ?|l'horaire de l'école|le plan de la ville|la montre|Stunde + Plan.`),
C('manger','Manger, boire, acheter',['Accusatif : ein Apfel → einen Apfel ; eine et ein (neutre) ne changent pas.','Ich möchte… = je voudrais ; Was kostet…? = combien coûte… ?'],`
Complète : « Ich möchte ___ Apfel. »|einen|ein|eine|der Apfel : einen à l'accusatif.
Complète : « Ich nehme ___ Suppe. »|eine|einen|ein|die Suppe : eine.
Complète : « Er isst ___ Brot. »|ein|einen|eine|das Brot : ein.
Complète : « Sie ___ gern Schokolade. » (elle mange)|isst|esse|essen|essen : er/sie isst.
Que veut dire « das Frühstück » ?|le petit-déjeuner|le goûter|le souper|Mittagessen = dîner de midi.
Que veut dire « das Gemüse » ?|les légumes|les fruits|la viande|das Obst = les fruits.
Que veut dire « das Fleisch » ?|la viande|le poisson|le fromage|der Fisch = le poisson.
Comment demander poliment « Je voudrais de l'eau, s'il vous plaît » ?|Ich möchte Wasser, bitte.|Gib Wasser!|Ich bin Wasser, danke.|möchte + bitte.
Que veut dire « Das macht fünf Franken. » ?|Cela fait cinq francs.|J'ai cinq francs.|Cela coûte cinquante francs.|das macht = le total est.
Que veut dire « Ich mag keinen Käse. » ?|Je n'aime pas le fromage.|J'aime le fromage.|Je n'ai plus de fromage.|kein = pas de ; keinen à l'accusatif masculin.
Complète : « Ich habe ___ Hunger. » (je n'ai pas faim)|keinen|keine|kein|der Hunger : keinen.
Que veut dire « die Rechnung, bitte » ?|l'addition, s'il vous plaît|la recette, s'il vous plaît|la carte, s'il vous plaît|Au restaurant.
Que veut dire « Ich habe Lust auf ein Eis. » ?|J'ai envie d'une glace.|J'ai peur de la glace.|J'ai fait une glace.|Lust auf = envie de.
Complète : « Wir ___ Tee. » (nous buvons)|trinken|trinkt|trinke|wir : -en.
Que veut dire « teuer » ?|cher|bon marché|chaud|billig = bon marché.
Que veut dire « die Bäckerei » ?|la boulangerie|la boucherie|la librairie|backen = cuire au four.`),
C('ville','La ville et les transports',['mit + datif : mit dem Bus, mit dem Zug, mit der Bahn ; zu Fuss = à pied.','Pour indiquer le chemin : Gehen Sie geradeaus, dann links.'],`
Complète : « Ich fahre mit ___ Zug. »|dem|den|der|mit + datif : dem.
Complète : « Wir fahren mit ___ U-Bahn. »|der|die|den|die U-Bahn : der au datif.
Que veut dire « die Haltestelle » ?|l'arrêt (de bus)|le passage piéton|la gare de marchandises|halten = s'arrêter.
Que veut dire « die Brücke » ?|le pont|la route|la place|die Strasse = la rue.
Que veut dire « die Kirche » ?|l'église|la cuisine|la cerise|die Küche = la cuisine.
Que veut dire « Nehmen Sie die zweite Strasse rechts. » ?|Prenez la deuxième rue à droite.|Prenez la deuxième rue à gauche.|Prenez la première rue à droite.|zweite = deuxième.
Que veut dire « neben der Post » ?|à côté de la poste|devant la poste|derrière la poste|neben = à côté de.
Que veut dire « zwischen » ?|entre|sous|devant|unter = sous ; vor = devant.
Que veut dire « Der Zug fährt um neun Uhr ab. » ?|Le train part à neuf heures.|Le train arrive à neuf heures.|Le train a neuf minutes de retard.|abfahren = partir.
Comment demander « Excusez-moi, où est le musée ? » ?|Entschuldigung, wo ist das Museum?|Tschüss, wann ist das Museum?|Bitte, wer ist das Museum?|wo = où.
Complète : « Ich gehe ___ Schwimmbad. »|ins|im|am|Direction : ins (in das).
Complète : « Ich bin ___ Schwimmbad. »|im|ins|zum|Lieu : im (in dem).
Que veut dire « Ich wohne auf dem Land. » ?|J'habite à la campagne.|J'habite en ville.|Je vais à l'étranger.|die Stadt = la ville.
Complète : « Wir gehen ___ Fuss. »|zu|mit|bei|zu Fuss.
Que veut dire « der Flughafen » ?|l'aéroport|le port fluvial|la gare|der Flug = le vol.
Que veut dire « Wie komme ich zum Bahnhof? » ?|Comment aller à la gare ?|Quand arrive le train ?|Combien coûte le billet ?|zum = zu dem.`),
C('loisirs','Loisirs, temps et récit',['Pour raconter le passé : avoir ou être + participe (Ich habe gespielt. Ich bin gegangen.).','weil = parce que : le verbe va à la fin.'],`
Complète : « Gestern habe ich Tennis ___. »|gespielt|spielen|spielte|Participe : ge…t.
Complète : « Ich ___ ins Kino gegangen. »|bin|habe|hat|gehen : avec sein.
Complète : « Er hat ein Buch ___. » (il a lu)|gelesen|gelest|lesen|lesen : gelesen.
Complète : « Ich bleibe zu Hause, weil ich krank ___. »|bin|bist|sein|weil : verbe à la fin.
Que veut dire « gestern » ?|hier|demain|aujourd'hui|heute = aujourd'hui ; morgen = demain.
Que veut dire « am Wochenende » ?|le week-end|chaque semaine|en semaine|die Woche = la semaine.
Que veut dire « Es regnet. » ?|Il pleut.|Il neige.|Il fait beau.|es schneit = il neige.
« Il fait froid » se dit…|Es ist kalt.|Es ist heiss.|Ich habe alt.|kalt = froid.
Que veut dire « der Sommer » ?|l'été|l'hiver|l'automne|der Winter = l'hiver ; der Herbst = l'automne.
Que veut dire « Ich treffe meine Freunde. » ?|Je retrouve mes amis.|Je téléphone à mes amis.|Je frappe mes amis.|treffen = rencontrer.
Que veut dire « Hast du Lust, mitzukommen? » ?|Tu as envie de venir avec nous ?|Tu es en retard ?|Tu veux rentrer ?|Lust haben = avoir envie.
Comment dit-on « J'aime mieux lire que regarder la télé » ?|Ich lese lieber, als fernzusehen.|Ich lese am Fernseher.|Ich sehe lieber fern als lesen nicht.|lieber = de préférence.
Complète : « Wir haben gestern Pizza ___. » (mangé)|gegessen|geesst|essen|essen : gegessen.
Complète : « Sie ist mit dem Velo ___. » (elle est allée)|gefahren|gefahrt|fahren|fahren : ist gefahren.
Que veut dire « morgen » ?|demain|hier|aujourd'hui|Am Morgen = le matin.
Que veut dire « Ich kann gut zeichnen. » ?|Je sais bien dessiner.|J'aime chanter.|Je dois écrire.|zeichnen = dessiner.`),
C('mots','Les mots à connaître',['Apprends chaque nom avec son article : der, die ou das.','Les noms prennent toujours une majuscule en allemand.'],`
« La maison » se dit…|das Haus|der Haus|die Haus|das Haus.
« La ville » se dit…|die Stadt|das Dorf|der Ort|Dorf = village.
« Le village » se dit…|das Dorf|die Stadt|das Land|das Dorf.
« Le lac » se dit…|der See|die Sonne|der Berg|die See = la mer.
« La montagne » se dit…|der Berg|das Tal|der Fluss|Tal = vallée.
« Le soleil » se dit…|die Sonne|der Mond|der Stern|Mond = lune.
« L'ami » se dit…|der Freund|der Feind|der Fremde|Feind = ennemi.
« Le métier » se dit…|der Beruf|der Ruf|die Arbeit|der Beruf.
« Le médecin » se dit…|der Arzt|der Koch|der Bauer|Koch = cuisinier.
« La santé » se dit…|die Gesundheit|die Krankheit|die Gegend|Krankheit = maladie.
« La tête » se dit…|der Kopf|der Bauch|der Fuss|Bauch = ventre.
« La main » se dit…|die Hand|der Arm|das Bein|Bein = jambe.
« J'ai mal à la tête » se dit…|Ich habe Kopfschmerzen.|Ich habe einen Kopf.|Mein Kopf ist gross.|die Schmerzen = les douleurs.
« Le vélo » (en Suisse) se dit…|das Velo|das Auto|der Zug|das Velo ; en Allemagne : das Fahrrad.
« La semaine » se dit…|die Woche|der Monat|das Jahr|Monat = mois.
« L'année » se dit…|das Jahr|die Stunde|der Tag|das Jahr.
Que veut dire « schwer » ?|lourd ou difficile|léger|rapide|leicht = léger, facile.
Que veut dire « schnell » ?|rapide|lent|bruyant|langsam = lent.
Que veut dire « langweilig » ?|ennuyeux|long à pied|amusant|lustig = drôle.
Que veut dire « zusammen » ?|ensemble|seul|bientôt|allein = seul.`)];

/* géographie 7P : approvisionnement et échanges (thèmes du plan d'études) */
(T['d7:ge']=T['d7:ge']||[]).push(C('echanges','S\'approvisionner et échanger',['Ce que l\'on consomme est produit, transporté puis vendu : c\'est une filière.','Les échanges relient des lieux proches et lointains : ils les rendent dépendants les uns des autres.'],`
Qu'est-ce qu'une filière de production ?|les étapes d'un produit, de la matière première au client|une file d'attente|un type de carte|Exemple : du blé au pain.
Que veut dire importer ?|faire venir un produit d'un autre pays|vendre à l'étranger|fabriquer chez soi|Le contraire : exporter.
La Suisse importe la totalité de…|son pétrole|son eau potable|sa neige|Elle n'en produit pas.
D'où vient surtout l'électricité produite en Suisse ?|des barrages hydrauliques et des centrales nucléaires|du charbon|du pétrole|L'hydraulique est la première source.
Quel port permet à la Suisse de recevoir des marchandises par le Rhin ?|Bâle|Genève|Lugano|Le Rhin y devient navigable vers la mer du Nord.
Un produit local…|voyage peu entre le producteur et le client|vient toujours d'un autre continent|n'a pas de producteur|Exemple : un marché de la région.
Pourquoi trouve-t-on des bananes en Suisse ?|elles sont importées de pays chauds|elles poussent dans les Alpes|elles sont fabriquées en usine|Le climat ne s'y prête pas.
Quel moyen transporte le plus de marchandises entre continents ?|le bateau|le vélo|le train|Les porte-conteneurs.
Où traite-t-on les déchets combustibles en Suisse ?|dans des usines d'incinération|dans les lacs|dans les forêts|La chaleur est souvent récupérée.
L'eau du robinet vient…|de sources, de nappes souterraines ou de lacs|de la mer|des usines de soda|Elle est contrôlée.
Une zone industrielle est…|un secteur réservé aux entreprises|un parc naturel|un quartier sans routes|Souvent près des axes de transport.
Le tourisme est un échange parce que…|des personnes viennent dépenser dans une région|on échange sa maison|rien ne circule|Il fait vivre des commerces.`));

/* seconde : SNT, les sept thèmes */
T['d2:nu']=[
C('internet','Internet et le web',['Internet est le réseau qui transporte les données par paquets (TCP/IP) ; le web est un service qui utilise internet.','DNS traduit un nom de site en adresse IP ; HTTPS chiffre les échanges.'],`
Internet et le web, est-ce la même chose ?|Non : le web est un service qui utilise internet|Oui|Non : internet est un site du web|La messagerie aussi utilise internet.
Les données circulent sur internet découpées en…|paquets|lettres postales|chapitres|Chaque paquet porte une adresse.
Que fait un serveur DNS ?|il traduit un nom de site en adresse IP|il chiffre les photos|il mesure la vitesse|Un annuaire d'internet.
Que signifie le « s » de https ?|les échanges sont chiffrés|le site est suisse|le site est gratuit|s = secure.
Un lien hypertexte sert à…|aller d'une page à une autre|chiffrer un fichier|allumer un serveur|La base du web.
Quel langage décrit la structure d'une page web ?|HTML|JPEG|GPS|CSS règle la présentation.`),
C('reseaux','Réseaux sociaux et identité',['Sur un réseau social, comptes et relations forment un graphe.','Les algorithmes de recommandation choisissent ce qui s\'affiche ; les traces laissées forment l\'identité numérique.'],`
Un réseau social peut se représenter par…|un graphe : des sommets reliés par des arêtes|une équation du premier degré|une carte du relief|Personnes et liens.
La « bulle de filtre » désigne…|le fait de voir surtout des contenus proches de ses goûts|une panne d'écran|un antivirus|Effet des recommandations.
L'identité numérique est…|l'ensemble des traces associées à une personne en ligne|son numéro de téléphone seul|la marque de son appareil|Elle reste longtemps.
Le cyberharcèlement est…|puni par la loi|permis s'il est anonyme|sans conséquence|On garde les preuves et on en parle.
Le 3018 est, en France…|un numéro d'aide contre les violences en ligne|un code postal|un antivirus|Gratuit, pour les jeunes et les parents.
Avant de partager une information, il faut…|vérifier sa source|la partager vite|retirer la date|Contre la désinformation.`),
C('donnees','Données et algorithmes',['Les données structurées sont rangées en tables : des lignes (objets) et des colonnes (descripteurs).','Le RGPD protège les données personnelles des personnes dans l\'Union européenne.'],`
Dans un tableau de données, une colonne représente…|un descripteur (nom, date…)|un objet complet|un réseau|Les lignes sont les objets.
Que sont les métadonnées d'une photo ?|des informations sur la photo (date, lieu, appareil)|des filtres de couleur|des copies|Elles peuvent révéler un lieu.
Le format CSV sert à…|stocker des données en tableau dans du texte|retoucher une image|jouer un son|Valeurs séparées.
Le RGPD protège surtout…|les données personnelles|les droits d'auteur des films|les câbles sous-marins|Règlement européen.
Les grands centres de données…|consomment beaucoup d'électricité|ne consomment rien|n'ont pas besoin de refroidissement|Impact environnemental.
Qu'est-ce qu'un algorithme ?|une suite d'instructions pour résoudre un problème|un ordinateur|un fichier image|On peut l'écrire en Python.`),
C('localisation','Localisation et mobilité',['Le GPS calcule une position avec la distance à plusieurs satellites.','Les cartes numériques superposent des couches d\'informations.'],`
Comment un récepteur GPS trouve-t-il sa position ?|en mesurant le temps des signaux de plusieurs satellites|en prenant une photo du ciel|par le mot de passe|La durée donne la distance.
Combien de satellites faut-il en général au minimum pour une position précise ?|4|1|100|Trois pour la position, un pour l'heure.
Le système européen de positionnement s'appelle…|Galileo|GPS|Glonass|GPS : États-Unis ; Glonass : Russie.
Une carte numérique est faite…|de couches d'informations superposées|d'une seule image fixe|de sons|Routes, bâtiments, relief.
Partager sa position en permanence…|peut révéler ses habitudes|n'a aucun risque|efface les photos|À limiter.
Un calculateur d'itinéraire cherche souvent…|le chemin le plus court ou le plus rapide dans un graphe|la plus jolie couleur|un satellite libre|Algorithme de plus court chemin.`),
C('embarque','Informatique embarquée et photo',['Un objet connecté lit des capteurs, traite l\'information et commande des actionneurs.','Une image numérique est une grille de pixels ; chaque pixel a des valeurs rouge, vert, bleu.'],`
Un capteur sert à…|mesurer une grandeur (température, lumière…)|produire un mouvement|stocker des films|L'actionneur agit.
Un moteur dans un robot est…|un actionneur|un capteur|un pixel|Il transforme une commande en mouvement.
La définition d'une image est…|son nombre de pixels|sa couleur préférée|sa date|Largeur × hauteur.
En RVB, le pixel (255, 0, 0) est…|rouge|bleu|blanc|Rouge au maximum.
En RVB, (255, 255, 255) donne…|du blanc|du noir|du gris foncé|Les trois au maximum.
Combien de bits dans un octet ?|8|2|1024|Un bit vaut 0 ou 1.`)];

/* seconde : SES */
T['d2:se']=[
C('economie','Produire et échanger',['La valeur ajoutée = valeur de la production − consommations intermédiaires.','Sur un marché, l\'offre et la demande aboutissent à un prix.'],`
La valeur ajoutée est égale à…|la production moins les consommations intermédiaires|la production plus les salaires|le bénéfice moins les impôts|C'est la richesse créée.
Que mesure le PIB ?|la richesse produite dans un pays sur une période|le bonheur des habitants|le nombre d'habitants|Surtout la somme des valeurs ajoutées.
Les deux grands facteurs de production sont…|le travail et le capital|l'offre et la demande|l'épargne et l'impôt|Humain et moyens.
Une consommation intermédiaire est…|un bien ou service détruit ou transformé pour produire|une machine qui dure des années|l'achat d'un ménage|La farine du boulanger.
Quand le prix d'un bien augmente, la demande a en général tendance à…|baisser|monter|rester identique|Loi de la demande.
Quand le prix augmente, l'offre des producteurs a en général tendance à…|augmenter|disparaître|baisser|Vendre devient plus intéressant.
La part du revenu qui n'est pas consommée s'appelle…|l'épargne|la taxe|le salaire|Revenu = consommation + épargne.
Une administration publique produit surtout…|des services non marchands|des biens vendus au prix du marché|de la monnaie étrangère|Gratuits ou presque.`),
C('social','Devenir un acteur social',['La socialisation transmet des normes (règles) et des valeurs (idéaux).','Socialisation primaire : l\'enfance et l\'adolescence (famille, école, pairs) ; secondaire : à l\'âge adulte.'],`
La socialisation est le processus par lequel…|un individu apprend les normes et les valeurs d'un groupe|on fixe les prix|on élit un maire|Toute la vie.
La première instance de socialisation est en général…|la famille|l'entreprise|le Parlement|Socialisation primaire.
Une norme est…|une règle de conduite|un idéal abstrait|une taxe|La politesse, par exemple.
Une valeur est…|un idéal jugé désirable|un prix en magasin|un règlement chiffré|La liberté, l'égalité.
La socialisation différenciée selon le genre signifie que…|filles et garçons sont souvent élevés avec des attentes différentes|tout le monde reçoit exactement la même|elle n'existe qu'à l'école|Jouets, activités, études.
Un groupe de pairs est…|un groupe de personnes du même âge ou de même situation|les parents|les professeurs|Ex. les camarades.`),
C('politique','Pouvoir et emploi',['En France, la loi est votée par le Parlement ; le gouvernement l\'applique.','Un diplôme plus élevé est associé en moyenne à moins de chômage.'],`
Qui vote les lois en France ?|le Parlement|le préfet|la police|Assemblée nationale et Sénat.
Le pouvoir exécutif est surtout exercé par…|le président et le gouvernement|les juges|les maires seuls|Il applique les lois.
Voter est une forme de…|participation politique|consommation|production|Comme manifester ou militer.
Un diplôme plus élevé est en moyenne associé à…|un risque de chômage plus faible|un chômage plus élevé|aucun effet|Une moyenne, pas une garantie.
Une personne au chômage (au sens usuel) est…|sans emploi, disponible et en recherche|retraitée|en vacances|Les trois conditions.
Le salaire net, comparé au brut, est…|plus faible, après les cotisations|plus élevé|identique|Les cotisations financent la protection sociale.`)];

/* seconde : enseignement moral et civique */
T['d2:em']=[
C('republique','La République et ses valeurs',['Devise : Liberté, Égalité, Fraternité.','Laïcité : liberté de croire ou non, et neutralité de l\'État.'],`
Quelle est la devise de la République française ?|Liberté, Égalité, Fraternité|Travail, Famille, Patrie|Unité, Ordre, Progrès|Inscrite dans la Constitution.
Quel texte de 1789 proclame les droits fondamentaux ?|la Déclaration des droits de l'homme et du citoyen|le Code civil|le traité de Rome|Toujours en vigueur.
La laïcité signifie notamment que…|l'État est neutre et garantit la liberté de conscience|les religions sont interdites|l'État choisit une religion|Loi de 1905.
La séparation des pouvoirs distingue…|législatif, exécutif et judiciaire|police, armée et école|mairie, région et État|Montesquieu.
La Constitution actuelle de la France date de…|1958|1789|2002|Ve République.
Qui élit le président de la République ?|les citoyens, au suffrage universel direct|les députés|les maires seuls|Depuis le référendum de 1962.`),
C('droits','Droits, libertés, responsabilités',['La liberté s\'arrête là où la loi protège les droits des autres.','Toute discrimination fondée sur l\'origine, le sexe, le handicap… est interdite.'],`
La majorité civile en France est à…|18 ans|16 ans|21 ans|Depuis 1974.
Une discrimination, c'est…|traiter moins bien quelqu'un pour un critère interdit par la loi|avoir un avis différent|refuser un dessert|C'est un délit.
La liberté d'expression…|a des limites fixées par la loi (injure, haine, diffamation)|n'a aucune limite|n'existe pas en ligne|En ligne aussi.
Partager une rumeur sans vérifier, c'est risquer…|de propager une information fausse et de nuire|rien du tout|d'améliorer un journal|Vérifier la source.
Le harcèlement à l'école est…|un délit|un jeu|autorisé entre élèves|Loi de 2022.
Le droit à l'image signifie…|qu'on doit avoir l'accord d'une personne pour diffuser sa photo|qu'on peut tout publier|que les photos sont interdites|Surtout pour les mineurs.`),
C('citoyen','Agir en citoyen',['On s\'engage en votant, en rejoignant une association, en aidant.','En cas d\'urgence en Europe : le 112.'],`
Quel numéro d'urgence fonctionne dans toute l'Union européenne ?|112|911|36|Gratuit.
La Journée défense et citoyenneté concerne…|les jeunes Français|les retraités seulement|les entreprises|Obligatoire entre 16 et 25 ans.
Une association loi 1901 est…|un groupement à but non lucratif|une entreprise cotée|un service de police|On peut y agir.
Alerter quand un camarade est en danger, c'est…|une responsabilité|une trahison|inutile|La non-assistance peut être punie.
Payer des impôts permet surtout de…|financer les services publics|payer les voisins|supprimer les lois|Écoles, hôpitaux, routes.
Les élections municipales servent à élire…|le conseil municipal|le président|les juges|C'est lui qui élit ensuite le maire.`)];
})();

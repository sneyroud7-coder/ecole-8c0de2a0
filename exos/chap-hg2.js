/* Seconde, histoire-géographie : cinq chapitres (programme français reformulé). À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('antiquite','Méditerranée antique et médiévale',['Athènes invente à la fin du VIe siècle av. J.-C. une démocratie réservée aux citoyens, à son apogée au Ve ; Rome bâtit un empire méditerranéen.','Au Moyen Âge, la Méditerranée voit se rencontrer chrétientés latine et byzantine et monde musulman.'],`
À quel siècle la démocratie athénienne connaît-elle son apogée ?|Ve siècle av. J.-C.|Ier siècle|Xe siècle|Le siècle de Périclès.
Qui pouvait voter à l'assemblée d'Athènes ?|Les hommes citoyens majeurs|Tous les habitants|Les seuls riches étrangers|Femmes, métèques et esclaves en étaient exclus.
Comment s'appelle l'assemblée des citoyens athéniens ?|L'ecclésia|Le sénat|La curie|Elle votait les lois.
Qui étaient les métèques ?|Des étrangers libres installés dans la cité|Des esclaves|Des prêtres|Ils n'avaient pas les droits politiques.
Quelle guerre oppose Athènes et Sparte de 431 à 404 av. J.-C. ?|La guerre du Péloponnèse|Les guerres puniques|La guerre de Cent Ans|Athènes en sort vaincue.
Contre quelle puissance Athènes combat-elle pendant les guerres médiques ?|L'Empire perse|Carthage|L'Égypte|Marathon, puis Salamine.
Qui devient le premier empereur romain en 27 av. J.-C. ?|Auguste|Jules César|Néron|César n'a jamais porté ce titre.
En 212, l'édit de Caracalla…|accorde la citoyenneté à presque tous les hommes libres de l'Empire|autorise le christianisme|partage l'Empire|Un tournant dans l'intégration.
Quel empereur autorise le christianisme en 313 ?|Constantin|Trajan|Auguste|Édit de Milan.
Quelle ville est la capitale de l'Empire byzantin ?|Constantinople|Ravenne|Alexandrie|Aujourd'hui Istanbul.
En quelle année l'Empire romain d'Occident disparaît-il ?|476|1453|800|L'Orient survit jusqu'en 1453.
En quelle année Constantinople est-elle prise par les Ottomans ?|1453|1492|1204|Fin de l'Empire byzantin.
Quelle année marque le début du calendrier musulman (hégire) ?|622|476|1095|Départ de Mahomet vers Médine.
Qui appelle à la première croisade en 1095 ?|Le pape Urbain II|Charlemagne|Saladin|Au concile de Clermont.
Entre quels chrétiens le schisme de 1054 crée-t-il une séparation ?|Entre catholiques et orthodoxes|Entre catholiques et protestants|Entre sunnites et chiites|Rome et Constantinople.
La Reconquista désigne…|la reconquête chrétienne de la péninsule Ibérique|la conquête de l'Amérique|la reprise de Jérusalem par Saladin|Elle s'achève à Grenade en 1492.
Quelle ville italienne domine le commerce avec l'Orient au Moyen Âge ?|Venise|Turin|Florence|Sa flotte et ses comptoirs.
Qui est Saladin ?|Un sultan qui reprend Jérusalem en 1187|Un empereur byzantin|Un explorateur|Figure des croisades.
Quel savant andalou a commenté Aristote au XIIe siècle ?|Averroès|Copernic|Thucydide|Le savoir circule en Méditerranée.
Qu'est-ce qu'une cité grecque (polis) ?|Une communauté politique avec sa ville et son territoire|Un temple|Une province romaine|Chaque cité est indépendante.`),
C('monde','XVe-XVIe siècles : un nouveau rapport au monde',['Les grandes découvertes ouvrent les océans aux Européens et mettent en contact des mondes qui s\'ignoraient.','Humanisme, Renaissance et réformes renouvellent les idées et la foi.'],`
En quelle année Colomb atteint-il l'Amérique ?|1492|1453|1517|Sous pavillon castillan.
Quel traité de 1494 partage les terres à découvrir entre Espagne et Portugal ?|Le traité de Tordesillas|Le traité de Verdun|Le traité de Westphalie|Une ligne dans l'Atlantique.
Qu'est-ce que l'« échange colombien » ?|La circulation de plantes, d'animaux et de maladies entre les continents|Un traité de commerce|Une monnaie|Maïs vers l'Europe, variole vers l'Amérique.
Quel système donne à des colons espagnols le travail d'Amérindiens ?|L'encomienda|La féodalité|La gabelle|Il a causé de graves abus.
Qui défend les Amérindiens lors de la controverse de Valladolid (1550) ?|Las Casas|Sepúlveda|Cortés|Sepúlveda soutenait la conquête.
Quel commerce relie Europe, Afrique et Amérique ?|La traite atlantique|La route de la soie|La Hanse|Des millions d'Africains déportés.
Quelle ville est le grand foyer de la première Renaissance ?|Florence|Londres|Moscou|Soutenue par les Médicis.
Qu'est-ce que l'humanisme ?|Un courant qui place l'homme et le savoir au centre, en relisant les Anciens|Une religion nouvelle|Une forme de gouvernement|Érasme en est une figure.
Qui a peint la Joconde ?|Léonard de Vinci|Michel-Ange|Raphaël|Artiste et ingénieur.
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Léonard de Vinci|Botticelli|Entre 1508 et 1512.
Que dénonce Luther en 1517 ?|La vente des indulgences|L'imprimerie|La traite|Ses 95 thèses.
Quelle ville devient le centre de la Réforme de Calvin ?|Genève|Rome|Madrid|Calvin s'y installe durablement.
Comment l'Église catholique répond-elle à la Réforme ?|Par le concile de Trente|Par le concile de Nicée|Par l'édit de Milan|La Contre-Réforme.
Quel texte de 1598 accorde une tolérance aux protestants en France ?|L'édit de Nantes|La Magna Carta|L'édit de Caracalla|Signé par Henri IV.
Quel massacre de protestants a lieu à Paris en 1572 ?|La Saint-Barthélemy|La Terreur|Les Vêpres siciliennes|Pendant les guerres de Religion.
Quel empire les Ottomans dirigent-ils sous Soliman au XVIe siècle ?|Un vaste empire sur trois continents|Un petit royaume des Alpes|L'empire des Incas|Il atteint Vienne en 1529.
Qui réalise le premier tour du monde, achevé en 1522 ?|L'expédition de Magellan, terminée par Elcano|Colomb|Vasco de Gama|Magellan meurt aux Philippines.
Quel métal des mines d'Amérique enrichit l'Espagne ?|L'argent|L'aluminium|L'étain|La mine du Potosí.
Qu'est-ce que le mécénat ?|La protection financière des artistes|Un impôt|Une guerre religieuse|Princes, papes, marchands.
En quoi l'imprimerie sert-elle les réformes ?|Elle diffuse vite la Bible et les textes|Elle interdit les livres|Elle remplace les écoles|Textes en langue courante.`),
C('etat','L\'État à l\'époque moderne',['En France, la monarchie renforce son pouvoir ; en Angleterre, le Parlement limite le roi.','Les Lumières critiquent l\'absolutisme et défendent la raison et les libertés.'],`
Quelle ordonnance de 1539 impose le français dans les actes officiels ?|Villers-Cotterêts|Nantes|Moulins|Sous François Ier.
Comment appelle-t-on un pouvoir royal sans partage ?|L'absolutisme|La démocratie|La féodalité|Le roi fait la loi.
Quel roi incarne la monarchie absolue en France ?|Louis XIV|Louis XVI|Henri IV|Règne personnel dès 1661.
Quel château devient le centre du pouvoir de Louis XIV ?|Versailles|Chambord|Vincennes|La cour y est surveillée.
Quel ministre de Louis XIV développe le commerce et les manufactures ?|Colbert|Richelieu|Necker|Le colbertisme.
En 1685, Louis XIV…|révoque l'édit de Nantes|convoque les états généraux|abdique|Les protestants sont persécutés ou fuient.
Quel texte anglais de 1689 limite les pouvoirs du roi ?|Le Bill of Rights|La Grande Charte de 1215|La Constitution de 1791|Après la Glorieuse Révolution.
Quel roi anglais est exécuté en 1649 ?|Charles Ier|Henri VIII|Jacques II|Pendant la guerre civile.
Quel philosophe défend la séparation des pouvoirs ?|Montesquieu|Bossuet|Machiavel|De l'esprit des lois, 1748.
Qui écrit Du contrat social ?|Rousseau|Voltaire|Diderot|La souveraineté appartient au peuple.
Qui dirige l'Encyclopédie avec d'Alembert ?|Diderot|Montesquieu|Kant|Un monument des Lumières.
Quel auteur combat l'intolérance dans l'affaire Calas ?|Voltaire|Racine|Molière|Traité sur la tolérance.
Qu'est-ce qu'un salon au XVIIIe siècle ?|Une réunion chez un hôte, souvent une femme, pour débattre|Un tribunal|Une manufacture|Les idées y circulent.
Quel physicien formule la gravitation universelle ?|Newton|Galilée|Descartes|Principia, 1687.
Quel savant est condamné par l'Église en 1633 ?|Galilée|Newton|Pascal|Pour avoir soutenu que la Terre tourne autour du Soleil.
Quelle savante du XVIIIe siècle traduit Newton en français ?|Émilie du Châtelet|Marie Curie|Olympe de Gouges|Mathématicienne et physicienne.
Que sont les états généraux ?|Une assemblée des trois ordres|Un tribunal royal|L'armée du roi|Réunis en 1789 pour la première fois depuis 1614.
Quels sont les trois ordres de l'Ancien Régime ?|Clergé, noblesse, tiers état|Roi, ministres, juges|Bourgeois, ouvriers, paysans|Le tiers état est le plus nombreux.
Qu'est-ce que la monarchie parlementaire ?|Un roi dont le pouvoir est limité par un parlement|Un roi absolu|Une république|Le modèle anglais.
Quelle déclaration proclame l'indépendance des États-Unis ?|Celle du 4 juillet 1776|Celle du 26 août 1789|Le Bill of Rights de 1689|Inspirée par les Lumières.`),
C('societes','Sociétés et environnements',['Les sociétés dépendent de ressources (eau, énergie, sols) que l\'on peut épuiser ou protéger.','Un risque combine un aléa et des enjeux exposés ; la vulnérabilité dépend aussi des moyens de s\'en protéger.'],`
Qu'est-ce qu'un aléa ?|Un phénomène qui peut causer des dégâts|Les dégâts eux-mêmes|Une assurance|Séisme, crue, cyclone.
Qu'est-ce qu'un risque ?|La rencontre d'un aléa et d'enjeux exposés|Un phénomène sans habitants|Une prévision météo|Pas d'enjeu, pas de risque.
Qu'est-ce que la vulnérabilité ?|La fragilité d'une société face à un aléa|La force d'un séisme|La hauteur d'une montagne|Elle dépend des moyens et de la préparation.
Lequel de ces choix est un exemple de prévention ?|Interdire de construire en zone inondable|Reconstruire au même endroit sans changement|Ignorer les alertes|Agir avant la catastrophe.
Que signifie développement durable ?|Répondre aux besoins d'aujourd'hui sans compromettre ceux de demain|Produire le plus possible|Ne plus rien produire|Économie, social et environnement.
Qu'est-ce que la transition énergétique ?|Le passage à des énergies moins carbonées et plus sobres|L'abandon de l'électricité|Le retour au charbon|Sobriété, efficacité, renouvelables.
Quel gaz est le principal responsable du réchauffement dû à l'homme ?|Le dioxyde de carbone|L'oxygène|L'azote|Issu surtout des énergies fossiles.
Quel accord de 2015 vise à limiter le réchauffement ?|L'accord de Paris|Le protocole de Genève|Le traité de Rome|Bien en dessous de 2 °C.
Qu'appelle-t-on stress hydrique ?|Des besoins en eau supérieurs à la ressource disponible durable|Une inondation|La pollution de l'air|Il touche de nombreuses régions.
Quel usage consomme le plus d'eau douce dans le monde ?|L'agriculture|Les usages domestiques|L'industrie|Surtout l'irrigation.
Qu'est-ce que la déforestation ?|La disparition durable de forêts|La plantation d'arbres|La coupe d'une seule branche|Elle menace la biodiversité.
Qu'est-ce que la désertification ?|La dégradation des sols en milieu sec|L'apparition d'un océan|La fonte des glaces|Climat et surexploitation.
Qu'est-ce qu'un littoral ?|La zone de contact entre la terre et la mer|Le sommet d'une chaîne|Le centre d'un continent|Très peuplé et convoité.
Quelle conséquence du réchauffement menace les côtes basses ?|La montée du niveau de la mer|La baisse des marées|Le refroidissement des océans|Dilatation de l'eau et fonte des glaces.
Qu'est-ce qu'une aire protégée ?|Un espace où l'on encadre les activités pour préserver la nature|Une zone industrielle|Un camp militaire|Parcs et réserves.
En France, quel plan encadre la construction en zone à risque ?|Le plan de prévention des risques (PPR)|Le permis de conduire|Le plan de relance|Il s'impose aux documents d'urbanisme.
Qu'est-ce qu'une énergie fossile ?|Une énergie issue de matière organique très ancienne|Une énergie du vent|Une énergie de la marée|Charbon, pétrole, gaz.
Qu'est-ce que l'empreinte écologique ?|La surface nécessaire pour produire les ressources consommées et absorber les déchets|La taille d'un pays|Le nombre d'arbres|Un indicateur de pression.
Qu'est-ce que le recyclage ?|Réutiliser la matière des déchets|Enterrer les déchets|Brûler les déchets à l'air libre|Il économise des ressources.
Dans les Outre-mer français, quel aléa est fréquent aux Antilles ?|Les cyclones|Les avalanches|Les vagues de froid|Surtout en fin d'été.`),
C('population','Territoires, population et mobilités',['La population mondiale dépasse 8 milliards ; la transition démographique fait baisser mortalité puis natalité.','Les mobilités (migrations, tourisme) et la métropolisation transforment les territoires.'],`
Environ combien d'habitants compte la Terre aujourd'hui ?|8 milliards|2 milliards|20 milliards|Le seuil a été franchi en 2022.
Quels sont les deux pays les plus peuplés ?|L'Inde et la Chine|Les États-Unis et la Russie|Le Brésil et le Nigeria|L'Inde a dépassé la Chine vers 2023.
Qu'est-ce que la transition démographique ?|Le passage d'une natalité et d'une mortalité fortes à des taux faibles|Un déménagement|Une guerre|La mortalité baisse d'abord.
Comment calcule-t-on l'accroissement naturel ?|Naissances moins décès|Arrivées moins départs|Naissances plus arrivées|Le solde migratoire est à part.
Qu'est-ce que le solde migratoire ?|La différence entre les arrivées et les départs|Le nombre de naissances|Le nombre de touristes|Il complète le solde naturel.
Qu'est-ce que l'indice de fécondité ?|Le nombre moyen d'enfants par femme|Le nombre de mariages|La part des jeunes|Autour de 2,1, les générations se remplacent.
Qu'appelle-t-on vieillissement de la population ?|La part des personnes âgées augmente|Tout le monde vit moins longtemps|Les naissances augmentent|Il pèse sur les retraites et la santé.
Que mesure l'IDH ?|La santé, l'instruction et le niveau de vie|La surface d'un pays|Le nombre d'usines|Indice de développement humain, de 0 à 1.
Qu'est-ce que la métropolisation ?|La concentration des personnes et des fonctions dans les grandes villes|La disparition des villes|L'extension des champs|Sièges, universités, transports.
Qu'est-ce que la périurbanisation ?|L'extension de la ville vers la campagne proche|La démolition des centres|Le retour à la ferme|Elle augmente les trajets en voiture.
Qu'est-ce qu'un réfugié ?|Une personne qui a fui son pays par crainte d'être persécutée|Un touriste|Un travailleur détaché|Statut protégé par la convention de Genève de 1951.
Qu'est-ce que la diaspora ?|L'ensemble des personnes d'un même peuple dispersées hors de leur pays, qui gardent des liens|Une fête|Une frontière|Ses membres envoient souvent de l'argent au pays.
Quelle est la principale raison des migrations internationales ?|Chercher du travail et de meilleures conditions de vie|Le tourisme|La météo du week-end|Aussi fuir guerres et catastrophes.
Quel continent connaît la plus forte croissance démographique ?|L'Afrique|L'Europe|L'Océanie|Sa population est jeune.
Qu'est-ce que le tourisme de masse ?|Un grand nombre de voyageurs vers les mêmes lieux|Un voyage d'étude|Une migration définitive|Retombées et pressions.
Qu'est-ce qu'une mégapole ?|Une agglomération de plus de 10 millions d'habitants|Une ville de 100 000 habitants|Une région rurale|Tokyo, Delhi.
En France métropolitaine, quelle est l'aire d'attraction de ville la plus peuplée ?|Paris|Lyon|Marseille|Loin devant les autres.
Qu'est-ce que la densité ?|Le nombre d'habitants par kilomètre carré|Le nombre d'immeubles|La hauteur moyenne|Elle varie beaucoup dans le monde.
Comment s'appelle l'espace de libre circulation des personnes qui réunit la plupart des pays de l'UE et quelques pays associés ?|L'espace Schengen|La zone euro|L'ALENA|La Suisse en fait partie.
Qu'est-ce que la mondialisation ?|La multiplication des échanges et des liens à l'échelle de la planète|La fin des frontières partout|Une monnaie unique|Biens, capitaux, personnes, informations.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d2:hg']=L;
})();

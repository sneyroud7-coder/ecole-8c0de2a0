/* Histoire 5P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('temps','Se repérer dans le temps',['Une frise range les événements du plus ancien (à gauche) au plus récent (à droite).','Un siècle dure 100 ans, un millénaire 1000 ans. « Avant J.-C. » : on compte à rebours.'],`
Combien d'années dure un siècle ?|100|10|1000|Un siècle vaut cent ans.
Combien d'années dure un millénaire ?|1000|100|10 000|Mille ans.
Combien d'années dure une décennie ?|10|100|12|Dix ans.
Combien de siècles y a-t-il dans un millénaire ?|10|100|5|10 fois 100 font 1000.
L'année 1850 est dans quel siècle ?|Le 19e (XIXe)|Le 18e (XVIIIe)|Le 20e (XXe)|De 1801 à 1900, c'est le 19e siècle.
L'année 2026 est dans quel siècle ?|Le 21e (XXIe)|Le 20e (XXe)|Le 22e (XXIIe)|Le 21e siècle a commencé en 2001.
Quelle année est la plus ancienne ?|500 avant J.-C.|100 avant J.-C.|100 après J.-C.|Avant J.-C., plus le nombre est grand, plus c'est ancien.
Dans quel ordre vient-on au monde dans une famille ?|Grands-parents, parents, enfants|Enfants, parents, grands-parents|Parents, grands-parents, enfants|Ce sont trois générations.
Comment appelle-t-on l'ensemble des personnes nées à peu près à la même époque ?|Une génération|Un siècle|Une dynastie|Tes parents forment une génération.
Qu'est-ce qu'une source historique ?|Une trace du passé qu'on étudie|Le début d'une rivière|Un roman inventé|Objet, texte, image, bâtiment.
Laquelle est une source écrite ?|Une vieille lettre|Une pointe de flèche|Un os|Une lettre porte du texte.
Laquelle est un objet ancien et non un texte ?|Une poterie|Un journal|Un registre|La poterie renseigne sans mots.
Qui peut raconter son enfance d'il y a soixante ans ?|Une personne âgée|Un bébé|Personne|C'est un témoignage oral.
Que montre une vieille photo de ton village ?|Comment il était autrefois|L'avenir|La météo de demain|C'est une trace à comparer avec aujourd'hui.
Où conserve-t-on des objets anciens pour les montrer ?|Dans un musée|Dans une gare|Dans une piscine|Le musée protège et explique.
Où garde-t-on de vieux documents officiels ?|Aux archives|À la boulangerie|Au garage|Les archives classent les documents.
Quel mot désigne l'époque où l'on vit aujourd'hui ?|Le présent|Le passé|L'avenir|Hier est le passé, demain l'avenir.
Qu'est-ce qui est venu en premier ?|La lampe à huile|L'ampoule électrique|La lampe à LED|L'ampoule date du XIXe siècle.
Pour écrire à l'école autrefois, on utilisait souvent…|une ardoise|une tablette tactile|un ordinateur|On y écrivait à la craie.
Comment les gens voyageaient-ils souvent avant le train ?|À pied ou à cheval|En voiture électrique|En avion|Le chemin de fer arrive au XIXe siècle.`),
C('prehistoire','La Préhistoire',['La Préhistoire va des premiers humains jusqu\'à l\'invention de l\'écriture.','On y vit d\'abord de chasse et de cueillette, puis on cultive et on élève des animaux.'],`
Quand finit la Préhistoire ?|Avec l'invention de l'écriture|Avec l'électricité|Avec les châteaux forts|L'écriture ouvre l'Histoire.
Comment sait-on des choses sur la Préhistoire ?|Grâce aux fouilles et aux objets retrouvés|Grâce aux journaux|Grâce aux films de l'époque|Il n'y a pas de texte.
Avec quelle pierre faisait-on souvent des outils tranchants ?|Le silex|La craie|La pierre ponce|Le silex se casse en bords coupants.
Comment appelle-t-on les gens qui se déplacent sans habitation fixe ?|Des nomades|Des sédentaires|Des citadins|Ils suivaient le gibier.
Que faisaient les cueilleurs ?|Ils ramassaient fruits, noix et racines|Ils pêchaient la baleine avec un moteur|Ils fondaient l'acier|La cueillette complétait la chasse.
Quel grand animal aujourd'hui disparu vivait à l'époque des premiers humains d'Europe ?|Le mammouth|Le dinosaure|La girafe|Les dinosaures avaient disparu bien avant les humains.
Les humains ont-ils vécu en même temps que les dinosaures comme le tyrannosaure ?|Non|Oui|Seulement en Suisse|Des millions d'années les séparent.
Avec quoi cousait-on des peaux ?|Des aiguilles en os|Des machines à coudre|Des agrafes en plastique|On a retrouvé des aiguilles en os.
De quoi se vêtait-on d'abord ?|De peaux d'animaux|De nylon|De jeans|Les peaux protégeaient du froid.
Où les premiers humains s'abritaient-ils parfois ?|À l'entrée des grottes|Dans des immeubles|Dans des châteaux|Ils utilisaient aussi des huttes et des tentes.
Comment s'appelle la grotte peinte célèbre du sud-ouest de la France ?|Lascaux|Chillon|Avenches|Elle montre surtout des animaux.
À quoi servait le feu ?|À se chauffer, cuire et éloigner les bêtes|À faire de l'électricité|À laver les habits|Sa maîtrise a changé la vie.
Quel animal fut sans doute l'un des premiers apprivoisés ?|Le chien|Le chat persan|Le hamster|Le chien descend du loup.
Qu'est-ce que l'élevage ?|Garder et faire se reproduire des animaux|Construire des ponts|Peindre des grottes|Il fournit viande, lait et laine.
Qu'est-ce que l'agriculture ?|Cultiver la terre pour se nourrir|Chasser le mammouth|Fondre le métal|Elle permet de faire des réserves.
Dans quoi gardait-on les grains ?|Des poteries|Des boîtes de conserve|Des sacs en plastique|La poterie apparaît avec l'agriculture.
Quel métal, fait d'un mélange, a remplacé en partie la pierre ?|Le bronze|L'aluminium|L'acier inoxydable|Le bronze mêle cuivre et étain.
Quel âge vient après l'âge du bronze ?|L'âge du fer|L'âge de la pierre|L'âge du plastique|Pierre, bronze, puis fer.
Qu'appelle-t-on un menhir ?|Une grande pierre dressée|Une hutte|Une arme en bois|Certains pèsent plusieurs tonnes.
Que trouve-t-on au bord de plusieurs lacs suisses ?|Des restes de villages sur pilotis|Des pyramides|Des volcans|Ces sites sont étudiés par les archéologues.`),
C('egypte','L\'Égypte ancienne',['L\'Égypte ancienne s\'est développée le long du Nil, dans le désert.','Le pharaon dirigeait ; les scribes écrivaient ; les pyramides étaient des tombeaux.'],`
Sur quel continent se trouve l'Égypte ?|L'Afrique|L'Europe|L'Amérique|Elle est au nord-est de l'Afrique.
Pourquoi le Nil était-il si important ?|Il donnait l'eau et une terre fertile|Il apportait de la neige|Il protégeait du soleil|Autour, c'est le désert.
Que laissait la crue du Nil sur les champs ?|Une boue fertile|Du sel marin|De la neige|Ce limon nourrissait les cultures.
Que cultivaient beaucoup les Égyptiens ?|Des céréales|Des bananes|Du cacao|Blé et orge servaient au pain.
Qui était le pharaon ?|Le roi d'Égypte|Un marchand|Un soldat ordinaire|Il avait aussi un rôle religieux.
À quoi servaient les pyramides ?|De tombeaux pour des pharaons|De marchés|D'écoles|Le corps y était placé avec des objets.
Qu'est-ce qu'une momie ?|Un corps conservé après la mort|Une statue de sable|Un livre|On le préparait pour qu'il se conserve.
Qui savait écrire et comptait les récoltes ?|Le scribe|Le paysan|Le porteur d'eau|Peu de gens savaient écrire.
Sur quoi écrivaient souvent les scribes ?|Sur du papyrus|Sur du papier d'imprimante|Sur du plastique|Le papyrus vient d'une plante du Nil.
Comment s'appellent les signes de l'écriture égyptienne ?|Les hiéroglyphes|Les runes|Les chiffres romains|Ils comportent des dessins.
Qui a réussi à déchiffrer les hiéroglyphes au XIXe siècle ?|Champollion|Christophe Colomb|Gutenberg|La pierre de Rosette l'a aidé.
Quelle grande statue a un corps de lion et une tête humaine ?|Le sphinx|Le minotaure|Le dragon|Il se trouve à Gizeh.
Les Égyptiens avaient-ils plusieurs dieux ?|Oui|Non, aucun|Un seul depuis toujours|On parle de polythéisme.
Qui était Râ ?|Un dieu du Soleil|Un fleuve|Un pharaon pêcheur|Râ est lié au Soleil.
Comment se déplaçait-on beaucoup en Égypte ?|En bateau sur le Nil|En train|En traîneau à neige|Le fleuve était la grande route.
Avec quoi construisait-on les maisons ordinaires ?|Des briques de terre séchée|Du béton armé|Des blocs de glace|La boue séchée était abondante.
Quel est le climat de la plus grande partie de l'Égypte ?|Désertique|Polaire|Très pluvieux|Il pleut très peu.
Quel animal les Égyptiens honoraient-ils particulièrement ?|Le chat|Le pingouin|Le kangourou|La déesse Bastet avait une tête de chat.
Quelle unité de temps les Égyptiens avaient-ils déjà ?|Une année d'environ 365 jours|La semaine de dix mois|La nanoseconde|Leur calendrier suivait le Nil et les astres.
Qu'y a-t-il d'écrit sur la pierre de Rosette ?|Un même texte en plusieurs écritures|Une carte du monde|Une recette de pain|Cela a permis de comparer.`),
C('romains','Les Helvètes et les Romains',['Les Helvètes, un peuple celte, vivaient sur le Plateau.','Après 58 avant J.-C., la région entre peu à peu dans le monde romain, avec des villes, des routes et le latin.'],`
Qui étaient les Helvètes ?|Un peuple celte|Des Égyptiens|Des Vikings|Ils vivaient surtout sur le Plateau.
Quel général romain a arrêté la migration des Helvètes en 58 avant J.-C. ?|Jules César|Néron|Charlemagne|La bataille eut lieu près de Bibracte.
De quelle ville vient la puissance romaine ?|Rome|Athènes|Le Caire|Rome est en Italie.
Quelle langue parlaient les Romains ?|Le latin|Le grec seulement|L'allemand|Le français en descend.
Comment s'appelait la capitale de l'Helvétie romaine ?|Aventicum|Lutèce|Carthage|C'est l'actuelle Avenches.
Quelle ville vaudoise s'appelait Lousonna ?|Lausanne|Nyon|Yverdon|On voit encore des ruines à Vidy.
Que construisaient les Romains pour les spectacles ?|Des amphithéâtres|Des cinémas|Des patinoires|Celui d'Avenches est encore visible.
Comment les Romains amenaient-ils l'eau dans les villes ?|Par des aqueducs|Par des camions|Par des ballons|L'eau coulait en pente douce.
Où les Romains se lavaient-ils et se rencontraient-ils ?|Aux thermes|Au stade de football|À la gare|Il y avait des bains chauds et froids.
Comment étaient souvent les routes romaines ?|Solides et empierrées|En bitume noir|En glace|Elles servaient aux soldats et aux marchands.
Comment appelle-t-on une grande maison de campagne romaine avec son domaine ?|Une villa|Un donjon|Une hutte|On y cultivait la terre.
Quelle décoration faite de petits cubes ornait certains sols ?|La mosaïque|La tapisserie|Le vitrail|On en voit à Orbe.
Comment s'appelaient les soldats romains organisés en grandes unités ?|Des légionnaires|Des chevaliers|Des samouraïs|Une unité s'appelait une légion.
Quels chiffres utilisaient les Romains ?|I, V, X, L, C|0 à 9 seulement|Des hiéroglyphes|Les chiffres romains servent encore.
Que vaut le chiffre romain X ?|10|5|100|V vaut 5, X vaut 10.
Que vaut VII ?|7|12|3|5 plus 2.
Comment appelait-on une personne privée de liberté à Rome ?|Un esclave|Un sénateur|Un citoyen|Elle appartenait à un maître.
Qui a été le premier empereur romain ?|Auguste|Cléopâtre|Vercingétorix|Il gouverne à partir de 27 avant J.-C.
Quel volcan a enseveli Pompéi en 79 ?|Le Vésuve|L'Etna|Le Cervin|La cendre a conservé la ville.
Que peut-on encore voir aujourd'hui à Nyon ?|Des colonnes romaines|Une pyramide|Un menhir géant|Nyon était une colonie romaine appelée Noviodunum.`),
C('moyenage','Châteaux et villages (avant-goût de la 7P)',['Au Moyen Âge, des seigneurs gouvernent depuis des châteaux ; la plupart des gens sont des paysans.','Les villes grandissent peu à peu, avec des marchés et des artisans.'],`
Qui habitait le château ?|Le seigneur et sa famille|Tous les paysans|Le pharaon|Les paysans vivaient autour.
À quoi servaient les murailles ?|À se défendre|À cultiver|À faire joli seulement|Elles arrêtaient les attaquants.
Qu'est-ce qui entourait souvent un château pour le protéger ?|Un fossé|Une autoroute|Un terrain de tennis|Le fossé pouvait être plein d'eau.
Comment traversait-on le fossé ?|Par un pont-levis|Par un ascenseur|Par un tunnel de métro|On le relevait en cas d'attaque.
Que portait le chevalier au combat ?|Une armure|Une combinaison de ski|Une toge|L'armure protégeait le corps.
Quel animal montait le chevalier ?|Le cheval|Le chameau|L'éléphant|Le mot chevalier vient de cheval.
Qui fabriquait les fers à cheval ?|Le forgeron|Le meunier|Le tisserand|Il travaille le fer chauffé.
Qui transformait le grain en farine ?|Le meunier|Le boucher|Le potier|Au moulin.
Qui fabriquait des tissus ?|Le tisserand|Le maçon|Le berger|Il travaille sur un métier à tisser.
Comment s'éclairait-on le soir ?|Avec des bougies ou des torches|Avec des lampes électriques|Avec des écrans|L'électricité n'existait pas.
Où achetait-on et vendait-on en ville ?|Au marché|Au supermarché à chariots|En ligne|Les paysans y apportaient leurs produits.
Qu'est-ce qu'un artisan ?|Une personne qui fabrique avec ses mains un métier appris|Un roi|Un soldat romain|Cordonnier, boulanger, charpentier.
Qui recopiait les livres à la main dans les monastères ?|Des moines|Des robots|Des pharaons|Avant l'imprimerie.
Comment s'appelle le bâtiment religieux au centre du village ?|L'église|Le forum|La pyramide|Sa cloche rythmait la journée.
D'où venait l'eau dans un village ?|D'un puits ou d'une fontaine|D'un robinet dans chaque chambre|D'une bouteille du magasin|On la portait à la maison.
De quoi étaient faits les toits de beaucoup de maisons pauvres ?|De chaume|De verre|De zinc émaillé|Le chaume est de la paille.
Comment appelle-t-on le chanteur ou poète voyageur ?|Un troubadour|Un légionnaire|Un scribe|Il allait de château en château.
Quelle tour servait de dernier refuge ?|Le donjon|Le clocher de la gare|L'aqueduc|C'est la tour la plus forte.
Quel château vaudois est posé sur un rocher au bord du Léman ?|Chillon|Lascaux|Versailles|Près de Montreux.
Que devait souvent le paysan à son seigneur ?|Une part de sa récolte ou du travail|Un salaire chaque mois|Rien du tout|En échange d'une protection et d'une terre.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d5:hi']=L;
})();

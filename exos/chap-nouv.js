/* Géométrie, lire et comprendre, statistiques et probabilités. Textes originaux. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication|indice ». */
(()=>{
const G=typeof window!=="undefined"?window:globalThis;G.CHAPITRES=G.CHAPITRES||{};G.INDICES=G.INDICES||{};
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>{const p=l.split('|');if(p[5])G.INDICES[p[0]]=p[5];return p.slice(0,5)})});
const PARTS=[];
const part=(set,id,nom,chapitres)=>{G.CHAPITRES[set.cle+':'+id]=chapitres;PARTS.push([set.cle,id,nom,chapitres])};
const S5={cle:'d5',app:'matieres5'},S7={cle:'d7',app:'matieres7'},S2={cle:'d2',app:'matieres2'};

/* ---- 5P ---- */
part(S5,'gm','Géométrie',[
C('formes','Les formes',['On reconnaît une figure à ses côtés et à ses angles.','Un polygone est fermé et n\'a que des côtés droits.'],`
Combien de côtés a un triangle ?|3|4|5|« Tri » veut dire trois.|Pense au début du mot : « tricycle », « trio » : que veut dire « tri » ?
Combien de côtés a un hexagone ?|6|5|8|Comme une alvéole d'abeille.|Dessine une alvéole d'abeille et compte.
Quelle figure a 4 côtés égaux et 4 angles droits ?|Le carré|Le rectangle allongé|Le triangle|Tous ses côtés se valent.|Cherche la figure dont tous les côtés et tous les coins sont pareils.
Un rectangle a combien d'angles droits ?|4|2|1|Un à chaque coin.|Regarde les coins d'une feuille de papier.
Quelle figure n'a aucun côté droit ?|Le cercle|Le carré|Le triangle|Il est rond.|Fais le tour avec le doigt : y a-t-il un coin ?
Combien de sommets a un carré ?|4|3|6|Un sommet est un coin.|Un sommet, c'est un coin : compte-les.
Lequel est un polygone ?|Un pentagone|Un cercle|Une ligne ouverte|Fermé, côtés droits.|Il faut une figure fermée, sans courbe.
Deux droites qui ne se croisent jamais sont…|parallèles|perpendiculaires|courbes|Comme des rails.|Pense aux rails d'un train.
Deux droites qui se coupent à angle droit sont…|perpendiculaires|parallèles|égales|Comme un signe plus.|Pense au croisement du signe « + ».`),
C('solides','Les solides et la symétrie',['Un solide prend de la place : il a des faces, des arêtes et des sommets.','Un axe de symétrie partage une figure en deux moitiés qui se superposent quand on plie.'],`
Combien de faces a un cube ?|6|4|8|Comme un dé.|Regarde un dé à jouer.
Quelle forme ont les faces d'un cube ?|Des carrés|Des triangles|Des cercles|Six carrés égaux.|Pose un dé sur une feuille et fais le contour.
Une boîte de conserve ressemble à…|un cylindre|un cube|un cône|Deux disques et un tour.|Deux ronds et un bord enroulé : lequel est-ce ?
Un ballon a la forme d'…|une sphère|un disque|un cercle|La sphère est un solide.|Il faut un solide, pas un dessin plat.
Combien d'axes de symétrie a un carré ?|4|1|2|Deux médianes et deux diagonales.|Plie un carré de papier de toutes les façons possibles.
Quelle lettre a un axe de symétrie vertical ?|A|F|G|Les deux côtés se répondent.|Imagine un miroir posé au milieu, de haut en bas.
Le tour d'une figure s'appelle…|le périmètre|l'aire|l'angle|On additionne les côtés.|C'est la longueur de la clôture autour d'un champ.
Le périmètre d'un carré de 5 cm de côté est…|20 cm|25 cm|10 cm|5 + 5 + 5 + 5.|Fais le tour : additionne chaque côté.
Le périmètre d'un rectangle de 6 cm sur 2 cm est…|16 cm|12 cm|8 cm|6 + 2 + 6 + 2.|Un rectangle a deux longueurs et deux largeurs.`)]);

part(S5,'lc','Lire et comprendre',[
C('courts','Petits textes',['Lis tout le texte, puis la question.','Reviens au texte chercher la phrase qui répond.'],`
« Le chat de la voisine dort chaque après-midi sur le muret chauffé par le soleil. » Pourquoi choisit-il le muret ?|Il y fait chaud|Il y a à manger|Il a peur|Le muret est chauffé par le soleil.|Cherche ce que le texte dit sur le muret.
« Nils a pris ses bottes et son parapluie avant de sortir. » Quel temps fait-il sans doute ?|Il pleut|Il fait très chaud|Il y a du soleil|Bottes et parapluie protègent de l'eau.|À quoi servent les deux objets qu'il emporte ?
« Cette boulangerie ouvre à six heures, sauf le lundi où elle reste fermée. » Quel jour ne peut-on pas y acheter de pain ?|Le lundi|Le samedi|Le mardi|C'est écrit : sauf le lundi.|Repère le mot « sauf ».
« Après avoir semé les graines, Mira les a arrosées. » Qu'a-t-elle fait en premier ?|Semer les graines|Arroser|Récolter|« Après avoir semé ».|Le mot « après » indique ce qui est déjà fait.
« Le refuge était si loin que nous sommes arrivés à la nuit tombée. » Pourquoi sont-ils arrivés tard ?|La distance était grande|Ils ont dormi|Le refuge était fermé|« Si loin que… ».|La cause est juste avant le mot « que ».
« Sam range ses crayons, ferme son cahier et met son manteau. » Que va-t-il probablement faire ?|Partir|Commencer un dessin|Se coucher|On met son manteau pour sortir.|Regarde la dernière action.
« Il n'y avait plus une seule pomme dans le panier. » Combien restait-il de pommes ?|Aucune|Une|Plusieurs|« Plus une seule ».|« Plus une seule » est une négation.
« La maîtresse a félicité Inès, car son exposé sur les hiboux était très clair. » Qui a fait l'exposé ?|Inès|La maîtresse|Un hibou|« son exposé » renvoie à Inès.|Demande-toi à qui renvoie « son ».`),
C('histoire','Une petite histoire',['Une histoire a un début, un problème et une fin.','Lis-la jusqu\'au bout avant de répondre.'],`
« Lou voulait construire une cabane. Les planches étaient trop lourdes, alors son oncle l'a aidée à les porter. » Quel était le problème ?|Les planches pesaient trop|Il pleuvait|Il manquait des clous|C'est écrit : trop lourdes.|Cherche la phrase juste avant « alors ».
« Lou voulait construire une cabane. Les planches étaient trop lourdes, alors son oncle l'a aidée à les porter. » Qui a aidé ?|Son oncle|Sa sœur|Un voisin|Le texte le nomme.|Cherche une personne de la famille.
« Le petit bateau de papier descendit le ruisseau, passa sous le pont et se coinça entre deux pierres. » Où s'arrête le bateau ?|Entre deux pierres|Sous le pont|Dans la mer|Il se coinça là.|Regarde la dernière action du bateau.
« Le petit bateau de papier descendit le ruisseau, passa sous le pont et se coinça entre deux pierres. » Qu'arrive-t-il avant l'arrêt ?|Il passe sous le pont|Il coule|Il s'envole|L'ordre des actions compte.|Les actions sont racontées dans l'ordre.
« D'abord la soupe frémit. Puis elle déborda, et la cuisine sentit le brûlé. » Pourquoi ça sent le brûlé ?|La soupe a débordé|Le pain grille|Une bougie fume|Le liquide a brûlé sur la plaque.|Que s'est-il passé juste avant l'odeur ?
« Noa a cherché ses lunettes partout. Elles étaient sur sa tête ! » Que ressent sans doute Noa à la fin ?|De la surprise amusée|De la faim|De la peur|Les lunettes étaient tout près.|Imagine que cela t'arrive.
« La bibliothèque prête les livres pour trois semaines. Zoé a emprunté le sien il y a un mois. » Que doit-elle faire ?|Le rapporter|Le garder encore|L'acheter|Un mois dépasse trois semaines.|Compare un mois et trois semaines.
« Malgré le vent, les enfants ont réussi à monter la tente. » Le vent a-t-il aidé ?|Non, il gênait|Oui, beaucoup|Il n'y avait pas de vent|« Malgré » annonce une difficulté.|Que veut dire « malgré » ?`)]);

/* ---- 7P ---- */
part(S7,'gm','Géométrie',[
C('angles','Angles et figures',['Un angle droit mesure 90°. Plus petit : aigu. Plus grand : obtus.','La somme des angles d\'un triangle est 180°.'],`
Un angle de 40° est…|aigu|droit|obtus|Moins de 90°.|Compare avec 90°.
Un angle de 120° est…|obtus|aigu|droit|Plus de 90°.|Compare avec l'angle d'un coin de feuille.
Un angle plat mesure…|180°|90°|360°|Deux angles droits.|C'est une ligne droite : combien d'angles droits côte à côte ?
Un tour complet mesure…|360°|180°|100°|Quatre angles droits.|Compte quatre angles droits.
Deux angles d'un triangle mesurent 60° et 70°. Le troisième mesure…|50°|60°|230°|180 − 130.|La somme des trois fait toujours la même valeur.
Un triangle équilatéral a…|trois côtés égaux|aucun côté égal|un angle droit|« Équi » : égal.|Décompose le mot : « équi » et « latéral ».
Un triangle isocèle a au moins…|deux côtés égaux|trois angles droits|aucun côté égal|Deux côtés de même longueur.|Il est symétrique, comme un toit.
Un losange a toujours…|quatre côtés égaux|quatre angles droits|trois côtés|Ses angles peuvent ne pas être droits.|C'est un carré qu'on a « penché ».
Le diamètre d'un cercle vaut…|deux fois le rayon|la moitié du rayon|trois rayons|Il traverse par le centre.|Il traverse tout le cercle en passant par le centre.`),
C('mesures','Périmètres, aires, volumes',['Périmètre : le tour. Aire : la surface, en cm² ou m². Volume : la place occupée, en cm³ ou m³.','Aire du rectangle : longueur × largeur.'],`
L'aire d'un rectangle de 8 m sur 3 m est…|24 m²|22 m²|11 m²|8 × 3.|Pense à un carrelage de rangées égales.
L'aire d'un carré de 6 cm de côté est…|36 cm²|24 cm²|12 cm²|6 × 6.|Multiplie le côté par le côté.
Un rectangle de 10 cm sur 4 cm a un périmètre de…|28 cm|40 cm|14 cm|2 × (10 + 4).|Le tour, pas la surface.
L'aire d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 cm et 4 cm est…|12 cm²|24 cm²|10 cm²|La moitié du rectangle.|C'est la moitié d'un rectangle : lequel ?
Le volume d'un cube de 3 cm d'arête est…|27 cm³|9 cm³|18 cm³|3 × 3 × 3.|Trois couches de petits cubes.
1 m² vaut…|10 000 cm²|100 cm²|1 000 cm²|100 × 100.|Un carré de 100 cm sur 100 cm.
1 litre correspond à…|1 dm³|1 m³|1 cm³|Un cube de 10 cm de côté.|Pense à une brique de lait et à sa taille.
Un carré a un périmètre de 36 cm. Son côté mesure…|9 cm|6 cm|12 cm|36 : 4.|Les quatre côtés sont égaux.`)]);

part(S7,'lc','Lire et comprendre',[
C('infos','Comprendre et déduire',['Certaines réponses sont écrites, d\'autres se devinent avec des indices.','Relis la phrase qui contient l\'indice.'],`
« Les hirondelles quittent le pays à l'automne : les insectes dont elles se nourrissent se font rares. » Pourquoi partent-elles ?|Elles manquent de nourriture|Elles craignent les gens|Elles changent de plumes|La cause suit les deux points.|Lis ce qui vient après les deux points.
« Quand Elio entra, les conversations s'arrêtèrent et tout le monde cacha quelque chose dans son dos. » Que prépare-t-on sans doute ?|Une surprise|Un examen|Un ménage|On se tait et on cache.|Pourquoi cache-t-on quelque chose à une personne précise ?
« Le sentier, d'habitude très fréquenté, était désert ce matin-là ; une barrière le fermait depuis l'orage. » Pourquoi n'y a-t-il personne ?|Le passage est fermé|Il est trop tôt|Les gens dorment|La barrière l'explique.|Cherche ce qui empêche de passer.
« La recette demande quatre œufs. Il n'en reste que deux, donc nous ferons la moitié des quantités. » Pourquoi la moitié ?|Il manque des œufs|Il y a peu d'invités|Le four est petit|Deux œufs sur quatre.|Compare les deux nombres.
« Bien qu'il ait peu dormi, Maël a terminé la course parmi les premiers. » Qu'apprend-on ?|La fatigue ne l'a pas arrêté|Il a bien dormi|Il a abandonné|« Bien que » marque une opposition.|« Bien que » veut dire « même si ».
« Ce musée est gratuit le premier dimanche du mois. » Quel dimanche faut-il payer quand même ?|Le deuxième dimanche|Le premier dimanche|Aucun|La gratuité ne vaut que le premier.|Un seul dimanche est gratuit.
« La rivière a tant monté que les champs voisins ressemblent à un lac. » Que s'est-il passé ?|Une inondation|Une sécheresse|Un incendie|L'eau couvre les champs.|Qu'est-ce qu'un lac, et où est-il apparu ?
« Au lieu de répondre, Ana baissa les yeux et rougit. » Que ressent-elle sans doute ?|De la gêne|De la joie|De la faim|Regard baissé et joues rouges.|Quand rougit-on ainsi ?`),
C('genres','Reconnaître un texte',['Un texte peut raconter, expliquer, donner des consignes ou défendre un avis.','Regarde les verbes et la mise en page.'],`
« Coupe les fraises, ajoute le sucre, puis mélange. » Ce texte…|donne des consignes|raconte un voyage|défend un avis|Verbes à l'impératif.|Regarde comment les verbes s'adressent à toi.
« Il était une fois un meunier qui possédait un âne bavard. » C'est le début…|d'un conte|d'une notice|d'une affiche|Formule de conte.|Tu connais cette formule d'ouverture.
« Je pense que la cour devrait avoir plus d'arbres, car ils donnent de l'ombre. » Ce texte…|défend un avis|donne une recette|est un poème|« Je pense que… car ».|Repère « je pense » et « car ».
« La Lune tourne autour de la Terre en environ un mois. » Ce texte…|explique un fait|raconte un rêve|donne un ordre|Information vérifiable.|Est-ce une histoire, un ordre ou une information ?
Dans « Le vieux chêne soupirait sous la neige », l'arbre…|est présenté comme une personne|est en train de brûler|est un jouet|C'est une personnification.|Un arbre soupire-t-il vraiment ?
« Léa est rapide comme une flèche. » Cela veut dire que Léa…|va très vite|tire à l'arc|est pointue|Une comparaison.|Le mot « comme » compare avec quelle qualité ?
Dans une lettre, la formule « À bientôt » se trouve…|à la fin|au début|dans le titre|Formule de fin.|C'est une façon de dire au revoir.
Le titre d'un article sert surtout à…|annoncer le sujet|signer le texte|numéroter la page|On sait de quoi il parle.|Que lis-tu en premier, et pourquoi ?`)]);

part(S7,'st','Lire des données',[
C('donnees','Tableaux, moyennes, hasard',['La moyenne : on additionne les valeurs, puis on divise par leur nombre.','Un événement peut être certain, possible ou impossible.'],`
La moyenne de 4, 6 et 8 est…|6|18|8|18 : 3.|Additionne, puis partage en trois.
La moyenne de 10 et 20 est…|15|30|10|30 : 2.|Le milieu entre les deux.
Ventes : lundi 12, mardi 19, mercredi 7. Quel jour vend-on le plus ?|Mardi|Lundi|Mercredi|19 est le plus grand.|Compare les trois nombres.
Ventes : lundi 12, mardi 19, mercredi 7. Combien en tout ?|38|31|26|12 + 19 + 7.|Additionne les trois jours.
Avec un dé ordinaire, obtenir 7 est…|impossible|certain|probable|Le dé va de 1 à 6.|Quels nombres sont écrits sur un dé ?
Avec un dé ordinaire, obtenir moins de 7 est…|certain|impossible|rare|Toutes les faces conviennent.|Vérifie chaque face.
Une pièce lancée a combien de chances de tomber sur pile ?|Une sur deux|Une sur six|Aucune|Deux faces.|Combien de faces a une pièce ?
Un sac contient 3 billes rouges et 1 bleue. On tire sans regarder : la couleur la plus probable est…|rouge|bleu|les deux pareil|3 contre 1.|Quelle couleur est la plus nombreuse ?
La moyenne de 5, 5 et 5 est…|5|15|3|Toutes égales.|Si toutes les valeurs sont pareilles, que donne le partage ?
Températures : 3 °C, 8 °C, 5 °C. La plus basse est…|3 °C|8 °C|5 °C|Le plus petit nombre.|Range les trois nombres.`)]);

/* ---- Seconde ---- */
part(S2,'gm','Géométrie',[
C('plan','Théorèmes et vecteurs',['Pythagore : dans un triangle rectangle, hypoténuse² = somme des carrés des deux autres côtés.','Thalès : des parallèles coupant deux sécantes donnent des longueurs proportionnelles.'],`
Triangle rectangle, côtés de l'angle droit 3 et 4 : l'hypoténuse vaut…|5|7|25|√(9 + 16).|Additionne les carrés, puis prends la racine.
Un triangle de côtés 5, 12 et 13 est…|rectangle|équilatéral|isocèle|25 + 144 = 169.|Compare le carré du plus grand côté à la somme des deux autres.
Le milieu de A(2 ; 4) et B(6 ; 0) est…|(4 ; 2)|(8 ; 4)|(2 ; −2)|Moyenne des coordonnées.|Fais la moyenne des abscisses, puis des ordonnées.
La distance entre A(0 ; 0) et B(6 ; 8) est…|10|14|100|√(36 + 64).|C'est une hypoténuse.
Le vecteur AB avec A(1 ; 2) et B(4 ; 6) a pour coordonnées…|(3 ; 4)|(5 ; 8)|(−3 ; −4)|B − A.|Arrivée moins départ.
Si ABCD est un parallélogramme, alors le vecteur AB égale…|le vecteur DC|le vecteur CD|le vecteur AC|Même sens, même longueur.|Suis les côtés opposés dans le même sens.
Dans un triangle, M milieu de [AB], N milieu de [AC] : MN vaut…|la moitié de BC|le double de BC|BC entier|Droite des milieux.|C'est Thalès avec un rapport particulier.
Le cosinus d'un angle aigu dans un triangle rectangle est…|adjacent / hypoténuse|opposé / hypoténuse|opposé / adjacent|CAH.|Lequel des deux côtés touche l'angle ?
L'aire d'un disque de rayon 3 est…|9π|6π|3π|πr².|Ne confonds pas avec la longueur du cercle.
Deux droites de même coefficient directeur sont…|parallèles|perpendiculaires|forcément confondues|Même pente.|Que dit la pente sur la direction ?`)]);

part(S2,'pr','Statistiques et probabilités',[
C('stats','Décrire une série',['Moyenne : somme ÷ effectif. Médiane : valeur du milieu de la série rangée.','Étendue : maximum − minimum.'],`
La médiane de 3, 9, 4, 8, 5 est…|5|4|8|Rangée : 3, 4, 5, 8, 9.|Range d'abord les valeurs.
La moyenne de 2, 4, 9 est…|5|4|15|15 : 3.|Somme, puis division par l'effectif.
L'étendue de 7, 2, 11, 5 est…|9|11|7|11 − 2.|Cherche les deux valeurs extrêmes.
La médiane de 1, 3, 7, 9 est…|5|3|7|(3 + 7) : 2.|Effectif pair : regarde les deux du milieu.
Sur 40 élèves, 10 viennent à vélo. La fréquence est…|25 %|10 %|40 %|10 ÷ 40.|Rapporte la partie au total.
Notes 10 (coefficient 1) et 16 (coefficient 2) : la moyenne est…|14|13|12|(10 + 32) : 3.|La deuxième note compte deux fois.
Si on ajoute 2 à toutes les valeurs, la moyenne…|augmente de 2|ne change pas|double|Tout se décale.|Essaie avec deux petits nombres.
Si on ajoute 2 à toutes les valeurs, l'étendue…|ne change pas|augmente de 2|double|Max et min bougent ensemble.|Calcule max − min avant et après.`),
C('probas','Probabilités',['La probabilité est entre 0 et 1.','En cas d\'issues équiprobables : cas favorables ÷ cas possibles. P(contraire) = 1 − P.'],`
La probabilité d'obtenir un nombre pair avec un dé équilibré est…|1/2|1/3|1/6|2, 4, 6.|Compte les faces qui conviennent.
La probabilité de tirer un as dans un jeu de 52 cartes est…|1/13|1/52|1/4|4 ÷ 52.|Combien y a-t-il d'as ?
Si P(A) = 0,3, la probabilité du contraire est…|0,7|0,3|1,3|1 − 0,3.|Les deux probabilités se complètent.
Une probabilité ne peut pas valoir…|1,4|0|0,5|Toujours entre 0 et 1.|Quelles sont les bornes ?
Deux pièces équilibrées : probabilité de deux « pile » ?|1/4|1/2|1/3|PP parmi 4 issues.|Écris toutes les issues possibles.
Deux événements incompatibles : P(A ou B) vaut…|P(A) + P(B)|P(A) × P(B)|1|Ils ne se produisent pas ensemble.|Ils n'ont aucune issue commune.
Sac : 2 boules vertes, 3 jaunes. P(verte) = …|2/5|2/3|3/5|2 parmi 5.|Favorables sur total, pas sur les autres.
L'événement certain a pour probabilité…|1|0|100|Il arrive toujours.|C'est la plus grande valeur possible.`)]);

const B=G.BANQUES;
if(B)for(const [set,id,nom] of PARTS)B.SETS[set].parties.push([id,nom,null]);
})();

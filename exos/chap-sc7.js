/* Sciences 7P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('corps','Digestion, respiration, circulation',['La digestion transforme les aliments en petits éléments que le sang transporte.','Les poumons échangent les gaz : l\'oxygène entre, le dioxyde de carbone sort. Le cœur fait circuler le sang.'],`
Où commence la digestion ?|Dans la bouche|Dans l'estomac|Dans l'intestin|Les dents broient, la salive agit.
Quel tube relie la bouche à l'estomac ?|L'œsophage|La trachée|L'artère|La trachée, elle, mène aux poumons.
Où passe l'essentiel des nutriments dans le sang ?|Dans l'intestin grêle|Dans l'estomac|Dans le gros intestin|Sa surface est très grande.
Que fait surtout le gros intestin ?|Il récupère de l'eau|Il mâche|Il pompe le sang|Il forme les selles.
Quel tube conduit l'air vers les poumons ?|La trachée|L'œsophage|La veine|Elle se divise en bronches.
Comment s'appellent les petits sacs d'air des poumons ?|Les alvéoles|Les bronches|Les globules|Les échanges de gaz s'y font.
Quel gaz le corps prend-il dans l'air ?|L'oxygène|L'azote|Le dioxyde de carbone|Il sert à libérer l'énergie.
Quel gaz rejette-t-on davantage en expirant qu'on n'en inspire ?|Le dioxyde de carbone|L'oxygène|L'hydrogène|C'est un déchet des organes.
Quel muscle principal permet de respirer ?|Le diaphragme|Le biceps|Le mollet|Il est sous les poumons.
Qu'est-ce que le cœur ?|Un muscle creux qui pompe le sang|Un os|Une glande qui digère|Il se contracte sans qu'on y pense.
Quels vaisseaux partent du cœur ?|Les artères|Les veines|Les nerfs|Les veines ramènent le sang au cœur.
Que transportent surtout les globules rouges ?|L'oxygène|Les microbes|La salive|Ils donnent sa couleur au sang.
Quel est le rôle principal des globules blancs ?|Défendre le corps|Transporter l'oxygène|Digérer|Ils combattent les microbes.
Quels organes filtrent le sang et fabriquent l'urine ?|Les reins|Les poumons|Les yeux|On en a deux.
Que se passe-t-il pour le pouls pendant un effort ?|Il s'accélère|Il ralentit|Il s'arrête|Les muscles réclament plus d'oxygène.
Quel organe envoie les ordres aux muscles ?|Le cerveau|Le foie|La rate|Les nerfs transmettent les messages.
Que protège la colonne vertébrale ?|La moelle épinière|L'estomac|Le nez|Les vertèbres l'entourent.
Quel groupe d'aliments aide surtout à construire les muscles ?|Les protéines|Les boissons sucrées|L'eau seule|Œufs, viande, poisson, légumineuses.
Quel groupe d'aliments donne surtout de l'énergie durable ?|Les féculents|Le sel|Les vitamines seules|Pain, pâtes, riz, pommes de terre.
Contre quoi protège un vaccin ?|Certaines maladies|Les fractures|La faim|Il entraîne les défenses du corps.`),
C('vivant','Le vivant et les milieux',['Un être vivant naît, se nourrit, grandit, se reproduit et meurt.','Dans une chaîne alimentaire, les plantes produisent, les animaux consomment, les décomposeurs recyclent.'],`
Quel processus permet aux plantes de fabriquer leur nourriture ?|La photosynthèse|La digestion|La fermentation|Avec la lumière, l'eau et le dioxyde de carbone.
Quel gaz les plantes libèrent-elles pendant la photosynthèse ?|L'oxygène|L'azote|Le méthane|Nous le respirons.
Qu'est-ce qui est au début d'une chaîne alimentaire ?|Un végétal|Un renard|Un champignon|Il produit sa propre matière.
Qu'est-ce qu'un herbivore ?|Un animal qui mange des végétaux|Un animal qui mange de la viande|Une plante|La vache en est un.
Qu'est-ce qu'un carnivore ?|Un animal qui mange surtout d'autres animaux|Un animal qui ne boit pas|Un mangeur de graines|Le lynx en est un.
Qu'est-ce qu'un omnivore ?|Un animal qui mange végétaux et animaux|Un animal qui ne mange rien l'hiver|Un insecte|Le sanglier, l'être humain.
Quels êtres vivants sont des décomposeurs ?|Les champignons et les vers de terre|Les aigles|Les cerfs|Ils recyclent les restes.
Qu'est-ce qu'un écosystème ?|Un milieu et les êtres qui y vivent, en relation|Un seul animal|Une carte|Forêt, mare, prairie.
Que désigne la biodiversité ?|La variété des êtres vivants|La taille des arbres|Le nombre de routes|Espèces et milieux différents.
Comment une espèce disparaît-elle souvent aujourd'hui ?|Par la destruction de son milieu|Parce qu'elle dort trop|À cause des éclipses|Sans habitat, elle ne survit pas.
Qu'est-ce que la métamorphose ?|Une grande transformation du corps au cours de la vie|La chute des feuilles|La digestion|La chenille devient papillon.
Quelle est la suite des stades d'un papillon ?|Œuf, chenille, chrysalide, papillon|Œuf, papillon, chenille|Chenille, œuf, chrysalide|La transformation se fait dans la chrysalide.
Qu'est-ce que la pollinisation ?|Le transport du pollen vers le pistil|La chute des graines|La croissance des racines|Vent et insectes y aident.
De quoi est faite en grande partie une cellule ?|D'eau|De pierre|D'air sec|La cellule est l'unité du vivant.
Peut-on voir la plupart des cellules à l'œil nu ?|Non, il faut un microscope|Oui, toujours|Seulement la nuit|Elles sont très petites.
Les bactéries sont-elles toutes dangereuses ?|Non, beaucoup sont utiles|Oui, toutes|Ce ne sont pas des êtres vivants|Certaines aident à digérer.
Contre quoi un antibiotique agit-il ?|Contre des bactéries|Contre les virus|Contre les fractures|Il n'agit pas sur un rhume viral.
Qu'est-ce qu'une espèce migratrice ?|Une espèce qui se déplace selon les saisons|Une espèce disparue|Une espèce domestique|Les hirondelles migrent.
Qu'est-ce qu'hiberner ?|Passer l'hiver au ralenti|Construire un nid|Changer de couleur|La marmotte hiberne.
Qu'est-ce qu'une espèce invasive ?|Une espèce venue d'ailleurs qui se répand et nuit aux autres|Une espèce protégée|Une espèce en hibernation|Elle n'a parfois pas d'ennemis sur place.`),
C('matiere','La matière',['La matière a trois états courants : solide, liquide, gazeux. Les changements d\'état sont réversibles.','La masse se mesure avec une balance, le volume avec un récipient gradué. Un mélange peut se séparer.'],`
Comment s'appelle le passage de solide à liquide ?|La fusion|La solidification|La condensation|La glace fond.
Comment s'appelle le passage de liquide à solide ?|La solidification|La vaporisation|La fusion|L'eau gèle.
Comment s'appelle le passage de liquide à gaz ?|La vaporisation|La condensation|La fusion|Évaporation ou ébullition.
Comment s'appelle le passage de gaz à liquide ?|La condensation|La solidification|La dissolution|La buée sur une vitre.
La masse change-t-elle quand un glaçon fond ?|Non|Elle double|Elle disparaît|La matière est toujours là.
Quand l'eau gèle, son volume…|augmente|diminue|reste exactement le même|C'est pourquoi une bouteille pleine peut éclater.
Quelle unité mesure la masse ?|Le kilogramme|Le litre|Le mètre|La balance donne la masse.
Quelle unité mesure un volume de liquide ?|Le litre|Le gramme|Le degré|1 L = 1000 mL.
À quoi équivaut 1 litre ?|À 1 décimètre cube|À 1 mètre cube|À 1 centimètre cube|Un cube de 10 cm de côté.
Comment s'appelle un mélange où l'on ne distingue plus les constituants ?|Homogène|Hétérogène|Solide|L'eau salée en est un.
Un mélange d'eau et de sable est…|hétérogène|homogène|un corps pur|On voit les grains.
Quelle méthode sépare un solide non dissous d'un liquide ?|La filtration|La fusion|La combustion|Le filtre retient les grains.
Quelle méthode permet de recueillir l'eau d'une eau salée ?|La distillation|La filtration|La décantation|L'eau s'évapore puis se condense.
Que se passe-t-il quand on laisse reposer une eau boueuse ?|La boue se dépose au fond|La boue s'envole|L'eau devient salée|C'est la décantation.
De quoi a besoin un feu pour brûler ?|D'un combustible, d'oxygène et de chaleur|Seulement de bois|D'eau et de vent|C'est le triangle du feu.
Pourquoi un couvercle éteint-il une casserole en feu ?|Il prive le feu d'oxygène|Il ajoute de l'eau|Il refroidit le métal seulement|Ne jamais verser d'eau sur de l'huile en feu.
Quel matériau conduit bien la chaleur ?|Le cuivre|Le bois|Le liège|C'est pour cela qu'on en fait des casseroles.
Quel matériau conduit le courant électrique ?|Le métal|Le plastique|Le verre|Des isolants entourent les fils pour nous protéger.
Qu'attire un aimant ?|Le fer|Le cuivre|Le bois|Aussi le nickel et le cobalt.
Qu'arrive-t-il à deux pôles identiques d'aimants ?|Ils se repoussent|Ils s'attirent|Rien|Les pôles opposés s'attirent.`),
C('energie','Énergie et électricité',['L\'énergie permet de chauffer, éclairer ou mettre en mouvement. Elle se transforme d\'une forme à une autre.','Le courant circule dans un circuit fermé : source, fils, récepteur.'],`
Que faut-il pour qu'une ampoule s'allume avec une pile ?|Un circuit fermé|Un seul fil relié à une borne|Un aimant|Le courant doit faire une boucle.
Que fait un interrupteur ouvert ?|Il coupe le circuit|Il augmente le courant|Il charge la pile|La lampe s'éteint.
Quel objet fournit l'énergie dans un circuit simple ?|La pile|Le fil|L'interrupteur|C'est le générateur.
Que transforme un panneau photovoltaïque ?|La lumière en électricité|Le vent en chaleur|L'électricité en eau|Il est posé sur des toits.
Que transforme un moteur électrique ?|L'électricité en mouvement|Le mouvement en pétrole|La lumière en son|Ventilateur, train.
Que transforme une dynamo de vélo ?|Le mouvement en électricité|L'électricité en mouvement|La chaleur en lumière|Elle alimente le phare.
Que transforme une lampe ?|L'électricité en lumière et chaleur|La lumière en électricité|Le son en mouvement|Les LED chauffent peu.
Quelle source d'énergie est non renouvelable ?|Le pétrole|Le vent|Le soleil|Il s'est formé en des millions d'années.
Quelle source est renouvelable ?|La force de l'eau|Le charbon|Le gaz naturel|Le cycle de l'eau la recharge.
Pourquoi ne faut-il jamais toucher une prise avec les mains mouillées ?|L'eau favorise l'électrocution|L'eau rouille le mur|La prise se bouche|Danger réel.
Quelle unité mesure la tension d'une pile ?|Le volt|Le litre|Le newton|Une pile courante fait 1,5 V.
Qu'est-ce qui produit une ombre ?|Un objet opaque qui arrête la lumière|Une vitre propre|Le vent|La lumière va en ligne droite.
Qu'arrive-t-il à la lumière sur un miroir ?|Elle est renvoyée|Elle est avalée|Elle devient du son|C'est la réflexion.
Comment apparaît un arc-en-ciel ?|La lumière du Soleil est séparée par les gouttes d'eau|La pluie est colorée|Les nuages sont peints|On a le Soleil dans le dos.
Qu'est-ce qui produit un son ?|Une vibration|Une couleur|Un aimant au repos|La corde vibre.
Le son se propage-t-il dans le vide ?|Non|Oui, plus vite|Seulement la nuit|Il lui faut un milieu.
Qu'est-ce qui va le plus vite ?|La lumière|Le son|Le vent|On voit l'éclair avant d'entendre le tonnerre.
Qu'est-ce que le frottement produit souvent ?|De la chaleur|Du froid|De l'eau|Frotte tes mains.
Quelle force fait tomber les objets ?|La pesanteur|Le magnétisme|Le frottement|La Terre attire les objets.
Comment diminuer la perte de chaleur d'une maison ?|En isolant les murs et le toit|En ouvrant les fenêtres l'hiver|En enlevant les portes|L'isolation économise l'énergie.`),
C('espace','La Terre dans l\'espace',['Huit planètes tournent autour du Soleil. La Terre est la troisième.','La rotation donne le jour et la nuit ; l\'inclinaison de l\'axe et la révolution donnent les saisons.'],`
Combien de planètes compte le système solaire ?|8|9|7|Pluton est classée planète naine depuis 2006.
Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|Puis Vénus, la Terre, Mars.
Quelle est la plus grande planète ?|Jupiter|Saturne|Neptune|C'est une géante gazeuse.
Quelle planète est connue pour ses grands anneaux ?|Saturne|Mars|Mercure|Faits de glace et de roches.
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Son sol contient de l'oxyde de fer.
En combien de temps la Terre fait-elle un tour sur elle-même ?|Environ 24 heures|Environ 365 jours|Environ un mois|C'est la rotation.
En combien de temps fait-elle le tour du Soleil ?|Environ 365 jours et un quart|24 heures|28 jours|D'où l'année bissextile.
À quoi sont dues surtout les saisons ?|À l'inclinaison de l'axe de la Terre|À la distance à la Lune|Aux nuages|Les rayons arrivent plus ou moins droits.
Quand il fait été en Suisse, en Australie c'est…|l'hiver|l'été aussi|l'automne|Les hémisphères sont opposés.
En combien de temps environ la Lune fait-elle le tour de la Terre ?|27 jours|1 jour|1 an|Un tour dure 27 jours ; le cycle des phases, lui, environ 29 jours et demi.
Que se passe-t-il lors d'une éclipse de Soleil ?|La Lune passe entre le Soleil et la Terre|La Terre passe entre le Soleil et la Lune|Le Soleil s'éteint|Ne jamais le regarder sans protection.
Que se passe-t-il lors d'une éclipse de Lune ?|La Terre passe entre le Soleil et la Lune|La Lune passe devant le Soleil|La Lune s'éloigne|L'ombre de la Terre couvre la Lune.
Qu'est-ce qu'une étoile ?|Un astre qui produit sa propre lumière|Une planète éclairée|Un satellite|Le Soleil en est une.
Qu'est-ce qu'un satellite naturel ?|Un astre qui tourne autour d'une planète|Une machine|Une étoile filante|La Lune.
Comment s'appelle notre galaxie ?|La Voie lactée|Andromède|Orion|Andromède est une autre galaxie.
Qu'est-ce que l'atmosphère ?|La couche de gaz autour de la Terre|Le centre de la Terre|L'eau des océans|Elle nous protège et contient l'air.
Quel gaz est le plus abondant dans l'air ?|L'azote|L'oxygène|Le dioxyde de carbone|Environ 78 %.
Qu'est-ce qui renforce l'effet de serre ?|Brûler du charbon et du pétrole|Planter des arbres|Marcher à pied|Le dioxyde de carbone retient la chaleur.
Qu'y a-t-il au centre de la Terre ?|Un noyau métallique très chaud|De la glace|De l'eau|Sous le manteau rocheux.
Qu'est-ce qu'un séisme ?|Un tremblement de terre dû au mouvement des roches|Un orage|Une éruption solaire|Les plaques bougent.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d7:sc']=L;
})();

/* Sciences 5P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('animaux','Les animaux',['On classe les animaux d\'après leur corps et leur manière d\'avoir des petits.','Les mammifères allaitent leurs petits ; les oiseaux ont des plumes et pondent ; les poissons respirent par des branchies.'],`
Qu'ont tous les oiseaux ?|Des plumes|Des écailles sur tout le corps|Des mamelles|Les plumes sont propres aux oiseaux.
Avec quoi un poisson respire-t-il dans l'eau ?|Des branchies|Des poumons|Sa queue|Les branchies prennent l'oxygène dissous dans l'eau.
Que boit le petit d'un mammifère ?|Le lait de sa mère|De la sève|Du nectar|Les mammifères allaitent.
Quel animal est un reptile ?|Le lézard|La salamandre|Le saumon|La salamandre est un amphibien, malgré sa forme.
Quel animal est un amphibien ?|La grenouille|La tortue|Le dauphin|L'amphibien vit dans l'eau jeune, puis aussi sur terre.
Comment s'appelle le petit de la grenouille ?|Le têtard|L'alevin|La larve de mouche|Le têtard a une queue et des branchies.
Quel mammifère vole vraiment ?|La chauve-souris|L'autruche|Le pingouin|La chauve-souris allaite et a des ailes de peau.
Quel oiseau ne vole pas ?|L'autruche|L'hirondelle|L'aigle|L'autruche court très vite.
Le dauphin est…|un mammifère|un poisson|un reptile|Il respire avec des poumons et allaite.
Quel animal a une coquille ?|L'escargot|La limace|Le ver de terre|L'escargot porte sa coquille.
Combien d'ailes a une abeille ?|Quatre|Deux|Six|Deux paires d'ailes.
Que fabriquent les abeilles ?|Du miel et de la cire|De la soie|Du lait|Elles les produisent dans la ruche.
Comment appelle-t-on un animal qui dort le jour et vit la nuit ?|Nocturne|Diurne|Migrateur|La chouette est nocturne.
Que fait un oiseau migrateur en automne ?|Il part vers des régions plus chaudes|Il se transforme|Il dort sous terre|Il revient au printemps.
Quel animal a des vertèbres ?|Le serpent|La méduse|Le ver de terre|Le serpent a une longue colonne vertébrale.
Quel animal n'a pas de squelette à l'intérieur ?|Le scarabée|Le chien|La truite|L'insecte a une carapace à l'extérieur.
Comment naissent les petits de la poule ?|D'un œuf|Du ventre, déjà formés|D'un bourgeon|La poule couve ses œufs.
Que porte le hérisson sur le dos ?|Des piquants|Des écailles|Des plumes|Il se met en boule pour se protéger.
Comment l'écureuil passe-t-il l'hiver ?|Il mange les réserves qu'il a cachées|Il part en Afrique|Il devient un papillon|Il cache noisettes et graines.
Quel petit animal à six pattes construit de grands nids avec des milliers d'autres ?|La fourmi|L'araignée|L'escargot|Chaque fourmi a un rôle.`),
C('plantes','Les plantes',['Une plante a des racines, une tige et des feuilles.','La fleur donne le fruit, le fruit contient les graines, la graine donne une nouvelle plante.'],`
Quelle partie fixe la plante dans le sol ?|La racine|La feuille|La fleur|La racine ancre la plante et boit.
Quelle partie porte les feuilles ?|La tige|La racine|La graine|La tige transporte aussi la sève.
Où la plante fabrique-t-elle surtout sa nourriture ?|Dans les feuilles|Dans les racines|Dans les fleurs|Les feuilles captent la lumière.
Quelle partie de la fleur attire souvent les insectes par sa couleur ?|Les pétales|Les racines|L'écorce|Couleur et parfum attirent les insectes.
Que transporte une abeille de fleur en fleur ?|Du pollen|Des graines mûres|Des racines|Cela permet la formation des fruits.
Après la fleur vient…|le fruit|la racine|le bourgeon|La fleur fécondée devient un fruit.
Que faut-il à une graine pour germer ?|De l'eau et une température douce|Du sel|De la glace|La lumière devient surtout utile ensuite.
Quelle est la première chose qui sort d'une graine qui germe ?|La racine|La fleur|Le fruit|Elle cherche l'eau.
Comment appelle-t-on un arbre qui perd ses feuilles en automne ?|Un feuillu|Un conifère toujours vert|Un cactus|Le hêtre en est un exemple.
Quel arbre porte des cônes et des aiguilles ?|Le sapin|Le chêne|Le pommier|Le sapin est un conifère.
Quel fruit donne le chêne ?|Le gland|La châtaigne|La faîne|La faîne est le fruit du hêtre.
Dans une carotte, que mange-t-on surtout ?|La racine|La fleur|Le fruit|La carotte est une racine épaisse.
Dans une salade, que mange-t-on ?|Les feuilles|Les graines|La racine|La laitue est faite de feuilles.
Pour un botaniste, la tomate est…|un fruit|une racine|une feuille|Elle contient des graines.
Qu'est-ce qu'un petit pois ?|Une graine|Une racine|Un pétale|Les pois sont les graines dans la gousse.
Comment le pissenlit disperse-t-il ses graines ?|Avec le vent|Avec des nageoires|En les enterrant lui-même|Chaque graine a un petit parachute.
Que montrent les cercles dans un tronc coupé ?|L'âge de l'arbre|Le nombre de branches|La hauteur|Un cercle par an en général.
Que devient une plante qu'on prive longtemps de lumière ?|Elle pâlit et s'affaiblit|Elle fleurit plus|Elle devient un animal|Sans lumière, elle ne fabrique plus sa nourriture.
Qu'est-ce qu'un bourgeon ?|Une future pousse ou une future fleur|Un insecte|Une racine sèche|Il s'ouvre au printemps.
Où pousse la pomme de terre qu'on récolte ?|Sous la terre|Sur les branches|Dans l'eau de mer|C'est une tige souterraine gonflée, un tubercule.`),
C('corps','Le corps humain',['Le squelette soutient le corps, les muscles le font bouger.','Le cœur pousse le sang ; les poumons prennent l\'air ; la digestion commence dans la bouche et continue dans l\'estomac.'],`
Qu'est-ce qui permet de plier le bras ?|Les muscles et une articulation|Les cheveux|L'estomac|Le coude est une articulation.
Comment s'appelle l'articulation au milieu de la jambe ?|Le genou|Le coude|Le poignet|Le genou relie la cuisse à la jambe.
Qu'est-ce qui protège le cerveau ?|Le crâne|La côte|Le fémur|Le crâne est une boîte solide.
Qu'est-ce qui protège le cœur et les poumons ?|La cage thoracique|Le bassin|Le crâne|Les côtes forment une cage.
Quel organe commande le corps ?|Le cerveau|Le foie|L'estomac|Il reçoit les informations et donne les ordres.
Combien de dents a en général un enfant avec toutes ses dents de lait ?|20|32|12|Les adultes en ont jusqu'à 32.
Que faut-il faire après les repas pour ses dents ?|Les brosser|Les rincer au soda|Rien|Le brossage enlève les restes et la plaque.
Quel sens permet d'entendre ?|L'ouïe|L'odorat|Le toucher|Les oreilles captent les sons.
Avec quel organe sent-on les odeurs ?|Le nez|La peau|L'œil|C'est l'odorat.
Quel organe recouvre tout le corps ?|La peau|Le foie|Le rein|La peau protège et permet de sentir ce qu'on touche.
Pourquoi transpire-t-on quand il fait chaud ?|Pour se rafraîchir|Pour grandir|Pour digérer|La sueur qui s'évapore refroidit la peau.
Que sent-on au poignet quand le cœur bat ?|Le pouls|La digestion|La voix|On peut compter les battements.
Après une course, le cœur bat…|plus vite|plus lentement|plus du tout|Les muscles ont besoin de plus d'oxygène.
Où va la nourriture juste après la bouche ?|Dans l'œsophage|Dans les poumons|Dans le cœur|L'œsophage mène à l'estomac.
Quel aliment donne surtout du calcium pour les os ?|Le lait et le fromage|Les bonbons|Le sirop|Le calcium aide à construire les os.
Quelle boisson le corps a-t-il besoin de boire chaque jour ?|D'eau|De limonade|De café|L'eau est la seule boisson indispensable.
Que fait le sommeil ?|Il repose le corps et aide à retenir|Il use le cerveau|Il arrête le cœur|Un enfant a besoin de longues nuits.
Quel geste évite souvent de transmettre des microbes ?|Se laver les mains|Se frotter les yeux|Partager son verre|À faire avant de manger.
Quand on inspire, la poitrine…|se gonfle|se vide|reste toujours immobile|L'air entre dans les poumons.
Comment appelle-t-on l'endroit où deux os se rejoignent et bougent ?|Une articulation|Un muscle|Un nerf|Épaule, hanche, genou en sont.`),
C('matiere','La matière et l\'eau',['L\'eau existe en glace (solide), en eau (liquide) et en vapeur (gaz).','Elle gèle à 0 °C et bout à 100 °C au niveau de la mer. Certains matériaux flottent, d\'autres coulent.'],`
La glace est de l'eau à l'état…|solide|liquide|gazeux|Un solide garde sa forme.
Que fait un glaçon sorti du congélateur ?|Il fond|Il bout|Il rouille|Il passe de solide à liquide.
Que voit-on apparaître sur un verre très froid en été ?|Des gouttes d'eau|Du sel|De la rouille|La vapeur de l'air se condense sur le verre.
Que devient une flaque au soleil ?|Elle s'évapore|Elle gèle|Elle devient du sable|L'eau part dans l'air sous forme de gaz.
D'où vient la pluie ?|Des gouttes des nuages|De la Lune|Des racines|Les gouttelettes grossissent et tombent.
Quand le sel est mélangé à l'eau, il…|se dissout|brûle|devient du fer|On ne le voit plus, mais il est toujours là.
Comment récupérer le sel d'une eau salée ?|En laissant l'eau s'évaporer|Avec un aimant|En la congelant seulement|C'est ainsi que travaillent les marais salants.
Comment séparer du sable et de l'eau ?|Avec un filtre|Avec un aimant|En soufflant dessus|Le filtre retient les grains.
Qu'est-ce qui flotte sur l'eau ?|Un bouchon de liège|Un clou|Un caillou|Le liège est léger pour sa taille.
Qu'est-ce qui coule au fond ?|Une pièce de monnaie|Une feuille sèche|Une balle de ping-pong|Le métal est lourd pour sa taille.
Quel matériau est transparent ?|Le verre|Le bois|Le métal|On voit à travers.
De quoi fait-on le papier ?|De fibres de bois|De sable|De pétrole seulement|On recycle aussi le vieux papier.
De quoi fabrique-t-on surtout le verre ?|De sable|De bois|De laine|Le sable est chauffé très fort.
Quel métal rouille ?|Le fer|L'or|L'aluminium|La rouille se forme avec l'eau et l'air.
L'huile versée dans l'eau…|reste au-dessus|se dissout|coule au fond|L'huile est moins dense et ne se mélange pas.
Qu'est-ce qui prend la forme de son récipient ?|Un liquide|Un solide|Une pierre|Le liquide coule et s'adapte.
L'air est…|un mélange de gaz|du vide|un liquide|Il contient surtout de l'azote et de l'oxygène.
Comment montre-t-on qu'un verre « vide » contient de l'air ?|En l'enfonçant retourné dans l'eau : l'eau ne le remplit pas|En le secouant|En le peignant|L'air prend de la place.
Avec quoi mesure-t-on la température ?|Un thermomètre|Une balance|Une règle|Elle se lit en degrés.
Quel matériau isole bien du froid ?|La laine|Le métal|Le verre mince|La laine retient de l'air.`),
C('terre','La Terre, le ciel et l\'environnement',['La Terre tourne sur elle-même en un jour et autour du Soleil en un an.','La Lune tourne autour de la Terre. On protège la nature en triant et en économisant l\'eau et l\'énergie.'],`
De quel côté le Soleil semble-t-il se lever ?|À l'est|À l'ouest|Au nord|Il se couche à l'ouest.
Pourquoi fait-il nuit ?|Notre côté de la Terre n'est plus tourné vers le Soleil|Le Soleil s'éteint|La Lune le mange|C'est la rotation de la Terre.
La Lune produit-elle sa propre lumière ?|Non, elle renvoie celle du Soleil|Oui, comme une lampe|Oui, la nuit seulement|Elle est éclairée par le Soleil.
Quelle est la forme de la Terre ?|Presque une boule|Un disque plat|Un cube|Elle est légèrement aplatie aux pôles.
Combien y a-t-il de saisons ?|Quatre|Deux|Six|Printemps, été, automne, hiver.
Quelle saison suit l'été ?|L'automne|L'hiver|Le printemps|Les jours raccourcissent.
En été chez nous, les journées sont…|plus longues|plus courtes|toujours égales aux nuits|Le Soleil monte plus haut.
Qu'est-ce que le Soleil ?|Une étoile|Une planète|Un satellite|C'est l'étoile la plus proche.
Que couvre la plus grande partie de la Terre ?|L'eau|Le sable|La forêt|Surtout les océans.
Où va l'emballage en aluminium propre ?|Dans la récupération de l'aluminium|Dans la nature|Au compost|Le métal se recycle.
Que met-on au compost ?|Des épluchures|Des piles|Du verre|Elles redeviennent de la terre.
Où rapporter une pile usagée ?|Dans un point de collecte|À la poubelle du papier|Au compost|Les piles contiennent des substances nocives.
Quel geste économise l'eau ?|Fermer le robinet en se brossant les dents|Prendre un bain chaque fois|Laisser couler|Quelques litres sont épargnés à chaque fois.
Quel geste économise l'électricité ?|Éteindre la lumière en sortant|Laisser la télévision allumée|Ouvrir le réfrigérateur longtemps|Simple et efficace.
Qu'est-ce qui pollue le moins pour un petit trajet ?|Marcher|Prendre seul la voiture|Prendre l'avion|La marche ne consomme pas de carburant.
Que produit une éolienne grâce au vent ?|De l'électricité|De l'eau|Du pétrole|Les pales entraînent une génératrice.
Comment s'appelle une grande étendue d'eau douce entourée de terres ?|Un lac|Un océan|Une île|Le Léman en est un.
Une terre entourée d'eau de tous côtés est…|une île|une vallée|un col|Elle n'est reliée à rien par la terre.
Qu'est-ce qu'une source ?|L'endroit où l'eau sort de terre|La fin d'une rivière|Un nuage|La rivière commence là.
Pourquoi ne faut-il pas jeter de déchets dans les rivières ?|Ils blessent les animaux et polluent l'eau|L'eau devient trop propre|Les poissons grandissent trop|Les déchets voyagent jusqu'aux lacs et aux mers.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d5:sc']=L;
})();

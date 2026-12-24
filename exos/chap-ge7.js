/* Géographie 7P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('carte','Lire une carte',['Une carte a un titre, une légende, une échelle et indique le nord.','À l\'échelle 1:25 000, 1 cm sur la carte vaut 25 000 cm sur le terrain, soit 250 m.'],`
Qu'explique la légende d'une carte ?|Le sens des couleurs et des symboles|L'histoire du pays|La météo|Sans légende, les signes restent muets.
Sur la plupart des cartes, où est le nord ?|En haut|En bas|À gauche|C'est la convention la plus courante.
Quel point cardinal est à l'opposé de l'est ?|L'ouest|Le nord|Le sud|Est et ouest s'opposent.
Quelle direction est entre le nord et l'est ?|Le nord-est|Le sud-ouest|Le nord-ouest|On combine les deux noms.
À l'échelle 1:25 000, que représentent 4 cm ?|1 km|4 km|250 m|4 × 250 m = 1000 m.
À l'échelle 1:100 000, que représente 1 cm ?|1 km|100 m|10 km|100 000 cm font 1000 m.
Quelle carte montre le plus de détails ?|1:10 000|1:100 000|1:1 000 000|Plus le second nombre est petit, plus c'est détaillé.
Que relie une courbe de niveau ?|Les points de même altitude|Les villes|Les rivières|Elle montre le relief.
Des courbes de niveau très serrées indiquent…|une pente raide|un terrain plat|un lac|L'altitude change vite.
À partir de quoi mesure-t-on l'altitude ?|Du niveau de la mer|Du sol de la maison|Du centre de la Terre|C'est la référence commune.
De quelle couleur dessine-t-on généralement l'eau ?|En bleu|En rouge|En brun|Lacs, rivières et mers.
Qu'est-ce qu'un atlas ?|Un recueil de cartes|Un dictionnaire|Un instrument|On y trouve le monde par régions.
Quel instrument indique le nord magnétique ?|La boussole|Le thermomètre|Le baromètre|Son aiguille s'oriente.
Quelle ligne imaginaire partage la Terre entre nord et sud ?|L'équateur|Le méridien de Greenwich|Le tropique du Cancer|La latitude y est de 0°.
Qu'est-ce que la latitude indique ?|La position au nord ou au sud de l'équateur|La position à l'est ou à l'ouest|L'altitude|Elle va de 0° à 90°.
La longitude se compte à partir…|du méridien de Greenwich|de l'équateur|du pôle Nord|Il passe par Londres.
Qu'est-ce qu'un globe terrestre ?|Une représentation de la Terre en boule|Une carte pliée|Une photo du ciel|Il déforme moins qu'une carte plate.
Comment s'appelle une vue dessinée d'en haut d'un quartier ?|Un plan|Un portrait|Un graphique|Il montre rues et bâtiments.
Sur une carte, des zones vertes représentent souvent…|des forêts|des glaciers|des routes|La légende le confirme.
Dans la nuit, quelle étoile indique à peu près le nord ?|L'étoile Polaire|Le Soleil|Sirius|Elle est presque au-dessus du pôle.`),
C('relief','La Suisse : relief et eaux',['La Suisse a trois grandes régions : le Jura, le Plateau et les Alpes.','Le Plateau est la région la plus peuplée ; les Alpes occupent la plus grande surface. De grands fleuves y naissent.'],`
Quelles sont les trois grandes régions naturelles de la Suisse ?|Jura, Plateau, Alpes|Alpes, Pyrénées, Plateau|Jura, Vosges, Alpes|Elles vont du nord-ouest au sud-est.
Dans quelle région vit la plupart de la population ?|Le Plateau|Les Alpes|Le Jura|Le relief y est plus doux.
Quelle région occupe la plus grande surface ?|Les Alpes|Le Plateau|Le Jura|Environ les trois cinquièmes du pays.
Quel est le plus haut sommet de Suisse ?|La pointe Dufour|Le Cervin|La Jungfrau|4634 m, dans le massif du Mont-Rose.
Quel sommet en forme de pyramide domine Zermatt ?|Le Cervin|Le Säntis|Le Chasseral|Environ 4478 m.
Le Chasseral se trouve dans…|le Jura|les Alpes|le Plateau|Au-dessus du lac de Bienne.
Quel fleuve traverse le Léman ?|Le Rhône|Le Rhin|L'Aar|Il entre dans le lac du côté du Valais et en ressort à Genève.
Quelle rivière traverse la ville de Berne ?|L'Aar|La Reuss|La Sarine|Elle fait une boucle autour de la vieille ville.
Vers quelle mer coule finalement le Rhin ?|La mer du Nord|La mer Méditerranée|La mer Noire|Il traverse l'Allemagne et les Pays-Bas.
Vers quelle mer coule finalement le Rhône ?|La Méditerranée|La mer du Nord|L'Atlantique|Il traverse le sud de la France.
Quel est le plus grand lac entièrement en Suisse ?|Le lac de Neuchâtel|Le Léman|Le lac de Zurich|Le Léman est partagé avec la France.
Avec quel pays la Suisse partage-t-elle le Léman ?|La France|L'Italie|L'Autriche|La rive sud est surtout française.
Avec quel pays la Suisse partage-t-elle le lac Majeur ?|L'Italie|L'Allemagne|La France|Il baigne Locarno.
Quel lac touche la Suisse, l'Allemagne et l'Autriche ?|Le lac de Constance|Le lac de Zoug|Le lac de Thoune|Le Rhin le traverse.
Comment s'appelle un passage entre deux sommets ?|Un col|Un delta|Une presqu'île|Il permet de franchir la montagne.
Quel col relie le canton d'Uri et le Tessin ?|Le Gothard|Le Simplon|Le Grand-Saint-Bernard|Un grand axe nord-sud.
Qu'est-ce qu'un glacier ?|Une masse de glace qui avance lentement|Un lac gelé en hiver|Un nuage|Il se forme avec la neige accumulée.
Quel est le plus long glacier des Alpes ?|Le glacier d'Aletsch|Le glacier du Rhône|La Mer de Glace|Plus de 20 km, en Valais.
Que devient la surface des glaciers depuis des décennies ?|Elle diminue|Elle augmente|Elle reste la même|Le climat se réchauffe.
À quoi servent beaucoup de barrages alpins ?|À produire de l'électricité|À pêcher en mer|À faire pousser le blé|C'est l'énergie hydraulique.`),
C('cantons','La Suisse : cantons et villes',['La Suisse compte 26 cantons.','On y parle quatre langues nationales : allemand, français, italien et romanche. Berne est la ville fédérale.'],`
Combien de cantons compte la Suisse ?|26|22|30|Certains sont appelés demi-cantons.
Quelle est la ville où siègent le Parlement et le gouvernement ?|Berne|Zurich|Genève|On l'appelle la ville fédérale.
Quelle est la ville la plus peuplée ?|Zurich|Genève|Berne|Viennent ensuite Genève et Bâle.
Combien y a-t-il de langues nationales ?|Quatre|Trois|Deux|Allemand, français, italien, romanche.
Quelle est la langue la plus parlée en Suisse ?|L'allemand|Le français|L'italien|Surtout sous forme de dialectes.
Dans quel canton parle-t-on principalement l'italien ?|Le Tessin|Vaud|Saint-Gall|Une partie des Grisons aussi.
Dans quel canton parle-t-on le romanche ?|Les Grisons|Le Valais|Argovie|Il a trois langues officielles.
Quel est le chef-lieu du canton de Vaud ?|Lausanne|Yverdon|Montreux|Sur le Léman.
Quel est le chef-lieu du Valais ?|Sion|Martigny|Brigue|Dans la vallée du Rhône.
Quel est le chef-lieu du canton du Jura ?|Delémont|Porrentruy|Moutier|Le canton date de 1979.
Quel canton bilingue se trouve entre Berne et Vaud, au bord de la Sarine ?|Fribourg|Neuchâtel|Soleure|On y parle français et allemand.
Lequel est un canton francophone ?|Neuchâtel|Lucerne|Thurgovie|Au pied du Jura.
Lequel est un canton germanophone ?|Lucerne|Genève|Jura|En Suisse centrale.
Quelle ville est au bord du Rhin, près de la France et de l'Allemagne ?|Bâle|Coire|Lugano|Un grand port fluvial.
Quelle ville se trouve à la pointe ouest du Léman ?|Genève|Vevey|Nyon|Le Rhône en sort.
Quel est le plus grand canton par la surface ?|Les Grisons|Berne|Le Valais|Il est à l'est.
Comment s'appelle la partie francophone du pays ?|La Romandie|La Suisse centrale|L'Engadine|On dit aussi Suisse romande.
Quel pays touche la Suisse à l'est, avec l'Autriche ?|Le Liechtenstein|La Belgique|La Slovénie|Une petite principauté.
Combien de pays entourent la Suisse ?|Cinq|Trois|Sept|France, Allemagne, Autriche, Liechtenstein, Italie.
Comment s'appelle la monnaie suisse ?|Le franc|L'euro|La couronne|On écrit CHF.`),
C('monde','L\'Europe et le monde',['On distingue souvent sept continents : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie.','Les océans principaux sont le Pacifique, l\'Atlantique et l\'Indien, puis les océans Arctique et Austral.'],`
Quel est le plus grand continent ?|L'Asie|L'Afrique|L'Europe|Il est aussi le plus peuplé.
Quel est le plus grand océan ?|Le Pacifique|L'Atlantique|L'océan Indien|Il couvre près d'un tiers du globe.
Quel océan sépare l'Europe de l'Amérique ?|L'Atlantique|Le Pacifique|L'océan Indien|Christophe Colomb l'a traversé.
Quelle mer sépare l'Europe de l'Afrique ?|La Méditerranée|La Baltique|La mer du Nord|Elle communique avec l'Atlantique à Gibraltar.
Quel continent est presque entièrement couvert de glace ?|L'Antarctique|L'Océanie|L'Asie|Il n'a pas d'habitants permanents.
Sur quel continent se trouve le Brésil ?|L'Amérique du Sud|L'Afrique|L'Asie|Le plus grand pays de ce continent.
Sur quel continent se trouve le Kenya ?|L'Afrique|L'Asie|L'Amérique du Sud|Il est traversé par l'équateur.
Sur quel continent se trouve le Japon ?|L'Asie|L'Océanie|L'Europe|C'est un archipel.
Sur quel continent se trouve le Canada ?|L'Amérique du Nord|L'Europe|L'Océanie|Au nord des États-Unis.
Quelle est la capitale de la France ?|Paris|Lyon|Marseille|Elle est traversée par la Seine.
Quelle est la capitale de l'Italie ?|Rome|Milan|Venise|Au centre du pays.
Quelle est la capitale de l'Allemagne ?|Berlin|Munich|Hambourg|Depuis la réunification.
Quelle est la capitale de l'Autriche ?|Vienne|Salzbourg|Innsbruck|Sur le Danube.
Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Au centre du pays.
Quelle est la capitale du Portugal ?|Lisbonne|Porto|Madrid|Sur l'Atlantique.
Quel fleuve passe par Vienne et Budapest ?|Le Danube|Le Rhin|La Seine|Il se jette dans la mer Noire.
Quel est le désert chaud le plus vaste ?|Le Sahara|Le Gobi|L'Atacama|En Afrique du Nord.
Quelle chaîne sépare la France et l'Espagne ?|Les Pyrénées|Les Alpes|Les Carpates|D'une mer à l'autre.
Quel pays a la forme d'une botte ?|L'Italie|La Grèce|La Norvège|On la reconnaît sur la carte.
La Suisse fait-elle partie de l'Union européenne ?|Non|Oui, depuis toujours|Oui, depuis 2002|Elle a des accords avec l'Union.`),
C('vivre','Habiter, se déplacer, climat',['En ville, les habitations sont serrées ; à la campagne, on trouve plus de champs et de fermes.','La météo décrit le temps d\'un moment ; le climat, le temps habituel sur de longues années.'],`
Qu'est-ce que le climat ?|Le temps habituel d'une région sur de nombreuses années|Le temps d'aujourd'hui|La température à midi|La météo change d'un jour à l'autre.
En montagne, quand on monte, la température en général…|baisse|monte|ne change pas|Environ 6 °C de moins pour 1000 m.
Quel climat règne près de l'équateur ?|Chaud toute l'année|Très froid|Quatre saisons marquées|Le Soleil y est haut.
Quel climat trouve-t-on près des pôles ?|Très froid|Tropical|Désertique chaud|Les rayons arrivent inclinés.
Qu'est-ce que la densité de population ?|Le nombre d'habitants par km²|Le nombre de villes|La taille des maisons|Elle compare des régions.
Qu'est-ce qu'une agglomération ?|Une ville et les communes qui la touchent|Un groupe de lacs|Une ferme isolée|Les constructions se suivent.
Comment appelle-t-on les personnes qui travaillent hors de leur commune et font le trajet chaque jour ?|Des pendulaires|Des touristes|Des nomades|Comme un pendule : aller et retour.
Quel moyen de transport emporte beaucoup de personnes sur des rails ?|Le train|La trottinette|Le taxi|Il est très utilisé en Suisse.
Sous quel massif passe le plus long tunnel ferroviaire suisse, ouvert en 2016 ?|Le Gothard|Le Mont-Blanc|Le Jura|Le tunnel de base mesure environ 57 km.
Le secteur primaire comprend…|l'agriculture et l'exploitation des forêts|les banques|les usines|Il tire les produits de la nature.
Le secteur secondaire comprend…|l'industrie et la construction|l'enseignement|l'élevage|Il transforme les matières.
Le secteur tertiaire comprend…|les services, comme les soins et le commerce|les mines|les champs|La plupart des emplois en Suisse.
Quelle activité est typique des stations alpines en hiver ?|Le tourisme de ski|La pêche en mer|La culture du riz|Hôtels et remontées mécaniques.
Que cultive-t-on sur les coteaux de Lavaux ?|La vigne|Le café|Le coton|Les terrasses dominent le Léman.
Quel risque naturel menace certaines vallées en hiver ?|Les avalanches|Les tsunamis|Les tempêtes de sable|Des forêts et des ouvrages protègent.
Que peut provoquer une très forte pluie sur une pente ?|Un glissement de terrain|Une éclipse|Une marée|Le sol gorgé d'eau cède.
Qu'est-ce qu'une énergie renouvelable ?|Une énergie qui se reconstitue, comme le soleil ou le vent|Le pétrole|Le charbon|Elle ne s'épuise pas à notre échelle.
Quelle est la principale source d'électricité en Suisse ?|La force de l'eau|Le charbon|Le gaz|Plus de la moitié de la production.
Pourquoi protège-t-on des réserves naturelles ?|Pour préserver plantes et animaux|Pour construire plus vite|Pour y jeter les déchets|La biodiversité y est protégée.
Qu'est-ce que l'aménagement du territoire ?|Décider où construire, cultiver et protéger|Peindre les maisons|Mesurer la pluie|Le sol est limité.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d7:ge']=L;
})();

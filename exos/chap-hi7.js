/* Histoire 7P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('moyenage','Le Moyen Âge',['On place souvent le Moyen Âge de la fin de l\'Empire romain d\'Occident (476) à la fin du XVe siècle.','La société féodale : un seigneur donne une terre, un vassal promet fidélité ; les paysans cultivent.'],`
Quelle date marque souvent le début du Moyen Âge ?|476|1492|1291|Chute de l'Empire romain d'Occident.
Quelle année marque souvent la fin du Moyen Âge ?|1492|1291|1848|Christophe Colomb atteint l'Amérique.
Qui a été couronné empereur en l'an 800 ?|Charlemagne|Jules César|Napoléon|À Rome, par le pape.
Qu'est-ce qu'un fief ?|Une terre confiée par un seigneur à son vassal|Une arme|Un impôt sur le sel|En échange de fidélité et d'aide.
Qu'est-ce qu'un vassal ?|Celui qui jure fidélité à un seigneur|Un roi|Un marchand étranger|Il doit aide et conseil.
Qui formait la plus grande partie de la population ?|Les paysans|Les chevaliers|Les moines|La campagne nourrissait tout le monde.
Qu'est-ce qu'un serf ?|Un paysan qui n'est pas libre de quitter la terre|Un chevalier|Un évêque|Il dépend du seigneur.
Comment appelle-t-on l'impôt payé à l'Église, souvent un dixième des récoltes ?|La dîme|La taille|Le péage|Dîme vient de « dixième ».
Où vivaient les moines ?|Au monastère|Au donjon|Au forum|Prière, travail, copie de livres.
Sur quoi les moines copiaient-ils souvent leurs livres ?|Sur du parchemin|Sur du papyrus seulement|Sur de l'ardoise|Le parchemin est de la peau préparée.
Comment appelle-t-on les grandes églises aux hautes voûtes et aux vitraux ?|Des cathédrales gothiques|Des amphithéâtres|Des mosquées romaines|Celle de Lausanne en est un exemple.
Quel style, plus ancien, a des arcs en demi-cercle ?|Le roman|Le gothique|Le moderne|Le gothique a des arcs brisés.
Comment s'appelle l'épidémie qui a ravagé l'Europe vers 1348 ?|La peste noire|La grippe espagnole|Le choléra|Elle a tué une grande partie de la population.
Qu'est-ce qu'une croisade ?|Une expédition armée menée au nom de la religion|Un marché|Un tournoi|Vers la Terre sainte.
Qu'est-ce qu'une foire au Moyen Âge ?|Un grand marché à dates fixes|Une fête foraine avec manèges|Un tribunal|Les marchands venaient de loin.
Qui obtenait parfois une charte de franchises ?|Les habitants d'une ville|Les animaux|Les empereurs romains|Elle leur accordait des droits.
Qu'est-ce qu'une corporation ?|Un groupement de gens du même métier|Une armée|Un château|Elle fixait des règles.
Quel enfant pouvait devenir chevalier ?|Surtout un fils de noble|N'importe quel serf|N'importe quel marchand|Page, puis écuyer, puis chevalier.
Quelle arme de siège lançait de grosses pierres ?|Le trébuchet|L'arbalète|La lance|Il utilisait un contrepoids.
Quelle invention chinoise a changé la guerre à la fin du Moyen Âge ?|La poudre à canon|La boussole|Le papier|Les murailles sont devenues plus vulnérables.`),
C('confederation','La naissance de la Confédération',['En 1291, les communautés d\'Uri, Schwytz et Unterwald concluent un pacte d\'entraide.','L\'alliance s\'agrandit ensuite : Lucerne, Zurich, Glaris, Zoug, Berne. La Suisse moderne naît bien plus tard.'],`
En quelle année date le Pacte fédéral célébré le 1er août ?|1291|1515|1848|C'est l'alliance entre trois vallées.
Quelles communautés ont conclu ce pacte ?|Uri, Schwytz et Unterwald|Berne, Zurich et Genève|Vaud, Valais et Fribourg|Autour du lac des Quatre-Cantons.
Quel nom de canton a donné celui du pays ?|Schwytz|Uri|Zoug|Suisse vient de Schwytz.
Pourquoi le col du Gothard était-il important ?|C'était un passage entre le nord et le sud|On y cultivait le blé|Il menait à la mer|Marchands et armées le traversaient.
De quelle famille les communautés voulaient-elles limiter le pouvoir ?|Les Habsbourg|Les Bourbons|Les Romanov|Ils étendaient leur autorité.
Quelle bataille les Suisses ont-ils gagnée en 1315 ?|Morgarten|Marignan|Waterloo|Contre les troupes des Habsbourg.
Quelle victoire a eu lieu en 1386 ?|Sempach|Grandson|Morat|Encore contre les Habsbourg.
Guillaume Tell est…|un héros de légende|un roi de France|un empereur romain|Son existence n'est pas prouvée.
Qu'aurait visé Guillaume Tell avec son arbalète ?|Une pomme|Une cloche|Un drapeau|Posée sur la tête de son fils, selon le récit.
Où se trouve la prairie du Grütli ?|Au bord du lac des Quatre-Cantons|À Genève|Au Tessin|La légende y place un serment.
Combien de cantons comptait l'alliance en 1353 ?|8|3|13|Avec Lucerne, Zurich, Glaris, Zoug et Berne.
Combien en comptait-elle en 1513 ?|13|8|26|Appenzell fut le treizième.
Contre quel duc les Suisses ont-ils combattu à Grandson et Morat en 1476 ?|Charles le Téméraire|Le duc de Savoie|Napoléon|Duc de Bourgogne.
Quelle défaite de 1515 a freiné l'expansion des Suisses ?|Marignan|Morgarten|Sempach|Face au roi de France François Ier.
Que faisaient beaucoup de Suisses à l'étranger à cette époque ?|Ils servaient comme soldats mercenaires|Ils exploraient l'Océanie|Ils construisaient des pyramides|C'était un revenu pour les vallées.
Qui protège encore le pape aujourd'hui ?|La Garde suisse|La Garde impériale|La Légion romaine|Depuis le début du XVIe siècle.
Quel canton a conquis le Pays de Vaud en 1536 ?|Berne|Zurich|Uri|Vaud resta sujet jusqu'en 1798.
En quelle année Vaud est-il devenu un canton ?|1803|1291|1536|Avec l'Acte de Médiation.
En quelle année est née la Suisse fédérale moderne ?|1848|1291|1798|Avec la première Constitution fédérale.
En quelle année Genève, le Valais et Neuchâtel sont-ils entrés dans la Confédération ?|1815|1353|1979|Après la chute de Napoléon.`),
C('decouvertes','Les grandes découvertes',['Aux XVe et XVIe siècles, des Européens cherchent de nouvelles routes maritimes vers l\'Asie.','Ces voyages ont relié les continents, mais ont aussi entraîné conquêtes, maladies et esclavage.'],`
En quelle année Christophe Colomb atteint-il l'Amérique ?|1492|1215|1789|Il cherchait les Indes par l'ouest.
Pour quel royaume Colomb a-t-il navigué ?|L'Espagne|L'Angleterre|La Suisse|Les souverains d'Espagne l'ont financé.
Que cherchaient surtout les navigateurs ?|Des routes vers les épices et les richesses|Des pistes de ski|La Lune|Les épices valaient très cher.
Qui a atteint l'Inde en contournant l'Afrique en 1498 ?|Vasco de Gama|Magellan|Marco Polo|Navigateur portugais.
Quelle expédition a fait le premier tour du monde (1519-1522) ?|Celle de Magellan|Celle de Colomb|Celle de César|Magellan est mort en route.
Quel voyageur vénitien avait décrit la Chine vers 1300 ?|Marco Polo|Gutenberg|Champollion|Son récit a fait rêver.
Comment s'appelait le navire léger et maniable des explorateurs ?|La caravelle|La galère romaine|Le paquebot|Ses voiles permettaient de remonter au vent.
Quel instrument aidait à garder la direction ?|La boussole|Le télescope|Le thermomètre|Venue de Chine.
Quel instrument aidait à estimer la latitude avec les astres ?|L'astrolabe|La boussole seule|Le sablier|On mesurait la hauteur d'un astre.
Quelle plante est venue d'Amérique ?|La pomme de terre|Le blé|La vigne|Aussi le maïs, la tomate, le cacao.
Quel animal les Européens ont-ils apporté en Amérique ?|Le cheval|Le lama|Le dindon|Lama et dindon étaient déjà là.
Quel empire du Mexique Cortés a-t-il renversé ?|L'Empire aztèque|L'Empire inca|L'Empire romain|Vers 1521.
Quel empire des Andes Pizarro a-t-il conquis ?|L'Empire inca|L'Empire aztèque|L'Empire perse|Au XVIe siècle.
Qu'est-ce qui a décimé une grande partie des Amérindiens ?|Des maladies apportées d'Europe, avec la violence des conquêtes|Le froid|Les éclipses|Ils n'avaient pas d'immunité.
Qu'est-ce que la traite négrière ?|Le commerce d'Africains réduits en esclavage|Un commerce d'épices|Une course de bateaux|Un crime qui a duré des siècles.
D'où vient le nom « Amérique » ?|Du navigateur Amerigo Vespucci|De Christophe Colomb|D'un roi d'Espagne|Des cartographes l'ont choisi.
Qui a imprimé une Bible vers 1455 en Europe ?|Gutenberg|Colomb|Luther|Avec des caractères mobiles.
Qu'a permis l'imprimerie ?|De diffuser les livres plus vite et moins cher|De naviguer|De soigner la peste|Les idées ont circulé.
Qui a proposé que la Terre tourne autour du Soleil au XVIe siècle ?|Copernic|Aristote|Charlemagne|Galilée l'a ensuite soutenu.
Qui a lancé la Réforme protestante en 1517 ?|Luther|Gutenberg|Magellan|En Suisse, Zwingli puis Calvin l'ont portée.`),
C('revolutions','Révolutions et changements',['En 1789 commence la Révolution française, qui proclame des droits.','Au XIXe siècle, les machines à vapeur, les usines et le train transforment la vie.'],`
En quelle année commence la Révolution française ?|1789|1492|1848|La Bastille est prise le 14 juillet.
Quelle prison est prise le 14 juillet 1789 ?|La Bastille|Chillon|La Tour de Londres|Le 14 juillet est aujourd'hui la fête nationale française.
Quel texte de 1789 affirme que les hommes naissent libres et égaux en droits ?|La Déclaration des droits de l'homme et du citoyen|Le Pacte de 1291|Le Code de la route|Un texte fondateur.
Qui est devenu empereur des Français en 1804 ?|Napoléon Bonaparte|Louis XIV|Charlemagne|Il a ensuite conquis une grande partie de l'Europe.
Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Il a fait bâtir Versailles.
Quel roi fut exécuté pendant la Révolution ?|Louis XVI|Louis XIV|Henri IV|En 1793.
En quelle année est proclamée la République helvétique ?|1798|1291|1874|Sous influence française.
Quelle machine a été au cœur de la révolution industrielle ?|La machine à vapeur|La machine à écrire|Le moulin à main|Perfectionnée par James Watt.
Dans quel pays a commencé la révolution industrielle ?|Le Royaume-Uni|La Suisse|L'Égypte|Au XVIIIe siècle.
Quel combustible alimentait surtout les machines à vapeur ?|Le charbon|L'uranium|Le gaz de ville seul|Les mines se sont multipliées.
Qu'est-ce que l'exode rural ?|Le départ des campagnards vers les villes|Le retour aux champs|Un voyage de vacances|Les usines attiraient la main-d'œuvre.
Quelle industrie suisse est célèbre depuis longtemps dans l'Arc jurassien ?|L'horlogerie|L'automobile|La construction navale|Montres et mécanique fine.
Quelle ligne ferroviaire suisse fut ouverte en 1847 ?|Zurich – Baden|Lausanne – Brigue|Le Gothard|La première entièrement en Suisse.
En quelle année est ouvert le premier tunnel ferroviaire du Gothard ?|1882|1291|2016|Le premier tunnel ; le tunnel de base date de 2016.
Qu'est-ce que la photographie permet à partir du XIXe siècle ?|Fixer des images de la réalité|Voler|Refroidir les aliments|Une nouvelle source pour l'historien.
Qui a inventé le premier vaccin, contre la variole, vers 1796 ?|Edward Jenner|Louis Pasteur|Marie Curie|Pasteur a ensuite développé d'autres vaccins.
Quelle scientifique a étudié la radioactivité et reçu deux prix Nobel ?|Marie Curie|Ada Lovelace|Cléopâtre|Physique puis chimie.
Qui a fondé la Croix-Rouge à Genève ?|Henri Dunant et d'autres Genevois|Guillaume Tell|Napoléon|Après la bataille de Solférino.
Au XIXe siècle, beaucoup d'enfants d'ouvriers…|travaillaient dans les usines ou les mines|avaient tous de longues vacances|ne travaillaient jamais|Des lois ont peu à peu limité ce travail.
En quelle année les femmes suisses ont-elles obtenu le droit de vote au niveau fédéral ?|1971|1848|1918|Après une votation des hommes.`),
C('xxe','Le XXe siècle et le travail de l\'historien',['Le XXe siècle connaît deux guerres mondiales, puis la construction d\'organisations internationales.','L\'historien compare plusieurs sources, les date et se demande qui les a produites et pourquoi.'],`
Quelles sont les dates de la Première Guerre mondiale ?|1914-1918|1939-1945|1870-1871|Appelée aussi la Grande Guerre.
Quelles sont les dates de la Seconde Guerre mondiale ?|1939-1945|1914-1918|1950-1953|Elle a touché le monde entier.
Quelle position la Suisse a-t-elle officiellement adoptée pendant ces guerres ?|La neutralité|L'alliance avec l'Allemagne|La conquête|Elle a tout de même mobilisé son armée.
Quelle organisation mondiale est fondée en 1945 ?|L'ONU|La Croix-Rouge|L'Union postale|Pour maintenir la paix.
En quelle année la Suisse est-elle devenue membre de l'ONU ?|2002|1945|1971|Après une votation populaire.
En quelle année est tombé le mur de Berlin ?|1989|1961|1945|Construit en 1961.
Quel événement a eu lieu en 1969 ?|Les premiers pas d'un homme sur la Lune|La chute de Rome|L'invention de l'imprimerie|Mission Apollo 11.
Qu'est-ce qu'une source primaire ?|Un document produit à l'époque étudiée|Un manuel d'aujourd'hui|Un film récent|Lettre, affiche, photo d'époque.
Qu'est-ce qu'une source secondaire ?|Un travail fait après coup à partir d'autres sources|Une lettre de l'époque|Un objet fouillé|Un livre d'historien.
Pourquoi comparer plusieurs sources ?|Parce qu'une seule peut se tromper ou être partiale|Pour aller plus vite|Pour remplir la page|On croise les témoignages.
Qui fouille le sol pour étudier les traces du passé ?|L'archéologue|L'astronome|Le géologue seul|Il note où se trouve chaque objet.
Qu'est-ce qu'une affiche de propagande cherche à faire ?|Influencer ce que les gens pensent|Informer sans parti pris|Donner la météo|Il faut se demander qui l'a faite.
Qu'est-ce qu'un témoignage ?|Le récit d'une personne sur ce qu'elle a vécu|Une loi|Une carte|Précieux mais à vérifier.
Qu'indique le « XXe siècle » ?|De 1901 à 2000|De 2000 à 2099|De 1801 à 1900|Le siècle porte le numéro suivant les centaines.
Qu'est-ce que la mémoire d'un événement ?|La façon dont on s'en souvient et le commémore|Sa date seulement|Une image de synthèse|Monuments, journées du souvenir.
Qu'est-ce que la Shoah ?|L'extermination des Juifs d'Europe par les nazis|Une bataille navale|Un traité de paix|Environ six millions de victimes.
Qu'est-ce que la Convention des droits de l'enfant de 1989 ?|Une convention internationale qui protège les enfants|Un règlement d'école|Une loi romaine|Adoptée à l'ONU.
Quelle invention a relié les ordinateurs du monde à la fin du XXe siècle ?|Internet|Le télégraphe|La radio|Puis le Web dans les années 1990.
Quel appareil a permis d'écouter les nouvelles chez soi dès les années 1920 ?|La radio|La télévision couleur|Le téléphone portable|La télévision s'est répandue plus tard.
Comment sont numérotés les siècles après J.-C. : l'an 1601 est dans le…|XVIIe|XVIe|XVIIIe|De 1601 à 1700.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d7:hi']=L;
})();

/* Quiz des autres matières (5P, 7P, seconde). Contenu à relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». Vocabulaire : « français=étranger », une paire par ligne. */
(()=>{
const B=typeof module!=='undefined'?require('./banques.js'):window.BANQUES;
const R=n=>Math.floor(Math.random()*n),un=L=>L[R(L.length)];
const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const lignes=t=>t.trim().split('\n').map(l=>l.trim());

const QCM={};
const q=(k,t)=>QCM[k]=lignes(t).map(l=>l.split('|'));

q('sc5',`
Quel animal est un mammifère ?|La baleine|Le requin|La grenouille|La baleine allaite ses petits et respire avec des poumons.
Quel animal pond des œufs ?|La poule|Le chat|La vache|La poule est un oiseau : ses petits sortent d'un œuf.
Combien de pattes a un insecte ?|Six|Huit|Quatre|Tous les insectes ont six pattes.
L'araignée a combien de pattes ?|Huit|Six|Dix|L'araignée n'est pas un insecte : elle a huit pattes.
Que devient la chenille ?|Un papillon|Une abeille|Un ver de terre|La chenille se transforme dans une chrysalide, puis devient un papillon.
De quoi une plante a-t-elle besoin pour grandir ?|De lumière et d'eau|De sucre et de sel|De nuit et de froid|Avec la lumière et l'eau, la plante fabrique sa nourriture.
Par où une plante boit-elle surtout ?|Par les racines|Par les fleurs|Par les fruits|Les racines puisent l'eau dans le sol.
Que contient souvent un fruit ?|Des graines|Des racines|Des feuilles|Les graines donneront de nouvelles plantes.
À quelle température l'eau pure gèle-t-elle (au niveau de la mer) ?|0 °C|10 °C|100 °C|À 0 degré, l'eau devient de la glace.
À quelle température l'eau pure bout-elle (au niveau de la mer) ?|100 °C|50 °C|0 °C|À 100 degrés, l'eau bout ; en montagne, à une température un peu plus basse.
Comment s'appelle l'eau à l'état de gaz ?|La vapeur d'eau|La glace|La neige|La vapeur d'eau est invisible.
Quel organe fait circuler le sang ?|Le cœur|L'estomac|Le cerveau|Le cœur est une pompe.
Avec quoi respirons-nous ?|Les poumons|Le foie|Les reins|L'air entre dans les poumons.
Qu'est-ce qui porte le corps et le tient droit ?|Le squelette|La peau|Le sang|Les os forment le squelette.
Quel sens utilise la langue ?|Le goût|L'ouïe|La vue|La langue reconnaît le sucré, le salé, l'acide et l'amer.
Quel astre nous donne la lumière du jour ?|Le Soleil|La Lune|Mars|Le Soleil est une étoile.
En combien de temps la Terre tourne-t-elle sur elle-même ?|Environ un jour|Environ un an|Environ une heure|C'est ce qui fait le jour et la nuit.
Que faut-il jeter dans la récupération du verre ?|Une bouteille en verre|Une pile|Une peau de banane|Le verre se recycle ; les piles ont leur propre collecte.
Quel matériau est attiré par un aimant ?|Le fer|Le bois|Le plastique|Les aimants attirent surtout le fer.
Quel animal hiberne ?|La marmotte|Le chamois|Le moineau|La marmotte dort tout l'hiver dans son terrier.`);

q('sc7',`
Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Mars|L'ordre commence par Mercure, Vénus, la Terre, Mars.
Quelle est la plus grande planète du système solaire ?|Jupiter|Saturne|La Terre|Jupiter est de loin la plus grande.
En combien de temps la Terre fait-elle le tour du Soleil ?|Environ un an|Environ un mois|Environ un jour|Un tour dure environ 365 jours et un quart.
Autour de quoi tourne la Lune ?|Autour de la Terre|Autour de Mars|Autour de Jupiter|La Lune est le satellite de la Terre.
Où commence la digestion ?|Dans la bouche|Dans l'estomac|Dans l'intestin|Les dents et la salive commencent le travail.
Où les aliments digérés passent-ils surtout dans le sang ?|Dans l'intestin grêle|Dans l'estomac|Dans l'œsophage|L'intestin grêle a une très grande surface d'échange.
Que prend le sang dans les poumons ?|De l'oxygène|Du gaz carbonique|De l'azote|Il y laisse le gaz carbonique.
Quels vaisseaux partent du cœur ?|Les artères|Les veines|Les nerfs|Les veines ramènent le sang vers le cœur.
Quel gaz les plantes vertes rejettent-elles à la lumière ?|De l'oxygène|De l'hydrogène|De l'hélium|C'est un résultat de la photosynthèse.
Que faut-il pour qu'une lampe s'allume avec une pile ?|Un circuit fermé|Un circuit ouvert|Un seul fil|Le courant doit pouvoir faire une boucle.
Quel matériau conduit bien l'électricité ?|Le cuivre|Le verre|Le caoutchouc|C'est pourquoi les fils sont en cuivre, entourés de plastique.
Quelle énergie est renouvelable ?|Le vent|Le pétrole|Le charbon|Le vent ne s'épuise pas.
Comment s'appelle le passage de l'eau liquide à la vapeur ?|L'évaporation|La condensation|La fusion|La condensation est le passage inverse.
Comment s'appelle le passage de la glace à l'eau liquide ?|La fusion|La solidification|L'évaporation|La solidification est le passage inverse.
Un animal qui ne mange que des plantes est…|herbivore|carnivore|omnivore|L'omnivore mange des plantes et des animaux.
Dans une chaîne alimentaire, qui est au départ ?|Une plante|Un renard|Un aigle|La plante fabrique sa matière avec la lumière.
Quel organe filtre le sang et fabrique l'urine ?|Les reins|Les poumons|Le cœur|Nous avons deux reins.
Comment appelle-t-on le résultat de la fécondation chez l'être humain ?|Une cellule-œuf|Un globule|Un neurone|Cette cellule se divise ensuite de nombreuses fois.
Le son peut-il se propager dans le vide ?|Non|Oui|Seulement la nuit|Le son a besoin d'air, d'eau ou d'un solide.
Comment mesure-t-on une masse ?|Avec une balance|Avec un thermomètre|Avec une règle|La masse se mesure en grammes ou en kilogrammes.`);

q('hi5',`
Comment appelle-t-on la période avant l'invention de l'écriture ?|La Préhistoire|L'Antiquité|Le Moyen Âge|L'Histoire commence avec les premiers textes écrits.
De quoi vivaient les premiers humains ?|De chasse et de cueillette|D'usines|De commerce par bateau à vapeur|L'agriculture est venue beaucoup plus tard.
Quel matériau a donné son nom à l'âge le plus ancien ?|La pierre|Le fer|Le bronze|On parle de l'âge de la pierre, puis du bronze, puis du fer.
Qu'est-ce qui a permis de cuire les aliments ?|La maîtrise du feu|La roue|L'écriture|Le feu chauffe, éclaire et protège.
Que peignaient les humains préhistoriques dans des grottes ?|Surtout des animaux|Des voitures|Des cartes du monde|La grotte de Lascaux, en France, en est un exemple célèbre.
Quand les humains ont commencé à cultiver, ils sont devenus…|sédentaires|nomades|marins|Ils ont construit des villages près des champs.
Qu'est-ce qu'un village lacustre ?|Un village au bord d'un lac|Un village dans le désert|Un village sous terre|On en a retrouvé des traces au bord des lacs suisses.
Comment appelle-t-on un spécialiste qui fouille le sol ?|Un archéologue|Un astronome|Un architecte|L'archéologue étudie les traces du passé.
Qui a construit les grandes pyramides de Gizeh ?|Les Égyptiens|Les Romains|Les Vikings|Elles servaient de tombeaux aux pharaons.
Comment s'appelait le roi d'Égypte ?|Le pharaon|L'empereur|Le duc|Le pharaon dirigeait le pays.
Quelle était l'écriture des anciens Égyptiens ?|Les hiéroglyphes|L'alphabet latin|Le morse|Les hiéroglyphes sont des signes et des dessins.
Quel fleuve traverse l'Égypte ?|Le Nil|Le Rhône|Le Rhin|Ses crues rendaient la terre fertile.
Comment s'appelait le peuple qui vivait sur le Plateau suisse avant les Romains ?|Les Helvètes|Les Incas|Les Mongols|Les Helvètes étaient un peuple celte.
Quelle langue parlaient les Romains ?|Le latin|L'anglais|Le russe|Le français vient du latin.
Quelle ville romaine importante se trouvait près de l'actuelle Avenches ?|Aventicum|Lutèce|Pompéi|Aventicum était la capitale de l'Helvétie romaine.
Que construisaient les Romains pour transporter l'eau ?|Des aqueducs|Des donjons|Des moulins à vent|Certains aqueducs sont encore debout.
Un siècle, c'est combien d'années ?|100 ans|10 ans|1000 ans|Mille ans font un millénaire.
Sur une frise du temps, le plus ancien est placé…|à gauche|à droite|au milieu|On lit le temps de gauche à droite.`);

q('hi7',`
En quelle année place-t-on le pacte fondateur des trois premiers cantons ?|1291|1492|1848|Le pacte de 1291 lie Uri, Schwytz et Unterwald.
Quels sont les trois premiers cantons de la Confédération ?|Uri, Schwytz et Unterwald|Berne, Vaud et Genève|Zurich, Bâle et Lucerne|Ce sont les cantons dits primitifs.
Quel héros légendaire aurait tiré sur une pomme ?|Guillaume Tell|Winkelried|Napoléon|C'est une légende, pas un fait prouvé.
En quelle année Christophe Colomb arrive-t-il en Amérique ?|1492|1291|1815|Il cherchait une route vers l'Asie.
Qui a mis au point l'imprimerie à caractères mobiles en Europe ?|Gutenberg|Pasteur|Galilée|Vers 1450, les livres deviennent plus faciles à produire.
Quand commence le Moyen Âge, selon le repère habituel ?|En 476|En 1291|En 1789|476 marque la chute de l'Empire romain d'Occident.
Dans un château fort, comment s'appelle la tour principale ?|Le donjon|Le cloître|L'aqueduc|Le donjon était le dernier refuge.
Quel château se trouve au bord du Léman près de Montreux ?|Chillon|Versailles|Chambord|Le château de Chillon est très visité.
Qui travaillait la terre pour un seigneur au Moyen Âge ?|Les paysans|Les chevaliers|Les moines copistes|Les paysans formaient la grande majorité.
Qui a lancé la Réforme en 1517 ?|Martin Luther|Charlemagne|Louis XIV|La Réforme a donné naissance au protestantisme.
Quel réformateur a beaucoup marqué Genève ?|Jean Calvin|Jules César|Henri Dunant|Calvin s'est installé à Genève au XVIe siècle.
En quelle année commence la Révolution française ?|1789|1515|1914|La prise de la Bastille a lieu le 14 juillet 1789.
En quelle année le canton de Vaud devient-il un canton suisse ?|1803|1291|1979|L'Acte de Médiation de Napoléon crée le canton en 1803.
En quelle année naît la Suisse fédérale moderne ?|1848|1648|1945|La Constitution de 1848 crée l'État fédéral.
Qui est à l'origine de la Croix-Rouge ?|Henri Dunant|Guillaume Tell|Jean Calvin|Henri Dunant était de Genève.
En quelle année les femmes obtiennent-elles le droit de vote au niveau fédéral suisse ?|1971|1848|1918|C'est le résultat d'une votation de 1971.
Charlemagne est couronné empereur en…|800|1000|1500|Le couronnement a lieu à Rome à Noël 800.
Comment s'appelle l'épidémie qui frappe l'Europe vers 1348 ?|La peste noire|La grippe espagnole|La rougeole|Elle a tué une grande partie de la population.`);

q('ge7',`
Quelle est la capitale de la France ?|Paris|Lyon|Marseille|Paris est la plus grande ville de France.
Quelle est la capitale de l'Allemagne ?|Berlin|Munich|Hambourg|Berlin est la capitale depuis la réunification.
Quelle est la capitale de l'Italie ?|Rome|Milan|Venise|Rome est aussi appelée la ville éternelle.
Quelle est la capitale de l'Autriche ?|Vienne|Salzbourg|Graz|Vienne est traversée par le Danube.
Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Madrid est au centre du pays.
Quel titre officieux donne-t-on à Berne, où siège le Parlement ?|La ville fédérale|La capitale économique|Le chef-lieu du canton de Vaud|Le Parlement siège à Berne.
Quel petit pays se trouve entre la Suisse et l'Autriche ?|Le Liechtenstein|Le Luxembourg|Monaco|Il utilise le franc suisse.
Quel fleuve passe à Genève puis va vers la Méditerranée ?|Le Rhône|Le Rhin|Le Danube|Le Rhône traverse le Léman.
Quel fleuve part de Suisse vers la mer du Nord ?|Le Rhin|Le Rhône|Le Tessin|Le Rhin passe à Bâle.
Quelle chaîne de montagnes couvre le sud de la Suisse ?|Les Alpes|Le Jura|Les Pyrénées|Le Jura est au nord-ouest.
Comment s'appelle la région entre le Jura et les Alpes ?|Le Plateau|La plaine du Pô|La Forêt-Noire|La majorité des habitants y vivent.
Quelle est la plus haute montagne dont tout le massif est en Suisse ?|Le Dom|Le Mont Blanc|Le Cervin|Le Dom des Mischabel est entièrement en Suisse ; la pointe Dufour, plus haute, fait partie du Mont-Rose, partagé avec l'Italie.
Combien la Suisse compte-t-elle de cantons ?|26|22|30|Il y a 26 cantons.
Quel est le plus grand océan ?|L'océan Pacifique|L'océan Atlantique|L'océan Indien|Le Pacifique couvre environ un tiers du globe.
Sur quel continent se trouve l'Égypte ?|L'Afrique|L'Europe|L'Océanie|Une petite partie, le Sinaï, est en Asie.
Comment s'appelle la ligne imaginaire qui sépare les deux hémisphères ?|L'équateur|Le méridien de Greenwich|Le tropique|L'équateur est à égale distance des pôles.
Sur une carte, où est généralement le nord ?|En haut|En bas|À gauche|La flèche ou la rose des vents le confirme.
Que montre l'échelle d'une carte ?|Le rapport entre la carte et la réalité|L'altitude seulement|La météo|Elle sert à calculer les distances.`);

q('fr2',`
« La mer est un miroir. » Quelle figure ?|Une métaphore|Une comparaison|Une personnification|Il n'y a pas d'outil comme « comme ».
« Il est fort comme un lion. » Quelle figure ?|Une comparaison|Une métaphore|Une litote|L'outil « comme » signale la comparaison.
« Le vent murmurait des secrets. » Quelle figure ?|Une personnification|Une antithèse|Une anaphore|Le vent agit comme une personne.
« Je meurs de faim. » Quelle figure ?|Une hyperbole|Un euphémisme|Une litote|On exagère.
« Il nous a quittés » pour « il est mort » : quelle figure ?|Un euphémisme|Une hyperbole|Une anaphore|On adoucit une réalité pénible.
« Ce n'est pas mauvais » pour « c'est très bon » : quelle figure ?|Une litote|Une anaphore|Un oxymore|On dit moins pour faire entendre plus.
« Une obscure clarté » : quelle figure ?|Un oxymore|Une comparaison|Une gradation|Deux mots contraires sont réunis.
Répéter le même mot au début de plusieurs vers, c'est…|une anaphore|une rime|une métonymie|L'anaphore insiste par la répétition.
Un alexandrin compte combien de syllabes ?|Douze|Dix|Huit|Dix syllabes font un décasyllabe, huit un octosyllabe.
Un sonnet compte combien de vers ?|Quatorze|Douze|Seize|Deux quatrains et deux tercets.
Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Molière|Le roman paraît en 1862.
Qui a écrit « L'Avare » ?|Molière|Racine|Voltaire|C'est une comédie du XVIIe siècle.
Qui a écrit « Candide » ?|Voltaire|Rousseau|Balzac|Un conte philosophique des Lumières.
Qui a écrit « Germinal » ?|Émile Zola|Victor Hugo|Flaubert|Un roman naturaliste sur les mineurs.
Dans « La lettre que j'ai écrite », pourquoi « écrite » ?|L'objet direct « que » est placé avant|Le sujet est féminin|C'est toujours ainsi avec avoir|Avec « avoir », on accorde avec l'objet direct placé avant.
Quelle phrase est correcte ?|Ils se sont lavé les mains.|Ils se sont lavés les mains.|Ils se sont laver les mains.|L'objet direct « les mains » est après le verbe : pas d'accord.
Dans « Quand il arriva, elle dormait », que marque « dormait » ?|Une action en cours|Une action soudaine|Un ordre|L'imparfait peint le décor, le passé simple l'événement.
Le registre qui cherche à émouvoir et faire pleurer est…|le registre pathétique|le registre comique|le registre épique|Le pathétique fait naître la pitié.`);

q('hg2',`
Dans quelle cité antique la démocratie s'épanouit-elle au Ve siècle avant J.-C. ?|Athènes|Sparte|Rome|Seuls les citoyens, des hommes libres, y votaient.
Qui est le premier empereur romain ?|Auguste|Jules César|Néron|Auguste prend ce titre en 27 avant J.-C.
Quel empereur autorise le christianisme en 313 ?|Constantin|Auguste|Charlemagne|C'est l'édit de Milan.
En quelle année Constantinople est-elle prise par les Ottomans ?|1453|1066|1610|Cette date marque souvent la fin du Moyen Âge.
En quelle année est signé l'édit de Nantes ?|1598|1515|1789|Henri IV accorde des droits aux protestants.
Quel mouvement culturel des XVe et XVIe siècles redécouvre l'Antiquité ?|La Renaissance|Le romantisme|Les Lumières|L'humanisme en est le cœur intellectuel.
Quel texte anglais de 1689 limite les pouvoirs du roi ?|Le Bill of Rights|La Grande Charte de 1215|Le Code civil|Il suit la Glorieuse Révolution.
Qui a écrit « De l'esprit des lois » ?|Montesquieu|Voltaire|Diderot|Il y défend la séparation des pouvoirs.
Quelle est la population mondiale actuelle, en ordre de grandeur ?|Environ 8 milliards|Environ 2 milliards|Environ 20 milliards|Le seuil des 8 milliards a été franchi fin 2022.
Que sont les trois piliers du développement durable ?|Social, économique et environnemental|Militaire, religieux et politique|Agricole, industriel et minier|Ils doivent être tenus ensemble.
Quel est le pays le plus peuplé depuis 2023 ?|L'Inde|La Chine|Les États-Unis|L'Inde a dépassé la Chine.
La transition démographique décrit le passage…|d'une forte natalité et mortalité à de faibles niveaux|de la ville à la campagne|d'une monnaie à une autre|La mortalité baisse d'abord, puis la natalité.
Qu'est-ce qu'une métropole ?|Une grande ville qui concentre des fonctions de commandement|Un village de montagne|Une région agricole|Elle rayonne bien au-delà de sa région.
Comment appelle-t-on les espaces maritimes où un État exploite les ressources jusqu'à 200 milles ?|La zone économique exclusive|Les eaux internationales|Le plateau continental terrestre|La ZEE s'étend au plus à 200 milles marins des côtes.`);

q('ses2',`
Que produit un marché quand il confronte une offre et une demande ?|Un prix|Un impôt|Une loi|Le prix s'ajuste entre vendeurs et acheteurs.
Quand le prix d'un bien augmente, la demande a en général tendance à…|baisser|augmenter|rester toujours la même|C'est la relation habituelle, avec des exceptions.
Que mesure le PIB ?|La richesse produite en un an dans un pays|Le bonheur des habitants|L'argent en circulation|C'est la somme des valeurs ajoutées.
La valeur ajoutée est égale à…|la production moins les consommations intermédiaires|les salaires moins les impôts|le prix de vente plus les taxes|Elle mesure ce que l'entreprise ajoute.
Quels sont les deux grands facteurs de production ?|Le travail et le capital|L'offre et la demande|L'épargne et le crédit|On combine des personnes et des équipements.
La part du revenu qui n'est pas consommée s'appelle…|l'épargne|l'investissement public|la subvention|Revenu = consommation + épargne.
La socialisation est le processus par lequel…|on intériorise des normes et des valeurs|on crée une entreprise|on fixe un salaire|Famille, école, pairs et médias y participent.
La première instance de socialisation est en général…|la famille|l'entreprise|le syndicat|On parle de socialisation primaire.
Qui vote les lois en France ?|Le Parlement|Le Conseil d'État|La Banque centrale|Assemblée nationale et Sénat.
Un diplôme plus élevé est en moyenne associé à…|un risque de chômage plus faible|un risque de chômage plus fort|aucune différence|C'est une moyenne, pas une garantie.`);

q('pc2',`
Quelle est la formule de l'eau ?|H2O|CO2|O2|Deux atomes d'hydrogène, un d'oxygène.
Quelle est la formule du dioxyde de carbone ?|CO2|CO|H2O|Un atome de carbone et deux d'oxygène.
Que contient le noyau d'un atome ?|Des protons et des neutrons|Des électrons seulement|Des molécules|Les électrons sont autour du noyau.
Quelle est la charge d'un électron ?|Négative|Positive|Nulle|Le proton est positif, le neutron neutre.
Le numéro atomique Z compte les…|protons|neutrons|nucléons|Les nucléons sont protons et neutrons ensemble.
La masse volumique se calcule par…|masse ÷ volume|volume ÷ masse|masse × volume|Elle s'exprime par exemple en g/mL.
La vitesse se calcule par…|distance ÷ durée|durée ÷ distance|distance × durée|Par exemple en m/s.
36 km/h font combien de m/s ?|10|36|100|On divise par 3,6.
Quelle est l'unité de la force ?|Le newton|Le joule|Le watt|Le joule mesure l'énergie, le watt la puissance.
La loi d'Ohm s'écrit…|U = R × I|I = U × R|R = U × I|U en volts, R en ohms, I en ampères.
La vitesse de la lumière dans le vide est d'environ…|300 000 km/s|340 m/s|30 000 km/h|340 m/s est à peu près la vitesse du son dans l'air.
Une solution de pH 3 est…|acide|neutre|basique|Sous 7 c'est acide, 7 neutre, au-dessus basique.
Quand une forme d'énergie se transforme, l'énergie totale…|se conserve|disparaît|double|Une partie devient souvent de la chaleur.
Dans un mélange, le soluté est…|l'espèce dissoute|le liquide qui dissout|le récipient|Le liquide qui dissout est le solvant.`);

q('sv2',`
Quelle est l'unité de base des êtres vivants ?|La cellule|L'atome|L'organe|Tous les êtres vivants sont faits de cellules.
Où se trouve l'essentiel de l'ADN d'une cellule animale ?|Dans le noyau|Dans la membrane|Dans le cytoplasme seul|Les mitochondries en contiennent aussi un peu.
Quelle structure une cellule végétale a-t-elle pour la photosynthèse ?|Le chloroplaste|Le noyau|Le ribosome|Il contient la chlorophylle.
Que fait la mitose ?|Deux cellules identiques à la cellule de départ|Des cellules sexuelles|Des cellules sans noyau|La méiose, elle, produit les cellules sexuelles.
Les quatre bases de l'ADN sont…|A, T, C, G|A, B, C, D|A, U, E, R|Adénine, thymine, cytosine, guanine.
La biodiversité désigne la diversité…|des milieux, des espèces et des individus|des seules espèces animales|des roches|Elle se lit à plusieurs niveaux.
Qui a proposé la sélection naturelle ?|Darwin|Newton|Pasteur|Wallace y est arrivé à la même époque.
Qu'est-ce qu'un agent pathogène ?|Un micro-organisme qui peut causer une maladie|Une vitamine|Un globule rouge|Bactéries, virus, champignons ou parasites.
Les antibiotiques agissent contre…|les bactéries|les virus|les allergies|Ils sont sans effet sur les virus.
Comment s'appelle le maintien de la température ou du sucre du sang autour d'une valeur ?|La régulation|La fécondation|L'érosion|Le corps corrige les écarts.
La photosynthèse utilise de l'eau, de la lumière et…|du dioxyde de carbone|de l'azote|de l'hélium|Elle produit de la matière organique et de l'oxygène.
Le sol se forme à partir…|de la roche et des êtres vivants|de l'air seul|de la lave seulement|C'est un processus très lent.`);

q('snt2',`
Combien de valeurs peut prendre un bit ?|Deux|Huit|Dix|0 ou 1.
Combien de bits dans un octet ?|8|2|1024|Un octet permet 256 valeurs.
Le nombre binaire 101 vaut en décimal…|5|101|3|4 + 0 + 1.
Que signifie une adresse IP ?|Elle identifie une machine sur un réseau|Un mot de passe|La taille d'un fichier|Internet achemine les paquets grâce à elle.
Que fait un serveur DNS ?|Il traduit un nom de site en adresse IP|Il efface les virus|Il imprime les pages|C'est l'annuaire d'Internet.
Que signifie le « s » de https ?|La connexion est chiffrée|La page est rapide|Le site est gratuit|Cela ne garantit pas que le site soit honnête.
Quelle est une bonne habitude pour un mot de passe ?|Un mot de passe long et différent par service|Le même partout|Sa date de naissance|Un gestionnaire de mots de passe aide.
Que sont les métadonnées d'une photo ?|Des informations comme la date et parfois le lieu|Les couleurs inversées|Une copie de la photo|Elles peuvent révéler où la photo a été prise.
Qu'est-ce qu'un algorithme ?|Une suite d'instructions pour résoudre un problème|Un appareil|Un réseau social|Une recette en est une image.
Le RGPD protège surtout…|les données personnelles|les droits d'auteur|les marques|C'est un règlement européen.`);

q('emc2',`
Quelle est la devise de la République française ?|Liberté, Égalité, Fraternité|Travail, Famille, Patrie|Un pour tous, tous pour un|Elle figure dans la Constitution.
Quel texte de 1789 proclame les droits fondamentaux ?|La Déclaration des droits de l'homme et du citoyen|Le Code civil|L'édit de Nantes|Il fait partie du bloc constitutionnel.
La laïcité signifie notamment que…|l'État est neutre et chacun libre de croire ou non|toute religion est interdite|une religion est officielle|La loi de 1905 sépare les Églises et l'État.
La majorité civile en France est à…|18 ans|16 ans|21 ans|On peut alors voter.
La séparation des pouvoirs distingue…|législatif, exécutif et judiciaire|national, régional et local|civil, pénal et social|Chacun limite les autres.
Partager une rumeur sans vérifier, c'est risquer…|de diffuser une fausse information|rien du tout|d'améliorer sa mémoire|Vérifier la source avant de partager.
Le harcèlement en ligne est…|puni par la loi|autorisé si on est anonyme|sans conséquence|En parler à un adulte ; en France, le numéro 3018 aide les jeunes.
Qui élit le président de la République en France ?|Les citoyens, au suffrage universel direct|Les seuls députés|Le Premier ministre|C'est le cas depuis la réforme de 1962.
Quel numéro d'urgence fonctionne dans toute l'Union européenne ?|Le 112|Le 100|Le 999|Il est gratuit.
Une discrimination, c'est…|traiter moins bien une personne à cause d'un critère interdit|ne pas être d'accord|choisir ses amis|L'origine, le sexe ou le handicap sont des exemples de critères.`);

const VOC={};
const v=(k,t)=>VOC[k]=lignes(t).map(l=>l.split('='));
v('de5',`
bonjour (le matin)=Guten Morgen
au revoir=Auf Wiedersehen
merci=danke
s'il te plaît=bitte
oui=ja
non=nein
le chien=der Hund
le chat=die Katze
la maison=das Haus
l'école=die Schule
le livre=das Buch
la pomme=der Apfel
le pain=das Brot
l'eau=das Wasser
la mère=die Mutter
le père=der Vater
le frère=der Bruder
la sœur=die Schwester
rouge=rot
bleu=blau
vert=grün
jaune=gelb
un=eins
deux=zwei
trois=drei
quatre=vier
cinq=fünf
six=sechs
sept=sieben
huit=acht
neuf=neun
dix=zehn`);
v('de7',`
je m'appelle…=ich heiße …
comment vas-tu ?=wie geht es dir?
j'habite à…=ich wohne in …
lundi=Montag
mardi=Dienstag
mercredi=Mittwoch
jeudi=Donnerstag
vendredi=Freitag
samedi=Samstag
dimanche=Sonntag
le printemps=der Frühling
l'été=der Sommer
l'automne=der Herbst
l'hiver=der Winter
la cuisine (la pièce)=die Küche
la chambre=das Zimmer
le jardin=der Garten
le vélo=das Fahrrad
la gare=der Bahnhof
manger=essen
boire=trinken
jouer=spielen
lire=lesen
écrire=schreiben
dormir=schlafen
courir=laufen
grand=groß
petit=klein
rapide=schnell
lent=langsam
vieux=alt
neuf (pas vieux)=neu`);
v('an7',`
la cuisine (la pièce)=the kitchen
la chambre=the bedroom
la salle de bains=the bathroom
le jardin=the garden
le petit-déjeuner=breakfast
le déjeuner=lunch
le dîner=dinner
les devoirs=homework
la bibliothèque=the library
le magasin=the shop
la gare=the station
hier=yesterday
aujourd'hui=today
demain=tomorrow
toujours=always
jamais=never
souvent=often
parfois=sometimes
se lever=to get up
se coucher=to go to bed
acheter=to buy
apprendre=to learn
comprendre=to understand
oublier=to forget
se souvenir=to remember
facile=easy
difficile=difficult
cher=expensive
bon marché=cheap
tôt=early
tard=late
le temps (météo)=the weather`);
/* verbes irréguliers : français=infinitif, prétérit, participe passé */
v('an2',`
être=be, was / were, been
avoir=have, had, had
aller=go, went, gone
faire (fabriquer)=make, made, made
prendre=take, took, taken
venir=come, came, come
voir=see, saw, seen
savoir=know, knew, known
donner=give, gave, given
trouver=find, found, found
penser=think, thought, thought
dire=say, said, said
écrire=write, wrote, written
lire=read, read, read
manger=eat, ate, eaten
boire=drink, drank, drunk
parler=speak, spoke, spoken
acheter=buy, bought, bought
apporter=bring, brought, brought
commencer=begin, began, begun
choisir=choose, chose, chosen
conduire=drive, drove, driven
oublier=forget, forgot, forgotten
partir=leave, left, left
perdre=lose, lost, lost
rencontrer=meet, met, met
courir=run, ran, run
vendre=sell, sold, sold
dormir=sleep, slept, slept
gagner=win, won, won`);

/* ---------- fabriques ---------- */
function deQcm(mat,liste){return()=>{const [qu,bon,f1,f2,pq]=un(liste);return{type:mat,consigne:'Choisis la bonne réponse.',texte:qu,rep:bon,choix:melange([bon,f1,f2]),pourquoi:pq}}}
function deVoc(mat,liste,langue){return()=>{const i=R(liste.length),[fr,et]=liste[i],vers=R(2);
  const bon=vers?et:fr,autres=melange(liste.filter((x,k)=>k!==i).map(x=>x[vers?1:0])).slice(0,3);
  return{type:mat,consigne:vers?(langue==='verbes'?'Choisis les trois formes anglaises.':`Comment dit-on en ${langue} ?`):'Que veut dire ceci en français ?',
    texte:vers?fr:et,rep:bon,choix:melange([bon,...autres]),pourquoi:`« ${fr} » = « ${et} ».`}}}

const T=(nom,enfant,astuce)=>({nom,enfant,astuce,pourquoi:'C\'est une connaissance à revoir plusieurs fois, à quelques jours d\'écart.',aider:'Demander de raconter la réponse avec ses mots, puis y revenir un autre jour.',eviter:'« On vient de le voir. »'});
const TYPES={
  de:T('Allemand','Dis le mot à voix haute avec son article.','Apprends le nom avec der, die ou das.'),
  an:T('Anglais','Répète le mot à voix haute.','Dis-le dans une petite phrase.'),
  sc:T('Sciences','Imagine la situation ou fais un dessin.','Explique-le comme à quelqu\'un de plus jeune.'),
  hi:T('Histoire','Place-le sur une frise du temps.','Retiens un repère avant et un après.'),
  ge:T('Géographie','Cherche-le sur une carte.','Regarde une carte en même temps.'),
  fr:T('Français','Cherche l\'indice dans la phrase.','Relis la phrase et nomme ce que tu vois.'),
  hg:T('Histoire-géographie','Place la date ou le lieu avant de répondre.','Fais une frise et une carte.'),
  se:T('Sciences économiques et sociales','Prends un exemple de la vie courante.','Définis le mot avec un exemple.'),
  pc:T('Physique-chimie','Écris la formule et les unités.','Vérifie les unités.'),
  sv:T('Sciences de la vie et de la Terre','Fais un schéma.','Un schéma vaut une longue phrase.'),
  nu:T('Numérique','Pense à ton propre téléphone.','Relie le mot à un geste réel.'),
  ar:T('Arts','Imagine l\'image ou le son.','Essaie en vrai avec des crayons ou ta voix.'),
  sp:T('Corps et mouvement','Pense à ta dernière séance de sport.','Fais le geste pour t\'en souvenir.'),
  em:T('Enseignement moral et civique','Pense à une situation réelle.','Discute-en avec quelqu\'un.'),
  gm:T('Géométrie','Fais un petit dessin.','Cherche la figure autour de toi.'),
  lc:T('Lire et comprendre','Relis le texte en entier.','Trouve la phrase qui répond.'),
  st:T('Lire des données','Lis bien chaque nombre.','Refais le calcul avec un autre exemple.'),
  pr:T('Statistiques et probabilités','Range ou compte avant de calculer.','Vérifie que le résultat est plausible.')
};
const commun={astuces:['Quinze minutes par jour valent mieux qu\'une longue séance.','Revenir sur une erreur quelques jours plus tard aide à retenir.'],moments:['Demander d\'expliquer une réponse réussie.','Regarder ensemble une carte, un livre ou un objet en lien avec la question.']};
const set=(app,titre,sous,parties)=>({app,titre,sous,types:TYPES,defaut:parties[0][0],parties,parMatiere:true,...commun});
Object.assign(B.SETS,{
  d5:set('matieres5','Autres matières 5P','Allemand, sciences, histoire, géométrie et lecture.',[['de','Allemand',deVoc('de',VOC.de5,'allemand')],['sc','Sciences',deQcm('sc',QCM.sc5)],['hi','Histoire',deQcm('hi',QCM.hi5)]]),
  d7:set('matieres7','Autres matières 7P','Allemand, anglais, sciences, histoire, géographie, géométrie et lecture.',[['de','Allemand',deVoc('de',VOC.de7,'allemand')],['an','Anglais',deVoc('an',VOC.an7,'anglais')],['sc','Sciences',deQcm('sc',QCM.sc7)],['hi','Histoire',deQcm('hi',QCM.hi7)],['ge','Géographie',deQcm('ge',QCM.ge7)]]),
  d2:set('matieres2','Autres matières de seconde','Français, anglais, histoire-géographie, sciences, géométrie et statistiques.',[['fr','Français',deQcm('fr',QCM.fr2)],['an','Anglais',deVoc('an',VOC.an2,'verbes')],['hg','Histoire-géo',deQcm('hg',QCM.hg2)],['se','SES',deQcm('se',QCM.ses2)],['pc','Physique-chimie',deQcm('pc',QCM.pc2)],['sv','SVT',deQcm('sv',QCM.sv2)],['nu','SNT',deQcm('nu',QCM.snt2)],['em','EMC',deQcm('em',QCM.emc2)]])
});
if(typeof module!=='undefined')module.exports={QCM,VOC};
})();

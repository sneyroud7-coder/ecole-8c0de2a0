/* Seconde, français : cinq chapitres (objets d'étude et langue). À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». Aucun extrait long. */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('figures','Les figures de style',['La comparaison emploie un outil (comme, tel) ; la métaphore rapproche sans outil.','Nommer une figure ne suffit pas : dis quel effet elle produit.'],`
« La mer est comme un miroir » : quelle figure ?|Une comparaison|Une métaphore|Une litote|L'outil « comme » est présent.
« Cet homme est un lion » : quelle figure ?|Une métaphore|Une comparaison|Une antithèse|Pas d'outil de comparaison.
« Le vent gémissait dans les branches » : quelle figure ?|Une personnification|Une hyperbole|Une anaphore|On prête au vent une plainte humaine.
« Je meurs de faim » : quelle figure ?|Une hyperbole|Une litote|Un oxymore|L'expression exagère.
« Ce n'est pas mauvais » pour « c'est délicieux » : quelle figure ?|Une litote|Une hyperbole|Une métonymie|On dit moins pour suggérer plus.
« Une obscure clarté » : quelle figure ?|Un oxymore|Une comparaison|Une gradation|Deux termes contraires sont accolés.
« Il est parti, il a couru, il a volé » : quelle figure ?|Une gradation|Une antithèse|Une périphrase|L'intensité augmente.
Répéter le même mot au début de plusieurs vers ou phrases, c'est…|une anaphore|une allitération|une ellipse|Elle crée insistance et rythme.
La répétition d'un même son consonantique s'appelle…|une allitération|une assonance|une anaphore|L'assonance porte sur les voyelles.
La répétition d'un même son de voyelle s'appelle…|une assonance|une allitération|une rime riche|Elle porte sur la voyelle.
« Boire un verre » : quelle figure ?|Une métonymie|Une métaphore|Une antithèse|On nomme le contenant pour le contenu.
« La Ville lumière » pour Paris : quelle figure ?|Une périphrase|Une litote|Un chiasme|Plusieurs mots remplacent un nom.
« Il nous a quittés » pour « il est mort » : quelle figure ?|Un euphémisme|Une hyperbole|Un oxymore|On adoucit une réalité pénible.
« Ici c'est la joie, là-bas c'est le deuil » : quelle figure ?|Une antithèse|Une métaphore|Une anaphore|Deux idées s'opposent.
« Il faut manger pour vivre et non vivre pour manger » : quelle figure ?|Un chiasme|Une gradation|Une comparaison|Les termes se croisent : ABBA.
Dans « Ses cheveux d'or », que désigne « or » ?|La couleur blonde, par métaphore|Un bijou réel|Une monnaie|Pas d'outil de comparaison.
« Quel beau travail ! » devant une catastrophe, c'est de…|l'ironie|la litote|l'allégorie|On dit le contraire de ce qu'on pense.
Une idée abstraite représentée par un personnage est…|une allégorie|une périphrase|une ellipse|La Justice avec sa balance.
Supprimer des mots que le lecteur peut deviner, c'est…|une ellipse|une anaphore|une hyperbole|Le style devient plus rapide.
Dans une comparaison, le mot « comme » est…|l'outil de comparaison|le comparé|le comparant|Le comparé est ce dont on parle.`),
C('poesie','La poésie',['Un vers se mesure en syllabes : 8 (octosyllabe), 10 (décasyllabe), 12 (alexandrin).','Rimes plates AABB, croisées ABAB, embrassées ABBA.'],`
Combien de syllabes compte un alexandrin ?|12|10|8|Souvent coupé en deux moitiés de six.
Comment s'appelle un vers de huit syllabes ?|Un octosyllabe|Un décasyllabe|Un alexandrin|« octo » signifie huit.
Comment s'appelle la coupe au milieu de l'alexandrin ?|La césure|La rime|La strophe|Après la sixième syllabe en général.
Un groupe de quatre vers est…|un quatrain|un tercet|un distique|« quatre ».
Un groupe de trois vers est…|un tercet|un quatrain|un sizain|« trois ».
De quoi est composé un sonnet ?|Deux quatrains puis deux tercets|Trois quatrains|Quatre tercets|Quatorze vers.
Quelle est la disposition des rimes croisées ?|ABAB|AABB|ABBA|Elles alternent.
Quelle est la disposition des rimes embrassées ?|ABBA|ABAB|AABB|Une rime en entoure une autre.
Quelle est la disposition des rimes plates ?|AABB|ABAB|ABBA|Elles se suivent deux à deux.
Qu'est-ce qu'un enjambement ?|La phrase déborde d'un vers sur le suivant|Deux rimes identiques|Un vers sans verbe|Il crée un effet de continuité.
Quand compte-t-on le « e » muet dans un vers ?|Devant une consonne, à l'intérieur du vers|À la fin du vers|Toujours devant une voyelle|Il s'élide devant voyelle et ne compte pas en fin de vers.
Qu'est-ce que le lyrisme ?|L'expression des sentiments personnels|Le récit d'une guerre|Une démonstration|Le mot vient de la lyre.
Quel poète a écrit Les Fleurs du mal ?|Baudelaire|Hugo|Ronsard|Recueil paru en 1857.
Quel poète a écrit Les Contemplations ?|Victor Hugo|Verlaine|Du Bellay|Paru en 1856.
Du Bellay et Ronsard appartiennent à…|la Pléiade|le romantisme|le surréalisme|Poètes de la Renaissance.
Qu'est-ce qu'un calligramme ?|Un poème dont la disposition forme un dessin|Un poème en prose|Un poème sans titre|Apollinaire en a composé.
Qu'est-ce qu'un poème en prose ?|Un poème sans vers|Un roman court|Une pièce de théâtre|Il garde images et rythme.
Quel mouvement, autour de Breton, explore le rêve et l'inconscient ?|Le surréalisme|Le classicisme|Le naturalisme|Au XXe siècle.
Une strophe est…|un groupe de vers|une syllabe|un titre|Séparée par un blanc.
Une rime est riche quand…|elle a au moins trois sons communs|elle n'a qu'un son commun|elle répète le même mot|Pauvre : un son ; suffisante : deux.`),
C('theatre','Le théâtre',['Le texte de théâtre mêle répliques et didascalies (indications de jeu).','La comédie fait rire et finit bien ; la tragédie met des personnages illustres face à un destin funeste.'],`
Comment appelle-t-on les indications de mise en scène ?|Les didascalies|Les répliques|Les tirades|Souvent en italique.
Une longue réplique ininterrompue est…|une tirade|une didascalie|un aparté|Adressée à un autre personnage.
Un personnage seul qui parle, c'est…|un monologue|un dialogue|une stichomythie|Il révèle ses pensées.
Des paroles dites à part, que les autres personnages n'entendent pas, forment…|un aparté|une tirade|un prologue|Le public seul les entend.
Un échange de répliques très courtes et rapides est…|une stichomythie|un monologue|une exposition|Elle traduit souvent un conflit.
Comment s'appelle le début de la pièce qui présente personnages et situation ?|L'exposition|Le dénouement|La péripétie|Elle informe le spectateur.
Comment s'appelle la fin qui résout l'intrigue ?|Le dénouement|L'exposition|Le nœud|Heureux ou malheureux.
Qu'est-ce qu'une péripétie ?|Un événement qui change la situation|La liste des personnages|Le décor|Elle relance l'action.
Qu'est-ce qu'un quiproquo ?|Un malentendu où l'on prend une personne ou une chose pour une autre|Une réconciliation|Un chant|Ressort comique fréquent.
Quand le public en sait plus qu'un personnage, on parle…|d'ironie dramatique|de catharsis|de césure|La parole vise aussi le spectateur : c'est la double énonciation.
Quel auteur a écrit L'Avare ?|Molière|Racine|Corneille|Comédie de 1668.
Quel auteur a écrit Phèdre ?|Racine|Molière|Marivaux|Tragédie de 1677.
Quel auteur a écrit Le Cid ?|Corneille|Racine|Beaumarchais|Pièce de 1637.
Quel auteur a écrit Le Mariage de Figaro ?|Beaumarchais|Molière|Hugo|Joué en 1784.
Que sont les trois unités classiques ?|Temps, lieu, action|Rire, pleurs, chant|Acte, scène, vers|Une action, un lieu, une journée.
Que demande la règle de bienséance ?|Ne pas montrer sur scène la violence choquante|Ne jamais rire|Écrire en prose|La mort est souvent racontée.
Comment divise-t-on classiquement une pièce ?|En actes et en scènes|En chapitres|En strophes|La scène change souvent avec les entrées et sorties.
Qu'est-ce que la catharsis ?|La purification des passions que provoque la tragédie|Le décor|Un type de rime|Notion venue d'Aristote.
Quel dramaturge du XIXe siècle a défendu le drame romantique ?|Victor Hugo|Boileau|Ionesco|Hernani fit scandale en 1830.
Quel auteur est associé au théâtre de l'absurde ?|Ionesco|Corneille|Marivaux|La Cantatrice chauve.`),
C('recit','Le récit et le roman',['L\'auteur écrit ; le narrateur raconte : il peut être un personnage (« je ») ou extérieur.','Point de vue : omniscient (sait tout), interne (par un personnage), externe (vu du dehors).'],`
Qui raconte l'histoire dans un récit ?|Le narrateur|Le lecteur|L'éditeur|À distinguer de l'auteur.
Un narrateur qui connaît les pensées de tous les personnages adopte un point de vue…|omniscient|externe|interne|Il sait tout.
Si l'on perçoit tout à travers un seul personnage, le point de vue est…|interne|omniscient|externe|On partage ses pensées.
Si l'on ne voit que les gestes et les paroles, comme une caméra, le point de vue est…|externe|interne|omniscient|Aucune pensée n'est donnée.
Quel temps exprime les actions de premier plan dans un récit au passé ?|Le passé simple|L'imparfait|Le futur|Il fait avancer l'action.
Quel temps sert aux descriptions et habitudes du passé ?|L'imparfait|Le passé simple|L'impératif|Il peint l'arrière-plan.
Un retour en arrière dans le récit est…|une analepse|une prolepse|une ellipse|La prolepse anticipe.
L'annonce d'un événement futur est…|une prolepse|une analepse|une pause|Elle anticipe.
Sauter une période sans la raconter, c'est…|une ellipse|une scène|un sommaire|Le temps est passé sous silence.
Résumer plusieurs années en quelques lignes, c'est…|un sommaire|une scène|une pause|Le récit accélère.
Au discours direct, les paroles sont…|rapportées telles quelles, avec guillemets ou tirets|reformulées avec « que »|supprimées|Citation exacte.
« Il a dit qu'il viendrait » est au discours…|indirect|direct|indirect libre|Subordonnée introduite par « que ».
Quel auteur a écrit Les Misérables ?|Victor Hugo|Zola|Balzac|Paru en 1862.
Quel auteur a écrit la série des Rougon-Macquart ?|Zola|Stendhal|Flaubert|Vingt romans naturalistes.
Quel auteur a réuni ses romans dans La Comédie humaine ?|Balzac|Maupassant|Proust|Les personnages reviennent d'un roman à l'autre.
Quel auteur a écrit Le Rouge et le Noir ?|Stendhal|Hugo|Zola|Paru en 1830.
Quel auteur a écrit Madame Bovary ?|Flaubert|Balzac|Sand|Paru en 1857.
Qu'est-ce qu'une nouvelle ?|Un récit bref, souvent à chute|Un journal d'actualités|Une pièce en un acte|Maupassant en a beaucoup écrit.
Le registre qui fait hésiter entre explication naturelle et surnaturelle est…|le fantastique|le merveilleux|le réaliste|Dans le merveilleux, le surnaturel est admis.
L'incipit est…|le début d'un roman|sa dernière phrase|son titre|Il installe le cadre et le pacte de lecture.`),
C('langue','La langue : accords et analyse',['Le verbe s\'accorde avec son sujet ; le participe passé avec « avoir » s\'accorde avec le COD placé avant.','Proposition subordonnée : relative (qui, que, dont, où), complétive (que après un verbe), circonstancielle.'],`
« Les fleurs que j'ai ___ sont fanées. »|cueillies|cueilli|cueillis|COD « que » = les fleurs, placé avant.
« Elles sont ___ hier. » (partir)|parties|partis|parti|Avec être : accord avec le sujet.
« Elle s'est ___ les mains. » (laver)|lavé|lavée|lavés|Le COD « les mains » est après.
« La plupart des élèves ___ venus. »|sont|est|était|Accord avec le complément pluriel.
« C'est moi qui ___ raison. »|ai|a|est|Le verbe s'accorde avec « moi ».
Dans « la ville où je suis né », « où je suis né » est une subordonnée…|relative|complétive|de cause|Introduite par un pronom relatif.
Dans « Je pense que tu as raison », la subordonnée est…|complétive|relative|circonstancielle|Elle complète le verbe.
Dans « Il reste parce qu'il pleut », la subordonnée exprime…|la cause|le but|la concession|parce que = cause.
Dans « Il parle pour qu'on l'entende », la subordonnée exprime…|le but|la cause|le temps|pour que + subjonctif.
« Bien qu'il ___ tard, il travaille. »|soit|est|sera|Après « bien que » : subjonctif.
« Si j'avais su, je ___ venu. »|serais|serai|aurais|Conditionnel passé avec auxiliaire être.
« Si tu viens, nous ___ . »|partirons|partirions|partions|Si + présent, puis futur.
Quelle est la fonction de « à son frère » dans « Il écrit à son frère » ?|Complément d'objet indirect|Sujet|Attribut|Introduit par une préposition.
Quelle est la fonction de « heureux » dans « Il semble heureux » ?|Attribut du sujet|COD|Épithète|Après un verbe d'état.
Dans « un ciel bleu », « bleu » est…|épithète|attribut|apposition|Il est directement lié au nom.
« Quoique » ou « quoi que » : « ___ tu fasses, je t'aiderai. »|Quoi que|Quoique|Pourquoi que|Quoi que = quelle que soit la chose que.
« Ils se sont ___. » (succéder)|succédé|succédés|succédées|On succède à quelqu'un : pas de COD.
Quel mot est un synonyme de « cependant » ?|Néanmoins|Donc|Car|Tous deux marquent l'opposition.
Quel connecteur introduit une conséquence ?|C'est pourquoi|Pourtant|Car|« Car » donne la cause.
Un argument est…|une raison qui soutient une thèse|la thèse elle-même|un exemple sans lien|L'exemple illustre l'argument.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d2:fr']=L;
})();

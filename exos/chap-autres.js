/* Arts, mouvement, numérique (5P et 7P, mêmes questions) et anglais technique de soudure. À relire.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const AR=[
C('couleurs','Couleurs et formes',['En peinture, les couleurs primaires sont le cyan, le magenta et le jaune (à l\'école : bleu, rouge, jaune).','Deux primaires mélangées donnent une secondaire.'],`
Que donne le mélange du bleu et du jaune ?|Du vert|De l'orange|Du violet|Vert = bleu + jaune.
Que donne le mélange du rouge et du jaune ?|De l'orange|Du vert|Du marron clair|Orange = rouge + jaune.
Que donne le mélange du rouge et du bleu ?|Du violet|Du vert|De l'orange|Violet = rouge + bleu.
Quelle couleur est dite chaude ?|L'orange|Le bleu|Le vert d'eau|Rouge, orange et jaune sont chauds.
Quelle couleur est dite froide ?|Le bleu|Le rouge|L'orange|Le bleu évoque l'eau et la glace.
Comment éclaircir une couleur à la gouache ?|En ajoutant du blanc|En ajoutant du noir|En la laissant sécher|Le blanc éclaircit.
Qu'est-ce qu'un portrait ?|L'image d'une personne|Un paysage|Des fruits posés|Souvent le visage.
Qu'est-ce qu'un paysage en art ?|La représentation d'un lieu naturel ou d'une ville|Un visage|Une lettre ornée|Montagnes, mer, rues.
Qu'est-ce qu'une nature morte ?|Des objets ou des fruits disposés|Une forêt|Un animal qui court|Rien n'y bouge.
Qu'est-ce qu'une sculpture ?|Une œuvre en volume|Une peinture plate|Une chanson|On peut en faire le tour.
Combien de côtés a un triangle ?|3|4|5|Forme fréquente en composition.
Comment s'appelle une image faite de morceaux collés ?|Un collage|Une gravure|Un moulage|Papiers, tissus, photos.`),
C('musique','La musique',['Une musique a un rythme, des sons graves ou aigus, forts ou doux.','Les familles d\'instruments : cordes, vents, percussions.'],`
Combien y a-t-il de noms de notes (do, ré, mi…) ?|7|5|12|Do, ré, mi, fa, sol, la, si.
Quelle note vient après « sol » ?|La|Fa|Si|Do ré mi fa sol la si.
Le violon appartient aux…|cordes|vents|percussions|Ses cordes vibrent.
La flûte appartient aux…|vents|cordes|percussions|On souffle dedans.
Le tambour appartient aux…|percussions|vents|cordes|On le frappe.
Un son grave est…|bas, comme un gros tambour|haut, comme un sifflet|très long|Grave s'oppose à aigu.
« Forte » en musique signifie…|jouer fort|jouer doucement|jouer vite|Le contraire est « piano ».
Qui dirige un orchestre ?|Le chef d'orchestre|Le premier violon|Le compositeur|Il donne le tempo.
Qu'est-ce que le tempo ?|La vitesse de la musique|Le volume|Le nom de l'instrument|Lent ou rapide.
Qu'est-ce qu'un chœur ?|Un groupe de chanteurs|Un seul violoniste|Une salle|Ses membres chantent ensemble.
Comment s'appelle la personne qui invente une musique ?|Le compositeur|Le luthier|L'ingénieur|Le luthier fabrique des instruments.
Lequel est un instrument à clavier ?|Le piano|La trompette|La batterie|On appuie sur des touches.`)];
const SP=[
C('corps','Bouger et se protéger',['On s\'échauffe avant l\'effort et on boit régulièrement.','L\'activité de chaque jour fait du bien au cœur, aux os et au sommeil.'],`
Pourquoi s'échauffer avant de courir ?|Pour préparer les muscles et le cœur|Pour se fatiguer|Pour avoir froid|Cela limite les blessures.
Que faut-il boire pendant le sport ?|De l'eau|Du soda|Du café|L'eau suffit en général.
Environ combien de temps un enfant devrait-il bouger chaque jour ?|Au moins une heure|Cinq minutes|Jamais|Recommandation courante de santé.
Que porte-t-on à vélo pour protéger sa tête ?|Un casque|Une casquette|Un bonnet|Il amortit les chocs.
Que fait le cœur quand on court ?|Il bat plus vite|Il s'arrête|Il ralentit|Les muscles demandent plus d'oxygène.
Que fait-on après un effort ?|On revient au calme et on s'étire doucement|On s'arrête net au froid|On mange tout de suite très salé|Le corps récupère.
Au football, qui peut prendre le ballon avec les mains dans sa surface ?|Le gardien|L'attaquant|L'arbitre assistant|C'est son rôle.
Combien de joueurs une équipe de volley a-t-elle sur le terrain ?|6|11|3|Six en salle.
Au basket, comment avance-t-on avec le ballon ?|En dribblant|En le portant|Au pied|Marcher sans dribbler est une faute.
Que signifie le fair-play ?|Jouer honnêtement et respecter les autres|Gagner à tout prix|Contester l'arbitre|Le respect d'abord.
Avant de sauter dans l'eau, il faut…|vérifier la profondeur et être surveillé|sauter les yeux fermés|pousser un camarade|La sécurité passe avant.
Qu'est-ce que l'équilibre ?|Tenir sans tomber|Courir très vite|Lancer loin|On l'exerce sur un pied.`)];
const NU=[
C('outils','Machines et données',['Un ordinateur reçoit des données (entrée), les traite, puis montre un résultat (sortie).','Un algorithme est une suite d\'instructions précises.'],`
Qu'est-ce qu'un algorithme ?|Une suite d'instructions pour résoudre une tâche|Un câble|Une marque d'ordinateur|Comme une recette précise.
Lequel est un périphérique d'entrée ?|Le clavier|L'écran|L'imprimante|On entre des données avec lui.
Lequel est un périphérique de sortie ?|L'écran|La souris|Le micro|Il montre le résultat.
Qu'est-ce qu'un programme ?|Des instructions qu'une machine exécute|Un meuble|Un écran éteint|Écrit dans un langage.
Qu'est-ce qu'un bug ?|Une erreur dans un programme|Un virus qui rend malade|Une touche|On le corrige.
Où un fichier est-il gardé quand on éteint ?|Dans la mémoire de stockage|Dans la mémoire vive|Dans l'écran|La mémoire vive s'efface.
Internet est…|un réseau de machines reliées|un seul grand ordinateur|un logiciel de dessin|Des réseaux connectés entre eux.
Si un robot avance de 2 pas puis de 3 pas, il a avancé de…|5 pas|23 pas|1 pas|2 + 3.
Qu'est-ce qu'une boucle dans un programme ?|Une partie répétée plusieurs fois|Un dessin rond|Une panne|Elle évite de réécrire.`),
C('prudence','Se protéger en ligne',['Un mot de passe reste secret. On ne donne pas son nom, son adresse ou sa photo à un inconnu.','Quand quelque chose met mal à l\'aise, on en parle à un adulte.'],`
À qui peut-on donner son mot de passe ?|À ses parents seulement|À tous ses amis|À un inconnu poli|Il protège tes comptes.
Quel mot de passe est le plus solide ?|Une longue phrase secrète mêlant lettres et chiffres|1234|Son prénom|Long et difficile à deviner.
Un inconnu en ligne demande ton adresse. Que fais-tu ?|Je ne réponds pas et j'en parle à un adulte|Je la donne|Je demande la sienne d'abord|La prudence d'abord.
Un message annonce « Tu as gagné ! Clique ici ». Que penser ?|C'est peut-être un piège|C'est sûrement vrai|Il faut vite cliquer|On vérifie avec un adulte.
Avant de publier la photo d'un camarade, il faut…|son accord et celui de ses parents|rien du tout|la retoucher|C'est le droit à l'image.
Une information lue en ligne est-elle toujours vraie ?|Non, on la vérifie à plusieurs sources|Oui|Oui si elle a des images|N'importe qui peut publier.
Que faire si un message te fait peur ?|En parler à un adulte de confiance|Le garder secret|Répondre par des insultes|Tu n'es pas seul.
Pourquoi faire des pauses d'écran ?|Pour les yeux, le corps et le sommeil|Pour user la batterie|Pour aller plus vite|L'équilibre compte.`)];
const TECH=[
C('atelier','L\'atelier et la sécurité',['En anglais d\'atelier, on lit des consignes courtes : Wear gloves. Switch off the power.','Le vocabulaire de base : welding (soudage), torch (torche), workpiece (pièce).'],`
Que veut dire « welding » ?|le soudage|le perçage|la peinture|to weld = souder.
Que veut dire « welder » ?|un soudeur (ou un poste à souder)|un tourneur|un marteau|Le contexte précise.
Que veut dire « welding helmet » ?|un masque de soudage|un casque audio|une visière de vélo|Il protège les yeux et le visage.
Que veut dire « gloves » ?|des gants|des lunettes|des bottes|Gants de cuir en soudage.
Que veut dire « safety glasses » ?|des lunettes de protection|des verres à boire|une vitre blindée|safety = sécurité.
Que veut dire « fumes » ?|les fumées|les flammes|les étincelles|Il faut aspirer les fumées.
Que veut dire « sparks » ?|des étincelles|des copeaux|des taches|Risque d'incendie.
Que veut dire « flammable » ?|inflammable|ininflammable|brûlé|Attention : flammable = qui s'enflamme.
Que veut dire « Switch off the power » ?|Coupe le courant|Allume le poste|Augmente la puissance|off = éteint.
Que veut dire « Wear a face shield » ?|Porte un écran facial|Essuie ton visage|Range le bouclier|to wear = porter.
Que veut dire « ventilation » en atelier ?|l'aération|la température|le bruit|Elle évacue les fumées.
Que veut dire « electric shock » ?|une électrisation, un choc électrique|un court trajet|un choc mécanique|Danger en soudage à l'arc.
Que veut dire « burn » ?|une brûlure|une coupure|une bosse|to burn = brûler.
Que veut dire « fire extinguisher » ?|un extincteur|une allumette|un détecteur|extinguish = éteindre.
Que veut dire « hot surface » ?|surface chaude|surface lisse|surface mouillée|La pièce reste chaude.`),
C('procedes','Procédés et matériel',['MMA : arc welding with coated electrodes. MIG/MAG : wire and gas. TIG : tungsten electrode.','shielding gas = gaz de protection ; filler = métal d\'apport.'],`
Que veut dire « arc welding » ?|le soudage à l'arc|le soudage à froid|le collage|L'arc électrique fond le métal.
Que veut dire « coated electrode » ?|électrode enrobée|électrode cassée|fil nu|coated = revêtu.
Que veut dire « wire feeder » ?|le dévidoir de fil|le câble de masse|la torche|Il pousse le fil en MIG/MAG.
Que veut dire « shielding gas » ?|le gaz de protection|le gaz de chauffage|l'air comprimé|Il protège le bain de l'air.
Que veut dire « weld pool » ?|le bain de fusion|la piscine|le cordon froid|Métal liquide sous l'arc.
Que veut dire « weld bead » ?|le cordon de soudure|la buse|l'électrode|bead = perle, cordon.
Que veut dire « filler metal » ?|le métal d'apport|la limaille|la pièce principale|Il remplit le joint.
Que veut dire « nozzle » ?|la buse|la poignée|le manomètre|Au bout de la torche.
Que veut dire « ground clamp » (ou earth clamp) ?|la pince de masse|la pince à épiler|le serre-câble d'ancrage|Elle ferme le circuit.
Que veut dire « current » ?|le courant|la tension|la résistance|La tension : voltage.
Que veut dire « voltage » ?|la tension|l'intensité|la puissance|En volts.
Que veut dire « polarity » ?|la polarité|la porosité|la pénétration|Sens du branchement.
Que veut dire « torch » en soudage ?|la torche|la lampe de poche|la flamme pilote|Elle guide l'arc ou le gaz.
Que veut dire « cylinder » en atelier de soudage ?|une bouteille de gaz|un tube à essai|un rouleau|À attacher debout.
Que veut dire « pressure regulator » ?|un détendeur|un thermostat|un interrupteur|Il réduit la pression.`),
C('pieces','Métaux, joints et défauts',['steel = acier ; stainless steel = inox ; aluminium = aluminum (US).','butt joint = joint bout à bout ; fillet weld = soudure d\'angle. Les défauts : porosity, crack, undercut.'],`
Que veut dire « steel » ?|l'acier|le fer-blanc|l'étain|L'étain : tin.
Que veut dire « stainless steel » ?|l'acier inoxydable|l'acier rouillé|l'acier galvanisé|stain = tache.
Que veut dire « copper » ?|le cuivre|le laiton|le plomb|Le laiton : brass.
Que veut dire « sheet metal » ?|la tôle|une barre pleine|un tube|sheet = feuille.
Que veut dire « pipe » ?|un tuyau, un tube|une plaque|une cornière|Soudage de tubes.
Que veut dire « butt joint » ?|un joint bout à bout|un joint à recouvrement|un joint d'étanchéité|Les bords se touchent.
Que veut dire « fillet weld » ?|une soudure d'angle|une soudure par points|un filetage|Entre deux pièces en angle.
Que veut dire « tack weld » ?|un point de pointage|un cordon final|une découpe|Il maintient avant de souder.
Que veut dire « crack » ?|une fissure|une bosse|une bavure|Défaut grave.
Que veut dire « porosity » ?|la porosité (petites bulles)|la rouille|la déformation|Souvent une mauvaise protection gazeuse.
Que veut dire « undercut » ?|un caniveau|un manque de métal d'apport au centre|une surépaisseur|Sillon au bord du cordon.
Que veut dire « grinder » ?|une meuleuse|une perceuse|une scie|to grind = meuler.
Que veut dire « drill » ?|une perceuse (ou percer)|une lime|un étau|Un étau : vice (US : vise).
Que veut dire « drawing » sur un chantier ?|un plan, un dessin technique|un tirage au sort|une peinture|On y lit les cotes.
Que veut dire « thickness » ?|l'épaisseur|la largeur|la longueur|thick = épais.`)];
const G=typeof window!=='undefined'?window:globalThis,T=G.CHAPITRES=G.CHAPITRES||{};
for(const n of ['d5','d7']){T[n+':ar']=AR;T[n+':sp']=SP;T[n+':nu']=NU}
T['st:at']=TECH;
/* parties ajoutées aux séries existantes, et la série d'anglais technique */
if(G.BANQUES){const S=G.BANQUES.SETS;
  for(const n of ['d5','d7'])S[n].parties.push(['ar','Arts',null],['sp','Corps et mouvement',null],['nu','Numérique',null]);
  S.st=Object.assign({},S.d2,{app:'anglaistech',titre:'Anglais technique',sous:'Les mots de l\'atelier de soudure.',parMatiere:false,defaut:'at',parties:[['at','Anglais d\'atelier',null]],types:Object.assign({},S.d2.types,{at:Object.assign({},S.d2.types.an,{nom:'Anglais technique'})})})}
})();

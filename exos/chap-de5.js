/* Allemand 5P : cinq chapitres, avec beaucoup de phrases. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('bonjour','Dire bonjour et se présenter',['Ich heisse… = je m\'appelle. Ich bin… = je suis. Ich wohne in… = j\'habite à…','Questions : Wie heisst du? (comment t\'appelles-tu ?) Wie alt bist du? (quel âge as-tu ?) Wo wohnst du? (où habites-tu ?)'],`
Le matin, on dit…|Guten Morgen|Gute Nacht|Auf Wiedersehen|Morgen = le matin.
Avant d'aller dormir, on dit…|Gute Nacht|Guten Morgen|Guten Tag|Nacht = la nuit.
Pour dire au revoir : …|Auf Wiedersehen|Guten Tag|Bitte|Tschüss entre amis.
« Merci » se dit…|danke|bitte|hallo|Bitte = s'il te plaît, ou de rien.
« S'il te plaît » se dit…|bitte|danke|nein|Ein Wasser, bitte.
« Oui » se dit…|ja|nein|und|Nein = non.
Que veut dire « Wie heisst du? » ?|Comment t'appelles-tu ?|Comment vas-tu ?|Quel âge as-tu ?|heissen = s'appeler.
Que veut dire « Wie alt bist du? » ?|Quel âge as-tu ?|Où habites-tu ?|Comment t'appelles-tu ?|alt = âgé.
Que veut dire « Wo wohnst du? » ?|Où habites-tu ?|Qui es-tu ?|Où vas-tu ?|wo = où.
Que veut dire « Wie geht's? » ?|Comment ça va ?|Où est-ce ?|Quelle heure est-il ?|Réponse : Gut, danke!
Complète : « Ich ___ Lea. » (je m'appelle)|heisse|heisst|heissen|Avec ich, le verbe finit par -e.
Complète : « Wie ___ du? » (comment t'appelles-tu)|heisst|heisse|heissen|Avec du : heisst.
Complète : « Ich ___ acht Jahre alt. »|bin|bist|ist|ich bin.
Complète : « Du ___ nett. » (tu es gentil)|bist|bin|sind|du bist.
Complète : « Ich ___ in Lausanne. » (j'habite)|wohne|wohnst|wohnen|ich wohne.
Comment dit-on « je vais bien » ?|Mir geht es gut.|Ich heisse gut.|Ich wohne gut.|gut = bien.
« Und du? » veut dire…|Et toi ?|Où es-tu ?|Qui est-ce ?|und = et.
Que veut dire « Ich komme aus der Schweiz. » ?|Je viens de Suisse.|Je vais en Suisse.|J'aime la Suisse.|kommen aus = venir de.
Que veut dire « Das ist mein Freund. » ?|C'est mon ami.|C'est mon frère.|J'ai un ami.|der Freund = l'ami.
Que veut dire « Bis bald! » ?|À bientôt !|Bon appétit !|Joyeux anniversaire !|bald = bientôt.`),
C('famille','La famille',['die Mutter (la mère), der Vater (le père), der Bruder (le frère), die Schwester (la sœur).','der devient mein ; die devient meine : mein Vater, meine Mutter.'],`
« La mère » se dit…|die Mutter|der Vater|die Schwester|Mutter est féminin : die.
« Le père » se dit…|der Vater|die Mutter|der Bruder|Vater est masculin : der.
« Le frère » se dit…|der Bruder|die Schwester|der Vater|Pense à « brother ».
« La sœur » se dit…|die Schwester|der Bruder|die Mutter|Pense à « sister ».
« La grand-mère » se dit…|die Grossmutter|die Mutter|die Tante|gross = grand.
« Le grand-père » se dit…|der Grossvater|der Vater|der Onkel|Grossvater = grand-père.
« La tante » se dit…|die Tante|der Onkel|die Cousine|Presque comme en français.
« L'oncle » se dit…|der Onkel|die Tante|der Opa|Opa = papi.
« Les parents » se dit…|die Eltern|die Kinder|die Geschwister|die Kinder = les enfants.
« Le bébé » se dit…|das Baby|der Junge|das Mädchen|das : neutre.
« La fille » (enfant) se dit…|das Mädchen|der Junge|die Frau|die Frau = la femme.
« Le garçon » se dit…|der Junge|das Mädchen|der Mann|der Mann = l'homme.
Complète : « Das ist ___ Mutter. » (ma)|meine|mein|meinen|die Mutter : meine.
Complète : « Das ist ___ Vater. » (mon)|mein|meine|meinen|der Vater : mein.
Complète : « Ich ___ einen Bruder. » (j'ai)|habe|hast|hat|ich habe.
Complète : « Er ___ zwei Schwestern. » (il a)|hat|habe|hast|er hat.
Complète : « Hast du ___ Schwester? » (une)|eine|ein|einen|die Schwester : eine.
Que veut dire « Mein Bruder ist klein. » ?|Mon frère est petit.|Mon frère est grand.|Ma sœur est petite.|klein = petit.
Que veut dire « Meine Schwester ist zehn Jahre alt. » ?|Ma sœur a dix ans.|Ma sœur a deux ans.|Mon frère a dix ans.|zehn = dix.
Comment dit-on « Voici ma famille. » ?|Das ist meine Familie.|Das ist mein Familie.|Ich bin eine Familie.|die Familie : meine.`),
C('ecole','L\'école et les objets',['das Buch (le livre), das Heft (le cahier), der Bleistift (le crayon), die Schultasche (le cartable).','der → ein, das → ein, die → eine : ein Stift, ein Buch, eine Schere.'],`
« Le livre » se dit…|das Buch|das Heft|der Tisch|das Buch.
« Le cahier » se dit…|das Heft|das Buch|das Haus|Heft = cahier.
« Le crayon à papier » se dit…|der Bleistift|der Kugelschreiber|der Pinsel|Stift = crayon.
« La gomme » se dit…|der Radiergummi|die Schere|der Leim|radieren = gommer.
« Les ciseaux » (un instrument) se dit…|die Schere|das Lineal|der Füller|die Schere est au singulier.
« La règle » (pour tracer) se dit…|das Lineal|der Zirkel|der Pinsel|Lineal sert à tirer des traits.
« Le cartable » se dit…|die Schultasche|das Etui|der Stuhl|Schule + Tasche.
« La trousse » se dit…|das Etui|die Tasche|das Bett|das Etui.
« La table » se dit…|der Tisch|der Stuhl|die Tür|Stuhl = chaise.
« La chaise » se dit…|der Stuhl|der Tisch|das Fenster|der Stuhl.
« La fenêtre » se dit…|das Fenster|die Tür|die Tafel|Tür = porte.
« Le tableau » (de classe) se dit…|die Tafel|das Bild|der Schrank|die Tafel.
Complète : « Das ist ___ Buch. »|ein|eine|einen|das Buch : ein.
Complète : « Das ist ___ Schere. »|eine|ein|einen|die Schere : eine.
Que veut dire « Öffne das Buch. » ?|Ouvre le livre.|Ferme le livre.|Donne le livre.|öffnen = ouvrir.
Que veut dire « Hör gut zu! » ?|Écoute bien !|Regarde bien !|Parle plus fort !|zuhören = écouter.
Que veut dire « Schreib deinen Namen. » ?|Écris ton nom.|Lis ton nom.|Dis ton âge.|schreiben = écrire.
Que veut dire « Ich verstehe nicht. » ?|Je ne comprends pas.|Je n'entends pas.|Je ne sais pas écrire.|verstehen = comprendre.
Comment demander « Puis-je aller aux toilettes ? » ?|Darf ich auf die Toilette gehen?|Ich bin die Toilette.|Wo ist mein Heft?|Darf ich…? = puis-je… ?
Comment dit-on « J'ai un crayon. » ?|Ich habe einen Bleistift.|Ich habe eine Bleistift.|Ich bin ein Bleistift.|der Bleistift : einen après « habe ».`),
C('couleurs','Couleurs, nombres et animaux',['rot, blau, grün, gelb, schwarz, weiss. eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn.','Der Hund ist braun. = Le chien est brun. Die Katze ist klein. = Le chat est petit.'],`
« Rouge » se dit…|rot|blau|grün|rot.
« Bleu » se dit…|blau|braun|gelb|braun = brun.
« Vert » se dit…|grün|grau|weiss|grau = gris.
« Jaune » se dit…|gelb|gold|rot|gelb.
« Noir » se dit…|schwarz|weiss|braun|weiss = blanc.
« Blanc » se dit…|weiss|schwarz|rosa|weiss.
Combien vaut « sieben » ?|7|6|9|sechs = 6, sieben = 7.
Combien vaut « elf » ?|11|12|5|elf = 11, zwölf = 12.
« Vingt » se dit…|zwanzig|zwölf|zehn|zwanzig = 20.
Combien font « drei und zwei » ?|fünf|sechs|vier|3 + 2 = 5.
Combien font « zehn minus vier » ?|sechs|sieben|fünf|10 − 4 = 6.
« Le chien » se dit…|der Hund|die Katze|das Pferd|der Hund.
« Le chat » se dit…|die Katze|der Hase|die Maus|die Katze.
« Le cheval » se dit…|das Pferd|die Kuh|das Schwein|Kuh = vache.
« La vache » se dit…|die Kuh|das Schaf|die Ziege|die Kuh.
« La souris » se dit…|die Maus|die Ente|der Frosch|die Maus.
Que veut dire « Der Hund ist gross. » ?|Le chien est grand.|Le chien est petit.|Le chat est grand.|gross = grand.
Que veut dire « Ich mag Katzen. » ?|J'aime les chats.|J'ai un chat.|Je vois des chats.|mögen = bien aimer.
Complète : « Die Banane ist ___. » (jaune)|gelb|blau|schwarz|Une banane mûre est jaune.
Comment demander « De quelle couleur est la pomme ? » ?|Welche Farbe hat der Apfel?|Wie alt ist der Apfel?|Wo ist der Apfel?|die Farbe = la couleur.`),
C('manger','Manger, la maison et les journées',['Ich esse… (je mange), ich trinke… (je bois), ich spiele… (je joue).','Le verbe vient en deuxième place : Ich esse einen Apfel. Am Montag spiele ich Fussball.'],`
« La pomme » se dit…|der Apfel|die Birne|die Banane|Birne = poire.
« Le pain » se dit…|das Brot|die Butter|der Käse|Käse = fromage.
« L'eau » se dit…|das Wasser|die Milch|der Saft|Milch = lait.
« Le lait » se dit…|die Milch|das Wasser|das Ei|die Milch.
Que veut dire « Ich habe Hunger. » ?|J'ai faim.|J'ai soif.|J'ai sommeil.|Durst = soif.
Que veut dire « Ich habe Durst. » ?|J'ai soif.|J'ai faim.|J'ai froid.|der Durst.
Complète : « Ich ___ ein Brot. » (je mange)|esse|trinke|spiele|essen = manger.
Complète : « Ich ___ Milch. » (je bois)|trinke|esse|lese|trinken = boire.
Complète : « Wir ___ Fussball. » (nous jouons)|spielen|spielt|spiele|wir spielen.
Complète : « Sie ___ ein Buch. » (elle lit)|liest|lese|lesen|lesen change de voyelle : er/sie liest.
« La maison » se dit…|das Haus|die Schule|das Zimmer|Zimmer = chambre, pièce.
« La cuisine » se dit…|die Küche|das Bad|der Garten|Garten = jardin.
Que veut dire « Ich gehe ins Bett. » ?|Je vais au lit.|Je vais au jardin.|Je sors du lit.|das Bett = le lit.
Que veut dire « Am Montag spiele ich Fussball. » ?|Lundi, je joue au football.|Dimanche, je joue au football.|Lundi, je regarde le football.|Montag = lundi.
« Dimanche » se dit…|Sonntag|Samstag|Montag|Samstag = samedi.
Quel jour vient après « Dienstag » ?|Mittwoch|Donnerstag|Freitag|Mardi puis mercredi.
Dans quel ordre ? « Je mange une pomme. »|Ich esse einen Apfel.|Ich einen Apfel esse.|Esse ich einen Apfel.|Le verbe est en deuxième place.
Dans quel ordre ? « Aujourd'hui je joue. »|Heute spiele ich.|Heute ich spiele.|Ich heute spiele.|Le verbe reste en deuxième place.
Comment dit-on « Bon appétit ! » ?|Guten Appetit!|Gute Reise!|Viel Glück!|Avant de manger.
Que veut dire « Es schmeckt gut. » ?|C'est bon (au goût).|Ça sent mauvais.|Il fait beau.|schmecken = avoir du goût.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d5:de']=L;
})();

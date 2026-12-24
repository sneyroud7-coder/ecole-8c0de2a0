/* Seconde, anglais : cinq chapitres de langue. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('passe','Les temps du passé',['Prétérit : action finie, datée (yesterday, in 2010, ago). Present perfect : lien avec le présent (since, for, yet, ever).','Prétérit en be + ing : action en cours interrompue ; past perfect : action antérieure à une autre action passée.'],`
I ___ him yesterday.|saw|have seen|see|Yesterday : action datée, prétérit.
She ___ in Paris since 2020.|has lived|lives|lived|Since + point de départ : present perfect.
We ___ here for two hours.|have been|are|were being|Ça dure encore : present perfect.
___ you ever been to London?|Have|Did|Are|Ever : expérience jusqu'à maintenant.
He ___ his homework two hours ago.|finished|has finished|finishes|Ago : prétérit.
I haven't seen the film ___.|yet|ago|still|Yet en fin de phrase négative.
They have ___ arrived.|just|ago|yet|Just : à l'instant.
While I ___, the phone rang.|was reading|am reading|have read|Action en cours : be au passé + ing.
When we arrived, the film ___ already started.|had|has|have|Antérieur à l'arrivée : past perfect.
She ___ born in 2009.|was|is|has been|Naissance : prétérit.
___ did you go? — To the sea.|Where|Who|Whose|Question sur le lieu.
I ___ not like spinach when I was a child.|did|was|have|Négation au prétérit : did not.
Quel est le prétérit de « to teach » ?|taught|teached|thought|teach, taught, taught.
Quel est le prétérit de « to buy » ?|bought|buyed|brought|brought vient de bring.
Quel est le participe passé de « to write » ?|written|wrote|writed|write, wrote, written.
Quel est le participe passé de « to take » ?|taken|took|taked|take, took, taken.
He used ___ smoke, but he stopped.|to|for|of|Used to : habitude passée révolue.
How long ___ you known her?|have|are|do|How long + present perfect.
I ___ my keys: I can't find them now.|have lost|loses|am losing|Résultat présent : present perfect.
Last summer we ___ to Spain.|went|have gone|go|Last summer : prétérit.`),
C('futur','Le futur et les hypothèses',['will : décision spontanée ou prévision ; be going to : intention ou signe visible ; présent en be + ing : rendez-vous fixé.','Après if et when à sens futur, on emploie le présent : If it rains, I will stay.'],`
Look at those clouds! It ___ rain.|is going to|shall to|will to|Signe visible : be going to.
The phone is ringing. I ___ answer it.|will|am going|would to|Décision prise sur le moment : will.
We ___ the dentist at 5 tomorrow (rendez-vous fixé).|are seeing|saw|have seen|Arrangement : présent en be + ing.
If it rains, I ___ at home.|will stay|stay will|would stayed|If + présent, will + verbe.
If I ___ rich, I would travel.|were|am|will be|Hypothèse : if + prétérit, would.
If you had called, I ___ have come.|would|will|did|Regret sur le passé : would have + participe.
When she ___, we will eat.|arrives|will arrive|arrived|Après when à sens futur : présent.
I will call you as soon as I ___ home.|get|will get|got|As soon as + présent.
She ___ be 16 next month.|will|is going|would be to|Fait futur certain : will.
I think it ___ be sunny.|will|is|does|Opinion sur l'avenir : will.
If I were you, I ___ apologise.|would|will|am|Conseil : If I were you, I would.
Unless you hurry, you ___ miss the bus.|will|would have|are|Unless = if not.
___ you help me, please?|Will|Are|Do going to|Demande : Will you…?
This time tomorrow I ___ be flying to Rome.|will|am|have|Futur en cours : will be + ing.
By 2030, they ___ have finished the bridge.|will|are|did|Futur antérieur : will have + participe.
I promise I ___ forget.|won't|haven't|am not|Promesse : won't.
He wishes he ___ speak Japanese.|could|can|will|Souhait irréel : wish + prétérit.
It's time we ___ home.|went|will go|are going to|It's time + prétérit.
If water reaches 100 degrees, it ___.|boils|would boil|boiled|Vérité générale : présent, présent.
She said she ___ come later.|would|is|shall|Discours rapporté au passé.`),
C('modaux','Les auxiliaires de modalité',['can (capacité), may/might (possibilité, permission), must (obligation, forte déduction), should (conseil).','Après un modal : verbe sans to. mustn\'t = interdit ; don\'t have to = pas obligé.'],`
You ___ smoke here: it's forbidden.|mustn't|don't have to|needn't|Interdiction : mustn't.
It's Sunday: you ___ get up early. (tu n'es pas obligé)|don't have to|mustn't|can't|Pas obligé : don't have to.
You look ill. You ___ see a doctor.|should|might to|can to|Conseil : should.
He's not answering. He ___ be asleep, I'm not sure.|might|must to|should to|Possibilité incertaine : might.
She has worked all day, she ___ be tired.|must|can to|would to|Déduction quasi certaine : must.
That ___ be true! It's impossible.|can't|mustn't|shouldn't to|Déduction négative : can't.
___ I use your pen? (demande de permission)|May|Must|Should to|Demande polie de permission.
When I was five, I ___ swim.|could|can|may|Capacité passée : could.
I will ___ to help you.|be able|can|could|Après will : be able to.
Yesterday I ___ go to the dentist.|had to|must|should to|Obligation au passé : had to.
You ___ have told me! (reproche)|should|must to|can|should have + participe.
He ___ have missed the train; he's late. (supposition)|may|should to|can to|may have + participe.
She ___ speak three languages. (capacité)|can|cans|is can|Pas de s aux modaux.
We ___ better leave now.|had|have|would|had better + verbe.
I ___ like a cup of tea.|would|will to|should be|would like : souhait poli.
___ you like some more?|Would|Do|Are|Offre : Would you like…?
Students ___ to wear a uniform in that school.|have|must|should|have to : règle extérieure.
You ___ worry, everything is fine.|needn't|mustn't to|can't to|needn't : inutile de.
It ___ rain later, take an umbrella.|might|must to|can to|Éventualité.
Which is correct?|He can drive.|He can to drive.|He cans drive.|Modal + verbe nu.`),
C('structures','Passif, comparatifs et relatives',['Passif : be + participe passé. Comparatif : -er than / more… than ; superlatif : the -est / the most.','Relatives : who (personne), which (chose), whose (possession), where (lieu).'],`
This book ___ written in 1960.|was|has|did|Passif au passé : was + participe.
English ___ spoken all over the world.|is|has|does|Passif au présent.
The house will ___ built next year.|be|been|being|will be + participe.
The window has ___ broken.|been|be|being|has been + participe.
The bridge is ___ repaired at the moment.|being|been|be|Passif en cours : is being.
Quel est le passif de « They make cars here » ?|Cars are made here.|Cars make here.|Cars are making here.|L'objet devient sujet.
A train is ___ than a car.|faster|more fast|fastest|Adjectif court : -er than.
This film is ___ than the book.|more interesting|interestinger|most interesting|Adjectif long : more… than.
She is the ___ student in the class.|best|better|goodest|good, better, the best.
Today is ___ than yesterday. (bad)|worse|badder|worst|bad, worse, the worst.
He is not as tall ___ his brother.|as|than|that|not as… as.
The ___ you work, the better you get.|more|most|much|Plus… plus : the more… the better.
The man ___ lives next door is a chef.|who|which|whose|Personne sujet : who.
The book ___ I read was great.|which|who|whose|Chose : which.
The girl ___ bike was stolen is my friend.|whose|who|which|Possession : whose.
The town ___ I was born is small.|where|which|who|Lieu : where.
I have ___ friends here. (quelques)|a few|a little|much|Dénombrable : a few.
There isn't ___ milk left.|much|many|a few|Indénombrable : much.
How ___ people came?|many|much|long|People est un pluriel.
I enjoy ___ music.|listening to|to listen|listen to|enjoy + verbe en -ing.`),
C('lexique','Vocabulaire et faux amis',['Un faux ami ressemble à un mot français mais n\'a pas le même sens.','actually = en fait ; eventually = finalement ; sensible = raisonnable ; to attend = assister à.'],`
Que veut dire « actually » ?|en fait|actuellement|activement|Actuellement : currently.
Que veut dire « eventually » ?|finalement|éventuellement|exactement|Éventuellement : possibly.
Que veut dire « sensible » ?|raisonnable|sensible|sensationnel|Sensible : sensitive.
Que veut dire « to attend » ?|assister à|attendre|atteindre|Attendre : to wait.
Que veut dire « a library » ?|une bibliothèque|une librairie|un livre|Librairie : bookshop.
Que veut dire « a lecture » ?|un cours magistral|une lecture|un lecteur|Lecture : reading.
Que veut dire « to achieve » ?|réussir, accomplir|achever un animal|acheter|To buy : acheter.
Que veut dire « environment » ?|l'environnement, le milieu|un envoi|une enveloppe|L'enveloppe : envelope.
Que veut dire « global warming » ?|le réchauffement climatique|une alerte mondiale|un chauffage central|warm = chaud.
Que veut dire « a citizen » ?|un citoyen|une ville|un citron|city : ville.
Que veut dire « to improve » ?|améliorer|improviser|prouver|to prove : prouver.
Que veut dire « to support » ?|soutenir|supporter une douleur|transporter|Supporter : to bear.
Comment dit-on « cependant » ?|however|whatever|moreover|moreover = de plus.
Comment dit-on « bien que » ?|although|because|unless|unless = à moins que.
Comment dit-on « donc, par conséquent » ?|therefore|whereas|despite|whereas = alors que.
Que veut dire « despite » ?|malgré|à cause de|avant|À cause de : because of.
Que veut dire « a journey » ?|un voyage, un trajet|une journée|un journal|Journée : day.
Que veut dire « to borrow » ?|emprunter|prêter|barrer|Prêter : to lend.
Que veut dire « straightforward » ?|simple, direct|tout droit dehors|en avance|straight = droit ; straightforward = sans détour.
Que veut dire « to look after » ?|s'occuper de|chercher|ressembler à|Chercher : look for.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d2:an']=L;
})();

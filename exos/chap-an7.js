/* Anglais 7P : cinq chapitres, une mini-leçon chacun. À relire par un enseignant.
   Questions : « question|bonne réponse|faux|faux|explication ». */
(()=>{
const C=(id,nom,lecon,t)=>({id,nom,lecon,q:t.trim().split('\n').map(l=>l.split('|'))});
const L=[
C('present','To be et have got',['I am, you are, he/she/it is, we are, they are.','I have got, you have got, he/she/it has got. Négation : isn\'t, aren\'t, haven\'t got, hasn\'t got.'],`
I ___ eleven years old.|am|is|are|Avec I : am.
She ___ my sister.|is|are|am|Avec she : is.
They ___ in the garden.|are|is|am|Avec they : are.
We ___ friends.|are|is|am|Avec we : are.
The dog ___ black.|is|are|am|Un seul chien : is.
My parents ___ at work.|are|is|am|Deux personnes : are.
___ you tired?|Are|Is|Am|Question avec you : Are you…?
___ he your brother?|Is|Are|Am|Question avec he : Is he…?
It ___ not cold today.|is|are|am|Avec it : is.
I ___ got a new bike.|have|has|am|Avec I : have got.
He ___ got two cats.|has|have|is|Avec he : has got.
They ___ got a big house.|have|has|are|Avec they : have got.
___ you got a pen?|Have|Has|Are|Question : Have you got…?
___ she got a brother?|Has|Have|Is|Question : Has she got…?
We ___ got any homework today. (négation)|haven't|hasn't|aren't|Avec we : haven't got.
Tom ___ got a dog. (négation)|hasn't|haven't|isn't|Avec Tom (he) : hasn't got.
She ___ at home. (négation)|isn't|aren't|haven't|Avec she : isn't.
The books ___ on the table.|are|is|am|Plusieurs livres : are.
How old ___ you?|are|is|am|How old are you ?
What ___ your name?|is|are|am|What is your name ?`),
C('action','Présent simple et présent continu',['Présent simple pour les habitudes : I play, he plays (s à la 3e personne).','Présent continu pour ce qui se passe maintenant : am/is/are + verbe-ing.'],`
He ___ football every Saturday.|plays|play|playing|Habitude, he : plays.
I ___ milk every morning.|drink|drinks|drinking|Avec I : pas de s.
She ___ to school by bus.|goes|go|going|go → goes.
My father ___ TV in the evening.|watches|watch|watchs|Après ch on ajoute -es.
They ___ in London.|live|lives|living|Avec they : live.
___ you like music?|Do|Does|Are|Question au présent simple : Do you…?
___ she speak French?|Does|Do|Is|Avec she : Does.
I ___ like spinach. (je n'aime pas)|don't|doesn't|am not|Avec I : don't.
He ___ like fish. (il n'aime pas)|doesn't|don't|isn't|Avec he : doesn't.
Look! The baby ___.|is sleeping|sleeps|sleep|Maintenant : présent continu.
We ___ dinner now.|are having|has|having|Now : présent continu.
Listen! Someone ___.|is singing|sing|are singing|Someone est singulier.
What ___ you doing?|are|do|is|What are you doing ?
I am ___ a letter.|writing|write|writeing|write → writing (le e tombe).
The children are ___ in the pool.|swimming|swiming|swim|swim → swimming (m doublé).
She is ___ in the park.|running|runing|runs|run → running.
He usually ___ at seven o'clock.|gets up|is getting up|get up|Usually : habitude.
At the moment it ___.|is raining|rains|rain|At the moment : continu.
On Sundays we ___ our grandparents.|visit|are visiting|visits|On Sundays : habitude.
___ they playing now?|Are|Do|Is|Question au continu : Are they…?`),
C('phrases','There is, can et les prépositions',['There is + singulier, there are + pluriel.','can + verbe sans « to » : I can swim. Lieu : in, on, under, next to, behind, between.'],`
There ___ a cat on the chair.|is|are|am|Un seul chat : is.
There ___ three apples in the bag.|are|is|has|Plusieurs : are.
___ there a park near here?|Is|Are|Has|Singulier : Is there…?
___ there any shops?|Are|Is|Have|Pluriel : Are there…?
I can ___ very fast.|run|to run|running|Après can : verbe nu.
She ___ swim, but she can't dive.|can|cans|is|Can ne prend pas de s.
___ I open the window, please?|Can|Am|Have|Demander la permission.
Birds ___ fly, but penguins can't.|can|are|have|Capacité.
The book is ___ the table. (sur)|on|in|under|on = sur.
The ball is ___ the box. (dans)|in|on|at|in = dans.
The cat is ___ the bed. (sous)|under|over|on|under = sous.
The bank is ___ to the school. (à côté)|next|near of|beside of|next to = à côté de.
The car is ___ the house. (derrière)|behind|between|front|behind = derrière.
I sit ___ Tom and Ana. (entre)|between|behind|next|between = entre deux.
The bus stop is ___ front of the cinema.|in|on|at|in front of = devant.
We have lunch ___ twelve o'clock.|at|on|in|Heure précise : at.
I play tennis ___ Monday.|on|at|in|Jour : on.
My birthday is ___ May.|in|on|at|Mois : in.
We go skiing ___ winter.|in|on|at|Saison : in.
I go to school ___ foot.|on|at|with|on foot = à pied.`),
C('mots','Le vocabulaire de tous les jours',['Apprends un mot avec une petite phrase : « My bedroom is small. »','Attention aux faux amis : library = bibliothèque ; bookshop = librairie.'],`
Que veut dire « kitchen » ?|la cuisine|le poussin|le salon|kitchen = cuisine.
Que veut dire « bedroom » ?|la chambre|le lit|la salle de bains|bed + room.
Que veut dire « library » ?|la bibliothèque|la librairie|le laboratoire|La librairie se dit bookshop.
Comment dit-on « la gare » ?|the station|the garage|the airport|train station.
Comment dit-on « le petit-déjeuner » ?|breakfast|lunch|dinner|break + fast : rompre le jeûne.
Que veut dire « hungry » ?|qui a faim|en colère|pressé|en colère = angry.
Que veut dire « thirsty » ?|qui a soif|qui a sommeil|sale|sale = dirty.
Que veut dire « tired » ?|fatigué|timide|triste|timide = shy.
Que veut dire « cheap » ?|bon marché|cher|petit|cher = expensive.
Quel est le contraire de « big » ?|small|tall|long|big = grand ; small = petit.
Quel est le contraire de « hot » ?|cold|warm|dry|hot = très chaud.
Quel est le contraire de « early » ?|late|soon|fast|early = tôt ; late = tard.
Comment dit-on « mercredi » ?|Wednesday|Tuesday|Thursday|Les jours prennent une majuscule.
Comment dit-on « jeudi » ?|Thursday|Tuesday|Saturday|Thursday.
Comment dit-on « février » ?|February|January|Friday|Friday = vendredi.
Que veut dire « weather » ?|le temps qu'il fait|le temps qui passe|l'eau|Le temps qui passe = time.
Que veut dire « shoes » ?|des chaussures|des chaussettes|une chemise|chaussettes = socks.
Comment dit-on « la tête » ?|the head|the hand|the hair|hand = main, hair = cheveux.
Que veut dire « to buy » ?|acheter|vendre|construire|vendre = to sell.
Que veut dire « to borrow » ?|emprunter|prêter|enterrer|prêter = to lend.`),
C('questions','Poser des questions, pluriels et possessifs',['Who = qui, what = quoi, where = où, when = quand, why = pourquoi, how = comment.','my, your, his, her, our, their. Pluriel : +s, mais child → children, man → men, foot → feet.'],`
___ is your teacher? — Mr Brown.|Who|What|Where|Une personne : who.
___ do you live? — In Lyon.|Where|When|Who|Un lieu : where.
___ is your birthday? — In June.|When|Where|Who|Un moment : when.
___ are you sad? — Because I lost my key.|Why|How|What|Because répond à why.
___ are you? — Fine, thanks.|How|Who|What|How are you ?
___ colour is your bag? — Red.|What|Who|Where|What colour… ?
___ many brothers have you got?|How|What|Who|How many + pluriel.
___ much is this T-shirt?|How|What|Why|How much = combien ça coûte.
Anna has got a dog. ___ dog is brown.|Her|His|Their|Anna (she) : her.
Ben has got a bike. ___ bike is new.|His|Her|Its|Ben (he) : his.
We love ___ school. (notre)|our|their|her|We : our.
The girls are with ___ mother. (leur)|their|her|our|Plusieurs : their.
Quel est le pluriel de « child » ?|children|childs|childes|Pluriel irrégulier.
Quel est le pluriel de « man » ?|men|mans|manes|Pluriel irrégulier.
Quel est le pluriel de « foot » ?|feet|foots|feets|Pluriel irrégulier.
Quel est le pluriel de « tooth » ?|teeth|tooths|teeths|Comme foot → feet.
Quel est le pluriel de « mouse » (souris) ?|mice|mouses|mices|Pluriel irrégulier.
Quel est le pluriel de « box » ?|boxes|boxs|boxies|Après x : -es.
Quel est le pluriel de « baby » ?|babies|babys|babyes|y après consonne → ies.
This is ___ orange.|an|a|the two|Devant une voyelle : an.`)];
const G=typeof window!=='undefined'?window:globalThis;
(G.CHAPITRES=G.CHAPITRES||{})['d7:an']=L;
})();

/* Phrases et dialogues (Unit 3 : sentiments, jours, personnes, école, art).
   À relire (pas encore validé par un enseignant). Ligne : anglais|français|mot à trouver */
const PHEN=(()=>{
const THEMES=[
{id:'feel',nom:'Comment ça va ?',aide:"I'm = je suis. He's = il est. She's = elle est.",phrases:`
I am happy.|Je suis content.|happy
I am very tired.|Je suis très fatigué.|tired
Are you OK?|Est-ce que ça va ?|OK
He is angry.|Il est fâché.|angry
She is sad today.|Elle est triste aujourd'hui.|sad|Today she is sad.
I'm hungry. Let's eat!|J'ai faim. Mangeons !|hungry
I'm thirsty. Water, please.|J'ai soif. De l'eau, s'il te plaît.|thirsty
Are you cold?|Est-ce que tu as froid ?|cold
It is very hot today.|Il fait très chaud aujourd'hui.|hot|Today it is very hot.
I am scared of dogs.|J'ai peur des chiens.|scared
We are bored at home.|Nous nous ennuyons à la maison.|bored
Why are you sad?|Pourquoi es-tu triste ?|Why`},
{id:'days',nom:'Les jours',aide:"En anglais, les jours ont toujours une majuscule. on Monday = lundi.",phrases:`
Today is Monday.|Aujourd'hui, c'est lundi.|Monday
Tomorrow is Tuesday.|Demain, c'est mardi.|Tuesday
I have art on Wednesday.|J'ai arts plastiques le mercredi.|art|On Wednesday I have art.
The test is on Thursday.|Le test est jeudi.|test
Friday is my favourite day.|Vendredi est mon jour préféré.|favourite|My favourite day is Friday.
I play on Saturday.|Je joue le samedi.|play|On Saturday I play.
On Sunday I am at home.|Le dimanche, je suis à la maison.|home|I am at home on Sunday.
See you tomorrow!|À demain !|tomorrow
Have a nice weekend!|Bon week-end !|weekend
There are seven days in a week.|Il y a sept jours dans une semaine.|week
What day is it today?|Quel jour sommes-nous ?|day
Is it Friday today?|Est-ce qu'on est vendredi ?|Friday`},
{id:'people',nom:'Les personnes',aide:"a boy, a girl, a man, a woman, a child (un enfant), two children (deux enfants).",phrases:`
The boy is happy.|Le garçon est content.|boy
The girl can draw.|La fille sait dessiner.|girl
That man is a painter.|Cet homme est peintre.|man
The woman is very nice.|La femme est très gentille.|woman
The child is tired.|L'enfant est fatigué.|child
The children are at school.|Les enfants sont à l'école.|children
Who's your friend?|Qui est ton ami ?|friend
Nice to meet you.|Enchanté.|meet
My name is Tom.|Je m'appelle Tom.|name
This is my friend Lily.|Voici mon amie Lily.|This
How old are you?|Quel âge as-tu ?|old
I am nine years old.|J'ai neuf ans.|years`},
{id:'school',nom:'À l\'école et en art',aide:"I can = je sais, je peux. Let's… = faisons…",phrases:`
I like my school.|J'aime mon école.|school
I have homework today.|J'ai des devoirs aujourd'hui.|homework|Today I have homework.
Don't be late!|Ne sois pas en retard !|late
That's right.|C'est ça.|right
I can draw a cat.|Je sais dessiner un chat.|draw
Let's paint a house.|Peignons une maison.|paint
Your painting is very nice.|Ta peinture est très jolie.|painting
The painter has a red hat.|Le peintre a un chapeau rouge.|painter
Open your book, please.|Ouvre ton livre, s'il te plaît.|book
Listen and repeat.|Écoute et répète.|Listen
Can you help me?|Peux-tu m'aider ?|help
I don't understand.|Je ne comprends pas.|understand`}];
const DIALOGUES=[
{titre:'Dans la cour',lignes:[['A','Hi! Are you OK?','Salut ! Ça va ?'],['B','No, I am sad.','Non, je suis triste.'],['A','Why are you sad?','Pourquoi es-tu triste ?'],['B','My friend is not here today.','Mon ami n\'est pas là aujourd\'hui.'],['A','Come and play with us!','Viens jouer avec nous !'],['B','Thank you. That is very nice.','Merci. C\'est très gentil.']],questions:[['Comment se sent B au début ?',['content','triste','fâché'],1],['Pourquoi ?',['son ami n\'est pas là','il a faim','il a un test'],0],['Que propose A ?',['de dessiner','de rentrer','de venir jouer'],2]]},
{titre:'Quel jour sommes-nous ?',lignes:[['A','What day is it today?','Quel jour sommes-nous ?'],['B','It is Thursday.','Nous sommes jeudi.'],['A','Oh no! The test is today.','Oh non ! Le test est aujourd\'hui.'],['B','No, the test is tomorrow.','Non, le test est demain.'],['A','So the test is on Friday. Good!','Alors le test est vendredi. Tant mieux !']],questions:[['Quel jour est-on ?',['jeudi','mardi','vendredi'],0],['Quand est le test ?',['aujourd\'hui','demain','lundi'],1],['A est…',['triste','en retard','soulagé'],2]]},
{titre:'Nouveau camarade',lignes:[['A','Hello. My name is Lily.','Bonjour. Je m\'appelle Lily.'],['B','Hi Lily. I am Sam.','Salut Lily. Je suis Sam.'],['A','Nice to meet you. How old are you?','Enchantée. Quel âge as-tu ?'],['B','I am nine years old.','J\'ai neuf ans.'],['A','Do you like art?','Tu aimes l\'art ?'],['B','Yes! I can draw dogs.','Oui ! Je sais dessiner des chiens.']],questions:[['Comment s\'appelle le garçon ?',['Tom','Sam','Lily'],1],['Quel âge a-t-il ?',['neuf ans','sept ans','dix ans'],0],['Que sait-il dessiner ?',['des chats','des maisons','des chiens'],2]]}];

const F=typeof module!=='undefined'?require('../phrases-en.js'):PHRASES_EN;
return F(THEMES,DIALOGUES,{cle:'anglais-ph-vues'});
})();
if(typeof module!=='undefined')module.exports=PHEN;

/* Phrases et dialogues pour adultes débutants : voyage et travail. À relire. Ligne : anglais|français|mot à trouver */
const PHAD=(()=>{
const THEMES=[
{id:'presenter',nom:'Se présenter',aide:"I'm = I am. I'm from… = je viens de…",phrases:`
Hello, my name is Alex.|Bonjour, je m'appelle Alex.|name
I am from France.|Je viens de France.|from
I live near the mountains.|J'habite près des montagnes.|live
I speak a little English.|Je parle un peu anglais.|little
Could you speak more slowly, please?|Pourriez-vous parler plus lentement, s'il vous plaît ?|slowly
Could you repeat that, please?|Pourriez-vous répéter, s'il vous plaît ?|repeat
I don't understand this word.|Je ne comprends pas ce mot.|understand
What do you do for a living?|Que faites-vous comme métier ?|living
I work for a small company.|Je travaille pour une petite entreprise.|company
It was nice to meet you.|J'ai été ravi de vous rencontrer.|meet`},
{id:'restaurant',nom:'Au restaurant',aide:"I'd like… = je voudrais… C'est plus poli que « I want ».",phrases:`
I'd like a table for two.|Je voudrais une table pour deux.|table
Can we see the menu, please?|Pouvons-nous voir la carte, s'il vous plaît ?|menu
I would like a glass of water.|Je voudrais un verre d'eau.|glass
What do you recommend today?|Que recommandez-vous aujourd'hui ?|recommend
I am allergic to nuts.|Je suis allergique aux fruits à coque.|allergic
Is there any meat in this?|Y a-t-il de la viande là-dedans ?|meat
The soup is very good.|La soupe est très bonne.|soup
Can we have the bill, please?|Pouvons-nous avoir l'addition, s'il vous plaît ?|bill
Can I pay by card?|Puis-je payer par carte ?|pay
Keep the change, thank you.|Gardez la monnaie, merci.|change`},
{id:'hotel',nom:'À l\'hôtel',aide:"a double room = une chambre double. Is breakfast included? = le petit-déjeuner est-il compris ?",phrases:`
I have a reservation for tonight.|J'ai une réservation pour ce soir.|reservation
We are staying for three nights.|Nous restons trois nuits.|nights
Is breakfast included in the price?|Le petit-déjeuner est-il compris dans le prix ?|included
What time is check-out?|À quelle heure faut-il rendre la chambre ?|time
Where can I park my car?|Où puis-je garer ma voiture ?|park
The shower does not work.|La douche ne fonctionne pas.|shower
Could we have two more towels?|Pourrions-nous avoir deux serviettes de plus ?|towels
My room is too noisy.|Ma chambre est trop bruyante.|noisy
Can you call a taxi for me?|Pouvez-vous m'appeler un taxi ?|taxi
Can I leave my luggage here?|Puis-je laisser mes bagages ici ?|luggage`},
{id:'directions',nom:'Demander son chemin',aide:"on the left = à gauche, on the right = à droite, straight on = tout droit.",phrases:`
Excuse me, where is the station?|Excusez-moi, où est la gare ?|station
Is it far from here?|Est-ce loin d'ici ?|far
Turn left at the traffic lights.|Tournez à gauche au feu.|left
Take the second street on the right.|Prenez la deuxième rue à droite.|right
Go straight on for five minutes.|Allez tout droit pendant cinq minutes.|straight
The bank is next to the church.|La banque est à côté de l'église.|next
Which bus goes to the airport?|Quel bus va à l'aéroport ?|airport
Where can I buy a ticket?|Où puis-je acheter un billet ?|ticket
I think I am lost.|Je crois que je suis perdu.|lost
Can you show me on the map?|Pouvez-vous me montrer sur la carte ?|map`},
{id:'telephone',nom:'Au téléphone',aide:"Au téléphone : « This is… » (ici…), « Can I speak to…? » (puis-je parler à… ?).",phrases:`
Hello, this is Alex speaking.|Allô, c'est Alex à l'appareil.|speaking
Can I speak to the manager?|Puis-je parler au responsable ?|speak
He is not available at the moment.|Il n'est pas disponible pour le moment.|available
Can I leave a message?|Puis-je laisser un message ?|message
Could you call me back this afternoon?|Pourriez-vous me rappeler cet après-midi ?|back
The line is very bad.|La ligne est très mauvaise.|line
Could you spell your name, please?|Pourriez-vous épeler votre nom, s'il vous plaît ?|spell
What is your phone number?|Quel est votre numéro de téléphone ?|number
I will send you an email.|Je vous enverrai un courriel.|email
Thank you for your call.|Merci de votre appel.|call`},
{id:'travail',nom:'Au travail avec un client',aide:"a quote = un devis, an invoice = une facture, a site visit = une visite sur place.",phrases:`
Are you free on Tuesday morning?|Êtes-vous libre mardi matin ?|free
We can visit the site next week.|Nous pouvons visiter le chantier la semaine prochaine.|visit|Next week we can visit the site.
I will send you a quote.|Je vous enverrai un devis.|quote
Did you receive our invoice?|Avez-vous reçu notre facture ?|invoice
The work will start in May.|Les travaux commenceront en mai.|start|In May the work will start.
It will take about two weeks.|Cela prendra environ deux semaines.|take
Could you send me the plans?|Pourriez-vous m'envoyer les plans ?|send
I will get back to you tomorrow.|Je reviens vers vous demain.|tomorrow|Tomorrow I will get back to you.
The price includes all materials.|Le prix comprend tous les matériaux.|price
Do you have any questions?|Avez-vous des questions ?|questions`}];
const DIALOGUES=[
{titre:'Arrivée à l\'hôtel',lignes:[['A','Good evening. I have a reservation.','Bonsoir. J\'ai une réservation.'],['B','Good evening. What is your name, please?','Bonsoir. Quel est votre nom, s\'il vous plaît ?'],['A','My name is Smith, S-M-I-T-H.','Je m\'appelle Smith, S-M-I-T-H.'],['B','Yes, a double room for two nights.','Oui, une chambre double pour deux nuits.'],['A','Is breakfast included?','Le petit-déjeuner est-il compris ?'],['B','Yes, from seven to ten.','Oui, de sept heures à dix heures.']],
 questions:[['Combien de nuits la personne reste-t-elle ?',['Une nuit','Deux nuits','Trois nuits'],1],['Le petit-déjeuner est…',['compris','payant en plus','pas proposé'],0],['Jusqu\'à quelle heure peut-on le prendre ?',['Neuf heures','Dix heures','Onze heures'],1]]},
{titre:'Au restaurant',lignes:[['A','Good evening. A table for two, please.','Bonsoir. Une table pour deux, s\'il vous plaît.'],['B','Of course. Here is the menu.','Bien sûr. Voici la carte.'],['A','What do you recommend?','Que recommandez-vous ?'],['B','The fish is very good today.','Le poisson est très bon aujourd\'hui.'],['A','Great. And a bottle of still water.','Parfait. Et une bouteille d\'eau plate.'],['B','Certainly.','Certainement.']],
 questions:[['Combien de personnes dînent ?',['Deux','Trois','Quatre'],0],['Que recommande le serveur ?',['La viande','Le poisson','La soupe'],1],['Quelle eau est commandée ?',['Gazeuse','Plate','Du robinet'],1]]},
{titre:'Un appel de client',lignes:[['A','Hello, this is Sam speaking.','Allô, c\'est Sam à l\'appareil.'],['B','Hello. Are you free on Friday?','Bonjour. Êtes-vous libre vendredi ?'],['A','Yes, in the afternoon.','Oui, l\'après-midi.'],['B','Can you visit the site at three?','Pouvez-vous visiter le chantier à trois heures ?'],['A','Yes. Then I will send you a quote.','Oui. Ensuite je vous enverrai un devis.'],['B','Perfect, thank you.','Parfait, merci.']],
 questions:[['Quel jour est le rendez-vous ?',['Jeudi','Vendredi','Samedi'],1],['À quelle heure ?',['À deux heures','À trois heures','À cinq heures'],1],['Que sera envoyé ensuite ?',['Une facture','Un devis','Un plan'],1]]}];
const textes={lire:'Lisez, écoutez et répétez à voix haute.',ecoute:'Écoutez : que veut dire la phrase ?',trou:'Complétez la phrase.',ordre:'Remettez les mots dans l\'ordre.',duo:'Maintenant, jouez le dialogue à deux !'};
const F=typeof module!=='undefined'?require('../phrases-en.js'):PHRASES_EN;
return F(THEMES,DIALOGUES,{cle:'anglais-adultes-ph-vues',textes});
})();
if(typeof module!=='undefined')module.exports=PHAD;
if(typeof document!=='undefined'){const st=document.createElement('style');
  st.textContent='.phx .ask{margin:14px 0 10px;font-weight:700}.phx .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:8px 0}.phx .hint{opacity:.75}.phx .word{font-size:clamp(22px,5.5vw,32px);display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:4px 0 16px}.phx .big,.phx .ghost{min-height:52px;padding:10px 20px;border-radius:12px;border:2px solid var(--btn);font-weight:700;font-size:17px}.phx .big{background:var(--btn);color:var(--btnink)}.phx .ghost{background:transparent;color:inherit}.phx .opts{grid-template-columns:1fr}.phx .opt.no{border-color:var(--ko);background:var(--kobg)}';
  document.head.append(st)}

/* Exercices par matière : conjugaison et homophones (5P, 7P), maths de seconde. À relire par un enseignant.
   Chaque question : {type, consigne, texte, rep, choix?, pourquoi} ; rep est la seule réponse juste. */
const BANQUES=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const un=L=>L[R(0,L.length-1)];
const melange=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- conjugaison ---------- */
const PRON=['je','tu',['il','elle'],'nous','vous',['ils','elles']];
const F=s=>s.split(' ');
const IRR={
 'être':{'présent':F('suis es est sommes êtes sont'),'imparfait':F('étais étais était étions étiez étaient'),'futur':F('serai seras sera serons serez seront')},
 'avoir':{'présent':F('ai as a avons avez ont'),'imparfait':F('avais avais avait avions aviez avaient'),'futur':F('aurai auras aura aurons aurez auront')},
 'aller':{'présent':F('vais vas va allons allez vont'),'imparfait':F('allais allais allait allions alliez allaient'),'futur':F('irai iras ira irons irez iront')},
 'faire':{'présent':F('fais fais fait faisons faites font'),'imparfait':F('faisais faisais faisait faisions faisiez faisaient'),'futur':F('ferai feras fera ferons ferez feront')},
 'dire':{'présent':F('dis dis dit disons dites disent'),'imparfait':F('disais disais disait disions disiez disaient'),'futur':F('dirai diras dira dirons direz diront')},
 'venir':{'présent':F('viens viens vient venons venez viennent'),'imparfait':F('venais venais venait venions veniez venaient'),'futur':F('viendrai viendras viendra viendrons viendrez viendront')},
 'pouvoir':{'présent':F('peux peux peut pouvons pouvez peuvent'),'imparfait':F('pouvais pouvais pouvait pouvions pouviez pouvaient'),'futur':F('pourrai pourras pourra pourrons pourrez pourront')},
 'vouloir':{'présent':F('veux veux veut voulons voulez veulent'),'imparfait':F('voulais voulais voulait voulions vouliez voulaient'),'futur':F('voudrai voudras voudra voudrons voudrez voudront')},
 'prendre':{'présent':F('prends prends prend prenons prenez prennent'),'imparfait':F('prenais prenais prenait prenions preniez prenaient'),'futur':F('prendrai prendras prendra prendrons prendrez prendront')}
};
/* 1er groupe sans changement d'orthographe (ni -cer, -ger, -yer), 2e groupe */
const ER=F('chanter jouer regarder marcher parler dessiner sauter chercher porter écouter aimer arriver danser trouver donner');
const IR=F('finir choisir grandir remplir réussir obéir');
const FIN={er:{'présent':F('e es e ons ez ent'),'imparfait':F('ais ais ait ions iez aient'),'futur':F('ai as a ons ez ont')},
           ir:{'présent':F('is is it issons issez issent'),'imparfait':F('issais issais issait issions issiez issaient'),'futur':F('ai as a ons ez ont')}};
function forme(v,temps,p){if(IRR[v])return IRR[v][temps][p];const g=v.endsWith('er')?'er':'ir';return (temps==='futur'?v:v.slice(0,-2))+FIN[g][temps][p]}
const sujet=(p,f)=>{const s=Array.isArray(PRON[p])?un(PRON[p]):PRON[p];return s==='je'&&/^[aeiouéèêh]/i.test(f)?"j'":s};
function conj(temps,verbes){const v=un(verbes),p=R(0,5),f=forme(v,temps,p),s=sujet(p,f),colle=s.endsWith("'")?'':' ';
  const irr=!!IRR[v];
  return{type:irr?'irr':'term',consigne:`Écris le verbe « ${v} » au ${temps==='futur'?'futur':temps}.`,texte:`${s}${colle}… (${v})`,rep:f,sujet:s,verbe:v,temps,personne:p,
    pourquoi:`On écrit « ${s}${colle}${f} ». `+(irr?`« ${v} » est irrégulier : sa conjugaison s'apprend par cœur.`:`Au ${temps}, avec « ${s} », la terminaison est « -${FIN[v.endsWith('er')?'er':'ir'][temps][p]} ».`)}}

/* ---------- homophones : phrase|bonne réponse|autre ---------- */
const HOMO=`Il … un chien.|a|à
Je vais … l'école.|à|a
Elle … faim.|a|à
Nous jouons … la balle.|à|a
Mon frère … dix ans.|a|à
Le vélo est … côté du mur.|à|a
Le chat … noir.|est|et
Il prend du pain … du lait.|et|est
La porte … ouverte.|est|et
Un crayon … une gomme.|et|est
Ma chambre … petite.|est|et
Léo chante … danse.|et|est
Les enfants … contents.|sont|son
Il met … manteau.|son|sont
Elle range … sac.|son|sont
Les fleurs … jaunes.|sont|son
Il appelle … ami.|son|sont
Mes chaussures … sales.|sont|son
Les oiseaux … des ailes.|ont|on
… va au marché.|On|Ont
Ils … un grand jardin.|ont|on
Ce soir, … mange tôt.|on|ont
Mes cousins … un lapin.|ont|on
Quand … a froid, on met un pull.|on|ont`.split('\n').map(l=>l.split('|'));
const AIDE={a:'On peut dire « avait » : c\'est le verbe avoir, sans accent.','à':'On ne peut pas dire « avait » : c\'est « à », avec un accent.',
 est:'On peut dire « était » : c\'est le verbe être.',et:'On peut dire « et puis » : « et » relie deux choses.',
 sont:'On peut dire « étaient » : c\'est le verbe être.',son:'On peut dire « mon » : c\'est à lui ou à elle.',
 ont:'On peut dire « avaient » : c\'est le verbe avoir.',on:'On peut dire « il » : « on » est un sujet.'};
function homo(){const [ph,bon,autre]=un(HOMO);return{type:'homo',consigne:'Choisis le bon mot.',texte:ph,rep:bon,choix:melange([bon,autre]),pourquoi:`${AIDE[bon.toLowerCase()]} On écrit : « ${ph.replace('…',bon)} »`}}

/* ---------- maths de seconde ---------- */
const pgcd=(a,b)=>b?pgcd(b,a%b):Math.abs(a);
const frac=(n,d)=>{const g=pgcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d};
const sg=n=>n<0?`− ${-n}`:`+ ${n}`, nb=n=>n<0?`−${-n}`:String(n);
const co=a=>a===1?'x':a===-1?'−x':nb(a)+'x';
const nz=(a,b)=>{let x=0;while(!x)x=R(a,b);return x};
const M={
 equa(){const x=R(-9,9),a=R(2,9),b=nz(-12,12),c=a*x+b;return{type:'equa',consigne:'Résous l\'équation. Écris la valeur de x.',texte:`${a}x ${sg(b)} = ${nb(c)}`,rep:String(x),v:{a,b,c},
   pourquoi:`${b<0?'On ajoute '+(-b):'On enlève '+b} des deux côtés : ${a}x = ${nb(c-b)}. Puis on divise par ${a} : x = ${nb(x)}.`}},
 equa2(){const x=R(-8,8),a=R(3,9),c=R(1,a-1),b=nz(-10,10),d=(a-c)*x+b;return{type:'equa',consigne:'Résous l\'équation. Écris la valeur de x.',texte:`${a}x ${sg(b)} = ${c===1?'':c}x ${sg(d)}`,rep:String(x),v:{a,b,c,d},
   pourquoi:`On regroupe les x à gauche : ${a-c===1?'':a-c}x = ${nb(d)} ${sg(-b)} = ${nb(d-b)}. Donc x = ${nb(x)}.`}},
 pct(){const p=un([5,10,15,20,25,30,40,50]),base=R(2,30)*20,hausse=R(0,1),fin=base*(100+(hausse?p:-p))/100;
   return{type:'pct',consigne:'Calcule le nouveau prix, en francs ou en euros.',texte:`Un article à ${base} ${hausse?'augmente':'baisse'} de ${p} %.`,rep:String(fin),v:{base,p,hausse},
   pourquoi:`${hausse?'Augmenter':'Baisser'} de ${p} %, c'est multiplier par ${String((100+(hausse?p:-p))/100).replace('.',',')} : ${base} × ${String((100+(hausse?p:-p))/100).replace('.',',')} = ${fin}.`}},
 frac(){const d1=R(2,9);let d2=R(2,9);if(d2===d1)d2=d1===9?2:d1+1;const n1=R(1,d1-1),n2=R(1,d2-1),moins=R(0,1),d=d1*d2/pgcd(d1,d2),a=n1*d/d1,b=n2*d/d2,n=moins?a-b:a+b;
   return{type:'frac',consigne:'Calcule. Réponds par une fraction simplifiée (exemple : 3/4).',texte:`${n1}/${d1} ${moins?'−':'+'} ${n2}/${d2}`,rep:frac(n,d),v:{n1,d1,n2,d2,moins},
   pourquoi:`Même dénominateur ${d} : ${a}/${d} ${moins?'−':'+'} ${b}/${d} = ${nb(n)}/${d}${frac(n,d)!==n+'/'+d?`, soit ${frac(n,d).replace('-','−')} après simplification`:''}.`}},
 puis(){const a=R(2,9),m=R(2,9),n=R(2,9),t=R(0,2),e=['×','/','puissance'][t],rep=t===0?m+n:t===1?m-n:m*n;
   return{type:'puis',consigne:'Écris l\'exposant du résultat.',texte:t===2?`(${a}^${m})^${n} = ${a}^…`:`${a}^${m} ${e} ${a}^${n} = ${a}^…`,rep:String(rep),v:{a,m,n,t},
   pourquoi:t===0?`On multiplie des puissances du même nombre : on additionne les exposants, ${m} + ${n} = ${rep}.`:t===1?`On divise : on soustrait les exposants, ${m} − ${n} = ${nb(rep)}.`:`Puissance d'une puissance : on multiplie les exposants, ${m} × ${n} = ${rep}.`}},
 image(){const a=nz(-6,6),b=R(-9,9),k=R(-5,8),y=a*k+b;return{type:'fonc',consigne:`Calcule l'image de ${nb(k)} par la fonction f.`,texte:`f(x) = ${co(a)} ${sg(b)}`,rep:String(y),v:{a,b,k},
   pourquoi:`On remplace x par ${nb(k)} : ${nb(a)} × ${k<0?'('+nb(k)+')':k} ${sg(b)} = ${nb(y)}.`}},
 antecedent(){const a=nz(-6,6),b=R(-9,9),k=R(-6,8),y=a*k+b;return{type:'fonc',consigne:`Trouve l'antécédent de ${nb(y)} par la fonction f.`,texte:`f(x) = ${co(a)} ${sg(b)}`,rep:String(k),v:{a,b,y},
   pourquoi:`On résout ${co(a)} ${sg(b)} = ${nb(y)} : ${co(a)} = ${nb(y-b)}, donc x = ${nb(k)}.`}},
 dev(){const k=nz(-7,7),b=nz(-9,9),kk=k===1?2:k,ecr=(a,c)=>`${co(a)} ${sg(c)}`,bon=ecr(kk,kk*b);
   const faux=[...new Set([ecr(kk,b),ecr(kk,-kk*b),ecr(-kk,kk*b),ecr(kk,kk+b),ecr(kk,kk*b+1)])].filter(x=>x!==bon);
   return{type:'dev',consigne:'Développe.',texte:`${nb(kk)}(x ${sg(b)})`,rep:bon,choix:melange([bon].concat(melange(faux).slice(0,3))),v:{k:kk,b},
   pourquoi:`On multiplie ${nb(kk)} par chaque terme : ${nb(kk)} × x et ${nb(kk)} × ${b<0?'('+nb(b)+')':b}, soit ${bon}.`}}
};

const T=(nom,enfant,astuce,pourquoi,aider,eviter)=>({nom,enfant,astuce,pourquoi,aider,eviter});
const TYPES_FR={
 term:T('Terminaisons des verbes','Regarde le sujet : c\'est lui qui décide de la fin du verbe.','Dis le sujet, puis choisis la terminaison.','La terminaison dépend du sujet et du temps, et elle ne s\'entend pas toujours.','Réciter un verbe à deux, chacun une personne.','« Tu devrais le savoir. »'),
 irr:T('Verbes irréguliers','Ce verbe change beaucoup : redis-le en entier, de « je » à « ils ».','Récite le verbe en entier.','Ces verbes très fréquents ne suivent pas la règle : ils s\'apprennent par cœur.','Un verbe par semaine, à l\'oral, en voiture ou à table.','Faire copier vingt fois.'),
 homo:T('Mots qui se prononcent pareil','Essaie de remplacer le mot : « avait », « était », « mon » ou « il ».','Remplace le mot pour vérifier.','Les deux mots s\'entendent pareil : seul le sens permet de choisir.','Chercher un exemple ensemble et faire le remplacement à voix haute.','Donner la réponse sans le test.')
};
const TYPES_MA={
 equa:T('Équations','Ce que tu fais d\'un côté, fais-le aussi de l\'autre.','Vérifie en remplaçant x par ta réponse.','Un signe oublié ou une opération faite d\'un seul côté.','Demander d\'expliquer chaque ligne à voix haute.','Faire le calcul à sa place.'),
 pct:T('Pourcentages','Augmenter de 20 %, c\'est multiplier par 1,20 ; baisser de 20 %, par 0,80.','Passe par le coefficient multiplicateur.','Confusion entre la part ajoutée et le nouveau prix.','Calculer ensemble une remise vue en magasin.','Se moquer d\'un ordre de grandeur faux.'),
 frac:T('Fractions','On n\'additionne que des fractions de même dénominateur.','Mets au même dénominateur d\'abord.','Les dénominateurs ont été additionnés, ou le résultat n\'est pas simplifié.','Revenir au dessin d\'une tarte coupée en parts.','« C\'est du collège, voyons. »'),
 puis:T('Puissances','Produit : on additionne les exposants. Quotient : on soustrait. Puissance de puissance : on multiplie.','Écris les facteurs si tu doutes.','Les trois règles se mélangent facilement.','Retrouver la règle avec un petit exemple écrit en entier.','Apprendre les règles sans exemple.'),
 fonc:T('Images et antécédents','Image : on remplace x. Antécédent : on résout une équation.','Repère ce qu\'on cherche : x ou f(x).','Les deux mots se confondent.','Faire dire « je connais x » ou « je connais le résultat ».','Aller trop vite sur le vocabulaire.'),
 dev:T('Développer','Le nombre devant la parenthèse multiplie les deux termes.','Fais une flèche vers chaque terme.','Le second terme est souvent oublié, ou son signe.','Vérifier avec x = 1 des deux côtés.','Barrer sans expliquer.')
};
const conjP=(t,V)=>()=>conj(t,V);
const V5=['être','avoir','aller','faire'].concat(ER), V7=Object.keys(IRR).concat(ER,IR);
const commun={astuces:['Quinze minutes par jour valent mieux qu\'une longue séance.','Une erreur montre ce qu\'il reste à apprendre.'],moments:['Demander d\'expliquer une réponse réussie.','Faire ensemble une série, chacun son tour.']};
const SETS={
 c5:{app:'conj5',titre:'Français 5P',sous:'Conjugaison au présent et mots qui se prononcent pareil.',types:TYPES_FR,defaut:'term',parties:[['pres','Présent',conjP('présent',V5)],['homo','a ou à, et ou est…',homo]]},
 c7:{app:'conj7',titre:'Français 7P',sous:'Présent, imparfait, futur et homophones.',types:TYPES_FR,defaut:'term',parties:[['pres','Présent',conjP('présent',V7)],['imp','Imparfait',conjP('imparfait',V7)],['fut','Futur',conjP('futur',V7)],['homo','Homophones',homo]]},
 m2:{app:'maths2de',titre:'Maths seconde',sous:'Calcul, équations, fonctions.',types:TYPES_MA,defaut:'equa',parties:[['equa','Équations',()=>un([M.equa,M.equa2])()],['frac','Fractions',M.frac],['pct','Pourcentages',M.pct],['puis','Puissances',M.puis],['dev','Développer',M.dev],['fonc','Fonctions',()=>un([M.image,M.antecedent])()]]}
};
for(const s of Object.values(SETS))Object.assign(s,commun);
const nette=t=>String(t).trim().toLowerCase().replace(/[’]/g,"'").replace(/[−–]/g,'-').replace(/\s+/g,' ').replace(/ ?\/ ?/g,'/').replace(/^x ?= ?/,'');
/* en conjugaison, le sujet retapé devant le verbe est accepté */
function juste(q,v){const r=nette(v),a=nette(q.rep);if(r===a)return true;if(q.sujet){const s=nette(q.sujet);return r===(s.endsWith("'")?s:s+' ')+a}return false}
return{SETS,IRR,ER,IR,HOMO,M,forme,conj,homo,juste,nette};
})();
if(typeof module!=='undefined')module.exports=BANQUES;else window.BANQUES=BANQUES;

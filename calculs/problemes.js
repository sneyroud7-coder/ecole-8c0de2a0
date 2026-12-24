/* Banque de problèmes (5P). À relire. Chaque problème donne : t = énoncé, ans = réponse entière,
   calc = le calcul (vérifié par les tests), why = l'explication. M = 20, 100 ou 1000. */
const PROBLEMES=(()=>{
let alea=Math.random;
const R=(a,b)=>a+Math.floor(alea()*(Math.max(a,b)-a+1));
const pick=a=>a[R(0,a.length-1)];
const O=(t,calc,why)=>({t,calc,ans:Function('return '+calc)(),why});
const s=n=>n>1?'s':'';
const OBJ=['billes','images','cartes','noisettes','perles','timbres','coquillages','autocollants'];

/* comprendre ce qu'on cherche : ajouter, retirer, comparer, compléter, partager, répéter */
const sens=[
M=>{const o=pick(OBJ),a=R(3,M-2),b=R(2,M-a);return O(`Léa a ${a} ${o}. Sam lui en donne ${b}. Combien Léa a-t-elle ${/^[aeiouéè]/i.test(o)?'d\'':'de '}${o} maintenant ?`,`${a}+${b}`,`On ajoute : ${a} + ${b} = ${a+b}.`)},
M=>{const o=pick(OBJ),a=R(5,M),b=R(2,a-1);return O(`Tom avait ${a} ${o}. Il en a perdu ${b}. Combien lui en reste-t-il ?`,`${a}-${b}`,`On retire : ${a} − ${b} = ${a-b}.`)},
M=>{const o=pick(OBJ),a=R(8,M),b=R(2,a-2);return O(`Nina a ${a} ${o} et Malo en a ${b}. Combien ${/^[aeiouéè]/i.test(o)?'d\'':'de '}${o} Nina a-t-elle de plus que Malo ?`,`${a}-${b}`,`Pour comparer, on cherche l'écart : ${a} − ${b} = ${a-b}.`)},
M=>{const a=R(8,M),b=R(2,a-2);return O(`Il faut ${a} points pour gagner. Tu en as déjà ${b}. Combien de points te manquent ?`,`${a}-${b}`,`Ce qui manque : ${a} − ${b} = ${a-b}.`)},
M=>{const b=R(2,M/2),c=R(b+2,M);return O(`Après avoir reçu ${b} billes, Jade en a ${c}. Combien en avait-elle au début ?`,`${c}-${b}`,`On revient en arrière : ${c} − ${b} = ${c-b}.`)},
M=>{const b=R(2,M/2),c=R(2,M/2);return O(`Hugo a mangé ${b} fraises. Il en reste ${c}. Combien y en avait-il au début ?`,`${c}+${b}`,`Au début, il y avait les deux ensemble : ${c} + ${b} = ${c+b}.`)},
M=>{const p=pick(M<=20?[2,4,5]:[2,3,4,5,10]),n=R(2,M<=20?Math.floor(20/p):10);return O(`Il y a ${n} sachets de ${p} biscuits. Combien de biscuits en tout ?`,`${n}*${p}`,`${n} fois ${p} : ${n} × ${p} = ${n*p}.`)},
M=>{const p=pick([2,3,4,5]),n=R(2,M<=20?Math.floor(20/p):10);return O(`On partage ${n*p} cerises entre ${p} enfants, chacun autant. Combien chacun en reçoit-il ?`,`${n*p}/${p}`,`Partage : ${n*p} : ${p} = ${n}, car ${p} × ${n} = ${n*p}.`)},
M=>{const p=pick([2,3,4,5,10]),n=R(2,M<=20?Math.floor(20/p):10);return O(`On range ${n*p} œufs par boîtes de ${p}. Combien de boîtes remplit-on ?`,`${n*p}/${p}`,`Combien de fois ${p} dans ${n*p} ? ${n}, car ${n} × ${p} = ${n*p}.`)}
];

/* deux étapes, et parfois une information inutile */
const etapes=[
M=>{const a=R(5,M/2),b=R(2,M/3),c=R(1,a+b-1);return O(`Dans le bus, il y a ${a} personnes. À l'arrêt, ${b} montent et ${c} descendent. Combien sont-elles dans le bus ?`,`${a}+${b}-${c}`,`D'abord ${a} + ${b} = ${a+b}, puis ${a+b} − ${c} = ${a+b-c}.`)},
M=>{const a=R(10,M),b=R(2,a/2),c=R(1,a-b-1);return O(`Zoé a ${a} images. Elle en donne ${b} à son frère et ${c} à sa cousine. Combien lui en reste-t-il ?`,`${a}-${b}-${c}`,`${a} − ${b} = ${a-b}, puis ${a-b} − ${c} = ${a-b-c}.`)},
M=>{const p=pick([2,3,4,5]),n=R(2,M<=20?3:9),r=R(1,p*n-1);return O(`Il y a ${n} paquets de ${p} gâteaux. On mange ${r} gâteau${r>1?'x':''}. Combien en reste-t-il ?`,`${n}*${p}-${r}`,`D'abord ${n} × ${p} = ${n*p}, puis ${n*p} − ${r} = ${n*p-r}.`)},
M=>{const p=pick([2,3,4,5]),n=R(2,M<=20?3:9),r=R(1,M<=20?4:9);return O(`Un fleuriste fait ${n} bouquets de ${p} roses, et il lui reste ${r} rose${s(r)}. Combien de roses avait-il ?`,`${n}*${p}+${r}`,`${n} × ${p} = ${n*p}, plus ${r>1?'les '+r+' qui restent':'la rose qui reste'} : ${n*p+r}.`)},
M=>{const a=R(3,M/3),b=R(2,M/4);return O(`Arthur a ${a} cartes. Lola en a ${b} de plus que lui. Combien de cartes ont-ils à eux deux ?`,`${a}+(${a}+${b})`,`Lola : ${a} + ${b} = ${a+b}. Ensemble : ${a} + ${a+b} = ${2*a+b}.`)},
M=>{const a=R(3,M/2),b=R(2,M/3),age=R(8,11);return O(`Maya a ${age} ans. Elle ramasse ${a} coquillages le matin et ${b} l'après-midi. Combien de coquillages a-t-elle ramassés ?`,`${a}+${b}`,`L'âge de Maya ne sert pas ici : ${a} + ${b} = ${a+b}.`)},
M=>{const a=R(6,M),b=R(2,a-2),n=R(2,6);return O(`Une classe de ${a} élèves part en forêt avec ${n} adultes. ${b} élèves portent une casquette. Combien d'élèves n'en portent pas ?`,`${a}-${b}`,`Les adultes ne comptent pas parmi les élèves : ${a} − ${b} = ${a-b}.`)},
M=>{const n=R(2,M<=20?4:12),d=pick([2,3,4]);return O(`${n*d} élèves font des équipes de ${d}. Chaque équipe reçoit 2 ballons. Combien de ballons faut-il ?`,`${n*d}/${d}*2`,`Équipes : ${n*d} : ${d} = ${n}. Ballons : ${n} × 2 = ${2*n}.`)}
];

/* monnaie, heures, longueurs, masses (francs, pour les enfants en Suisse) */
const mesures=[
M=>{const a=R(2,M<=20?9:M/3),b=R(2,M<=20?9:M/3);return O(`Tu achètes un livre à ${a} francs et un jeu à ${b} francs. Combien de francs paies-tu ?`,`${a}+${b}`,`${a} + ${b} = ${a+b} francs.`)},
M=>{const billet=M<=20?pick([10,20]):pick([20,50,100]),p=R(2,billet-1);return O(`Tu paies avec ${billet} francs un objet qui coûte ${p} francs. Combien de francs te rend-on ?`,`${billet}-${p}`,`${billet} − ${p} = ${billet-p} francs.`)},
M=>{const p=pick([2,3,4,5]),n=R(2,M<=20?4:10);return O(`Une glace coûte ${p} francs. Combien de francs coûtent ${n} glaces ?`,`${n}*${p}`,`${n} × ${p} = ${n*p} francs.`)},
M=>{const h=R(7,17),d=R(1,3);return O(`Il est ${h} heures. Le film dure ${d} heure${s(d)}. À quelle heure finit-il ? (écris seulement le nombre d'heures)`,`${h}+${d}`,`${h} + ${d} = ${h+d} : il finit à ${h+d} heures.`)},
M=>{const a=pick([5,10,15,20,25]),b=pick([5,10,15,20,30]);return O(`Tu lis ${a} minutes le matin et ${b} minutes le soir. Combien de minutes as-tu lu ?`,`${a}+${b}`,`${a} + ${b} = ${a+b} minutes.`)},
M=>{const n=R(1,M<=20?1:4);return O(`Combien de minutes y a-t-il dans ${n} heure${s(n)} ?`,`${n}*60`,`1 heure = 60 minutes, donc ${n} × 60 = ${60*n}.`)},
M=>{const n=R(2,M>=1000?9:M>20?5:2),u=pick([['mètres','centimètres',100],['centimètres','millimètres',10]]);return O(`Combien de ${u[1]} y a-t-il dans ${n} ${u[0]} ?`,`${n}*${u[2]}`,`1 ${u[0].slice(0,-1)} = ${u[2]} ${u[1]}, donc ${n} × ${u[2]} = ${n*u[2]}.`)},
M=>{const L=M<=20?20:100,a=R(2,L-2);return O(`Un ruban mesure ${L} centimètres. On en coupe ${a} centimètres. Combien de centimètres reste-t-il ?`,`${L}-${a}`,`${L} − ${a} = ${L-a} cm.`)},
M=>{const a=R(3,M<=20?9:M/3),n=R(2,M<=20?2:3);return O(`Un sac de pommes pèse ${a} kilos. Combien de kilos pèsent ${n} sacs pareils ?`,`${a}*${n}`,`${n} × ${a} = ${a*n} kilos.`)},
M=>{let a=R(3,M<=20?9:M/4),b=R(3,M<=20?9:M/4);if(a===b)a++;if(a<b)[a,b]=[b,a];return O(`Un rectangle mesure ${a} cm de long et ${b} cm de large. Combien de centimètres fait son tour complet ?`,`${a}+${b}+${a}+${b}`,`Le tour : ${a} + ${b} + ${a} + ${b} = ${2*(a+b)} cm.`)}
];
const banques={sens,etapes,mesures};
function tirer(nom,M){return pick(banques[nom])(M)}
return{banques,tirer,graine:f=>{alea=f}};
})();
if(typeof module!=='undefined')module.exports=PROBLEMES;

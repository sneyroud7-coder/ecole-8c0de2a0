/* Problèmes à plusieurs étapes : multiplications, divisions, multiples et diviseurs (7P). À relire. */
const ETAPES=(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pgcd=(a,b)=>b?pgcd(b,a%b):a;
const reste=(n,k)=>`${n} : ${k} = ${Math.floor(n/k)}`+(n%k?` reste ${n%k}`:', sans reste');
/* chaque modèle rend : énoncé, réponse, explication étape par étape */
const M={
 classes(){const c=R(3,8),b=R(4,12)*c,a=R(2,6),t=a*b;return[`Une école reçoit ${a} cartons de ${b} cahiers. Elle les partage équitablement entre ${c} classes. Combien de cahiers reçoit chaque classe ?`,t/c,`D'abord ${a} × ${b} = ${t} cahiers. Puis ${t} : ${c} = ${t/c}.`]},
 bus(){const e=R(40,180),a=R(4,15),k=[18,24,32,45,50][R(0,4)],t=e+a,q=Math.ceil(t/k);return[`${e} élèves et ${a} adultes partent en excursion. Un car a ${k} places. Combien de cars faut-il au minimum ?`,q,`D'abord ${e} + ${a} = ${t} personnes. Puis ${reste(t,k)} : il faut ${q} car${q>1?'s':''} pour que tout le monde ait une place.`]},
 monnaie(){const n=R(3,9),p=R(3,11),t=n*p,b=t<50?50:100;return[`On achète ${n} livres à ${p} francs chacun et on paie avec un billet de ${b} francs. Combien de francs reçoit-on en retour ?`,b-t,`D'abord ${n} × ${p} = ${t} francs. Puis ${b} − ${t} = ${b-t} francs.`]},
 oeufs(){const k=[6,10,12][R(0,2)],n=R(100,300),c=R(3,25),t=n-c;return[`Une ferme ramasse ${n} œufs, mais ${c} sont cassés. On range les autres dans des boîtes de ${k}. Combien de boîtes pleines obtient-on ?`,Math.floor(t/k),`D'abord ${n} − ${c} = ${t} œufs. Puis ${reste(t,k)} : ${Math.floor(t/k)} boîtes pleines.`]},
 vente(){const k=[4,6,8][R(0,2)],q=R(5,30),p=R(2,9),n=k*q;return[`Un apiculteur a ${n} pots de miel. Il les vend par lots de ${k} pots, à ${p} francs le lot. Combien de francs gagne-t-il s'il vend tout ?`,q*p,`D'abord ${n} : ${k} = ${q} lots. Puis ${q} × ${p} = ${q*p} francs.`]},
 pages(){const k=R(8,25),j=R(3,12),l=R(20,90),f=k*j-R(0,k-1),n=l+f;return[`Un livre a ${n} pages. On en a déjà lu ${l}. On lit ${k} pages par jour. Combien de jours faut-il encore pour le finir ?`,Math.ceil(f/k),`D'abord ${n} − ${l} = ${f} pages à lire. Puis ${reste(f,k)} : il faut ${Math.ceil(f/k)} jours (un jour entier même pour quelques pages).`]},
 billes(){const s=R(4,12),b=R(8,25),k=R(3,9),t=s*b;return[`On vide ${s} sachets de ${b} billes et on partage toutes les billes entre ${k} enfants, chacun autant et le plus possible. Combien de billes reste-t-il ?`,t%k,`D'abord ${s} × ${b} = ${t} billes. Puis ${reste(t,k)} : il reste ${t%k}.`]},
 horaires(){const P=[[4,6],[6,8],[6,9],[8,12],[10,15],[12,15],[9,12],[10,12],[12,18],[15,20]],[a,b]=P[R(0,P.length-1)],m=a*b/pgcd(a,b),l=[];for(let x=a;x<=m;x+=a)l.push(x);
  return[`Deux bus partent ensemble de la gare. Le premier repart toutes les ${a} minutes, le second toutes les ${b} minutes. Dans combien de minutes repartiront-ils ensemble la prochaine fois ?`,m,`On cherche le plus petit multiple commun. Multiples de ${a} : ${l.join(', ')}. Le premier qui est aussi un multiple de ${b} est ${m}.`]},
 sachets(){const P=[[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[3,7]],[x,y]=P[R(0,P.length-1)],g=R(4,12),a=g*x,b=g*y;
  return[`On a ${a} bonbons à la fraise et ${b} bonbons au citron. On prépare des sachets tous identiques, en utilisant tous les bonbons. Combien de sachets peut-on faire au maximum ?`,g,`On cherche le plus grand diviseur commun de ${a} et de ${b} : c'est ${g}. Chaque sachet contient ${x} bonbons à la fraise et ${y} au citron.`]}
};
const tirer=id=>{const ids=Object.keys(M);id=id||ids[R(0,ids.length-1)];const [text,ans,why]=M[id]();return{id,kind:'num',text,ans,why,rp:/horaires|sachets/.test(id)?'probleme-md':/bus|pages|oeufs|billes/.test(id)?'probleme-reste':'col-calcul'}};
return{ids:Object.keys(M),tirer};
})();
if(typeof module!=='undefined')module.exports=ETAPES;else window.ETAPES=ETAPES;

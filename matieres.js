/* Grille des matières par niveau, cochées par un adulte pour chaque personne. À relire.
   5P et 7P : domaines du Plan d'études romand, cycle 2 (allemand dès la 5P, anglais dès la 7P dans le canton de Vaud).
   2de : enseignements communs de la seconde générale en France (education.gouv.fr).
   Les choix sont gardés dans la liste partagée des réglages : une marque « k|personne|matière » par case cochée.
   Sans choix, tout ce qui est prévu pour la personne reste affiché. Une matière sans jeu n'est jamais cochable. */
const MATIERES=(()=>{
const M=(id,nom,...jeux)=>({id,nom,jeux});
const GRILLES={
  '5P':{nom:'5P (Vaud)',m:[M('fr','Français','exos/?m=c5','exos/?m=d5'),M('ma','Mathématiques','calculs/','exos/?m=d5'),M('de','Allemand','exos/?m=d5'),M('an','Anglais','anglais-5p/'),M('sc','Sciences de la nature','exos/?m=d5'),M('ge','Géographie','cantons/'),M('hi','Histoire','exos/?m=d5'),M('ar','Arts','exos/?m=d5'),M('sp','Corps et mouvement','exos/?m=d5'),M('nu','Éducation numérique','exos/?m=d5')]},
  '7P':{nom:'7P (Vaud)',m:[M('fr','Français','ecriture/','logo/','exos/?m=c7','exos/?m=d7'),M('ma','Mathématiques','ts/','exos/?m=d7'),M('de','Allemand','exos/?m=d7'),M('an','Anglais','exos/?m=d7'),M('sc','Sciences de la nature','exos/?m=d7'),M('ge','Géographie','exos/?m=d7'),M('hi','Histoire','exos/?m=d7'),M('ar','Arts','exos/?m=d7'),M('sp','Corps et mouvement','exos/?m=d7'),M('nu','Éducation numérique','exos/?m=d7')]},
  '2de':{nom:'Seconde (France)',m:[M('fr','Français','exos/?m=d2'),M('ma','Mathématiques','exos/?m=m2','exos/?m=d2'),M('de','Allemand','allemand'),M('an','Anglais','exos/?m=d2'),M('hg','Histoire-géographie','exos/?m=d2'),M('se','Sciences économiques et sociales','exos/?m=d2'),M('pc','Physique-chimie','exos/?m=d2'),M('sv','Sciences de la vie et de la Terre','exos/?m=d2'),M('nu','Sciences numériques et technologie','exos/?m=d2'),M('em','Enseignement moral et civique','exos/?m=d2'),M('sp','Éducation physique et sportive')]},
  soudure:{nom:'Soudure',m:[M('so','Soudure','soudure/'),M('an','Anglais technique','exos/?m=st')]},
  adulte:{nom:'Adulte',m:[M('an','Anglais','anglais-adultes/'),M('de','Allemand','allemand'),M('so','Soudure','soudure/')]}
};
const niveau=m=>({'5P':'5P','7P':'7P',allemand:'2de',soudure:'soudure'}[m&&m.esp]||'adulte');
const prefixe=m=>'k|'+m.id+'|';
const pretes=m=>GRILLES[niveau(m)].m.filter(x=>x.jeux.length);
/* matières cochées (identifiants), ou null si aucun choix n'a été fait */
function choix(marques,m){const p=prefixe(m),l=(marques||[]).filter(x=>x.startsWith(p)).map(x=>x.slice(p.length)).filter(i=>pretes(m).some(x=>x.id===i));return l.length?l:null}
/* dossiers des jeux à afficher, ou null s'il n'y a pas de choix */
function jeux(marques,m){const c=m&&choix(marques,m);return c?[...new Set(pretes(m).filter(x=>c.includes(x.id)).flatMap(x=>x.jeux))]:null}
/* marques à retirer et à poser pour enregistrer un choix (liste vide : tout afficher) */
function reglage(marques,m,ids){const ote=(marques||[]).filter(x=>x.startsWith(prefixe(m)));
  return{ote,met:pretes(m).filter(x=>ids.includes(x.id)).map(x=>prefixe(m)+x.id)}}
function vue(membres,marques,esc){
  if(!membres.length)return '<div class="c">Ajoutez d\'abord les comptes de la famille (onglet Logins).</div>';
  return '<div class="c"><p><small>Cochez les matières dont chaque personne a besoin : seules celles-là apparaissent sur sa page d\'accueil, à la prochaine ouverture. Grille à relire.</small></p></div>'+
    membres.map(m=>{const g=GRILLES[niveau(m)],c=choix(marques,m);
      return `<form class="c mat" data-i="${esc(m.id)}"><h2>${esc(m.nom)} <small>${esc(g.nom)}${c?'':' · tout est affiché'}</small></h2>`+
        g.m.map(x=>{const pr=x.jeux.length;return `<label style="display:flex;gap:12px;align-items:center;min-height:44px;margin:0${pr?'':';color:#8a90a2'}"><input type="checkbox" value="${x.id}" style="width:22px;height:22px;flex:none"${pr?'':' disabled'}${pr&&(!c||c.includes(x.id))?' checked':''}> <span>${esc(x.nom)}${pr?'':' <small>· pas encore prête</small>'}</span></label>`}).join('')+
        '<button>Enregistrer</button> <button type="button" class="l tout" style="margin-left:14px">Tout afficher</button></form>'}).join('');
}
return{GRILLES,niveau,pretes,choix,jeux,reglage,vue};
})();
if(typeof module!=='undefined')module.exports=MATIERES;else window.MATIERES=MATIERES;

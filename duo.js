/* ============ Kylli et Claudy ============
 1. En haut de page, ils discutent (ils se taisent dès qu'on utilise le site).
 2. Quand on descend, ils suivent la personne et s'accoudent au formulaire, à la démo
    et aux projets. Jamais sur les fiches des vidéos (demande de Kylliann, 2026-12-15).
 Il n'y a jamais qu'un seul Kylli et un seul Claudy à l'écran.
 Les répliques se modifient juste ci-dessous. "k" = Kylli, "c" = Claudy (éclat orange à lunettes, comme dans les vidéos). */
(()=>{
const DISCUSSIONS=[
 [["k","Salut Claudy ! Tu fais quoi ?"],["c","Je relis le code du site."],["k","T'as trouvé une faute ?"],["c","Une seule. C'était la tienne."]],
 [["c","C'est quoi, la fiche du moment ?"],["k","Retrouver de l'argent oublié !"],["c","T'en as trouvé ?"],["k","0 €. Je suis un robot."]],
 [["k","Un faux conseiller m'appelle !"],["c","Raccroche. Et rappelle le numéro au dos de ta carte."],["k","J'ai pas de carte."],["c","Alors raccroche encore plus vite."]],
 [["c","Qui nous a codés, déjà ?"],["k","Kylliann. Descends, il a mis une démo !"]]
];

// Ce qu'ils disent quand ils se posent quelque part (jamais sur les fiches des vidéos)
const REPLIQUES={
 inscription:[["k","Laisse ton mail !"],["c","Promis, il écrit pas souvent."]],
 demo:[["k","Touche la carte, ajoute une ville !"],["c","Regarde ça se démêler."]],
 projet:[["k","Il a codé ça aussi."],["c","J'ai vu le code. Ça tient."]],
 autre:[["k","Celle-là est bien."],["c","Je confirme."]]
};
const SEULS={k:["Coucou !","Tu me suis ?","Je te quitte plus."],c:["Salut !","Je réfléchis…","Joli doigt."]};
const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const SALUT="Salut, moi c'est Kylli. T'as vu quelle vidéo ?";
const CLAUDE=`<svg viewBox="0 0 120 120" aria-hidden="true">
 <g class="rayons" fill="none" stroke-linecap="round" stroke-width="15">
  <path stroke="#C0613F" transform="translate(0 2)" d="M61.0 38.0L61.9 14.5M46.8 42.0L36.6 26.5M39.7 49.2L21.2 37.5M36.0 63.4L18.6 64.5M38.8 73.2L17.5 84.3M49.3 83.5L40.7 100.6M59.0 86.0L58.2 107.3M73.2 82.0L83.1 97.0M80.3 74.8L99.7 87.1M84.0 60.6L103.6 59.4M81.2 50.8L99.6 41.2M70.7 40.5L78.3 25.4"/>
  <path stroke="#D97757" d="M61.0 38.0L61.9 14.5M46.8 42.0L36.6 26.5M39.7 49.2L21.2 37.5M36.0 63.4L18.6 64.5M38.8 73.2L17.5 84.3M49.3 83.5L40.7 100.6M59.0 86.0L58.2 107.3M73.2 82.0L83.1 97.0M80.3 74.8L99.7 87.1M84.0 60.6L103.6 59.4M81.2 50.8L99.6 41.2M70.7 40.5L78.3 25.4"/>
 </g>
 <ellipse cx="60" cy="64" rx="31" ry="29" fill="#C0613F"/>
 <ellipse cx="60" cy="62" rx="31" ry="29" fill="#D97757"/>
 <ellipse cx="49" cy="46" rx="9" ry="4" fill="#fff" opacity=".22" transform="rotate(-20 49 46)"/>
 <g fill="#FFAA8C" opacity=".6"><ellipse cx="37" cy="71" rx="5" ry="2.6"/><ellipse cx="83" cy="71" rx="5" ry="2.6"/></g>
 <g class="regard" fill="#16234A"><path d="M43.4 58.6a3.6 4.4 0 0 0 7.2 0Z"/><path d="M69.4 58.6a3.6 4.4 0 0 0 7.2 0Z"/></g>
 <g fill="none" stroke="#16234A" stroke-linecap="round">
  <path stroke-width="1.8" d="M43 58.4Q47 57.4 51 58.4M69 58.4Q73 57.4 77 58.4"/>
  <path stroke-width="2" d="M67 49.5Q73 47 78.5 49.3"/>
  <path class="sourire" stroke-width="2.6" d="M53 74Q61 78.5 68.5 71"/>
 </g>
 <g fill="none" stroke="#1B2A4A" stroke-width="3"><circle cx="47" cy="59" r="10.5"/><circle cx="73" cy="59" r="10.5"/><path d="M57.5 58Q60 55.5 62.5 58"/></g>
</svg>`;

/* ---------- 1. La discussion en haut de page ---------- */
const invite=document.createElement("button");
invite.type="button";invite.className="claude claude-hero";invite.setAttribute("aria-label","Claudy");invite.innerHTML=CLAUDE;
document.querySelector(".mascotte").append(invite);

let silence=Date.now()+(bulle.textContent.includes("confirmé")?9000:2600);
let parlant=false, heroVisible=true;
new IntersectionObserver(e=>{heroVisible=e[e.length-1].isIntersecting;},{threshold:.4}).observe(document.querySelector(".mascotte"));
const occupe=()=>document.body.classList.contains("lecture")||document.body.classList.contains("parti")||q.value||document.activeElement===q||Date.now()<silence||document.hidden||!heroVisible;

function bouches(qui){
 kylli.classList.toggle("parle",qui==="k");
 invite.classList.toggle("parle",qui==="c");
}
function taire(){
 parlant=false;bouches(null);
 bulle.classList.remove("de-k","de-c");bulle.setAttribute("aria-live","polite");
}
function dire(qui,texte){
 bulle.textContent=texte;
 bulle.classList.remove("de-k","de-c");bulle.classList.add("de-"+qui);
 humeur(qui==="k"?"content":"neutre");bouches(qui);
 if(!calme)bulle.animate([{transform:"scale(.86)"},{transform:"scale(1)"}],{duration:230,easing:"cubic-bezier(.3,1.6,.5,1)"});
}
function saluer(){taire();bulle.textContent=SALUT;humeur("neutre");}

async function bavarder(){
 for(let n=0;;){
  await pause(500);
  if(occupe())continue;
  parlant=true;bulle.setAttribute("aria-live","off");
  for(const [qui,texte] of DISCUSSIONS[n++%DISCUSSIONS.length]){
   if(!parlant||occupe())break;
   dire(qui,texte);
   await pause(1200+texte.length*38);
   if(parlant)bouches(null);
   await pause(450);
  }
  if(parlant)saluer();
  silence=Math.max(silence,Date.now()+6000);
 }
}
// Dès que la personne fait quelque chose, la discussion s'arrête
q.addEventListener("focus",()=>{if(parlant){saluer();if(!q.value)humeur("surpris");}});
window.addEventListener("hashchange",()=>{if(parlant)taire();});
kylli.addEventListener("click",()=>{silence=Date.now()+5000;taire();});
formulaire.addEventListener("submit",()=>{silence=Date.now()+9000;taire();});
invite.addEventListener("click",async()=>{
 silence=Date.now()+5000;parlant=false;
 const texte="Moi c'est Claudy. J'ai donné un coup de main pour ce site.";
 dire("c",texte);
 await pause(3200);
 if(bulle.textContent===texte)saluer();
});
if(!calme)bavarder();

/* ---------- 2. Ils suivent la personne dans la page ---------- */
if(calme)return; // sans animation, ils restent sagement en haut

const suite=document.createElement("div");suite.className="suite";suite.setAttribute("aria-hidden","true");
const gabarit=(qui,dessin)=>`<div class="compagnon cp-${qui}"><div class="fenetre"><div class="fond"><div class="pas ${qui==="c"?"claude":""}">${dessin}</div></div></div><div class="mains"><i></i><i></i></div></div>`;
suite.innerHTML=gabarit("c",CLAUDE)+gabarit("k","")+`<p class="dit"></p>`;
const robot=kylli.cloneNode(true);
["id","style","role","aria-label"].forEach(a=>robot.removeAttribute(a));
robot.setAttribute("class","robot");
suite.querySelector(".cp-k .pas").append(robot);
document.body.append(suite);
const dit=suite.querySelector(".dit");

// Les cartes sur lesquelles ils peuvent se poser
// Pas les fiches des vidéos (liste et fiche ouverte) : seulement le reste de la page
const SUPPORTS="#inscription,#coulisses .demo,#coulisses .projets .carte";
const RAPPORT={k:.981,c:1}; // hauteur / largeur des dessins
function creer(qui){
 const el=suite.querySelector(".cp-"+qui);
 return {qui,el,fond:el.querySelector(".fond"),pas:el.querySelector(".pas"),mains:el.querySelector(".mains"),dessin:el.querySelector("svg"),x:0,y:0,l:60,arrive:false};
}
const K=creer("k"), C=creer("c"), DUO=[K,C];
const largeur=qui=>innerWidth<600?(qui==="k"?62:56):(qui==="k"?80:72);

let mode="maison", carte=null, dehors=false;
let part=.85, but=.85, etat="debout", echeance=0, tours=0, jeton=0, parleur=null;
const dejaDit={};

// Où doivent-ils être ? En haut de page, sur la carte la mieux placée, ou dans le coin
function choisir(){
 const h=kylli.getBoundingClientRect(), rq=q.getBoundingClientRect();
 if(h.top+h.height*.5>0||(document.activeElement===q&&rq.bottom>0&&rq.top<innerHeight))return {mode:"maison",carte:null};
 let meilleure=null,score=Infinity;
 for(const el of document.querySelectorAll(SUPPORTS)){
  const b=el.getBoundingClientRect();
  if(!b.width||b.top<95||b.top>innerHeight-40)continue;
  const s=Math.abs(b.top-innerHeight*.45)-(el===carte?130:0); // il ne saute pas pour un rien
  if(s<=score){score=s;meilleure=el;}
 }
 return meilleure?{mode:"carte",carte:meilleure}:{mode:"coin",carte:null};
}
// Position visée par un personnage
function viser(a){
 const l=largeur(a.qui), h=l*RAPPORT[a.qui];
 if(mode==="maison"){
  let b=(a.qui==="k"?kylli:invite).getBoundingClientRect();
  if(!b.width)b=kylli.getBoundingClientRect();
  return {x:b.left,y:b.top,l:b.width};
 }
 if(mode==="carte"){
  const b=carte.getBoundingClientRect(), lk=largeur("k");
  const xk=b.left+10+part*Math.max(0,b.width-20-lk);
  return {x:a.qui==="k"?xk:Math.max(4,xk-l-14),y:b.top-h,l};
 }
 const xk=innerWidth-largeur("k")*.85-8;
 return {x:a.qui==="k"?xk:xk-l*.85-4,y:innerHeight-h*.85-10,l:l*.85};
}

function poses(enfonce,accoude){
 for(const a of DUO){
  a.fond.style.translate=`0 ${a.qui==="c"?enfonce*.7:enfonce}%`; // Claudy s'enfonce moins : son visage reste au-dessus du bord
  a.mains.classList.toggle("la",accoude);
  a.dessin.classList.toggle("content",accoude);
 }
}
const marcher=oui=>DUO.forEach(a=>a.pas.classList.toggle("marche",oui));
const debout=()=>{etat="debout";marcher(false);poses(0,false);};
const accouder=()=>{etat="appui";marcher(false);poses(37,true);};

function montrer(a,texte){
 parleur=a;dit.textContent=texte;dit.className="dit la de-"+a.qui;
 DUO.forEach(x=>x.el.classList.toggle("parle",x===a));
 placerBulle();
}
function cacherBulle(){parleur=null;dit.classList.remove("la");DUO.forEach(x=>x.el.classList.remove("parle"));}
function placerBulle(){
 if(!parleur)return;
 dit.style.left="0px";
 const centre=parleur.x+parleur.l/2, l=dit.offsetWidth, h=dit.offsetHeight;
 const gauche=Math.max(8,Math.min(innerWidth-l-8,centre-l/2));
 dit.style.left=gauche+"px";dit.style.top=Math.max(6,parleur.y-h-4)+"px";
 dit.style.setProperty("--queue",Math.max(14,Math.min(l-14,centre-gauche))+"px");
}
const endroit=el=>el.id==="inscription"?"inscription":el.matches(".demo")?"demo":"projet";
async function causer(){
 const ou=endroit(carte);
 if(Date.now()-(dejaDit[ou]||0)<15000)return;
 const moi=++jeton;
 await pause(600);
 for(const [qui,texte] of REPLIQUES[ou]||REPLIQUES.autre){
  if(moi!==jeton)return;
  montrer(qui==="k"?K:C,texte);await pause(1100+texte.length*42);
  if(moi!==jeton)return;
  cacherBulle();await pause(200);
 }
 dejaDit[ou]=Date.now(); // seulement si la personne est restée jusqu'au bout
}

function changer(choix){
 if(choix.mode!=="maison"&&!dehors){ // ils quittent le haut de la page, en partant de leur place
  mode="maison";
  DUO.forEach(a=>Object.assign(a,viser(a)));
  dehors=true;suite.classList.add("la");document.body.classList.add("parti");
  if(parlant)saluer();
 }
 mode=choix.mode;carte=choix.carte;
 DUO.forEach(a=>a.arrive=false);
 jeton++;cacherBulle();debout();
 echeance=0;tours=0;part=but=.8+Math.random()*.18;
 suite.classList.toggle("coin",mode==="coin");
}

// Une fois posés : accoudés, et de temps en temps un petit aller-retour sur la carte
function vivre(t,dt){
 if(mode!=="carte"||!K.arrive)return;
 if(!echeance){echeance=t+200;causer();return;}
 if(etat==="marche"){
  const pas=dt*.07/Math.max(80,carte.offsetWidth-K.l-20);
  if(Math.abs(but-part)<=pas){part=but;accouder();echeance=t+9000;}
  else part+=Math.sign(but-part)*pas;
  return;
 }
 if(t<echeance)return;
 if(etat==="debout"){accouder();echeance=t+9000;return;}
 but=part>.7?.42+Math.random()*.14:.82+Math.random()*.16;
 poses(14,false);marcher(true);etat="marche";
}

function deplacer(a,dt){
 const v=viser(a);
 let penche=0;
 if(!a.arrive){
  const retard=a.y-v.y, max=innerHeight*.6; // il ne reste jamais loin derrière quand on défile vite
  if(Math.abs(retard)>max)a.y=v.y+Math.sign(retard)*max;
  const k=1-Math.pow(a.qui==="k"?.82:.86,dt/16.7);
  penche=Math.max(-18,Math.min(18,(v.x-a.x)*.1));
  a.x+=(v.x-a.x)*k;a.y+=(v.y-a.y)*k;a.l+=(v.l-a.l)*k;
  if(Math.hypot(v.x-a.x,v.y-a.y)<3){a.arrive=true;penche=0;}
 }
 if(a.arrive)Object.assign(a,v);
 a.el.classList.toggle("vole",!a.arrive);
 a.el.style.width=a.l+"px";
 a.el.style.transform=`translate(${a.x}px,${a.y}px) rotate(${penche}deg)`;
}

let avant=performance.now();
function image(t){
 const dt=Math.min(50,Math.max(0,t-avant));avant=t;
 const choix=choisir();
 if(choix.mode!==mode||choix.carte!==carte)changer(choix);
 if(dehors){
  DUO.forEach(a=>deplacer(a,dt));
  vivre(t,dt);
  placerBulle();
  if(mode==="maison"&&K.arrive&&C.arrive){ // rentrés : le grand Kylli reprend sa place
   dehors=false;suite.classList.remove("la");document.body.classList.remove("parti");
   silence=Date.now()+3000;
  }
 }
 requestAnimationFrame(image);
}
requestAnimationFrame(image);

for(const a of DUO)a.pas.addEventListener("click",()=>{
 const moi=++jeton, liste=SEULS[a.qui];
 a.pas.animate([{translate:"0 0"},{translate:"0 -16px"},{translate:"0 0"}],{duration:380,easing:"ease-out"});
 montrer(a,liste[Math.floor(Math.random()*liste.length)]);
 setTimeout(()=>{if(moi===jeton)cacherBulle();},1700);
});
})();

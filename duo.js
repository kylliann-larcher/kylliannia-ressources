/* ============ Kylli et Claude ============
 1. En haut de page, ils discutent (ils se taisent dès qu'on utilise le site).
 2. Quand on descend, ils quittent le haut et suivent la personne : ils sautent
    de carte en carte, s'y accoudent, font des allers-retours derrière.
 Il n'y a jamais qu'un seul Kylli et un seul Claude à l'écran.
 Les répliques se modifient juste ci-dessous. "k" = Kylli, "c" = Claude. */
(()=>{
const DISCUSSIONS=[
 [["k","Salut Claude ! Tu fais quoi ?"],["c","Je relis le code du site."],["k","T'as trouvé une faute ?"],["c","Une seule. C'était la tienne."]],
 [["c","C'est quoi, la fiche du moment ?"],["k","Retrouver de l'argent oublié !"],["c","T'en as trouvé ?"],["k","0 €. Je suis un robot."]],
 [["k","Un faux conseiller m'appelle !"],["c","Raccroche. Et rappelle le numéro au dos de ta carte."],["k","J'ai pas de carte."],["c","Alors raccroche encore plus vite."]],
 [["c","Qui nous a codés, déjà ?"],["k","Kylliann. Descends, il a mis une démo !"]]
];
// Ce qu'ils disent quand ils se posent sur une carte (par mot-clé de fiche, puis par endroit)
const REPLIQUES={
 BANQUE:[["k","Celle-là, envoie-la à tes parents."],["c","Surtout s'ils décrochent toujours."]],
 ARGENT:[["k","T'as peut-être de l'argent qui dort !"],["c","Ça vaut le coup de regarder."]],
 EFFACE:[["k","On efface tes photos de 2012 ?"],["c","S'il te plaît. Oui."]],
 MAIL:[["k","20 prompts, cadeau !"],["c","J'en reconnais quelques-uns."]],
 fiche:[["k","Bonne lecture !"],["c","Je garde la page."]],
 inscription:[["k","Laisse ton mail !"],["c","Promis, il écrit pas souvent."]],
 demo:[["k","Touche la carte, ajoute une ville !"],["c","Regarde ça se démêler."]],
 projet:[["k","Il a codé ça aussi."],["c","J'ai vu le code. Ça tient."]],
 autre:[["k","Celle-là est bien."],["c","Je confirme."]]
};
const SEULS={k:["Coucou !","Tu me suis ?","Je te quitte plus."],c:["Salut !","Je réfléchis…","Joli doigt."]};

const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const SALUT="Salut, moi c'est Kylli. T'as vu quelle vidéo ?";
const CLAUDE=`<svg viewBox="0 0 120 92" aria-hidden="true" shape-rendering="crispEdges">
 <g fill="#C4654A"><rect class="pa" x="27" y="62" width="10" height="28"/><rect class="pb" x="43" y="62" width="10" height="28"/><rect class="pa" x="67" y="62" width="10" height="28"/><rect class="pb" x="83" y="62" width="10" height="28"/></g>
 <g fill="#D97757"><rect x="19" y="12" width="82" height="56"/><rect x="4" y="34" width="15" height="16"/><rect class="signe" x="101" y="34" width="15" height="16"/></g>
 <g class="regard" fill="#1B1B1B"><rect x="36" y="26" width="9" height="15"/><rect x="75" y="26" width="9" height="15"/></g>
</svg>`;

/* ---------- 1. La discussion en haut de page ---------- */
const invite=document.createElement("button");
invite.type="button";invite.className="claude claude-hero";invite.setAttribute("aria-label","Claude");invite.innerHTML=CLAUDE;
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
 const texte="Moi c'est Claude. J'ai donné un coup de main pour ce site.";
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
const SUPPORTS="#contenu .grille a,#contenu .fiche,#inscription,#coulisses .demo,#coulisses .projets .carte";
const RAPPORT={k:.981,c:.767}; // hauteur / largeur des dessins
function creer(qui){
 const el=suite.querySelector(".cp-"+qui);
 return {qui,el,fond:el.querySelector(".fond"),pas:el.querySelector(".pas"),mains:el.querySelector(".mains"),dessin:el.querySelector("svg"),x:0,y:0,l:60,arrive:false};
}
const K=creer("k"), C=creer("c"), DUO=[K,C];
const largeur=qui=>innerWidth<600?(qui==="k"?62:48):(qui==="k"?80:64);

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
  a.fond.style.translate=`0 ${enfonce}%`;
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
const endroit=el=>el.matches(".grille a")?el.querySelector(".etiquette").textContent:el.matches(".fiche")?"fiche":el.id==="inscription"?"inscription":el.matches(".demo")?"demo":"projet";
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

// Une fois posés : accoudés, puis un aller-retour, ou un plongeon derrière la carte
function vivre(t,dt){
 if(mode!=="carte"||!K.arrive)return;
 if(!echeance){echeance=t+200;causer();return;}
 if(etat==="marche"){
  const pas=dt*.07/Math.max(80,carte.offsetWidth-K.l-20);
  if(Math.abs(but-part)<=pas){part=but;accouder();echeance=t+4200;}
  else part+=Math.sign(but-part)*pas;
  return;
 }
 if(t<echeance)return;
 if(etat==="debout"){accouder();echeance=t+4200;return;}
 but=part>.7?.42+Math.random()*.14:.82+Math.random()*.16;
 if(etat==="cache"){part=but;accouder();echeance=t+4200;return;}
 if(++tours%2){poses(14,false);marcher(true);etat="marche";}
 else{etat="cache";poses(110,false);echeance=t+800;}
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

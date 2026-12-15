/* ============ Animations de kylliannia.fr ============
   Sans bibliothèque. Le site fonctionne même si ce fichier ne se charge pas.
   Il utilise les variables définies dans index.html (q, contenu, bulle, kylli, fiches…). */
(()=>{
const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
const souris=matchMedia("(hover:hover) and (pointer:fine)").matches;
const coulisses=$("coulisses");

setTimeout(()=>document.body.classList.remove("entree"),5500);

/* ---------- Réseau de neurones en fond ---------- */
(function reseau(){
 const c=document.createElement("canvas");c.id="reseau";c.setAttribute("aria-hidden","true");document.body.prepend(c);
 const x=c.getContext("2d");let l=0,h=0,points=[],px=-999,py=-999;
 function taille(){
  const r=Math.min(devicePixelRatio||1,2), neuf=innerWidth!==l||Math.abs(innerHeight-h)>150;
  if(!neuf)return; // la barre d'adresse du téléphone change la hauteur : on ne recommence pas
  l=innerWidth;h=innerHeight;c.width=l*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);
  const n=Math.min(75,Math.round(l*h/15000));
  points=Array.from({length:n},()=>({x:Math.random()*l,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
 }
 function trait(a,b,bx,by,portee,couleur){
  const d=Math.hypot(a.x-bx,a.y-by);if(d>portee)return;
  x.strokeStyle=`rgba(${couleur},${(1-d/portee)*b})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(bx,by);x.stroke();
 }
 function image(){
  x.clearRect(0,0,l,h);x.lineWidth=1;
  points.forEach((p,i)=>{
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<0||p.x>l)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
   for(let j=i+1;j<points.length;j++)trait(p,.28,points[j].x,points[j].y,125,"110,160,255");
   trait(p,.75,px,py,170,"255,138,61");
   x.fillStyle="rgba(150,185,255,.55)";x.beginPath();x.arc(p.x,p.y,1.8,0,7);x.fill();
  });
  if(!calme)requestAnimationFrame(image);
 }
 taille();image();
 addEventListener("resize",()=>{taille();if(calme)image();});
 addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY;},{passive:true});
 addEventListener("pointerup",e=>{if(e.pointerType==="touch"){px=py=-999;}});
})();

/* ---------- Kylli : regard et réactions ---------- */
if(!calme)addEventListener("pointermove",e=>{
 const r=kylli.getBoundingClientRect();
 const dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height*.4);
 const d=Math.hypot(dx,dy)||1, force=Math.min(1,d/220);
 kylli.style.setProperty("--rx",(dx/d*force*34).toFixed(1)+"px");
 kylli.style.setProperty("--ry",(dy/d*force*26).toFixed(1)+"px");
},{passive:true});
const phrases=["Hé, ça chatouille !","Je suis dessiné avec du code, pas avec une image.","Descends voir qui m'a fabriqué."];
let tour=0;
kylli.addEventListener("click",()=>{
 humeur("content");bulle.textContent=phrases[tour++%phrases.length];
 if(!calme)kylli.animate([{transform:"rotate(0)"},{transform:"rotate(-10deg)"},{transform:"rotate(10deg)"},{transform:"rotate(0)"}],{duration:480});
});

/* ---------- Le champ de recherche écrit tout seul des exemples ---------- */
// Les mots des fiches écrites à la main (ceux annoncés dans les vidéos), pris au chargement
const exemples=fiches.filter(f=>!f.auto).map(cle);
if(!calme&&exemples.length){
 let i=0,n=0,sens=1;
 (function tape(){
  const mot=exemples[i];n+=sens;q.placeholder="Ex. "+mot.slice(0,n);
  let attente=sens>0?130:60;
  if(sens>0&&n>=mot.length){sens=-1;attente=1700;}
  else if(sens<0&&n<=0){sens=1;i=(i+1)%exemples.length;attente=350;}
  setTimeout(tape,attente);
 })();
}

/* ---------- Apparitions et compteurs ---------- */
const guetteur=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove("cache");guetteur.unobserve(e.target);}
}),{threshold:.08});
function compter(el){
 const m=el.textContent.match(/^(\d+)(\D.*)$/);if(!m)return;
 const fin=+m[1], suite=m[2], depart=performance.now();
 (function pas(t){
  const k=Math.min(1,Math.max(0,(t-depart)/1100));
  el.textContent=Math.round(fin*(1-Math.pow(1-k,3)))+suite;
  if(k<1)requestAnimationFrame(pas);
 })(depart);
}
function habiller(){
 if(calme)return;
 // pas d'apparition pendant la frappe ni pendant le passage d'une page à l'autre
 if(document.activeElement!==q&&!document.documentElement.classList.contains("vt"))
  contenu.querySelectorAll(".grille li").forEach((li,i)=>{li.style.setProperty("--d",(i%4)*90+"ms");li.classList.add("cache");guetteur.observe(li);});
 contenu.querySelectorAll(".chiffres b").forEach(compter);
}
new MutationObserver(habiller).observe(contenu,{childList:true});
habiller();
if(!calme)document.querySelectorAll(".apparait").forEach(el=>{el.classList.add("cache");guetteur.observe(el);});

/* ---------- La vignette se transforme en fiche ---------- */
window.transitionFiche=maj=>{
 if(calme||!document.startViewTransition){maj();return;}
 const ouverteAvant=courante&&cle(courante);
 let depart=null;
 if(!ouverteAvant){
  let h="";try{h=decodeURIComponent(location.hash.slice(1));}catch(e){}
  const f=trouve(norm(h));
  depart=f&&contenu.querySelector(`.grille a[href="#${cle(f)}"]`);
  if(depart)depart.style.viewTransitionName="carte";
 }
 document.documentElement.classList.add("vt");
 let arrivee=null;
 const t=document.startViewTransition(()=>{
  if(depart)depart.style.viewTransitionName="";
  maj();
  if(ouverteAvant&&!courante){
   arrivee=contenu.querySelector(`.grille a[href="#${ouverteAvant}"]`);
   if(arrivee)arrivee.style.viewTransitionName="carte";
  }
 });
 t.finished.finally(()=>{if(arrivee)arrivee.style.viewTransitionName="";document.documentElement.classList.remove("vt");});
};

/* ---------- Relief des vignettes ---------- */
if(souris&&!calme)document.addEventListener("pointermove",e=>{
 const a=e.target.closest&&e.target.closest(".grille a,.projets .carte");if(!a)return;
 const r=a.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
 a.style.setProperty("--mx",x*100+"%");a.style.setProperty("--my",y*100+"%");
 a.style.setProperty("--ty",((x-.5)*7).toFixed(2)+"deg");a.style.setProperty("--tx",((.5-y)*7).toFixed(2)+"deg");
},{passive:true});

/* ---------- Barre de lecture ---------- */
const barre=document.createElement("div");barre.id="barre";document.body.append(barre);
const avancer=()=>{const max=document.documentElement.scrollHeight-innerHeight;barre.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;};
addEventListener("scroll",avancer,{passive:true});addEventListener("hashchange",avancer);

/* ---------- Confettis quand on copie un texte ou qu'on s'inscrit ---------- */
function eclat(el){
 if(calme)return;
 const r=el.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
 const couleurs=["#FF8A3D","#2F6FED","#22B07D","#FFD23F","#9DBBFF"];
 for(let i=0;i<36;i++){
  const s=document.createElement("span");s.className="confetti";
  s.style.cssText=`left:${x}px;top:${y}px;background:${couleurs[i%couleurs.length]}`;
  document.body.append(s);
  const a=Math.random()*Math.PI*2, v=50+Math.random()*120;
  s.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v+110}px) rotate(${Math.random()*720}deg)`,opacity:0}],
   {duration:850+Math.random()*500,easing:"cubic-bezier(.15,.7,.4,1)"}).onfinish=()=>s.remove();
 }
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-copier]");if(b)eclat(b);},true);
const etat=formulaire.querySelector(".etat");
new MutationObserver(()=>{if(etat.classList.contains("ok")&&etat.textContent)eclat(etat);}).observe(etat,{childList:true});

/* ---------- « Qui je suis » ---------- */
document.querySelector(".moi").addEventListener("click",e=>{
 e.preventDefault();stat("moi/entete");
 if(courante){location.hash="moi";return;}
 history.replaceState(null,"","#moi");coulisses.scrollIntoView();
});
const ruban=coulisses.querySelector(".defile ul");
if(!calme)[...ruban.children].forEach(li=>{const copie=li.cloneNode(true);copie.setAttribute("aria-hidden","true");ruban.append(copie);});

/* ---------- Démo : le plus court chemin (algorithme 2-opt) ---------- */
(function demo(){
 const c=$("demo-carte"), x=c.getContext("2d");
 let l=0,h=0,villes=[],ordre=[],initial=[],neufs=[],eclair=0,coups=0,fini=false,visible=false,prochain=0,touche=false;
 const dist=(a,b)=>Math.hypot((villes[a].x-villes[b].x)*l,(villes[a].y-villes[b].y)*h);
 const longueur=o=>o.reduce((s,v,i)=>s+dist(v,o[(i+1)%o.length]),0);
 function melanger(){
  ordre=villes.map((_,i)=>i);
  for(let i=ordre.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordre[i],ordre[j]]=[ordre[j],ordre[i]];}
  initial=[...ordre];neufs=[];coups=0;fini=false;prochain=performance.now()+700;
  if(calme){while(etape());fini=true;}
  chiffres();dessiner(0);
 }
 function nouvelles(){
  const n=innerWidth<600?22:30;villes=[];
  for(let essais=0;villes.length<n&&essais<2000;essais++){
   const v={x:.05+Math.random()*.9,y:.07+Math.random()*.86};
   if(villes.every(o=>Math.hypot(o.x-v.x,(o.y-v.y)*.7)>.085))villes.push(v);
  }
  melanger();
 }
 // Cherche deux routes qui gagneraient à être échangées, et les échange
 function etape(){
  const n=ordre.length;
  for(let i=0;i<n-1;i++)for(let j=i+2;j<n;j++){
   const a=ordre[i],b=ordre[i+1],d=ordre[j],e=ordre[(j+1)%n];
   if(a===e)continue;
   if(dist(a,d)+dist(b,e)<dist(a,b)+dist(d,e)-.5){
    ordre.splice(i+1,j-i,...ordre.slice(i+1,j+1).reverse());
    neufs=[[a,d],[b,e]];eclair=1;coups++;return true;
   }
  }
  return false;
 }
 function chiffres(){
  $("demo-gain").textContent=(l&&initial.length?Math.max(0,Math.round((1-longueur(ordre)/longueur(initial))*100)):0)+" %";
  $("demo-villes").textContent=villes.length;$("demo-coups").textContent=coups;
 }
 function ligne(a,b){x.moveTo(villes[a].x*l,villes[a].y*h);x.lineTo(villes[b].x*l,villes[b].y*h);}
 function dessiner(t){
  if(!l)return;
  x.clearRect(0,0,l,h);x.lineCap="round";
  x.strokeStyle=fini?"#22B07D":"#4C86F7";x.lineWidth=2.5;x.beginPath();
  ordre.forEach((v,i)=>ligne(v,ordre[(i+1)%ordre.length]));x.stroke();
  if(eclair>.02){x.strokeStyle=`rgba(255,138,61,${eclair})`;x.lineWidth=5;x.beginPath();neufs.forEach(([a,b])=>ligne(a,b));x.stroke();eclair*=.93;}
  villes.forEach(v=>{x.fillStyle="#E8F0FF";x.beginPath();x.arc(v.x*l,v.y*h,4,0,7);x.fill();});
  // une fois le chemin trouvé, un point le parcourt
  if(fini&&!calme){
   let reste=(t*.13)%longueur(ordre);
   for(let i=0;i<ordre.length;i++){
    const a=ordre[i],b=ordre[(i+1)%ordre.length],d=dist(a,b);
    if(reste<=d){
     const k=reste/d, px=(villes[a].x+(villes[b].x-villes[a].x)*k)*l, py=(villes[a].y+(villes[b].y-villes[a].y)*k)*h;
     x.fillStyle="rgba(255,138,61,.3)";x.beginPath();x.arc(px,py,13,0,7);x.fill();
     x.fillStyle="#FF8A3D";x.beginPath();x.arc(px,py,6,0,7);x.fill();break;
    }
    reste-=d;
   }
  }
 }
 let boucle=0;
 function animer(t){
  if(!visible){boucle=0;return;}
  if(!fini&&t>=prochain){if(!etape())fini=true;chiffres();prochain=t+85;}
  dessiner(t);boucle=requestAnimationFrame(animer);
 }
 new ResizeObserver(()=>{
  const r=Math.min(devicePixelRatio||1,2);l=c.clientWidth;h=c.clientHeight;
  c.width=l*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);
  if(calme&&l){while(etape());fini=true;} // sans animation : résolu dès que la carte a une taille
  chiffres();dessiner(0);
 }).observe(c);
 new IntersectionObserver(es=>{
  visible=es[es.length-1].isIntersecting;
  if(visible&&!boucle&&!calme){prochain=performance.now()+700;boucle=requestAnimationFrame(animer);}
 },{threshold:.25}).observe(c);
 c.addEventListener("click",e=>{
  if(villes.length>=60)return;
  const r=c.getBoundingClientRect();villes.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height});
  melanger();
  if(!touche){touche=true;stat("demo/touche","Démo utilisée");}
 });
 $("demo-relancer").addEventListener("click",nouvelles);
 nouvelles();
})();
})();

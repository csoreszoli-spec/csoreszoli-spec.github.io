{
const T={
hu:{skip:"Ugrás az idővonalhoz",back:"← Projektek",title:"Híradó a múltból",subtitle:n=>`Magyar-lengyel idővonal: ${n} rövid sztori 1241-től máig.`,
  filters:"Korszakok",all:"Mind",kozep:"Középkor",torok:"Törökök, királyok, lázadók",szabad:"A szabadságharcok kora",szazad:"XX. század",ma:"Napjaink",
  hint:"Húzd az évszámokat, vagy lépj a nyilakkal.",strip:"Idővonal",prev:"Előző",next:"Következő",today:"Mi köze a mához?",knew:"Ezt tudtam",fresh:"Ez új volt!",
  src:"Források:",onMap:"Kapcsolódó sztori a térképen",more:"Még több közös történet:",map:"Bratanki-térkép",progress:(a,b)=>`${a} / ${b} megjelölve`,end:"Vége",
  score:(a,b)=>`${b} sztoriból ${a} ismerős volt.`,left:n=>`Még ${n} sztorinál nem jelölted, hogy ismerted-e.`,go:"Ugorj az elsőre",top:"Melyik lepett meg a legjobban?",none:"Válassz egyet…",
  share:"Megosztás X-en",again:"Újrakezdem",broken:"Az idővonal most nem tölt be. Valószínűleg elírás van az events.js fájlban.",
  post:(a,b,s)=>`${b} magyar-lengyel sztoriból ${a} volt ismerős.${s?` A legmeglepőbb: ${s}.`:""} Neked hány megy?`},
pl:{skip:"Przejdź do osi czasu",back:"← Projekty",title:"Wiadomości z przeszłości",subtitle:n=>`Węgiersko-polska oś czasu: krótkie historie od 1241 roku do dziś (${n}).`,
  filters:"Epoki",all:"Wszystkie",kozep:"Średniowiecze",torok:"Turcy, królowie, buntownicy",szabad:"Czas walk o wolność",szazad:"XX wiek",ma:"Współczesność",
  hint:"Przesuwaj daty albo użyj strzałek.",strip:"Oś czasu",prev:"Poprzednie",next:"Następne",today:"Co to ma wspólnego z dzisiaj?",knew:"Znam to",fresh:"To nowość!",
  src:"Źródła:",onMap:"Powiązana historia na mapie",more:"Więcej wspólnych historii:",map:"Mapa bratanków",progress:(a,b)=>`Zaznaczone: ${a} / ${b}`,end:"Koniec",
  score:(a,b)=>`Znane historie: ${a} z ${b}.`,left:n=>`Bez odpowiedzi: ${n}.`,go:"Przejdź do pierwszej",top:"Co zaskoczyło Cię najbardziej?",none:"Wybierz…",
  share:"Udostępnij na X",again:"Od nowa",broken:"Oś czasu chwilowo się nie wczytuje.",
  post:(a,b,s)=>`Znane mi historie węgiersko-polskie: ${a} z ${b}.${s?` Największe zaskoczenie: ${s}.`:""} A Ty ile znasz?`},
en:{skip:"Skip to the timeline",back:"← Projects",title:"News from the Past",subtitle:n=>`A Hungarian-Polish timeline: ${n} short stories from 1241 to today.`,
  filters:"Eras",all:"All",kozep:"Middle Ages",torok:"Turks, Kings and Rebels",szabad:"The Age of Freedom Fights",szazad:"20th Century",ma:"Our Times",
  hint:"Drag the years or use the arrows.",strip:"Timeline",prev:"Previous",next:"Next",today:"What’s it got to do with today?",knew:"I knew this",fresh:"New to me!",
  src:"Sources:",onMap:"Related story on the map",more:"More shared stories:",map:"Bratanki map",progress:(a,b)=>`${a} / ${b} marked`,end:"The end",
  score:(a,b)=>`You knew ${a} of ${b} stories.`,left:n=>`Not marked yet: ${n}.`,go:"Go to the first one",top:"Which one surprised you most?",none:"Pick one…",
  share:"Share on X",again:"Start over",broken:"The timeline can’t be loaded right now.",
  post:(a,b,s)=>`I knew ${a} of ${b} Hungarian-Polish stories.${s?` Biggest surprise: ${s}.`:""} How many do you know?`}};
const PAGE="https://csorike.eu/projects/idovonal/",ERAS=["kozep","torok","szabad","szazad","ma"],KEY="csorike-idovonal";
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const all=typeof EVENTS==="undefined"?[]:EVENTS,END={id:"vege"};
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
/* votes: { id: 1 (tudtam) vagy 0 (új volt) } – csak ebben a böngészőben tárolódik */
let me={votes:{},top:""};try{const s=JSON.parse(store.get(KEY));if(s&&s.votes)me={votes:s.votes,top:s.top||""}}catch{}
const save=()=>store.set(KEY,JSON.stringify(me));
const want=new URLSearchParams(location.search).get("lang")||store.get("csorike-lang")||(navigator.language||"hu").slice(0,2);
let lang=T[want]?want:want==="cs"||want==="sk"?"pl":"en",era="all",list=[...all,END],at=0;
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches||document.documentElement.classList.contains("a11y-reduce-motion");
const strip=$("strip"),dots=()=>[...strip.querySelectorAll("button")];
const voted=()=>all.filter(e=>e.id in me.votes),knew=()=>voted().filter(e=>me.votes[e.id]).length;

/* ---- csúszka ---- */
function drawStrip(){const t=T[lang];dots().forEach(b=>b.remove());
  strip.insertAdjacentHTML("beforeend",list.map((e,i)=>{const v=me.votes[e.id],p=list[i-1],gap=p&&e.dot?Math.min(110,Math.round((parseInt(e.dot)-parseInt(p.dot))*.7)):0;
    const y=e===END?"":e[lang].year;const name=e===END?t.end:`${y.startsWith(e.dot)||y===e.dot?y:e.dot+", "+y}. ${e[lang].title}${v===undefined?"":` (${v?t.knew:t.fresh})`}`;
    return `<button type="button" data-i="${i}" class="${v===undefined?"":v?"knew":"fresh"}" style="--g:${gap}px" aria-label="${esc(name)}"><b>${e===END?t.end:e.dot}</b><i>${v===undefined?"":v?"✓":"!"}</i></button>`}).join(""));
  mark();drawLine()}
function drawLine(){const d=dots(),a=d[0],z=d[d.length-1];$("line").style.left=a.offsetLeft+44+"px";$("line").style.width=z.offsetLeft-a.offsetLeft+"px"}
function mark(){dots().forEach((b,i)=>{b.tabIndex=i===at?0:-1;i===at?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")});
  $("prev").setAttribute("aria-disabled",at===0);$("next").setAttribute("aria-disabled",at===list.length-1);
  $("progress").textContent=all.length?T[lang].progress(voted().length,all.length):""}
const mid=b=>b.offsetLeft+b.offsetWidth/2-strip.clientWidth/2;
let self=false,timer;
/* self: mi görgetünk, nem a látogató, ilyenkor a görgetés nem választ új megállót */
function center(smooth){self=true;clearTimeout(timer);timer=setTimeout(()=>self=false,smooth?700:120);strip.scrollTo({left:mid(dots()[at]),behavior:smooth&&!calm()?"smooth":"instant"})}
const nearest=()=>{const d=dots();let k=0;d.forEach((b,i)=>{if(Math.abs(mid(b)-strip.scrollLeft)<Math.abs(mid(d[k])-strip.scrollLeft))k=i});return k};
strip.addEventListener("scroll",()=>{if(self||down)return;const k=nearest();if(k!==at)go(k,{scroll:false});clearTimeout(timer);timer=setTimeout(()=>center(true),180)});
for(const n of ["touchstart","wheel"])strip.addEventListener(n,()=>{self=false;clearTimeout(timer)},{passive:true});
let down=null,moved=false;
strip.addEventListener("pointerdown",e=>{moved=false;if(e.pointerType!=="mouse"||e.button)return;down={x:e.clientX,s:strip.scrollLeft};self=false;clearTimeout(timer)});
addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-down.x;if(!moved&&Math.abs(dx)<6)return;moved=true;strip.classList.add("drag");strip.scrollTo({left:down.s-dx,behavior:"instant"});const k=nearest();if(k!==at)go(k,{scroll:false})});
const drop=()=>{if(!down)return;down=null;strip.classList.remove("drag");if(moved)center(true)};
addEventListener("pointerup",drop);addEventListener("pointercancel",drop);
strip.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&!moved)go(+b.dataset.i);moved=false});
strip.addEventListener("keydown",e=>{const k={ArrowLeft:at-1,ArrowRight:at+1,Home:0,End:list.length-1}[e.key];if(k===undefined)return;e.preventDefault();go(k);dots()[at].focus({preventScroll:true})});
addEventListener("resize",()=>{drawLine();center(false)});

/* ---- megálló ---- */
function go(i,{scroll=true,hash=true,anim=true}={}){if(i<0||i>=list.length)return;const dir=Math.sign(i-at);at=i;mark();drawStop();if(scroll)center(true);
  if(hash)try{history.replaceState(null,"","#"+list[at].id)}catch{}
  clearTimeout(go.t);go.t=setTimeout(()=>{const e=list[at];$("say").textContent=e===END?T[lang].end:`${e[lang].year}. ${e[lang].title}`},350);
  if(anim&&dir&&!calm())$("stop").animate([{opacity:.25,transform:`translateX(${dir*28}px)`},{opacity:1,transform:"none"}],{duration:220,easing:"ease-out"})}
function drawStop(){const t=T[lang],e=list[at],box=$("stop");box.className=e===END?"stop end":"stop";
  if(!all.length){box.textContent=t.broken;return}
  if(e===END)return drawEnd(box,t);
  const x=e[lang],v=me.votes[e.id],n=list[at+1];
  box.innerHTML=`<div class="side"><p class="year${x.year.length>4?" long":""}">${esc(x.year)}</p><p class="era">${t[e.era]}</p></div>
<div><h2>${esc(x.title)}</h2><p class="story">${esc(x.story)}</p><p class="today"><b>${t.today}</b>${esc(x.today)}</p>
<div class="acts"><button type="button" class="btn k" data-v="1" aria-pressed="${v===1}">${t.knew}</button><button type="button" class="btn f" data-v="0" aria-pressed="${v===0}">${t.fresh}</button><button type="button" class="btn" data-a="next">${t.next}: ${n===END?t.end:esc(n.dot)} <span aria-hidden="true">→</span></button></div>
<p class="src">${t.src} ${e.sources.map(([l,u])=>`<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(l)} (${esc(new URL(u).hostname.replace(/^www\./,""))})</a>`).join(" ")}${e.map?`<br><a href="../bratanki-terkep/index.html#${e.map}">${t.onMap} →</a>`:""}</p></div>`}
const label=e=>`${e[lang].year} – ${e[lang].title}`;
function drawEnd(box,t){const left=all.length-voted().length,top=all.find(e=>e.id===me.top);
  box.innerHTML=`<h2 class="score">${t.score(knew(),all.length)}</h2>${left?`<p>${t.left(left)} <button type="button" class="btn" data-a="left">${t.go}</button></p>`:""}
<label for="top">${t.top}</label><select id="top"><option value="">${t.none}</option>${all.map(e=>`<option value="${e.id}"${e===top?" selected":""}>${esc(label(e))}</option>`).join("")}</select>
<div class="acts"><a class="btn main" id="share" target="_blank" rel="noreferrer">${t.share}</a><button type="button" class="btn" data-a="again">${t.again}</button></div>`;link()}
function link(){const e=all.find(x=>x.id===me.top);$("share").href=`https://x.com/intent/post?text=${encodeURIComponent(T[lang].post(knew(),all.length,e?label(e):""))}&url=${encodeURIComponent(PAGE)}`}
$("stop").addEventListener("change",e=>{if(e.target.id==="top"){me.top=e.target.value;save();link()}});
$("stop").addEventListener("click",ev=>{const b=ev.target.closest("button");if(!b)return;const e=list[at];
  if(b.dataset.v){const v=+b.dataset.v;me.votes[e.id]===v?delete me.votes[e.id]:me.votes[e.id]=v;save();
    $("stop").querySelectorAll("[data-v]").forEach(x=>x.setAttribute("aria-pressed",me.votes[e.id]===+x.dataset.v));drawStrip()}
  else if(b.dataset.a==="next"){go(at+1);focusStop()}
  else if(b.dataset.a==="left"){setEra("all");go(all.findIndex(x=>!(x.id in me.votes)));focusStop()}
  else{me={votes:{},top:""};save();setEra("all");drawStrip();go(0);focusStop()}});
function focusStop(){const h=$("stop").querySelector("h2");h.tabIndex=-1;h.focus({preventScroll:true});if($("stop").getBoundingClientRect().top<0)document.querySelector(".rail").scrollIntoView({behavior:calm()?"instant":"smooth"})}
/* a kártyát ujjal is lehet lapozni */
let t0=null;$("stop").addEventListener("touchstart",e=>t0=e.touches.length===1?e.touches[0]:null,{passive:true});
$("stop").addEventListener("touchend",e=>{if(!t0)return;const p=e.changedTouches[0],dx=p.clientX-t0.clientX,dy=p.clientY-t0.clientY;t0=null;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))go(at-Math.sign(dx))},{passive:true});
$("prev").addEventListener("click",()=>go(at-1));$("next").addEventListener("click",()=>go(at+1));

/* ---- korszak, nyelv ---- */
function setEra(k){const cur=list[at];era=k;list=[...all.filter(e=>k==="all"||e.era===k),END];at=Math.max(0,cur===END?0:list.indexOf(cur));
  $("filters").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.e===era));drawStrip();go(at,{anim:false,scroll:false});center(false)}
$("filters").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setEra(b.dataset.e)});
function setLang(l){lang=l;const t=T[l];document.documentElement.lang=l;document.title=t.title+" | csorike";
  document.querySelectorAll("[data-t]").forEach(e=>{const x=t[e.dataset.t];e.textContent=typeof x==="function"?x(all.length):x});
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
  $("filters").setAttribute("aria-label",t.filters);strip.setAttribute("aria-label",t.strip);$("prev").setAttribute("aria-label",t.prev);$("next").setAttribute("aria-label",t.next);
  $("filters").innerHTML=["all",...ERAS].map(k=>`<button type="button" data-e="${k}" aria-pressed="${k===era}">${t[k]}</button>`).join("");
  drawStrip();drawStop();center(false)}
document.querySelector(".langs").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b&&b.dataset.lang!==lang){store.set("csorike-lang",b.dataset.lang);setLang(b.dataset.lang)}});
const fromHash=()=>[...all,END].findIndex(e=>"#"+e.id===decodeURIComponent(location.hash));
if(fromHash()>0)at=fromHash();
addEventListener("hashchange",()=>{const i=fromHash();if(i>=0){if(era!=="all")setEra("all");go(i)}});
setLang(lang);document.fonts?.ready.then(()=>center(false))}

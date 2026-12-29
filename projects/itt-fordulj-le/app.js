{
const T={
hu:{skip:"Ugrás a helyekhez",back:"← Projektek",title:"Itt fordulj le!",
  lead:"Az autópályáról Magyarország egyenes, lapos és tele van kamionokkal. Aztán az ember lefordul, és tíz perc múlva egy barlanglakás előtt áll, ahol sci-fit forgattak. Errefelé lakom, és ezeket a helyeket mutatnám meg nektek, ha beülnétek mellém. Nem a legismertebbek. Pont ezért érdemes megállni.",
  tourTitle:"Bükkalja két nap alatt",tourText:"Derenk külön kirándulás, ez pedig egy kényelmes kör: az első este Bogácson alszunk, a második végén visszaérünk Mezőkövesdre.",
  day:n=>`${n}. nap`,open:n=>`A ${n}. nap útvonala a Google Térképen`,mapNote:"Vázlat: a sorrendet mutatja, nem a pontos utakat.",
  why:"Miért fordulj le itt?",go:"Útvonal ide",m3:"M3 autópálya",onMap:"Derenk a Bratanki-térképen",newtab:"új lapon nyílik",
  staff:"Helyi szerkesztőség: Goldyka (terepszemle, fűminőség), Archie (terepszemle, Goldyka ellenőrzése) és Buksi (gasztronómiai rovat, asztal alatti kóstolás).",bye:"Ha valamelyik helyre eljuttok, küldjetek egy képet. Cserébe megmutatom, hova forduljatok le legközelebb.",broken:"A helyek most nem töltenek be. Valószínűleg elírás van a places.js fájlban."},
pl:{skip:"Przejdź do miejsc",back:"← Projekty",title:"Skręć tutaj!",
  lead:"Z autostrady Węgry są proste, płaskie i pełne ciężarówek. A potem człowiek skręca i po dziesięciu minutach stoi przed domem wykutym w skale, w którym kręcono science fiction. Mieszkam w tych stronach i właśnie te miejsca pokazałbym wam, gdybyście wsiedli do mojego auta. Nie są najsłynniejsze. Właśnie dlatego warto się zatrzymać.",
  tourTitle:"Bükkalja w dwa dni",tourText:"Derenk to osobna wycieczka, a to jest spokojna pętla: pierwszą noc spędzamy w Bogácsu, a pod koniec drugiego dnia wracamy do Mezőkövesd.",
  day:n=>`Dzień ${n}`,open:n=>`Trasa na dzień ${n} w Mapach Google`,mapNote:"Szkic: pokazuje kolejność, a nie dokładne drogi.",
  why:"Dlaczego warto tu skręcić?",go:"Wyznacz trasę",m3:"autostrada M3",onMap:"Derenk na mapie bratanków",newtab:"otwiera się w nowej karcie",
  staff:"Lokalna redakcja: Goldyka i Archie (inspekcja terenu) oraz Buksi (dział kulinarny, degustacja pod stołem).",bye:"Jeśli dotrzecie w któreś z tych miejsc, przyślijcie mi zdjęcie. W zamian pokażę wam, gdzie skręcić następnym razem.",broken:"Miejsca chwilowo się nie wczytują."},
en:{skip:"Skip to the places",back:"← Projects",title:"Turn off here!",
  lead:"From the motorway, Hungary is straight, flat and full of lorries. Then you turn off, and ten minutes later you are standing in front of a cave house where they filmed science fiction. I live around here, and these are the places I would show you if you hopped into my car. They are not the most famous ones. That is exactly why they are worth a stop.",
  tourTitle:"Bükkalja in two days",tourText:"Derenk is a separate trip; this one is an easy loop: we spend the first night in Bogács and get back to Mezőkövesd at the end of the second day.",
  day:n=>`Day ${n}`,open:n=>`Day ${n} route on Google Maps`,mapNote:"A sketch: it shows the order, not the exact roads.",
  why:"Why turn off here?",go:"Directions",m3:"M3 motorway",onMap:"Derenk on the Bratanki map",newtab:"opens in a new tab",
  staff:"Local staff: Goldyka (field inspection, grass quality), Archie (field inspection, inspecting Goldyka) and Buksi (food desk, under-the-table tasting).",bye:"If you make it to any of these places, send me a photo. In return, I’ll show you where to turn off next time.",broken:"The places can’t be loaded right now."}};
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const ok=typeof PLACES!=="undefined"&&typeof PHOTOS!=="undefined",all=ok?PLACES:[],tour=all.filter(p=>p.day);
const DIR="https://www.google.com/maps/dir/?api=1&destination=";
let lang="hu";

/* *dőlt*, **félkövér**, [felirat](link) és a koordináták */
const ext=(u,html,cls="")=>`<a${cls&&` class="${cls}"`} href="${u}" target="_blank" rel="noreferrer">${html}<span class="sr"> (${T[lang].newtab})</span></a>`;
const md=s=>esc(s).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,(_,a,u)=>ext(u,a)).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/\d\d\.\d{4,}, \d\d\.\d{4,}/g,'<span class="gps">$&</span>');
/* a gyakorlati sorok elején lévő jel csak dísz, a felolvasó átugorja */
const tip=s=>{const i=s.indexOf(" "),ic=s.slice(0,i);return `<li${ic.startsWith("⚠")?' class="warn"':""}><span aria-hidden="true">${ic}</span><span>${md(s.slice(i+1))}</span></li>`};
function pic(n,sizes,eager){const p=PHOTOS[n],x=p[lang];
  const src=p.svg?`src="img/${n}.svg"`:`src="img/${n}-800.webp" srcset="img/${n}-800.webp ${p.small}w,img/${n}-1600.webp ${p.w}w" sizes="${sizes}"`;
  return `<figure${p.h>p.w*1.15?' class="tall"':""} style="--ar:${(p.w/p.h).toFixed(3)}"><img ${src} width="${p.w}" height="${p.h}" alt="${esc(x.alt)}"${eager?"":' loading="lazy"'}><figcaption>${esc(x.cap)}</figcaption></figure>`}
/* kis képek: soronként kettő, egyforma magasan; a nagyon széles kép és a pár nélkül maradt egyedül áll */
function rows(list){const r=[];let open=null;for(const k of list){if(PHOTOS[k].w>PHOTOS[k].h*2.2)r.push([k]);else if(open){open.push(k);open=null}else r.push(open=[k])}
  return r.map(x=>`<div class="row">${x.map(k=>pic(k,x.length>1?"(max-width:860px) 46vw, 300px":"(max-width:860px) 92vw, 540px")).join("")}</div>`).join("")}
function stop(p){const t=T[lang],x=p[lang],n=tour.indexOf(p)+1,[first,...rest]=p.photos,half="(max-width:860px) 92vw, 540px";
  return `<article class="stop${rest.length?"":" solo"}" id="${p.id}" aria-labelledby="${p.id}-h"><h2 id="${p.id}-h" tabindex="-1"><span class="sign">${n?`<b>${n}</b>`:""}${esc(x.name)}<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V26q0-10 10-10h16M29 6l10 10-10 10"/></svg></span><span class="sr">: </span><span class="ttl">${esc(x.title)}</span></h2>
<div class="cover">${pic(first,half,!n)}</div>
<div class="text">${x.story.map(s=>`<p>${md(s)}</p>`).join("")}
<p class="why"><b>${t.why}</b> ${md(x.why)}</p>
<h3>${esc(x.knowTitle)}</h3><ul class="know">${x.know.map(tip).join("")}</ul>
<p class="acts">${ext(DIR+p.go,`${t.go}<span class="sr">: ${esc(x.name)}</span>`,"btn main")}${p.id==="derenk"?`<a class="btn" href="../bratanki-terkep/index.html#derenk">${t.onMap}</a>`:""}</p></div>
${rest.length?`<div class="more">${rows(rest)}</div>`:""}${p.wide?`<div class="wide">${pic(p.wide,"(max-width:1180px) 92vw, 1100px")}</div>`:""}</article>`}

/* ---- útvonalvázlat ---- */
const AT={"mezokovesd":[430,520,"l"],"szomolya":[170,350,"l"],"noszvaj":[150,150,"l"],"bogacsi-to":[300,232,"b"],"bogacs":[400,300,"r"],"cserepfalu":[440,176,"r"],"suba-lyuk":[380,60,"l"]};
function drawMap(){const t=T[lang],pin=p=>{const [x,y,s]=AT[p.id],n=tour.indexOf(p)+1,dx=s==="r"?30:s==="l"?-30:28;
    return `<a href="#${p.id}" tabindex="-1"><circle class="d${p.day}" cx="${x}" cy="${y}" r="21"/><text class="n" x="${x}" y="${y+8}">${n}</text><text class="l" x="${x+dx}" y="${y+(s==="b"?52:7)}" text-anchor="${s==="r"?"start":"end"}">${esc(p[lang].name)}</text></a>`};
  $("map").innerHTML=`<path class="m3" d="M-20 606Q300 566 620 600"/><path class="m3d" d="M-20 606Q300 566 620 600"/><text class="m" x="24" y="574">${t.m3}</text>
<path class="r1" d="M430 588V520Q400 410 300 400T170 350Q90 250 150 150Q210 150 300 232Q360 250 400 300"/><path class="r2" d="M400 300Q470 250 440 176Q430 110 380 60"/><path class="back2" d="M380 60C510 30 600 120 600 280S530 490 430 520"/>${tour.map(pin).join("")}`}
const Q={"bogacs":"Bog%C3%A1cs","cserepfalu":"Cser%C3%A9pfalu"},spot=p=>Q[p.id]||p.go;
function route(d){const s=tour.filter(p=>p.day===d).map(spot);if(d===2){s.unshift(Q.bogacs);s.push(spot(tour[0]))}
  return `https://www.google.com/maps/dir/?api=1&origin=${s[0]}&destination=${s.at(-1)}&waypoints=${s.slice(1,-1).join("%7C")}&travelmode=driving`}
function drawDays(){const t=T[lang];$("days").innerHTML=[1,2].map(d=>`<h3 class="d${d}">${t.day(d)}</h3><ol start="${tour.findIndex(p=>p.day===d)+1}">${tour.filter(p=>p.day===d).map(p=>`<li><a href="#${p.id}">${esc(p[lang].name)}</a></li>`).join("")}</ol><p>${ext(route(d),t.open(d))}</p>`).join("")}

function setLang(l){lang=l;const t=T[l];document.documentElement.lang=l;document.title=t.title+" | csorike";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
  if(!ok){$("opening").textContent=t.broken;document.querySelector(".tour").hidden=true;return}
  $("opening").innerHTML=all.filter(p=>!p.day).map(stop).join("");$("stops").innerHTML=tour.map(stop).join("");
  $("byePhoto").innerHTML=pic("buksi","(max-width:860px) 92vw, 440px");drawDays();drawMap()}
document.querySelector(".langs").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b&&b.dataset.lang!==lang){store.set("csorike-lang",b.dataset.lang);setLang(b.dataset.lang)}});
const want=new URLSearchParams(location.search).get("lang")||store.get("csorike-lang")||(navigator.language||"hu").slice(0,2);
setLang(T[want]?want:want==="cs"||want==="sk"?"pl":"en");
/* a helyek utólag kerülnek az oldalra, ezért a #szomolya típusú linkhez magunk ugrunk */
const jump=()=>{const e=location.hash&&$(decodeURIComponent(location.hash.slice(1)));if(e&&e.classList.contains("stop"))e.scrollIntoView()};
jump();addEventListener("load",jump)}

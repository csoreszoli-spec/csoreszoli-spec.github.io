{
const T={
hu:{skip:"Ugrás a helyekhez",back:"← Projektek",title:"Itt fordulj le!",
  lead:"Az autópályáról Magyarország egyenes, lapos és tele van kamionokkal. Aztán az ember lefordul, és tíz perc múlva egy barlanglakás előtt áll, ahol sci-fit forgattak. Errefelé lakom, és ezeket a helyeket mutatnám meg nektek, ha beülnétek mellém. Nem a legismertebbek. Pont ezért érdemes megállni.",
  toMap:"← Térkép",listTitle:"Hova forduljunk?",foodTitle:"Mit együnk?",foodText:"Buksi gasztronómiai rovata. A szabály egyszerű: csak olyan hely kerülhet be, ahol mi is ettünk vagy ittunk. A nyitvatartást indulás előtt nézzétek meg.",soon:"A többi részre még nem fordultunk le. De közeledünk.",blank:"Ide még nem\nfordultunk le.",atlasNote:"Koppints egy táblára. A foltok nagyjából mutatják a területet. Térképadat: Natural Earth.",krakow:"Erre van Krakkó",
  stops:(n,m)=>m?`Eddig ${n} megálló, és bővül`:`${n} megálló`,open1:"Megnézem",cities:["Budapest","Győr","Pécs","Szeged","Debrecen","Miskolc","Balaton"],
  day:n=>`${n}. nap`,open:n=>n?`${n===1?"Az":"A"} ${n}. nap útvonala a Google Térképen`:"Az útvonal a Google Térképen",mapNote:"Vázlat: a sorrendet mutatja, nem a pontos utakat.",
  big:"megnyitás nagyban",shut:"Bezárás",prev:"Előző kép",next:"Következő kép",tell:"Mesélek még",why:"Miért fordulj le itt?",go:"Útvonal ide",m3:"M3 autópálya",onMap:"Derenk a Bratanki-térképen",photo:"Fotó",mods:{small:"kicsinyítve",blur:"kicsinyítve, részben elhomályosítva"},pd:"közkincs",newtab:"új lapon nyílik",
  staff:"Helyi szerkesztőség: Goldyka (terepszemle, fűminőség), Archie (terepszemle, Goldyka ellenőrzése) és Buksi (gasztronómiai rovat, asztal alatti kóstolás).",bye:"Ha valamelyik helyre eljuttok, küldjetek egy képet. Cserébe megmutatom, hova forduljatok le legközelebb.",broken:"A helyek most nem töltenek be. Valószínűleg elírás van a places.js fájlban."},
pl:{skip:"Przejdź do miejsc",back:"← Projekty",title:"Skręć tutaj!",
  lead:"Z autostrady Węgry są proste, płaskie i pełne ciężarówek. A potem człowiek skręca i po dziesięciu minutach stoi przed domem wykutym w skale, w którym kręcono science fiction. Mieszkam w tych stronach i właśnie te miejsca pokazałbym wam, gdybyście wsiedli do mojego auta. Nie są najsłynniejsze. Właśnie dlatego warto się zatrzymać.",
  toMap:"← Mapa",listTitle:"Gdzie skręcamy?",foodTitle:"Co zjeść?",foodText:"Dział kulinarny Buksiego. Zasada jest prosta: trafiają tu tylko miejsca, w których sami jedliśmy albo piliśmy. Przed wyjazdem sprawdźcie godziny otwarcia.",soon:"W inne strony jeszcze nie skręciliśmy. Ale się zbliżamy.",blank:"Tu jeszcze nie\nskręciliśmy.",atlasNote:"Dotknij tablicy. Plamy pokazują obszar w przybliżeniu. Dane mapy: Natural Earth.",krakow:"Tędy do Krakowa",
  stops:(n,m)=>m?`Na razie ${n} przystanków, będzie więcej`:n===1?"1 przystanek":`Przystanki: ${n}`,open1:"Zobacz",cities:["Budapeszt","Győr","Pecz","Segedyn","Debreczyn","Miszkolc","Balaton"],
  day:n=>`Dzień ${n}`,open:n=>n?`Trasa na dzień ${n} w Mapach Google`:"Trasa w Mapach Google",mapNote:"Szkic: pokazuje kolejność, a nie dokładne drogi.",
  big:"powiększ",shut:"Zamknij",prev:"Poprzednie zdjęcie",next:"Następne zdjęcie",tell:"Opowiem wam więcej",why:"Dlaczego warto tu skręcić?",go:"Wyznacz trasę",m3:"autostrada M3",onMap:"Derenk na mapie bratanków",photo:"Zdjęcie",mods:{small:"pomniejszone",blur:"pomniejszone, częściowo zamazane"},pd:"domena publiczna",newtab:"otwiera się w nowej karcie",
  staff:"Lokalna redakcja: Goldyka i Archie (inspekcja terenu) oraz Buksi (dział kulinarny, degustacja pod stołem).",bye:"Jeśli dotrzecie w któreś z tych miejsc, przyślijcie mi zdjęcie. W zamian pokażę wam, gdzie skręcić następnym razem.",broken:"Miejsca chwilowo się nie wczytują."},
en:{skip:"Skip to the places",back:"← Projects",title:"Turn off here!",
  lead:"From the motorway, Hungary is straight, flat and full of lorries. Then you turn off, and ten minutes later you are standing in front of a cave house where they filmed science fiction. I live around here, and these are the places I would show you if you hopped into my car. They are not the most famous ones. That is exactly why they are worth a stop.",
  toMap:"← Map",listTitle:"Where shall we turn off?",foodTitle:"What shall we eat?",foodText:"Buksi’s food desk. The rule is simple: a place only gets in if we’ve eaten or drunk there ourselves. Check the opening hours before you set off.",soon:"We haven’t turned off anywhere else yet. But we’re getting closer.",blank:"We haven’t turned\noff here yet.",atlasNote:"Tap a sign. The patches show each area roughly. Map data: Natural Earth.",krakow:"This way to Kraków",
  stops:(n,m)=>m?`${n} stops so far, more to come`:n===1?"1 stop":`${n} stops`,open1:"Take a look",cities:["Budapest","Győr","Pécs","Szeged","Debrecen","Miskolc","Balaton"],
  day:n=>`Day ${n}`,open:n=>n?`Day ${n} route on Google Maps`:"The route on Google Maps",mapNote:"A sketch: it shows the order, not the exact roads.",
  big:"view larger",shut:"Close",prev:"Previous photo",next:"Next photo",tell:"Tell me more",why:"Why turn off here?",go:"Directions",m3:"M3 motorway",onMap:"Derenk on the Bratanki map",photo:"Photo",mods:{small:"resized",blur:"resized, partly blurred"},pd:"public domain",newtab:"opens in a new tab",
  staff:"Local staff: Goldyka (field inspection, grass quality), Archie (field inspection, inspecting Goldyka) and Buksi (food desk, under-the-table tasting).",bye:"If you make it to any of these places, send me a photo. In return, I’ll show you where to turn off next time.",broken:"The places can’t be loaded right now."}};
/* a több megállós tájegységek köre: szövegek (titles, notes: napi alcím és megjegyzés), a vázlat pontjai [x, y, a felirat oldala], vonalai, és a napi Google-útvonal pontjai */
const TOURS={
bukkalja:{
  hu:{tourTitle:"Bükkalja három nap alatt",soFar:"Eddig tizenegy megállónál fordultunk le. A Bükkalja ennél jóval nagyobb, úgyhogy ez a lista még bővül.",
    tourText:"Kényelmes kör: az első este Bogácson alszunk, a második végén visszaérünk Mezőkövesdre. A harmadik nap kiruccanás a Bükkalja szélére, egy menekülő király nyomában.",
    titles:{3:"A király nyomában"},notes:{3:"🥪 Erre a napra pakoljatok szendvicset! Jó étkezdét egyik helyen sem tudunk ajánlani. *A király is éhesen menekült.*"}},
  pl:{tourTitle:"Bükkalja w trzy dni",soFar:"Na razie skręciliśmy w jedenastu miejscach. Bükkalja jest dużo większa, więc ta lista będzie rosła.",
    tourText:"Spokojna pętla: pierwszą noc spędzamy w Bogácsu, a pod koniec drugiego dnia wracamy do Mezőkövesd. Trzeci dzień to wypad na skraj Bükkalji, śladami uciekającego króla.",
    titles:{3:"Śladami króla"},notes:{3:"🥪 Na ten dzień spakujcie kanapki! W żadnym z tych miejsc nie umiemy polecić dobrej restauracji. *Król też uciekał głodny.*"}},
  en:{tourTitle:"Bükkalja in three days",soFar:"So far we have turned off at eleven places. Bükkalja is much bigger than that, so this list will grow.",
    tourText:"An easy loop: we spend the first night in Bogács and get back to Mezőkövesd at the end of the second day. Day three is an outing to the edge of Bükkalja, on the trail of a fleeing king.",
    titles:{3:"On the king’s trail"},notes:{3:"🥪 Pack sandwiches for this day! We don’t know a good place to eat at any of the stops. *The king fled hungry too.*"}},
  at:{"mezokovesd":[430,520,"l"],"szomolya":[170,350,"l"],"noszvaj":[150,150,"l"],"bogacsi-to":[300,232,"b"],"bogacs":[400,300,"r"],"cserepfalu":[440,176,"r"],"suba-lyuk":[380,60,"l"],"tibolddaroc":[540,370,"l"],"onod":[560,-160,"l"],"muhi":[510,-20,"r"],"kisgyor":[230,-110,"l"]},
  lines:t=>`<path class="m3" d="M-20 606Q300 566 700 606"/><path class="m3d" d="M-20 606Q300 566 700 606"/><text class="m" x="24" y="574">${t.m3}</text>
<path class="r1" d="M430 588V520Q400 410 300 400T170 350Q90 250 150 150Q210 150 300 232Q360 250 400 300"/><path class="r2" d="M400 300Q470 250 440 176Q430 110 380 60C500 20 612 90 612 220Q612 320 540 370"/><path class="back2" d="M540 370Q500 470 430 520"/><path class="back3" d="M430 520C600 530 655 400 655 200C655 0 650 -140 560 -160"/><path class="r3" d="M560 -160Q570 -80 510 -20Q360 -20 230 -110"/>`,
  route:(d,s)=>d===2?["Bog%C3%A1cs",...s,"47.80475,20.56150"]:d===3?["47.80475,20.56150",...s]:s},
bukk:{
  hu:{tourTitle:"A Bükk két nap alatt",soFar:"A Bükkalja fölött kezdődik az igazi hegy. Tizenkét megálló, két nap, és közben olyan utak, amikért magukért is érdemes elindulni.",
    tourText:"Az első nap vas, víz, egy palota, egy gyógyító kő, aztán a kanyarok, és a végén egy tó. Induljatok reggel, és belefér egy napba, mi is így mentünk végig. A második nap a hegy másik oldala: egy eltűnt kilátó, repülő szén, egy türelmes templom, Szilvásvárad, és egy tó, amihez hozzá se szabad nyúlni.",
    titles:{1:"Víz és kanyarok",2:"A hegy másik oldala"},notes:{1:"🌙 Ha a csillagdát sötétben is látnátok, vagy csónakáznátok egy nagyot, maradjatok estére is.",2:"🌲 Az út itt is vadregényes. *Aki vezet, kérjen külön megállót a nézelődésre.*"}},
  pl:{tourTitle:"Góry Bukowe w dwa dni",soFar:"Nad Bükkalją zaczynają się prawdziwe góry. Dwanaście przystanków, dwa dni, a po drodze trasy, dla których samych warto wyruszyć.",
    tourText:"Pierwszy dzień to żelazo, woda, pałac, uzdrawiający kamień, potem zakręty, a na końcu jezioro. Wyruszcie rano, a wszystko zmieści się w jednym dniu, my też tak przejechaliśmy. Drugi dzień to druga strona gór: wieża, której już nie ma, latający węgiel, cierpliwy kościół, Szilvásvárad i jezioro, którego nie wolno nawet dotknąć.",
    titles:{1:"Woda i zakręty",2:"Druga strona gór"},notes:{1:"🌙 Jeśli chcecie zobaczyć obserwatorium po zmroku albo długo popływać łódką, zostańcie też na wieczór.",2:"🌲 Tu droga też jest dzika i malownicza. *Kierowca niech poprosi o osobny postój na podziwianie.*"}},
  en:{tourTitle:"The Bükk in two days",soFar:"Above Bükkalja the real hills begin. Twelve stops, two days, and along the way roads that are worth the trip all by themselves.",
    tourText:"Day one is iron, water, a palace, a healing stone, then the bends in the road, and a lake at the end. Set off in the morning and it all fits into one day; that’s how we did it, too. Day two is the other side of the hills: a vanished lookout, flying coal, a patient church, Szilvásvárad, and a lake you mustn’t even touch.",
    titles:{1:"Water and bends",2:"The other side of the hills"},notes:{1:"🌙 If you’d like to see the observatory after dark or spend a long time in a rowing boat, stay for the evening, too.",2:"🌲 The road is wild and beautiful here, too. *Drivers should ask for an extra stop just to look around.*"}},
  at:{"ujmassa":[200,90,"b"],"hamori-to":[352,168,"r"],"lillafured":[400,215,"l"],"bukkszentkereszt":[520,350,"l"],"repashuta":[340,440,"l"],"az-ut":[290,570,"r"],"felsotarkany":[110,650,"r"],"szarvasko":[-50,545,"r"],"monosbel":[-40,415,"r"],"belapatfalva":[-30,310,"r"],"szilvasvarad":[10,200,"r"],"lazberc":[80,15,"r"]},
  lines:()=>`<path class="r1" d="M200 90Q280 120 352 168L400 215"/><path class="r1" d="M400 215Q540 230 520 350"/><path class="r1" d="M520 350Q470 430 340 440C340 510 290 500 290 570C330 640 200 600 110 650"/><path class="back2" d="M110 650Q-30 660 -50 545"/><path class="r2" d="M-50 545Q-75 480 -40 415Q-60 360 -30 310Q-30 240 10 200Q10 90 80 15"/>`,
  /* az út maga nem célpont, a Google úgyis azon visz; a Hámori-tó Lillafüred mellett van, és telefonos böngészőben legfeljebb három köztes pont lehet */
  route:(d,s)=>s.filter(x=>!x.includes("&")&&!x.startsWith("H%C3%A1mori"))},
zemplen:{
  hu:{tourTitle:"Zemplén és Tokaj-Hegyalja két nap alatt",soFar:"Ez a borvidék csokoládéval kezdődik, és egy fordított világban ér véget. Hét megálló, két nap, közben várak, ágyúk, egy óriási szobor és két emu.",
    tourText:"Az első nap csoki, Krisztus és egy vár, utána vissza a borvidékre: Tarcal vagy Tokaj környékén érdemes aludni. A második nap a Bodrog mentén visz fel Sárospatakig, és egy tónál ér véget, ahol lent van az ég. Mi egy nap alatt szoktuk körbejárni. De nekünk a szerkesztőség diktálja a tempót, és ő csak a füvet nézi.",
    titles:{1:"Csoki, Krisztus, vár",2:"Emuk, rózsa, tengerszem"},notes:{1:"🍷 Magyarországon aki vezet, egy kortyot sem ihat. A kóstolást hagyjátok estére, a szállás mellé. *Különben a sofőrnek ez nem kirándulás, hanem büntetés.*",2:"👑 Csak egy napotok van? Boldogkőváralja, Sárospatak és a tengerszem legyen a kötelező hármas."}},
  pl:{tourTitle:"Zemplén i Tokaj-Hegyalja w dwa dni",soFar:"Ten region winiarski zaczyna się od czekolady, a kończy w świecie na opak. Siedem przystanków, dwa dni, a po drodze zamki, armaty, ogromna figura i dwa emu.",
    tourText:"Pierwszy dzień to czekolada, Chrystus i zamek, a potem powrót do winnic: najlepiej przenocować w okolicy Tarcalu albo Tokaju. Drugi dzień prowadzi wzdłuż rzeki Bodrog do Sárospatak i kończy się nad jeziorem, w którym niebo jest na dole. My objeżdżamy to zwykle w jeden dzień. Ale u nas tempo dyktuje redakcja, a ona patrzy tylko na trawę.",
    titles:{1:"Czekolada, Chrystus, zamek",2:"Emu, róża, morskie oko"},notes:{1:"🍷 Na Węgrzech kierowca nie może wypić ani łyka. Degustację zostawcie na wieczór, blisko noclegu. *Inaczej dla kierowcy to nie wycieczka, tylko kara.*",2:"👑 Macie tylko jeden dzień? Obowiązkowa trójka to Boldogkőváralja, Sárospatak i morskie oko."}},
  en:{tourTitle:"Zemplén and Tokaj-Hegyalja in two days",soFar:"This wine region starts with chocolate and ends in an upside-down world. Seven stops, two days, with castles, cannons, a giant statue and two emus along the way.",
    tourText:"Day one is chocolate, Christ and a castle, then back to the vineyards: around Tarcal or Tokaj is a good place to sleep. Day two follows the river Bodrog up to Sárospatak and ends at a lake where the sky is at the bottom. We usually do the whole loop in a day. But our pace is set by the editorial staff, and she only looks at the grass.",
    titles:{1:"Chocolate, Christ, castle",2:"Emus, a rose, a tarn"},notes:{1:"🍷 In Hungary drivers may not drink a single drop. Save the tasting for the evening, close to where you’re staying. *Otherwise it’s not a trip for the driver, it’s a punishment.*",2:"👑 Only have one day? Make it Boldogkőváralja, Sárospatak and the tarn."}},
  at:{"szerencs":[110,530,"l"],"tarcal":[300,620,"r"],"tallya":[150,370,"l"],"boldogkovaralja":[160,110,"r"],"szegilong":[380,410,"r"],"sarospatak":[590,190,"l"],"tengerszem":[590,40,"l"]},
  lines:()=>`<path class="back2" d="M160 110C330 230 250 480 300 620"/><path class="r1" d="M110 530Q170 620 300 620Q210 500 150 370Q90 240 160 110"/><path class="r2" d="M300 620Q400 540 380 410Q470 260 590 190V40"/>`,
  /* a második nap a szállástól, Tarcalról indul */
  route:(d,s)=>d===2?["Tarcal",...s]:s}};
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const here=document.body.dataset.region,BASE=here?"../":""; /* üres: a térképes nyitóoldal */
const ok=typeof PLACES!=="undefined"&&typeof PHOTOS!=="undefined"&&typeof REGIONS!=="undefined",all=ok?PLACES.filter(p=>p.region===here):[],tour=all.filter(p=>p.day),TOUR=TOURS[here];
/* a régi, egyoldalas változat linkjei (…/itt-fordulj-le/#szomolya) a megfelelő tájegységre visznek */
if(ok&&!here&&location.hash){const p=PLACES.find(p=>"#"+p.id===location.hash);if(p)location.replace(p.region+"/"+location.search+(p.id===p.region?"":location.hash))}
const DIR="https://www.google.com/maps/dir/?api=1&destination=";
let lang="hu";

/* *dőlt*, **félkövér**, [felirat](link) és a koordináták */
const ext=(u,html,cls="")=>`<a${cls&&` class="${cls}"`} href="${u}" target="_blank" rel="noreferrer">${html}<span class="sr"> (${T[lang].newtab})</span></a>`;
const md=s=>esc(s).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,(_,a,u)=>ext(u,a)).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/\d\d\.\d{4,}, \d\d\.\d{4,}/g,'<span class="gps">$&</span>');
/* a gyakorlati sorok elején lévő jel csak dísz, a felolvasó átugorja */
const tip=s=>{const i=s.indexOf(" "),ic=s.slice(0,i);return `<li${ic.startsWith("⚠")?' class="warn"':""}><span aria-hidden="true">${ic}</span><span>${md(s.slice(i+1))}</span></li>`};
/* más fotós képe: név, licenc, és hogy mit változtattunk rajta */
const credit=(p,t=T[lang],c=p.credit)=>c?`<small>${t.photo}: ${ext(c.url,esc(c.by))}, ${c.lu?ext(c.lu,c.lic):t.pd}, ${t.mods[c.mod]}</small>`:"";
function pic(n,sizes,eager,still){const p=PHOTOS[n],x=p[lang];
  const src=p.svg?`src="${BASE}img/${n}.svg"`:`src="${BASE}img/${n}-800.webp" srcset="${BASE}img/${n}-800.webp ${p.small}w,${BASE}img/${n}-1600.webp ${p.w}w" sizes="${sizes}"`;
  return `<figure${p.h>p.w*1.15?' class="tall"':""} style="--ar:${(p.w/p.h).toFixed(3)}">${still?"":`<button type="button" class="zoom" data-k="${n}" aria-haspopup="dialog">`}<img ${src} width="${p.w}" height="${p.h}" alt="${esc(x.alt)}"${eager?"":' loading="lazy"'}>${still?"":`<span class="sr">, ${T[lang].big}</span></button>`}<figcaption>${esc(x.cap)}${credit(p)}</figcaption></figure>`}
/* kis képek: soronként kettő, egyforma magasan; a nagyon széles kép és a pár nélkül maradt egyedül áll */
function rows(list){const r=[];let open=null;for(const k of list){if(PHOTOS[k].w>PHOTOS[k].h*2.2)r.push([k]);else if(open){open.push(k);open=null}else r.push(open=[k])}
  return r.map(x=>`<div class="row">${x.map(k=>pic(k,x.length>1?"(max-width:860px) 46vw, 300px":"(max-width:860px) 92vw, 540px")).join("")}</div>`).join("")}
function stop(p){const t=T[lang],x=p[lang],H=p.id===here?"h1":"h2",n=tour.indexOf(p)+1,[first,...rest]=p.photos,half="(max-width:860px) 92vw, 540px";
  return `<article class="stop${rest.length?"":" solo"}" id="${p.id}" aria-labelledby="${p.id}-h"><${H} class="head" id="${p.id}-h" tabindex="-1"><span class="sign">${n?`<b>${n}</b>`:""}${esc(x.name)}<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V26q0-10 10-10h16M29 6l10 10-10 10"/></svg></span><span class="sr">: </span><span class="ttl">${esc(x.title)}</span></${H}>
<div class="cover">${pic(first,half,!n)}</div>
<div class="text">${x.story.map(s=>`<p>${md(s)}</p>`).join("")}
${x.more?`<details><summary>${t.tell}<span class="sr">: ${esc(x.name)}</span></summary>${x.more.map(s=>`<p>${md(s)}</p>`).join("")}</details>`:""}
<p class="why"><b>${t.why}</b> ${md(x.why)}</p>
${H==="h1"?"<h2>":"<h3>"}${esc(x.knowTitle)}${H==="h1"?"</h2>":"</h3>"}<ul class="know">${x.know.map(tip).join("")}</ul>
<p class="acts">${ext(DIR+p.go,`${t.go}<span class="sr">: ${esc(x.name)}</span>`,"btn main")}${p.id==="derenk"?`<a class="btn" href="${BASE}../bratanki-terkep/index.html#derenk">${t.onMap}</a>`:""}</p></div>
${rest.length?`<div class="more">${rows(rest)}</div>`:""}${p.wide?`<div class="wide">${pic(p.wide,"(max-width:1180px) 92vw, 1100px")}</div>`:""}</article>`}

/* ---- útvonalvázlat ---- */
function drawMap(){const t=T[lang],pin=p=>{const [x,y,s]=TOUR.at[p.id],n=tour.indexOf(p)+1,dx=s==="r"?30:s==="l"?-30:28;
    return `<a href="#${p.id}" tabindex="-1"><circle class="d${p.day}" cx="${x}" cy="${y}" r="21"/><text class="n" x="${x}" y="${y+8}">${n}</text><text class="l" x="${x+dx}" y="${y+(s==="b"?52:7)}" text-anchor="${s==="r"?"start":"end"}">${esc(p[lang].name)}</text></a>`};
  $("map").innerHTML=TOUR.lines(t)+tour.map(pin).join("")}
const Q={"bogacs":"Bog%C3%A1cs","cserepfalu":"Cser%C3%A9pfalu"},spot=p=>Q[p.id]||p.go;
function route(d){const s=TOUR.route(d,tour.filter(p=>p.day===d).map(spot));
  return `https://www.google.com/maps/dir/?api=1&origin=${s[0]}&destination=${s.at(-1)}&waypoints=${s.slice(1,-1).join("%7C")}&travelmode=driving`}
function drawDays(){const t=T[lang],{titles={},notes={}}=TOUR[lang];const days=[...new Set(tour.map(p=>p.day))],one=days.length<2;$("days").innerHTML=days.map(d=>`${one?"":`<h3 class="d${d}">${t.day(d)}${titles[d]?": "+titles[d]:""}</h3>`}<ol start="${tour.findIndex(p=>p.day===d)+1}">${tour.filter(p=>p.day===d).map(p=>`<li><a href="#${p.id}">${esc(p[lang].name)}</a></li>`).join("")}</ol>${notes[d]?`<p>${md(notes[d])}</p>`:""}<p>${ext(route(d),t.open(one?0:d))}</p>`).join("")}

/* ---- Magyarország-térkép: a rajz a HTML-ben van, a táblák és a foltok a regions.js-ből jönnek ---- */
const xy=([a,b])=>[(a-16.05)*165+40,(48.72-b)*243+40],pos=c=>{const [x,y]=xy(c);return `left:${(x/12.1).toFixed(2)}%;top:${(y/8).toFixed(2)}%`};
const CITY=[[19.05,47.5],[17.64,47.68],[18.23,46.07],[20.15,46.25],[21.63,47.53],[20.9,48.14],[17.75,46.78]];
const blob=s=>{const p=s.map(xy),m=(a,b)=>`${Math.round((a[0]+b[0])/2)} ${Math.round((a[1]+b[1])/2)}`;return `M${m(p.at(-1),p[0])}`+p.map((q,i)=>`Q${q.map(Math.round).join(" ")} ${m(q,p[(i+1)%p.length])}`).join("")+"Z"};
const ARROW='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 42V26q0-10 10-10h16M29 6l10 10-10 10"/></svg>';
function drawAtlas(){const t=T[lang],count=r=>PLACES.filter(p=>p.region===r.id).length;
  $("shapes").innerHTML=REGIONS.map(r=>`<a href="${r.id}/index.html" tabindex="-1" data-r="${r.id}"><path d="${blob(r.shape)}"/></a>`).join("");
  $("labels").innerHTML=CITY.map((c,i)=>`<span class="${i===6?"water":"city"}${i===0?" budapest":""}" style="${pos(c)}">${t.cities[i]}</span>`).join("")+`<span class="blank" style="${pos([19.62,46.82])}">${t.blank}</span><span class="krakow" style="${pos([19.94,48.72])}"><b>↑</b> ${t.krakow}</span>`;
  $("signs").innerHTML=REGIONS.map(r=>`<a class="post ${r.side}" style="${pos(r.at)}" href="${r.id}/index.html" data-r="${r.id}"><span class="sign">${esc(r.short||r[lang].name)}${ARROW}</span></a>`).join("");
  $("regionList").innerHTML=REGIONS.map(r=>`<article>${pic(r.photo,"(max-width:860px) 92vw, 540px",0,1).replace(/<figcaption>.*?<\/figcaption>/,"").replace(/alt="[^"]*"/,'alt=""')}<h3>${esc(r[lang].name)}</h3><p>${esc(r[lang].text)}</p><p class="count">${t.stops(count(r),r.more)}</p><a class="btn main" href="${r.id}/index.html">${t.open1}<span class="sr">: ${esc(r[lang].name)}</span></a></article>`).join("");
  $("food").innerHTML=FOOD.map(f=>{const x=f[lang],p=PLACES.find(p=>p.id===f.id);return `<li><span aria-hidden="true">${f.icon}</span><div><h3><a href="${p.region}/index.html#${p.id}">${esc(x.what)}</a></h3><p class="count">${esc(x.where)}</p><p>${md(x.text)}</p></div></li>`}).join("");
}
/* a tábla és a folt együtt világít */
if(!here)for(const n of ["mouseover","mouseout","focusin","focusout"])document.querySelector(".atlas").addEventListener(n,e=>{const k=e.target.closest("[data-r]");if(k)document.querySelectorAll(`[data-r="${k.dataset.r}"]`).forEach(x=>x.classList.toggle("lit",n==="mouseover"||n==="focusin"))});

function setLang(l){lang=l;const t=T[l];document.documentElement.lang=l;document.title=(here&&ok?REGIONS.find(r=>r.id===here)[l].name+" · ":"")+t.title+" | csorike";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]??TOUR?.[l][e.dataset.t]??"");
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
  if(!ok){($("stops")||$("regionList")).textContent=t.broken;return}
  if(here){$("stops").innerHTML=all.map(stop).join("");if($("map")){drawDays();drawMap()}}else drawAtlas();
  $("byePhoto").innerHTML=`<div class="row">${["kutyak","buksi"].map(k=>pic(k,"(max-width:860px) 46vw, 330px")).join("")}</div>`}
document.querySelector(".langs").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b&&b.dataset.lang!==lang){store.set("csorike-lang",b.dataset.lang);setLang(b.dataset.lang)}});
const want=new URLSearchParams(location.search).get("lang")||store.get("csorike-lang")||(navigator.language||"hu").slice(0,2);
setLang(T[want]?want:want==="cs"||want==="sk"?"pl":"en");
/* ---- nagyítás: egy megálló képei között lapoz; a panorámát álló telefonon oldalra lehet húzni ---- */
if(ok&&window.HTMLDialogElement){
const box=document.createElement("dialog"),ico=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;box.className="box";
box.innerHTML=`<button type="button" class="shut">${ico("M5 5l14 14M19 5L5 19")}</button><div class="view"><img alt=""></div><button type="button" class="prev">${ico("M15 4l-8 8 8 8")}</button><p aria-live="polite"><b></b> <span></span></p><button type="button" class="next">${ico("M9 4l8 8-8 8")}</button>`;
document.body.append(box);
const q=s=>box.querySelector(s),view=q(".view"),img=q("img");let set=[],at=0,x0=null,y0=0;
const slides=()=>view.scrollWidth>view.clientWidth+2; /* most oldalra húzható-e a kép */
function show(i){at=(i+set.length)%set.length;const k=set[at].dataset.k,p=PHOTOS[k],x=p[lang],top=p.svg?1600:p.big||p.w;
  img.removeAttribute("src");img.style.cssText=`--ar:${p.w/p.h};--max:${top}px`;img.alt=x.alt;img.className=p.w>p.h*2.2?"pano":"";
  img.src=`${BASE}img/${k}${p.svg?".svg":p.big?"-nagy.webp":"-1600.webp"}`;
  q("b").textContent=set.length>1?`${at+1}/${set.length}`:"";q("p span").innerHTML=esc(x.cap)+credit(p);fit()}
/* csak az a kép kap Tab-megállót, amelyik görgethető */
function fit(){if(slides()){view.tabIndex=0;view.setAttribute("role","group");view.setAttribute("aria-label",img.alt);view.scrollLeft=(view.scrollWidth-view.clientWidth)/2}else for(const a of ["tabindex","role","aria-label"])view.removeAttribute(a)}
document.addEventListener("click",e=>{const b=e.target.closest(".zoom");if(!b)return;const t=T[lang];set=[...b.closest(".stop,.bye").querySelectorAll(".zoom")];
  for(const n of ["shut","prev","next"])q("."+n).setAttribute("aria-label",t[n]);q(".prev").hidden=q(".next").hidden=set.length<2;
  box.setAttribute("aria-label",b.closest(".stop")?.querySelector(".ttl").textContent||t.title);scrollTo({top:scrollY,behavior:"instant"});/* a folyamatban lévő görgetés elcsúsztatná az ablakot */box.showModal();show(set.indexOf(b))});
box.addEventListener("click",e=>{const b=e.target.closest("button");if(b?.className==="prev")show(at-1);else if(b?.className==="next")show(at+1);else if(b||e.target===box||e.target===view)box.close()});
box.addEventListener("close",()=>{img.removeAttribute("src");set[at]?.focus({preventScroll:true});set[at]?.scrollIntoView({block:"nearest",behavior:"instant"})});
box.addEventListener("keydown",e=>{const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d&&set.length>1&&!(e.target===view&&slides())){e.preventDefault();show(at+d)}});
view.addEventListener("touchstart",e=>{const one=e.touches.length===1&&!slides()&&(window.visualViewport?.scale||1)<1.05;x0=one?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
view.addEventListener("touchend",e=>{if(x0===null)return;const c=e.changedTouches[0],dx=c.clientX-x0;x0=null;if(set.length>1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(c.clientY-y0)*1.5)show(at+(dx<0?1:-1))});
addEventListener("resize",()=>box.open&&fit());
}
/* a helyek utólag kerülnek az oldalra, ezért a #szomolya típusú linkhez magunk ugrunk */
const jump=()=>{const e=location.hash&&$(decodeURIComponent(location.hash.slice(1)));if(e&&e.classList.contains("stop"))e.scrollIntoView()};
jump();addEventListener("load",jump)}

{
const T={
hu:{skip:"Ugrás a kártyákhoz",back:"← Projektek",title:"Közös szavak, közös múlt",subtitle:"Magyar-lengyel nyelvi sztorik, egy kis csipkelődéssel.",
  filters:"Kártyák szűrése",all:"Mind","hu-to-pl":"Magyarból → Lengyelbe","false-friend":"Hamis barátok",common:"Közös gyökér","different-origin":"Külön út",
  quizBtn:"⚡ Gyors kvíz",quizTitle:"Gyors kvíz (5 kérdés)",flip:"Kattints a sztoriért →",unflip:"← Vissza a szópárhoz",isNew:"Új",
  count:n=>`${n} kártya látható`,footer:"Hetente bővül új kártyákkal.",ask:w=>`Melyik kategóriába tartozik ez a szópár: „${w}”?`,
  close:"Kvíz bezárása",ok:"Eltaláltad!",no:c=>`Nem talált. A helyes válasz: ${c}`,next:"Következő",end:"Eredmény",again:"Új kör",step:(a,b)=>`${a}. kérdés, összesen ${b}`,
  done:(a,b)=>`Eredményed: ${a} / ${b}!`,share:"Megosztás X-en",broken:"A kártyák most nem töltenek be. Valószínűleg elírás van a cards.js fájlban.",
  shareText:(a,b)=>`${a}/${b}-et eltaláltam a magyar-lengyel közös szavak kvízén! Te mennyit érsz el?`},
pl:{skip:"Przejdź do kart",back:"← Projekty",title:"Wspólne słowa, wspólna historia",subtitle:"Węgiersko-polskie historie językowe z odrobiną humoru.",
  filters:"Filtrowanie kart",all:"Wszystkie","hu-to-pl":"Z węgierskiego → do polskiego","false-friend":"Fałszywi przyjaciele",common:"Wspólny korzeń","different-origin":"Inna droga",
  quizBtn:"⚡ Szybki quiz",quizTitle:"Szybki quiz (5 pytań)",flip:"Kliknij po historię →",unflip:"← Powrót",isNew:"Nowe",
  count:n=>`Liczba kart: ${n}`,footer:"Co tydzień nowe karty.",ask:w=>`Do której kategorii należy para: „${w}”?`,
  close:"Zamknij quiz",ok:"Trafione!",no:c=>`Pudło. Prawidłowa odpowiedź: ${c}`,next:"Dalej",end:"Wynik",again:"Nowa runda",step:(a,b)=>`Pytanie ${a} z ${b}`,
  done:(a,b)=>`Twój wynik: ${a} / ${b}!`,share:"Udostępnij na X",broken:"Karty chwilowo się nie wczytują.",
  shareText:(a,b)=>`Mój wynik w quizie o wspólnych słowach węgiersko-polskich: ${a}/${b}! A Ty?`},
en:{skip:"Skip to the cards",back:"← Projects",title:"Shared words, shared history",subtitle:"Hungarian-Polish word stories with a playful twist.",
  filters:"Filter cards",all:"All","hu-to-pl":"Hungarian → Polish","false-friend":"False friends",common:"Shared root","different-origin":"Different roots",
  quizBtn:"⚡ Quick quiz",quizTitle:"Quick quiz (5 questions)",flip:"Click for the story →",unflip:"← Back to pair",isNew:"New",
  count:n=>`Showing ${n} card${n===1?"":"s"}`,footer:"Updated weekly with new cards.",ask:w=>`Which category does this pair belong to: “${w}”?`,
  close:"Close quiz",ok:"Correct!",no:c=>`Not quite. The right answer: ${c}`,next:"Next",end:"See your score",again:"New round",step:(a,b)=>`Question ${a} of ${b}`,
  done:(a,b)=>`Your score: ${a} / ${b}!`,share:"Share on X",broken:"The cards can't be loaded right now.",
  shareText:(a,b)=>`I scored ${a}/${b} on the Hungarian-Polish shared words quiz! How about you?`}};
const PAGE="https://csorike.eu/projects/kozos-szavak/",KINDS=["hu-to-pl","false-friend","common","different-origin"];
/* A két szó útja: fent a magyar, lent a lengyel */
const DOTS='<circle class="dot hu" cx="42" cy="23" r="7"/><circle class="dot pl" cx="42" cy="69" r="7"/>';
const ROUTE={
  "hu-to-pl":'<path class="hu" d="M42 23V52"/><path class="hu" d="M34 45l8 9 8-9"/>',
  "false-friend":'<path class="dash" d="M42 34V60"/><path class="cut" d="M32 53L52 39"/>',
  common:'<circle class="dot root" cx="9" cy="46" r="7"/><path class="root" d="M9 46C24 46 20 23 33 23M9 46C24 46 20 69 33 69"/>',
  "different-origin":'<path class="hu" d="M4 9C18 9 18 23 33 23"/><path class="pl" d="M4 83C18 83 18 69 33 69"/>'};
const route=k=>`<svg class="${k==="hu-to-pl"||k==="false-friend"?"slim":""}" viewBox="${k==="hu-to-pl"||k==="false-friend"?"27 0 30":"0 0 52"} 92" aria-hidden="true">${ROUTE[k]}${DOTS}</svg>`;
const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const saved={get(){try{return localStorage.getItem("csorike-lang")}catch{return null}},set(l){try{localStorage.setItem("csorike-lang",l)}catch{}}};
const want=new URLSearchParams(location.search).get("lang")||saved.get()||(navigator.language||"hu").slice(0,2);
const deck=typeof CARDS==="undefined"?[]:CARDS;
let lang=T[want]?want:want==="cs"||want==="sk"?"pl":"en",filter="all",quiz=null;
const open=new Set();
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* Ahol a címke maga a kategória, ott nem írja ki kétszer */
function cardInner(c){const t=T[lang],on=open.has(c.id),kind=t[c.category],tag=c.tag[lang],same=["Hamis barát","Közös gyökér","Külön út"].includes(c.tag.hu);
  return `<header><span>${same?esc(kind):`${esc(tag)} · ${esc(kind)}`}</span>${c.isNew?`<span class="new">${t.isNew}</span>`:""}</header>
<div class="pair">${route(c.category)}<h2 id="w-${c.id}"><span lang="hu"><small aria-hidden="true">HU</small>${esc(c.words.hu)}</span><span lang="pl"><small aria-hidden="true">PL</small>${esc(c.words.pl)}</span></h2></div>
${lang==="en"?`<p class="gloss">${esc(c.words.en)}</p>`:""}${on?`<p class="story">${esc(c.story[lang])}</p>`:""}
<button type="button" class="turn" aria-expanded="${on}" aria-describedby="w-${c.id}">${on?t.unflip:t.flip}</button>`}
function drawCards(){const t=T[lang],list=deck.filter(c=>filter==="all"||c.category===filter);
  $("count").textContent=deck.length?t.count(list.length):t.broken;
  $("grid").innerHTML=list.map(c=>`<article class="card${open.has(c.id)?" is-open":""}" data-id="${c.id}">${cardInner(c)}</article>`).join("")}
function flip(el){const c=deck.find(x=>x.id===el.dataset.id);open.has(c.id)?open.delete(c.id):open.add(c.id);
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches||document.documentElement.classList.contains("a11y-reduce-motion");
  const swap=()=>{el.classList.toggle("is-open",open.has(c.id));el.innerHTML=cardInner(c);el.querySelector(".turn").focus({preventScroll:true})};
  if(calm)return swap();
  el.animate([{transform:"perspective(900px) rotateY(0)"},{transform:"perspective(900px) rotateY(90deg)"}],{duration:140,easing:"ease-in"}).onfinish=()=>{swap();
    el.animate([{transform:"perspective(900px) rotateY(-90deg)"},{transform:"perspective(900px) rotateY(0)"}],{duration:180,easing:"ease-out"})}}

/* A magyar–lengyel kártyákból van a legtöbb, ezért legfeljebb kettő kerül egy körbe */
function startQuiz(){const all=mix(deck.filter(c=>!c.noQuiz)),hu=all.filter(c=>c.category==="hu-to-pl"),rest=all.filter(c=>c.category!=="hu-to-pl");
  quiz={list:mix([...hu.slice(0,2),...rest,...hu.slice(2)].slice(0,5)),i:0,marks:[],pick:null};drawQuiz("ask")}
function drawQuiz(focus){const t=T[lang],q=quiz;$("quiz").hidden=!q;$("cards").hidden=!!q;$("quiz-open").hidden=!!q;$("filters").hidden=!!q;if(!q)return;
  const n=q.list.length,c=q.list[q.i];let h=`<div class="bar"><h2 id="quiz-title">${t.quizTitle}</h2><button type="button" class="x" data-a="close" aria-label="${t.close}">✕</button></div>
<div class="dots" aria-hidden="true">${q.list.map((_,k)=>`<i class="${k<q.marks.length?q.marks[k]?"ok":"no":k===q.i?"now":""}"></i>`).join("")}</div>`;
  if(!c)h+=`<p class="score" id="ask" tabindex="-1">${t.done(q.marks.filter(Boolean).length,n)}</p><div class="acts"><a class="btn main" href="https://x.com/intent/post?text=${encodeURIComponent(t.shareText(q.marks.filter(Boolean).length,n))}&amp;url=${encodeURIComponent(PAGE)}" target="_blank" rel="noreferrer">${t.share}</a><button type="button" class="btn" data-a="again">${t.again}</button></div>`;
  else{const did=q.pick!==null,right=q.pick===c.category;
    h+=`<p class="ask" id="ask" tabindex="-1" aria-label="${esc(t.step(q.i+1,n)+". "+t.ask(c.words.hu+" / "+c.words.pl))}">${esc(t.ask(c.words.hu+" / "+c.words.pl))}</p>
<div class="answers">${KINDS.map(k=>`<button type="button" data-k="${k}"${did?" disabled":""} class="${did?k===c.category?"ok":k===q.pick?"no":"":""}">${route(k)}<span>${t[k]}</span></button>`).join("")}</div>`;
    if(did)h+=`<div class="after"><h3 id="verdict" tabindex="-1">${right?t.ok:esc(t.no(t[c.category]))}</h3><p>${esc(c.story[lang])}</p><div class="acts"><button type="button" class="btn main" data-a="next">${q.i+1<n?t.next:t.end}</button></div></div>`}
  $("quiz").innerHTML=h;if(focus){const e=$(focus);e.focus({preventScroll:true});(focus==="ask"?$("quiz"):e).scrollIntoView({block:"nearest"})}}

function setLang(l){lang=l;const t=T[l];document.documentElement.lang=l;document.title=t.title+" | csorike";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===l));
  $("filters").setAttribute("aria-label",t.filters);
  $("filters").innerHTML=["all",...KINDS].map(k=>`<button type="button" data-f="${k}" aria-pressed="${k===filter}">${t[k]}</button>`).join("");
  drawCards();drawQuiz()}
document.querySelector(".langs").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b&&b.dataset.lang!==lang){saved.set(b.dataset.lang);setLang(b.dataset.lang)}});
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filter=b.dataset.f;$("filters").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));drawCards()});
$("grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c&&!String(getSelection()))flip(c)});
$("quiz-open").addEventListener("click",startQuiz);$("quiz-open").disabled=!deck.length;
$("quiz").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const q=quiz;
  if(b.dataset.k){q.pick=b.dataset.k;q.marks.push(q.pick===q.list[q.i].category);drawQuiz("verdict")}
  else if(b.dataset.a==="next"){q.i++;q.pick=null;drawQuiz("ask")}else if(b.dataset.a==="again")startQuiz();
  else{quiz=null;drawQuiz();$("quiz-open").focus()}});
setLang(lang)}

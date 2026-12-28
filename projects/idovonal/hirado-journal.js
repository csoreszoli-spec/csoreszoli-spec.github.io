(()=>{
  const projectId="idovonal";
  const labels={
    hu:{label:"FEJLESZTÉSI NAPLÓ",title:"A Híradó naplója",intro:"Így készült az idővonal: évszámok, források és egy önként kidobott esemény.",calendar:"Bejegyzések naptára",help:"A megjelölt napokon naplóbejegyzés található. Válassz egy napot a bejegyzéshez ugráshoz.",prev:"Előző hónap",next:"Következő hónap",details:"Részletes leírás",testing:"Tesztelés és eredmény",nextStep:"Következő lépés",archive:"Összes fejlesztési bejegyzés",entry:"bejegyzés"},
    pl:{label:"DZIENNIK ROZWOJU",title:"Dziennik „Wiadomości”",intro:"Tak powstawała oś czasu: daty, źródła i jedno wydarzenie wyrzucone dobrowolnie.",calendar:"Kalendarz wpisów",help:"Zaznaczone dni zawierają wpisy. Wybierz dzień, aby przejść do wpisu.",prev:"Poprzedni miesiąc",next:"Następny miesiąc",details:"Szczegóły",testing:"Testy i wyniki",nextStep:"Następny krok",archive:"Wszystkie wpisy z dziennika",entry:"wpis"},
    en:{label:"DEVELOPMENT JOURNAL",title:"The News journal",intro:"How the timeline was made: dates, sources and one event I binned myself.",calendar:"Journal calendar",help:"Marked days contain journal entries. Select a day to jump to the entry.",prev:"Previous month",next:"Next month",details:"Details",testing:"Testing and results",nextStep:"Next step",archive:"All development entries",entry:"entry"}
  };
  const $=id=>document.getElementById(id);
  const data=window.JOURNAL_DATA&&Array.isArray(window.JOURNAL_DATA.entries)?window.JOURNAL_DATA.entries.filter(e=>e.project===projectId).sort((a,b)=>b.date.localeCompare(a.date)):[];
  let month=null;
  const lang=()=>labels[document.documentElement.lang]||labels.hu;
  const localized=(entry,key,l)=>entry.i18n&&entry.i18n[l]&&entry.i18n[l][key]!=null?entry.i18n[l][key]:(entry[key]||"");
  function picture(m,l){
    const f=document.createElement("figure"),img=document.createElement("img"),c=document.createElement("figcaption");
    img.src="../../"+m.src;img.alt=m.alt[l]||m.alt.hu;img.loading="lazy";c.textContent=m.caption[l]||m.caption.hu;f.append(img,c);return f;
  }
  function render(){
    const l=lang(),language=document.documentElement.lang in labels?document.documentElement.lang:"hu";
    $("hiradoJournalTitle").textContent=l.title;$("hiradoJournalCalendarTitle").textContent=l.calendar;$("hiradoJournalHelp").textContent=l.help;
    document.querySelector("[data-journal-label]").textContent=l.label;document.querySelector("[data-journal-intro]").textContent=l.intro;
    $("hiradoJournalPrev").setAttribute("aria-label",l.prev);$("hiradoJournalNext").setAttribute("aria-label",l.next);$("hiradoJournalArchive").textContent=l.archive;
    const container=$("hiradoJournalEntries");container.replaceChildren();
    const locale=language==="pl"?"pl-PL":language==="en"?"en-US":"hu-HU";
    data.slice(0,5).forEach(entry=>{
      const article=document.createElement("article");article.className="br-journal-entry";article.id=entry.id;article.tabIndex=-1;
      const meta=document.createElement("div");meta.className="br-journal-meta";meta.textContent=[entry.date,entry.version].filter(Boolean).join(" · ");
      const title=document.createElement("h3");title.textContent=localized(entry,"title",language);
      const summary=document.createElement("p");summary.textContent=localized(entry,"summary",language);article.append(meta,title,summary);
      [[l.details,"body"],[l.testing,"testing"],[l.nextStep,"next"]].forEach(([heading,key])=>{const value=localized(entry,key,language);if(!value)return;const h=document.createElement("h4");h.textContent=heading;article.appendChild(h);String(value).split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).forEach((part,i)=>{const p=document.createElement("p");p.textContent=part;article.appendChild(p);if(key==="body"&&i===0)(entry.media||[]).filter(m=>m.type==="image").forEach(m=>article.appendChild(picture(m,language)));});});
      container.appendChild(article);
    });
    $("hiradoJournalArchive").hidden=data.length<=5;
    const dated=data.filter(e=>/^\d{4}-\d{2}-\d{2}$/.test(e.date||""));
    const grid=$("hiradoJournalCalendar");grid.replaceChildren();
    if(!dated.length){$("hiradoJournalMonth").textContent="";return;}
    if(!month){const latest=dated.map(e=>e.date).sort().at(-1);month=new Date(+latest.slice(0,4),+latest.slice(5,7)-1,1);}
    const y=month.getFullYear(),m=month.getMonth();$("hiradoJournalMonth").textContent=new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(month);
    const weekdays=language==="pl"?["Pon","Wt","Śr","Czw","Pt","Sob","Niedz"]:language==="en"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:["H","K","Sze","Cs","P","Szo","V"];
    weekdays.forEach(day=>{const el=document.createElement("span");el.className="journal-weekday";el.textContent=day;el.setAttribute("aria-hidden","true");grid.appendChild(el);});
    const offset=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="journal-calendar-empty";grid.appendChild(blank);}
    const byDay=new Map();dated.forEach(e=>{if(e.date.slice(0,7)===`${y}-${String(m+1).padStart(2,"0")}`){const day=+e.date.slice(8,10);byDay.set(day,(byDay.get(day)||[]).concat(e));}});
    for(let day=1;day<=days;day++){const items=byDay.get(day)||[];if(items.length){const b=document.createElement("button");b.type="button";b.className="journal-calendar-day has-entry";b.textContent=day;const readable=new Intl.DateTimeFormat(locale,{dateStyle:"full"}).format(new Date(y,m,day));b.setAttribute("aria-label",`${readable}: ${items.length} ${l.entry}`);b.addEventListener("click",()=>{const target=$(items[0].id);if(target){target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});target.focus({preventScroll:true});}});grid.appendChild(b);}else{const s=document.createElement("span");s.className="journal-calendar-day";s.textContent=day;s.setAttribute("aria-hidden","true");grid.appendChild(s);}}
  }
  $("hiradoJournalPrev").addEventListener("click",()=>{if(month){month=new Date(month.getFullYear(),month.getMonth()-1,1);render();}});
  $("hiradoJournalNext").addEventListener("click",()=>{if(month){month=new Date(month.getFullYear(),month.getMonth()+1,1);render();}});
  document.querySelector(".langs")?.addEventListener("click",()=>requestAnimationFrame(render));
  render();
  const linked=location.hash&&document.getElementById(location.hash.slice(1));if(linked&&linked.closest(".dev-journal"))linked.scrollIntoView();
})();

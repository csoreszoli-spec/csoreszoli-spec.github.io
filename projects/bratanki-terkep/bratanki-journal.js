(()=>{
  const projectId="bratanki-terkep";
  const labels={
    hu:{label:"FEJLESZTÉSI NAPLÓ",title:"A térkép, amelyen a közös múlt kapott helyet",intro:"A Bratanki-térkép fejlesztési naplója: a történelmi tartalom, a háromnyelvű felület és az akadálymentesítés mérföldkövei.",calendar:"Bejegyzések naptára",help:"A megjelölt napokon naplóbejegyzés található. Válassz egy napot a bejegyzéshez ugráshoz.",prev:"Előző hónap",next:"Következő hónap",details:"Részletes leírás",testing:"Tesztelés és eredmény",nextStep:"Következő lépés",archive:"Összes fejlesztési bejegyzés",entry:"bejegyzés"},
    pl:{label:"DZIENNIK ROZWOJU",title:"Mapa, na której wspólna historia znalazła swoje miejsce",intro:"Dziennik rozwoju Mapy bratanków: najważniejsze etapy opracowania treści historycznych, interfejsu w trzech językach i dostępności.",calendar:"Kalendarz wpisów",help:"Zaznaczone dni zawierają wpisy. Wybierz dzień, aby przejść do wpisu.",prev:"Poprzedni miesiąc",next:"Następny miesiąc",details:"Szczegóły",testing:"Testy i wyniki",nextStep:"Następny krok",archive:"Wszystkie wpisy z dziennika",entry:"wpis"},
    en:{label:"DEVELOPMENT JOURNAL",title:"A map that gives shared history a place",intro:"The Bratanki Map development journal: milestones in the historical content, three-language interface and accessibility work.",calendar:"Journal calendar",help:"Marked days contain journal entries. Select a day to jump to the entry.",prev:"Previous month",next:"Next month",details:"Details",testing:"Testing and results",nextStep:"Next step",archive:"All development entries",entry:"entry"}
  };
  const $=id=>document.getElementById(id);
  const data=window.JOURNAL_DATA&&Array.isArray(window.JOURNAL_DATA.entries)?window.JOURNAL_DATA.entries.filter(e=>e.project===projectId).sort((a,b)=>b.date.localeCompare(a.date)):[];
  let month=null;
  const lang=()=>labels[document.documentElement.lang]||labels.hu;
  const localized=(entry,key,l)=>entry.i18n&&entry.i18n[l]&&entry.i18n[l][key]!=null?entry.i18n[l][key]:(entry[key]||"");
  function render(){
    const l=lang(),language=document.documentElement.lang in labels?document.documentElement.lang:"hu";
    $("bratankiJournalTitle").textContent=l.title;$("bratankiJournalCalendarTitle").textContent=l.calendar;$("bratankiJournalHelp").textContent=l.help;
    document.querySelector("[data-journal-label]").textContent=l.label;document.querySelector("[data-journal-intro]").textContent=l.intro;
    $("bratankiJournalPrev").setAttribute("aria-label",l.prev);$("bratankiJournalNext").setAttribute("aria-label",l.next);$("bratankiJournalArchive").textContent=l.archive;
    const container=$("bratankiJournalEntries");container.replaceChildren();
    const locale=language==="pl"?"pl-PL":language==="en"?"en-US":"hu-HU";
    data.slice(0,5).forEach(entry=>{
      const article=document.createElement("article");article.className="br-journal-entry";article.id=entry.id;article.tabIndex=-1;
      const meta=document.createElement("div");meta.className="br-journal-meta";meta.textContent=[entry.date,entry.version].filter(Boolean).join(" · ");
      const title=document.createElement("h3");title.textContent=localized(entry,"title",language);
      const summary=document.createElement("p");summary.textContent=localized(entry,"summary",language);article.append(meta,title,summary);
      [[l.details,"body"],[l.testing,"testing"],[l.nextStep,"next"]].forEach(([heading,key])=>{const value=localized(entry,key,language);if(!value)return;const h=document.createElement("h4");h.textContent=heading;article.appendChild(h);String(value).split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).forEach(part=>{const p=document.createElement("p");p.textContent=part;article.appendChild(p);});});
      container.appendChild(article);
    });
    $("bratankiJournalArchive").hidden=data.length<=5;
    const dated=data.filter(e=>/^\d{4}-\d{2}-\d{2}$/.test(e.date||""));
    const grid=$("bratankiJournalCalendar");grid.replaceChildren();
    if(!dated.length){$("bratankiJournalMonth").textContent="";return;}
    if(!month){const latest=dated.map(e=>e.date).sort().at(-1);month=new Date(+latest.slice(0,4),+latest.slice(5,7)-1,1);}
    const y=month.getFullYear(),m=month.getMonth();$("bratankiJournalMonth").textContent=new Intl.DateTimeFormat(locale,{month:"long",year:"numeric"}).format(month);
    const weekdays=language==="pl"?["Pon","Wt","Śr","Czw","Pt","Sob","Niedz"]:language==="en"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:["H","K","Sze","Cs","P","Szo","V"];
    weekdays.forEach(day=>{const el=document.createElement("span");el.className="journal-weekday";el.textContent=day;el.setAttribute("aria-hidden","true");grid.appendChild(el);});
    const offset=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="journal-calendar-empty";grid.appendChild(blank);}
    const byDay=new Map();dated.forEach(e=>{if(e.date.slice(0,7)===`${y}-${String(m+1).padStart(2,"0")}`){const day=+e.date.slice(8,10);byDay.set(day,(byDay.get(day)||[]).concat(e));}});
    for(let day=1;day<=days;day++){const items=byDay.get(day)||[];if(items.length){const b=document.createElement("button");b.type="button";b.className="journal-calendar-day has-entry";b.textContent=day;const readable=new Intl.DateTimeFormat(locale,{dateStyle:"full"}).format(new Date(y,m,day));b.setAttribute("aria-label",`${readable}: ${items.length} ${l.entry}`);b.addEventListener("click",()=>{const target=$(items[0].id);if(target){target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});target.focus({preventScroll:true});}});grid.appendChild(b);}else{const s=document.createElement("span");s.className="journal-calendar-day";s.textContent=day;s.setAttribute("aria-hidden","true");grid.appendChild(s);}}
  }
  $("bratankiJournalPrev").addEventListener("click",()=>{if(month){month=new Date(month.getFullYear(),month.getMonth()-1,1);render();}});
  $("bratankiJournalNext").addEventListener("click",()=>{if(month){month=new Date(month.getFullYear(),month.getMonth()+1,1);render();}});
  document.querySelector(".langs")?.addEventListener("click",()=>requestAnimationFrame(render));
  render();
})();

(() => {
  'use strict';
  const STORAGE_KEY='csorike-journal-drafts-v1';
  const $=id=>document.getElementById(id);
  const form=$('journalForm');
  const common=['project','date','kind','version','media'];
  const localized=['title','summary','body','testing','next'];
  const languages=['hu','pl','en'];
  let drafts=[];
  try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');if(Array.isArray(saved))drafts=saved.map(entry=>{
    if(entry.i18n)return entry;
    const hu={};localized.forEach(key=>hu[key]=entry[key]||'');
    return {...entry,i18n:{hu,pl:{title:'',summary:'',body:'',testing:'',next:''},en:{title:'',summary:'',body:'',testing:'',next:''}}};
  });}catch(_){drafts=[];}
  function value(entry,lang,key){return entry.i18n&&entry.i18n[lang]&&entry.i18n[lang][key]||'';}
  function render(){
    const list=$('draftList');list.replaceChildren();
    drafts.forEach((entry,index)=>{
      const li=document.createElement('li');
      const strong=document.createElement('strong');strong.textContent=`${entry.date} · ${value(entry,'hu','title')||'Cím nélkül'}`;
      const meta=document.createElement('span');meta.textContent=` — ${entry.project} / ${entry.kind}`;
      const remove=document.createElement('button');remove.type='button';remove.className='button';remove.textContent='Eltávolítás';
      remove.setAttribute('aria-label',`Piszkozat eltávolítása: ${value(entry,'hu','title')}`);
      remove.addEventListener('click',()=>{drafts.splice(index,1);persist();render();});
      li.append(strong,meta,document.createTextNode(' '),remove);list.append(li);
    });
    $('draftStatus').textContent=drafts.length?`${drafts.length} piszkozat a böngésző helyi tárhelyén.`:'Még nincs hozzáadott bejegyzés.';
  }
  function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(drafts));}catch(_){$('draftStatus').textContent='A böngésző nem engedte a helyi mentést. Töltsd le a JSON-t, mielőtt bezárod az oldalt.';}}
  form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const entry={};common.forEach(key=>entry[key]=$(key).value.trim());
    entry.i18n={};
    languages.forEach(lang=>{entry.i18n[lang]={};localized.forEach(key=>entry.i18n[lang][key]=$(`${key}-${lang}`).value.trim());});
    entry.title=entry.i18n.hu.title;entry.summary=entry.i18n.hu.summary;entry.body=entry.i18n.hu.body;
    entry.testing=entry.i18n.hu.testing;entry.next=entry.i18n.hu.next;
    entry.id=`${entry.project}-${entry.date}-${Date.now()}`;
    entry.media=entry.media?entry.media.split(/\r?\n/).map(x=>x.trim()).filter(Boolean):[];
    entry.status='draft';entry.createdAt=new Date().toISOString();
    drafts.push(entry);persist();render();form.reset();$('date').value=new Date().toISOString().slice(0,10);
    $('draftStatus').textContent='A háromnyelvű bejegyzés bekerült a helyi piszkozatok közé. A weboldal még nem publikálta.';
  });
  $('download').addEventListener('click',()=>{
    const payload={schemaVersion:2,exportedAt:new Date().toISOString(),status:'draft-not-published',entries:drafts};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;
    a.download=`csorike-journal-drafts-${new Date().toISOString().slice(0,10)}.json`;
    document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
  });
  $('clear').addEventListener('click',()=>{
    if(!drafts.length)return;
    if(!window.confirm('Biztosan törlöd az összes helyi piszkozatot? Előtte töltsd le, ha meg szeretnéd tartani.'))return;
    drafts=[];persist();render();
  });
  $('date').value=new Date().toISOString().slice(0,10);render();
})();
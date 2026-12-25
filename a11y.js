(() => {
  'use strict';
  const labels = {
    hu: {skip:'Ugrás a fő tartalomra', open:'Akadálymentesítési beállítások', title:'Megjelenítési és hozzáférési beállítások', close:'Bezárás', intro:'Ezek a beállítások ezen az eszközön mentődnek el.', font:'Betűméret', normal:'Alapméret', large:'Nagyobb', xlarge:'Még nagyobb', contrast:'Nagy kontraszt', underline:'Hivatkozások aláhúzása', reading:'Egyszerű olvasási nézet', motion:'Csökkentett mozgás', reset:'Beállítások visszaállítása', menu:'Navigációs menü megnyitása', menuClose:'Navigációs menü bezárása', nav:'Fő navigáció'},
    en: {skip:'Skip to main content', open:'Accessibility settings', title:'Display and accessibility settings', close:'Close', intro:'These settings are saved on this device.', font:'Text size', normal:'Default', large:'Larger', xlarge:'Largest', contrast:'High contrast', underline:'Underline links', reading:'Simplified reading view', motion:'Reduce motion', reset:'Reset settings', menu:'Open navigation menu', menuClose:'Close navigation menu', nav:'Main navigation'},
    pl: {skip:'Przejdź do głównej treści', open:'Ustawienia dostępności', title:'Ustawienia wyświetlania i dostępności', close:'Zamknij', intro:'Ustawienia są zapisywane na tym urządzeniu.', font:'Rozmiar tekstu', normal:'Domyślny', large:'Większy', xlarge:'Największy', contrast:'Wysoki kontrast', underline:'Podkreśl linki', reading:'Uproszczony widok czytania', motion:'Ogranicz animacje', reset:'Resetuj ustawienia', menu:'Otwórz menu nawigacyjne', menuClose:'Zamknij menu nawigacyjne', nav:'Nawigacja główna'}
  };
  const keys = ['font-large','font-xlarge','high-contrast','underline-links','reading','reduce-motion'];
  const getLang = () => (document.documentElement.lang || 'hu').slice(0,2).toLowerCase();
  const t = () => labels[getLang()] || labels.hu;
  const main = document.querySelector('main');
  if (main) {
    if (!main.id) main.id = 'main-content';
    main.tabIndex = -1;
    let skip = document.querySelector('.a11y-skip-link');
    if (!skip) {
      skip = document.createElement('a');
      skip.className = 'a11y-skip-link';
      document.body.insertBefore(skip, document.body.firstChild);
    }
    skip.href = '#' + main.id;
    skip.textContent = t().skip;
  }
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  // Keep every global navigation destination in the normal keyboard tab order.
  // The links remain ordinary anchors; no custom arrow-key menu behavior is imposed.
  if (nav) {
    nav.querySelectorAll('a[href]').forEach(link => {
      if (!link.hasAttribute('tabindex')) link.setAttribute('tabindex', '0');
    });
    nav.setAttribute('role', 'navigation');
  }
  const syncMenu = () => {
    if (!menu || !nav) return;
    const expanded = nav.classList.contains('open');
    menu.setAttribute('aria-expanded', String(expanded));
    menu.setAttribute('aria-controls', nav.id);
    menu.setAttribute('aria-label', expanded ? t().menuClose : t().menu);
  };
  if (menu && nav) {
    // This is a disclosure button for site navigation, not an ARIA application menu.
    menu.removeAttribute('aria-haspopup');
    if (!nav.id) nav.id = 'site-navigation';
    syncMenu();
    const navStateObserver = new MutationObserver(syncMenu);
    navStateObserver.observe(nav, {attributes:true, attributeFilter:['class']});
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        syncMenu();
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); syncMenu(); menu.focus();
      }
    });
  }
  const launcher = document.createElement('button');
  launcher.type = 'button'; launcher.className = 'a11y-launcher';
  launcher.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" focusable="false"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="7" r="1.5" fill="currentColor"/><path d="M7.5 10.5h9M12 10.5l-2 4.2 2.2 2.1 2.1 3M10 14.7l-2.5 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="a11y-visually-hidden">Accessibility</span>'; launcher.setAttribute('aria-expanded','false');
  launcher.setAttribute('aria-controls','a11y-panel');
  const panel = document.createElement('section');
  panel.className = 'a11y-panel'; panel.id = 'a11y-panel'; panel.hidden = true;
  panel.setAttribute('aria-labelledby','a11y-title');
  panel.setAttribute('aria-describedby','a11y-description');
  panel.innerHTML = '<button type="button" class="a11y-close" data-action="close"></button><h2 id="a11y-title"></h2><p class="a11y-intro" id="a11y-description"></p><strong class="a11y-font-label"></strong><div class="a11y-row"><button type="button" data-font="normal"></button><button type="button" data-font="large"></button><button type="button" data-font="xlarge"></button></div><div class="a11y-row"><button type="button" data-toggle="high-contrast" aria-pressed="false"></button><button type="button" data-toggle="underline-links" aria-pressed="false"></button></div><div class="a11y-row"><button type="button" data-toggle="reading" aria-pressed="false"></button><button type="button" data-toggle="reduce-motion" aria-pressed="false"></button></div><div class="a11y-row"><button type="button" data-action="reset"></button></div>';
  document.body.append(launcher, panel);
  const readSettings = () => {
    try { return JSON.parse(localStorage.getItem('csorike-a11y-settings') || '{}'); } catch (_) { return {}; }
  };
  const saveSettings = s => { try { localStorage.setItem('csorike-a11y-settings', JSON.stringify(s)); } catch (_) {} };
  let settings = readSettings();
  // Scale text-bearing elements individually, including fixed-pixel typography.
  // Images, icons and layout dimensions are deliberately left unchanged.
  const fontScale = () => settings.font === 'xlarge' ? 1.25 : settings.font === 'large' ? 1.125 : 1;
  const markTextTargets = root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    let el = root.nodeType === Node.ELEMENT_NODE ? root : walker.nextNode();
    while (el) {
      if (!el.closest('.a11y-panel, .a11y-launcher, .a11y-skip-link') &&
          (Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()) || el.matches('input, textarea, select'))) {
        if (!el.hasAttribute('data-a11y-font-base')) el.setAttribute('data-a11y-font-base', getComputedStyle(el).fontSize);
        el.setAttribute('data-a11y-font-target', '');
      }
      el = walker.nextNode();
    }
  };
  const applyTextScale = () => {
    const scale = fontScale();
    document.querySelectorAll('[data-a11y-font-target]').forEach(el => {
      if (scale === 1) {
        el.style.removeProperty('--a11y-font-base'); el.style.removeProperty('--a11y-font-scale');
        el.removeAttribute('data-a11y-font-target'); el.removeAttribute('data-a11y-font-base');
      } else {
        el.style.setProperty('--a11y-font-base', el.getAttribute('data-a11y-font-base'));
        el.style.setProperty('--a11y-font-scale', String(scale));
      }
    });
  };
  const apply = () => {
    document.documentElement.classList.toggle('a11y-high-contrast', !!settings['high-contrast']);
    document.documentElement.classList.toggle('a11y-underline-links', !!settings['underline-links']);
    document.documentElement.classList.toggle('a11y-reading', !!settings.reading);
    document.documentElement.classList.toggle('a11y-reduce-motion', !!settings['reduce-motion']);
    markTextTargets(document.body); applyTextScale();
    panel.querySelectorAll('[data-toggle]').forEach(b => b.setAttribute('aria-pressed', String(!!settings[b.dataset.toggle])));
    panel.querySelectorAll('[data-font]').forEach(b => b.setAttribute('aria-pressed', String((settings.font || 'normal') === b.dataset.font)));
  };
  const renderLabels = () => {
    const x=t();
    launcher.setAttribute('aria-label',x.open);
    panel.querySelector('#a11y-title').textContent=x.title;
    panel.querySelector('.a11y-intro').textContent=x.intro;
    panel.querySelector('.a11y-close').textContent=x.close;
    panel.querySelector('.a11y-font-label').textContent=x.font;
    panel.querySelector('[data-font="normal"]').textContent=x.normal;
    panel.querySelector('[data-font="large"]').textContent=x.large;
    panel.querySelector('[data-font="xlarge"]').textContent=x.xlarge;
    panel.querySelector('[data-toggle="high-contrast"]').textContent=x.contrast;
    panel.querySelector('[data-toggle="underline-links"]').textContent=x.underline;
    panel.querySelector('[data-toggle="reading"]').textContent=x.reading;
    panel.querySelector('[data-toggle="reduce-motion"]').textContent=x.motion;
    panel.querySelector('[data-action="reset"]').textContent=x.reset;
    const skip=document.querySelector('.a11y-skip-link'); if(skip) skip.textContent=x.skip;
    if (nav) nav.setAttribute('aria-label', x.nav);
    const languageGroup = document.querySelector('.langs');
    if (languageGroup) {
      languageGroup.setAttribute('role','group');
      languageGroup.setAttribute('aria-label', getLang()==='pl' ? 'Wybór języka' : getLang()==='en' ? 'Language selection' : 'Nyelvválasztás');
      languageGroup.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === getLang())));
    }
    syncMenu();
  };
  const close = () => { panel.hidden=true; launcher.setAttribute('aria-expanded','false'); launcher.focus(); };
  launcher.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    launcher.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) panel.querySelector('.a11y-close').focus();
  });
  panel.addEventListener('click', e => {
    const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.action==='close') { close(); return; }
    if(b.dataset.action==='reset') { settings={}; saveSettings(settings); apply(); return; }
    if(b.dataset.font) { settings.font=b.dataset.font==='normal'?'normal':b.dataset.font; saveSettings(settings); apply(); return; }
    if(b.dataset.toggle) { settings[b.dataset.toggle]=!settings[b.dataset.toggle]; saveSettings(settings); apply(); }
  });
  panel.addEventListener('keydown', e => { if(e.key==='Escape') { e.preventDefault(); close(); } });
  // Keep the settings panel usable with a keyboard and prevent focus from disappearing
  // behind the floating panel when the user tabs from its last control.
  panel.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusable = Array.from(panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(el => !el.hidden && el.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // A polite status region announces language changes to assistive technology.
  const liveStatus = document.createElement('div');
  liveStatus.className = 'a11y-sr-only'; liveStatus.setAttribute('role','status');
  liveStatus.setAttribute('aria-live','polite'); liveStatus.setAttribute('aria-atomic','true');
  document.body.appendChild(liveStatus);
  let previousLang = getLang();
  const announceLanguage = () => {
    const next = getLang();
    if (next !== previousLang) {
      const languageNames = {hu:'Magyar', pl:'Polski', en:'English'};
      liveStatus.textContent = languageNames[next] || next;
      previousLang = next;
    }
  };
  const langObserver = new MutationObserver(() => { renderLabels(); announceLanguage(); });
  langObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  renderLabels(); apply();
  const textObserver = new MutationObserver(records => {
    if (fontScale() === 1) return;
    for (const record of records) record.addedNodes.forEach(node => {
      if (node.nodeType === Node.ELEMENT_NODE) { markTextTargets(node); applyTextScale(); }
    });
  });
  textObserver.observe(document.body, {childList:true, subtree:true});
  // Announce dynamically filtered project counts to assistive technology.
  const grid=document.getElementById('projectsGrid');
  if(grid) { grid.setAttribute('aria-live','polite'); grid.setAttribute('aria-relevant','additions removals'); grid.setAttribute('aria-atomic','false'); }
})();

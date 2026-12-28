// A nyelv eldöntése, mielőtt az oldalak saját kódja elindul. Sorrend: a link (?lang=pl), a korábban választott nyelv, a böngésző nyelve, végül az angol.
(() => {
  const KNOWN = ["hu", "pl", "en"], KEY = "csorike-lang", AUTO = "csorike-lang-auto";
  const url = new URL(location.href), linked = url.searchParams.get("lang");
  try {
    let lang = KNOWN.includes(linked) ? linked : localStorage.getItem(KEY);
    // Régen a magyar választás nélkül is elmentődött, ezért az első alkalommal nem számít döntésnek
    if (lang === "hu" && lang !== linked && !localStorage.getItem(AUTO)) lang = null;
    if (!KNOWN.includes(lang)) {
      if (/bot|crawl|spider/i.test(navigator.userAgent)) return;      // a keresőknél marad minden a régiben
      lang = (navigator.languages || [navigator.language || ""]).map(l => l.slice(0, 2).toLowerCase()).find(l => KNOWN.includes(l)) || "en";
    }
    localStorage.setItem(KEY, lang);
    localStorage.setItem(AUTO, "1");
    if (localStorage.getItem(KEY) !== lang || linked === null) return;
    // A link megtette a dolgát; ha a címben maradna, frissítéskor felülírná a gombbal választott nyelvet
    url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
  } catch (e) {}
})();

# Fejlesztési napló – első szerkesztői alapverzió

## Alapelv
A weboldal jelenlegi statikus GitHub Pages felépítése, meglévő projektoldalai, tartalmai, analitikája és akadálymentesítési elemei változatlanul megmaradnak. Ez a kiegészítés új, különálló szerkesztői eszközt ad hozzá.

## Jelenlegi működés
- `journal-admin.html`: böngészőben használható, akadálymentesített naplóbejegyzés-szerkesztő.
- `journal-admin.js`: piszkozatok helyi tárolása és JSON-exportja.
- `journal-entries.json`: a későbbi központi naplóadatbázis kezdeti, üres adatfájlja.
- A régi, meglévő naplóbejegyzések nem lettek átírva vagy dátummal ellátva. A dátum nélküli bejegyzéseknél nem találgatunk.
- A jelenlegi `feed.xml` és a meglévő Cloudflare Web Analytics beacon kódok érintetlenek.

## Korlátok és következő lépések
Ez az első szerkesztői verzió nem publikál a weboldalra. A böngésző `localStorage` tárhelye csak az adott böngészőben érhető el, ezért a JSON-exportot rendszeresen le kell tölteni. A közvetlen GitHub-publikáláshoz később GitHub Actions / szerveroldali közvetítő és biztonságos jogosultságkezelés szükséges. GitHub tokent nem szabad kliensoldali JavaScriptben tárolni.

Következő fejlesztési fázis: a bejegyzések központi adatmodelljének bekötése a projektoldalak naptárába és időrendi listájába, majd a központi RSS automatikus előállítása. A jelenlegi RSS-bejegyzés és a régi naplóadatok megőrzendők.

## Biztonságos munkafolyamat
Minden módosítás kizárólag az `accessibility-test` ágon készül. A `main` ág nem módosítható. Publikálás előtt ellenőrizni kell a ZIP tartalmát, a régi funkciókat, az analitikát és az akadálymentesítést.


## V2 – első publikált projektbejegyzés bekötése
- A 2026-12-24-i, v1.11-es AI Music Video Studio bejegyzés bekerült a `journal-entries.json` adatfájlba.
- Az AI Music Video Studio projektoldal a központi JSON-ból olvassa és a korábbi naplóbejegyzések után megjeleníti az új bejegyzést.
- A bejegyzés bekerült a központi `feed.xml` RSS-feedbe.
- A bejegyzés képek nélkül került publikálásra; a `media` mező üres tömb.
- A szerkesztő továbbra is helyi piszkozatokat készít. A GitHubra történő közzétételhez az adatfájl és a feed frissítése szükséges; automatikus publikálás még nincs.


## V2.1 – helyi fájlból történő tesztelés javítása
A projektoldal korábban `fetch()` segítségével olvasta a JSON-adatfájlt. A böngészők a `file://` protokoll alatt biztonsági okokból blokkolhatják ezt a kérést. Ezért a központi JSON mellé generált statikus `journal-entries.js` adatfájl került, amelyet a projektoldal a fő projekt-szkript előtt tölt be. Így a bejegyzés helyi ZIP-kicsomagolásból megnyitva és GitHub Pages-en is betölthető. A JSON marad a szerkeszthető, kanonikus adatforrás; módosításakor a JS-adatfájlt is újra kell generálni.


## V3 – naptár és háromnyelvű napló
- Az AI Music Video Studio projektoldalán hozzáférhető, hónapozható naptár jelent meg. A naplóbejegyzéssel rendelkező napok gombként aktiválhatók; a kiválasztás a megfelelő bejegyzéshez ugrik.
- A naptár a projekt központi bejegyzéseiből épül fel, nem külön kézzel karbantartott dátumlistából.
- A projektoldali napló HU/PL/EN tartalmat jelenít meg a weboldal nyelvváltójának megfelelően.
- Az admin szerkesztő most külön magyar, lengyel és angol mezőket kér a címhez, összefoglalóhoz és részletes szöveghez. A három nyelvű tartalom egyetlen `i18n` objektumban kerül exportálásra.
- A régebbi, csak magyar mezőket tartalmazó piszkozatokat az admin kompatibilitási betöltéssel kezeli; hiányzó fordítást nem talál ki.
- A jelenlegi AI Music Video Studio bejegyzéshez elkészült a lengyel és angol változat.
- A központi RSS egy bejegyzésként tartja meg a tartalmat, a leírásban mindhárom nyelv rövid összefoglalójával. A feed egyetlen `language` értéke miatt a nyelvenkénti külön feed később opcionális fejlesztés lehet.
- A naptár billentyűzettel kezelhető, az aktív napok valódi gombok, és a hónapváltás felirata élő régióban frissül.

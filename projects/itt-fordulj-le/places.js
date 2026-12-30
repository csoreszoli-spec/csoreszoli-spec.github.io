// Az „Itt fordulj le!” oldal helyei, a megjelenés sorrendjében.
// Szövegben: *dőlt*, **félkövér**, [felirat](https://link). A story egy-egy eleme egy bekezdés, a more ugyanígy a lenyíló „Mesélek még” rész, a know egy-egy sora a „Jó tudni” doboz.
// region: melyik tájegység oldalán jelenik meg (regions.js); day: a kör hányadik napja (0: külön kirándulás).
// go: a Google Térkép célpontja; photos: képek az img mappából, az első a legnagyobb; wide: széles kép; a svg: true rajz, amíg nincs saját fotó; credit: más fotós képe (by, url, lic, lu, mod: small vagy blur).
const PLACES = [
 {
  "id": "derenk",
  "region": "derenk",
  "day": 0,
  "go": "Szalamandra+H%C3%A1z,+Sz%C3%B6gliget",
  "photos": [
   "derenk"
  ],
  "hu": {
   "name": "Derenk",
   "title": "Lengyel falu a magyar erdő mélyén",
   "story": [
    "*„Anno 1717 per Polonos advenas inpopulatum.”* Vagyis: 1717-ben lengyel jövevények népesítették be. Ez áll a vármegye régi jegyzőkönyvében.",
    "Az 1710–11-es pestis után Derenk kihalt. A helyükre a Szepességből jöttek gorálok, hegyi lengyelek, akik értettek az erdőhöz. Még a falu neve is ismerős nektek: szláv szó, a somfáról kapta. Lengyelül *dereń*.",
    "Több mint kétszáz évig őrizték a régi, 18. századi lengyel nyelvüket. Aztán 1938 és 1943 között kiköltöztették őket, mert Horthy Miklós kormányzó itt akart medvéskertet és vadászterületet. A földjüket kifizették, de a közösség szétszóródott.",
    "A régi sírkövek nagy részét elvitte az idő, de a nevek megmaradtak. Az anyakönyvekből 1865 derenki halott nevét gyűjtötték ki, 1789-től 1942-ig. A legrégebbiek közt ott van Gogolya, Bubenko, Kuchta, Zubriczky és Králik. Nézzétek végig a [listát](http://derenk.hu/?menu=tortenelem&id=6). Hátha valamelyik név ismerős otthonról.",
    "Ma kápolna, a régi temető bejárata és egy jelképes sír áll az erdőben. 1994 óta minden július utolsó hétvégéjén visszatérnek a leszármazottak, búcsút tartanak, és a falu újra él egy kicsit.",
    "Bevallom, én még nem jártam ott. Lehet, hogy ti előbb értek oda, mint én.",
    "*Bolt nincs, térerőt nem ígérek, de az ősök a tieitek.* 🇵🇱"
   ],
   "more": [
    "Szenet égettek, fát vágtak, állatot tartottak. Úgy mesélik, egy időben négyezer gyümölcsfájuk volt, és messzire hordták eladni a termést. Aztán jött Trianon, a határ a falu mellett húzódott meg, és a régi piacok egyszer csak külföldön voltak. Néhányan erre új szakmát választottak: csempészek lettek. *A gyümölcs ugyanaz volt, csak az út lett izgalmasabb.*",
    "Amikor a falut felszámolták, a családok nagy része Istvánmajorba, mások Ládbesenyő környékére és Sajószentpéterre kerültek. Az 1970-es évek végén krakkói néprajzosok keresték fel őket, és az istvánmajoriak többsége még mindig tudta, hogy lengyel. Pedig akkor már több mint 250 éve éltek Magyarországon."
   ],
   "why": "Mert itt az erdő közepén is hazaérkeztek egy kicsit.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Szögliget, Szalamandra Ház (Kossuth Lajos utca és Szabadság tér sarka). Derenkre autóval nem lehet bemenni.",
    "🥾 5,4 km a Ménes-völgyön át, kb. 1,5 óra **oda**. Ugyanennyi vissza.",
    "🎒 Vizet és ennivalót vigyetek, fent nincs bolt.",
    "⚠️ Indulás előtt mindig nézzétek meg az [Aggteleki Nemzeti Park hivatalos oldalát](https://anp.hu/): az erdő néha le van zárva, vagy vadászat van."
   ]
  },
  "pl": {
   "name": "Derenk",
   "title": "Polska wieś w głębi węgierskiego lasu",
   "story": [
    "*„Anno 1717 per Polonos advenas inpopulatum.”* Czyli: w 1717 roku zasiedlili ją polscy przybysze. Tak zapisano w dawnym protokole komitatu.",
    "Po zarazie z lat 1710–1711 Derenk opustoszał. Na miejsce dawnych mieszkańców przyszli ze Spisza górale, którzy znali się na lesie. Nawet nazwa wsi brzmi dla was znajomo: jest słowiańska i pochodzi od derenia.",
    "Przez ponad dwieście lat zachowali swoją dawną, osiemnastowieczną polszczyznę. Potem, w latach 1938–1943, wysiedlono ich, bo regent Miklós Horthy chciał mieć tu ogród dla niedźwiedzi i tereny łowieckie. Za ziemię im zapłacono, ale wspólnota się rozproszyła.",
    "Większość starych nagrobków zabrał czas, ale nazwiska przetrwały. Z ksiąg metrykalnych zebrano nazwiska 1865 zmarłych mieszkańców Derenku z lat 1789–1942. Wśród najstarszych są Gogolya, Bubenko, Kuchta, Zubriczky i Králik. Przejrzyjcie [listę](http://derenk.hu/?menu=tortenelem&id=6). Może któreś nazwisko znacie z domu.",
    "Dziś w lesie stoją kaplica, brama dawnego cmentarza i symboliczny grób. Od 1994 roku w każdy ostatni weekend lipca wracają tu potomkowie, odbywa się odpust i wieś znów trochę żyje.",
    "Przyznam się: mnie jeszcze tam nie było. Możliwe, że dotrzecie tam przede mną.",
    "*Sklepu nie ma, zasięgu nie obiecuję, ale przodkowie są wasi.* 🇵🇱"
   ],
   "more": [
    "Wypalali węgiel drzewny, rąbali las, hodowali bydło. Podobno mieli kiedyś cztery tysiące drzew owocowych i wozili owoce na sprzedaż daleko poza wieś. Potem przyszedł Trianon, granica przebiegła tuż obok, a dawne targi nagle znalazły się za granicą. Niektórzy wybrali więc nowy zawód: zostali przemytnikami. *Owoce były te same, tylko droga zrobiła się ciekawsza.*",
    "Kiedy wieś zlikwidowano, większość rodzin trafiła do Istvánmajor, inne w okolice Ládbesenyő i do Sajószentpéter. Pod koniec lat 70. odwiedzili ich etnografowie z Krakowa i okazało się, że większość mieszkańców Istvánmajor nadal wie, że jest Polakami. A minęło już wtedy ponad 250 lat, odkąd ich przodkowie przyszli na Węgry."
   ],
   "why": "Bo tu, w środku węgierskiego lasu, też jesteście trochę u siebie.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Szögliget, Szalamandra Ház (róg Kossuth Lajos utca i Szabadság tér). Do Derenku nie da się wjechać samochodem.",
    "🥾 5,4 km doliną Ménes, ok. 1,5 godziny **w jedną stronę**. Z powrotem tyle samo.",
    "🎒 Weźcie wodę i jedzenie, na miejscu nie ma sklepu.",
    "⚠️ Przed wyjazdem zawsze sprawdźcie [oficjalną stronę Parku Narodowego Aggtelek](https://anp.hu/): czasem las jest zamknięty albo trwają polowania!"
   ]
  },
  "en": {
   "name": "Derenk",
   "title": "A Polish village deep in a Hungarian forest",
   "story": [
    "*\"Anno 1717 per Polonos advenas inpopulatum.\"* In other words: settled in 1717 by Polish newcomers. That is what the old county records say.",
    "After the plague of 1710–11, Derenk stood empty. In place of the old villagers came Gorals, Polish highlanders from the Spiš region, who knew their way around a forest. Even the name of the village is Slavic: it comes from the cornelian cherry, *dereń* in Polish.",
    "For more than two hundred years they kept their old, 18th-century Polish. Then, between 1938 and 1943, they were moved out, because the regent, Miklós Horthy, wanted a bear garden and hunting grounds here. They were paid for their land, but the community was scattered.",
    "Time has taken most of the old gravestones, but the names have survived. The names of 1,865 people who died in Derenk between 1789 and 1942 were collected from the parish registers. Among the oldest are Gogolya, Bubenko, Kuchta, Zubriczky and Králik. Have a look through [the list (in Hungarian)](http://derenk.hu/?menu=tortenelem&id=6). If your family has Polish roots, one of them might ring a bell.",
    "Today a chapel, the old cemetery gate and a symbolic grave stand in the forest. Since 1994 the descendants have returned on the last weekend of every July for a church feast, and the village comes back to life a little.",
    "I must confess, I haven't been there yet. You may well get there before me.",
    "*There is no shop and I can't promise you a signal, but the ancestors are Polish.* 🇵🇱"
   ],
   "more": [
    "They burned charcoal, felled trees and kept cattle. The story goes that they once had four thousand fruit trees and took the fruit far away to sell. Then came Trianon, the new border ran right past the village, and the old markets were suddenly abroad. So some people picked a new trade: they became smugglers. *The fruit was the same, only the trip got more exciting.*",
    "When the village was emptied, most families ended up in Istvánmajor, others around Ládbesenyő and in Sajószentpéter. In the late 1970s ethnographers from Kraków visited them, and most people in Istvánmajor still knew they were Polish. By then it had been more than 250 years since their ancestors came to Hungary."
   ],
   "why": "Because in the middle of a Hungarian forest you will find a piece of Poland.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Szögliget, Szalamandra Ház (corner of Kossuth Lajos utca and Szabadság tér). You cannot drive to Derenk.",
    "🥾 5.4 km through the Ménes valley, about 1.5 hours **one way**. The same again coming back.",
    "🎒 Bring water and food, there is no shop up there.",
    "⚠️ Always check the [official Aggtelek National Park website](https://anp.hu/) before you set off: sometimes the forest is closed or there is hunting."
   ]
  }
 },
 {
  "id": "mezokovesd",
  "region": "bukkalja",
  "day": 1,
  "go": "47.80475,20.56150",
  "photos": [
   "templom-to",
   "kutyak",
   "templom",
   "mopszgaleria",
   "kovesd-felirat"
  ],
  "hu": {
   "name": "Mezőkövesd",
   "title": "Rózsák az ördögnek",
   "story": [
    "Itt lakom. Ezért van a városról három képem, a kutyákról meg nyolcezer. A turista a várost fotózza, a helyi a kutyáját.",
    "A monda szerint az ördög elrabolta egy matyó lány vőlegényét, és csak akkor akarta visszaadni, ha a lány kötényben elviszi neki a nyár legszebb virágait. Csakhogy tél volt. A lány erre ráhímezte a rózsákat a kötényére. Az ördög meg volt elégedve, a vőlegény hazakerült, a világ pedig kapott egy hímzést, amely 2012 óta az UNESCO listáján van.",
    "A Hadas városrészben régi házakat és kézműves műhelyeket találtok, köztük Kis Jankó Bori emlékházát. Az ő rózsáit akkor is láttátok már, ha a nevét most halljátok először.",
    "A Kavicsos-tó partján áll a Jézus Szíve templom. Az alapkövét 1922-ben tették le, a templomot 1995-ben szentelték fel. *73 év. Aki csinált már felújítást, megérti.*",
    "És végül a Zsóry. A hévíz 1939-ben tört fel Zsóry Lajos birtokán, azóta lehet benne ázni. Mezőkövesd lengyel testvérvárosa pedig, nem viccelek, Żory. *Nektek Żorytok van, nekünk Zsórynk. A miénk melegebb.*"
   ],
   "more": [
    "Kis Jankó Borit valójában Molnár Borbálának hívták. A becenév a nagyapjától maradt rá, akit viszont Nagy Jánosnak hívtak. Állítólag alacsony ember volt. *Így lesz Nagy Jánosból Kis Jankó: Mezőkövesden a humor is kézimunka.*",
    "Bori négy osztály után otthagyta az iskolát, hogy segítsen az anyjának a megrendelésekkel. Ő rajzolta elő a mintákat, gyors, biztos kézzel, a többiek pedig kihímezték. Százrózsás Borinak is hívták. 1953-ban kapta meg a Népművészet Mestere címet, egy évvel a halála előtt. A háza ma emlékház."
   ],
   "why": "Mert itt az ördögöt is hímzéssel intézik el.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Ingyenes parkoló a tónál és a templomnál: 47.80475, 20.56150. A belvárosban fizetős parkolók vannak.",
    "♿ A templom bejáratához rámpa vezet.",
    "♨️ A fürdő nyitvatartása és árai: [zsory-furdo.hu](https://zsory-furdo.hu/)"
   ]
  },
  "pl": {
   "name": "Mezőkövesd",
   "title": "Róże dla diabła",
   "story": [
    "Tu mieszkam. Dlatego mam trzy zdjęcia miasta i osiem tysięcy zdjęć psów. Turysta fotografuje miasto, miejscowy swojego psa.",
    "Według legendy diabeł porwał narzeczonego pewnej dziewczyny z ludu Matyó. Zgodził się go oddać tylko pod warunkiem, że przyniesie mu w fartuchu najpiękniejsze kwiaty lata. Tyle że była zima. Dziewczyna wyhaftowała więc róże na fartuchu. Diabeł był zadowolony, narzeczony wrócił do domu, a świat dostał haft, który od 2012 roku jest na liście UNESCO.",
    "W dzielnicy Hadas znajdziecie stare domy i warsztaty rzemieślnicze, a wśród nich dom pamięci Bori Kis Jankó. Jej róże pewnie już widzieliście, nawet jeśli jej nazwisko słyszycie pierwszy raz.",
    "Nad jeziorem Kavicsos stoi kościół Najświętszego Serca Jezusowego. Kamień węgielny położono w 1922 roku, a poświęcono go w 1995. *73 lata. Kto robił remont, ten zrozumie.*",
    "I na koniec Zsóry. Gorąca woda wytrysnęła w 1939 roku na ziemi Lajosa Zsóryego i od tamtej pory można się w niej moczyć. A polskie miasto partnerskie Mezőkövesd to, nie żartuję, Żory. *Wy macie Żory, my mamy Zsóry. Nasze są cieplejsze.*"
   ],
   "more": [
    "Bori Kis Jankó naprawdę nazywała się Borbála Molnár. Przydomek odziedziczyła po dziadku, który z kolei nazywał się János Nagy, czyli Jan Wielki. Podobno był niskiego wzrostu. *I tak z Wielkiego Jana zrobił się Mały Janek: w Mezőkövesd nawet humor to rękodzieło.*",
    "Bori po czterech klasach zostawiła szkołę, żeby pomagać mamie przy zamówieniach. To ona rysowała wzory, szybką i pewną ręką, a inne kobiety je haftowały. Nazywano ją też Bori od Stu Róż. W 1953 roku, rok przed śmiercią, dostała tytuł Mistrza Sztuki Ludowej. W jej domu jest dziś izba pamięci."
   ],
   "why": "Bo tutaj nawet diabła załatwia się haftem.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Bezpłatny parking przy jeziorze i kościele: 47.80475, 20.56150. W centrum parkingi są płatne.",
    "♿ Do wejścia do kościoła prowadzi podjazd.",
    "♨️ Godziny otwarcia i ceny kąpieliska: [zsory-furdo.hu](https://zsory-furdo.hu/)"
   ]
  },
  "en": {
   "name": "Mezőkövesd",
   "title": "Roses for the devil",
   "story": [
    "I live here. That is why I have three photos of the town and eight thousand of the dogs. Tourists photograph the town, locals photograph their dog.",
    "Legend has it that the devil carried off a Matyó girl's fiancé. He would only give him back if she brought him the most beautiful flowers of summer in her apron. The trouble was, it was winter. So the girl embroidered roses on her apron. The devil was satisfied, the fiancé came home, and the world got an embroidery that has been on the UNESCO list since 2012.",
    "In the Hadas quarter you will find old houses and craft workshops, including the memorial house of Bori Kis Jankó. You have probably seen her roses before, even if this is the first time you hear her name.",
    "On the shore of Kavicsos lake stands the Church of the Sacred Heart. The foundation stone was laid in 1922, and it was consecrated in 1995. *73 years. Anyone who has ever renovated a house will understand.*",
    "And finally, Zsóry. Hot water burst out of the ground in 1939 on Lajos Zsóry's estate, and people have been soaking in it ever since. Mezőkövesd's Polish twin town, and I am not joking, is called Żory. *Poland has Żory, we have Zsóry. Ours is warmer.*"
   ],
   "more": [
    "Bori Kis Jankó’s real name was Borbála Molnár. The nickname came from her grandfather, whose name was János Nagy: John Big. They say he was a short man. *That is how Big John became Little Johnny: in Mezőkövesd even the humour is handmade.*",
    "Bori left school after four years to help her mother with orders. She drew the patterns with a quick, sure hand, and other women embroidered them. They also called her Bori of the Hundred Roses. In 1953, a year before she died, she was named a Master of Folk Art. Her house is now a memorial museum."
   ],
   "why": "Because here even the devil gets sorted out with embroidery.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Free parking by the lake and the church: 47.80475, 20.56150. Parking in the town centre is paid.",
    "♿ There is a ramp to the church entrance.",
    "♨️ Opening hours and prices for the baths: [zsory-furdo.hu](https://zsory-furdo.hu/)"
   ]
  }
 },
 {
  "id": "szomolya",
  "region": "bukkalja",
  "day": 1,
  "go": "47.889151,20.486658",
  "photos": [
   "kaptarko",
   "fa-kilato",
   "ko-kilato",
   "tanosveny-kapu",
   "szomolya-felirat"
  ],
  "hu": {
   "name": "Szomolya",
   "title": "Egy parkoló, két kaland",
   "story": [
    "A Vén-hegyen nyolc kaptárkő áll, összesen 117 fülkével. Ennyi sehol máshol nincs az országban. Hogy mire vésték őket, azt senki sem tudja biztosan. Talán méheket tartottak bennük, de a VIII. kő egyik fülkéje annyira ferde, hogy onnan a méhek kiestek volna.",
    "A parkolótól észak felé vannak a kövek, dél felé a Nagyvölgy-tető két kilátója. Ha nem tudtok dönteni, ne döntsetek: a kettő együtt is csak nagyjából 2,2 km oda-vissza.",
    "Június közepén pedig érik a szomolyai fekete cseresznye. Ez uniós oltalmat kapott, az önuralmatok viszont nem fog."
   ],
   "more": [
    "A legszebb szikla neve Királyszéke, egymaga 48 fülkét visel. A tudósok régóta vitatkoznak rajta. Az egri Bartalos Gyula szerint síremlék volt, és a fülkékben urnák álltak. Saád Andor, egy miskolci orvos szerint méheket tartottak bennük, ma ez a legismertebb magyarázat. Az 1960-as években ástak is a kövek előtt: találtak cserepeket és egy karddarabot. Választ nem.",
    "A fekete cseresznye is majdnem rejtély lett. Az 1980-as évekre szinte eltűnt a környékről, aztán újratelepítették. *Ez az a ritka szomolyai ügy, amelyet sikerült megoldani.*"
   ],
   "why": "Mert ritka az olyan rejtély, amely mellé fél óra alatt oda lehet sétálni.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ 47.889151, 20.486658",
    "🥾 Kaptárkövek: 800 m a bejáratig, 10–12 perc. Kilátók: kb. 300 m.",
    "🎟️ Nincs belépő. Bolt sincs, vizet vigyetek.",
    "👶 A köveknél fémlépcsők vannak, babakocsival nem járható végig."
   ]
  },
  "pl": {
   "name": "Szomolya",
   "title": "Jeden parking, dwie przygody",
   "story": [
    "Na wzgórzu Vén-hegy stoi osiem kamieni ulowych, w których wykuto razem 117 nisz. Tylu nie ma nigdzie indziej na Węgrzech. Po co je wykuto, tego nikt nie wie na pewno. Może trzymano w nich pszczoły, ale jedna z nisz w kamieniu nr VIII jest tak pochyła, że pszczoły by z niej wypadły.",
    "Z parkingu na północ idzie się do kamieni, na południe do dwóch wież widokowych na Nagyvölgy-tető. Nie możecie się zdecydować? To się nie decydujcie: obie trasy razem to tylko około 2,2 km tam i z powrotem.",
    "A w połowie czerwca dojrzewa czarna czereśnia z Szomolyi. Ona jest pod ochroną Unii, wasza silna wola niestety nie."
   ],
   "more": [
    "Najpiękniejsza skała nazywa się Királyszéke, czyli Królewski Tron, i sama ma 48 nisz. Uczeni spierają się o nią od dawna. Gyula Bartalos z Egeru uważał, że to nagrobek, a w niszach stały urny. Andor Saád, lekarz z Miszkolca, twierdził, że trzymano w nich pszczoły, i to wyjaśnienie jest dziś najbardziej znane. W latach 60. prowadzono przed skałami wykopaliska: znaleziono skorupy naczyń i kawałek miecza. Odpowiedzi nie.",
    "Czarna czereśnia też prawie stała się zagadką. Do lat 80. niemal zniknęła z okolicy, potem posadzono ją na nowo. *To ta rzadka sprawa z Szomolyi, którą udało się rozwiązać.*"
   ],
   "why": "Bo rzadko trafia się zagadka, do której można dojść spacerem.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ 47.889151, 20.486658",
    "🥾 Kamienie ulowe: 800 m do wejścia, 10–12 minut. Wieże widokowe: ok. 300 m.",
    "🎟️ Wstęp wolny. Sklepu nie ma, weźcie wodę.",
    "👶 Przy kamieniach są metalowe schody, z wózkiem nie da się przejść całej trasy."
   ]
  },
  "en": {
   "name": "Szomolya",
   "title": "One car park, two adventures",
   "story": [
    "Eight beehive stones stand on Vén-hegy hill, with 117 niches carved into them. No other place in Hungary has as many. Nobody knows for sure what they were for. Perhaps people kept bees in them, but one niche in stone no. VIII slopes so much that the bees would have fallen out.",
    "From the car park, the stones are to the north and the two lookout towers of Nagyvölgy-tető are to the south. Can't decide? Then don't: both together are only about 2.2 km there and back.",
    "And in mid-June the black cherries of Szomolya ripen. They are protected by the European Union. Your self-control, sadly, is not."
   ],
   "more": [
    "The finest rock is called Királyszéke, the King’s Seat, and it has 48 niches all by itself. Scholars have been arguing about it for ages. Gyula Bartalos of Eger thought it was a tomb, with urns standing in the niches. Andor Saád, a doctor from Miskolc, said people kept bees in them, and that is the best-known explanation today. In the 1960s they even dug in front of the rocks: they found potsherds and a piece of a sword. No answer, though.",
    "The black cherry nearly became a mystery too. By the 1980s it had almost vanished from the area, then it was planted again. *It is that rare Szomolya case that actually got solved.*"
   ],
   "why": "Because you don't often find a mystery within walking distance.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ 47.889151, 20.486658",
    "🥾 Beehive stones: 800 m to the entrance, 10–12 minutes. Lookout towers: about 300 m.",
    "🎟️ Free entry. There is no shop, so bring water.",
    "👶 There are metal steps at the stones, so you can't do the whole route with a pushchair."
   ]
  }
 },
 {
  "id": "noszvaj",
  "region": "bukkalja",
  "day": 1,
  "go": "47.929721,20.483510",
  "photos": [
   "barlanghaz",
   "fonohaz"
  ],
  "wide": "barlang-panorama",
  "hu": {
   "name": "Noszvaj",
   "title": "Ahol a sci-fi a pincében lakik",
   "story": [
    "A Pocem a falu barlanglakásos része. A magyarok nem tudják, mit jelent a neve. Ti már tudjátok: *podziemie*.",
    "Itt nem építettek házat, hanem kivájták. 1935-ben a falubeliek ötöde lakott barlangban. Később a lakók elköltöztek, 1997 óta pedig művésztelep működik itt. Azóta van olyan kemence, amelyik félszemmel visszanéz rátok, és olyan terem, ahol érdemes megszólalni, mert különösen szól benne a hang.",
    "A filmesek is felfedezték: a *Dűne: Prófécia* második részében ez a Harkonnenek otthona. A barlangokat egykor a szegények vájták, a filmben meg az űr leggonoszabb családja költözött be."
   ],
   "more": [
    "1930-ban 249-en laktak itt, 70 barlangban. Kívül meszelt fal, bent szoba, konyha, kemence, az udvaron kőbe vájt ól. Nyáron hűvös volt, télen meleg, csak a nedvességgel nem lehetett megegyezni.",
    "És ez nem a középkor. 1970-ben még 159 ember élt barlanglakásban a faluban. *Az ember ekkor már járt a Holdon. Noszvajon meg még a sziklában laktak.*"
   ],
   "why": "Mert az Arrakis messze van, Noszvaj meg útba esik.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ „Barlanglakások parkoló” a temető mellett: 47.929721, 20.483510. Onnan kb. 5 perc séta.",
    "🎟️ Belépős. Készpénz legyen nálatok. Nyitvatartás: [barlanglakasok.hu](https://barlanglakasok.hu/)",
    "🏰 Ha van még időtök: a faluban áll a De la Motte-kastély, a közelben pedig ott van Síkfőkút."
   ]
  },
  "pl": {
   "name": "Noszvaj",
   "title": "Science fiction mieszka w piwnicy",
   "story": [
    "Pocem to część wsi z domami wykutymi w skale. Węgrzy nie wiedzą, co znaczy ta nazwa. Wy już wiecie: *podziemie*.",
    "Tutaj domu się nie budowało, tylko go wykuwało. W 1935 roku co piąty mieszkaniec wsi żył w jaskini. Później mieszkańcy się wyprowadzili, a od 1997 roku działa tu kolonia artystyczna. Dlatego jest tu piec, który patrzy na was jednym okiem, i sala, w której warto się odezwać, bo głos brzmi w niej niezwykle.",
    "Odkryli to miejsce także filmowcy: w drugim odcinku serialu *Diuna: Proroctwo* to dom Harkonnenów. Jaskinie wykuwali kiedyś najbiedniejsi, a w serialu wprowadziła się najgorsza rodzina w kosmosie."
   ],
   "more": [
    "W 1930 roku mieszkało tu 249 osób w 70 jaskiniach. Na zewnątrz bielona ściana, w środku izba, kuchnia i piec, na podwórku chlewik wykuty w skale. Latem było chłodno, zimą ciepło, tylko z wilgocią nie dało się dogadać.",
    "I to nie jest średniowiecze. Jeszcze w 1970 roku w takich domach mieszkało we wsi 159 osób. *Człowiek był już wtedy na Księżycu. A w Noszvaj wciąż mieszkano w skale.*"
   ],
   "why": "Bo na Arrakis jest daleko, a Noszvaj macie po drodze.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Parking „Barlanglakások parkoló” obok cmentarza: 47.929721, 20.483510. Stamtąd ok. 5 minut pieszo.",
    "🎟️ Wstęp płatny. Miejcie przy sobie gotówkę. Godziny otwarcia: [barlanglakasok.hu](https://barlanglakasok.hu/)",
    "🏰 Jeśli macie jeszcze czas: we wsi stoi pałac De la Motte, a w pobliżu leży Síkfőkút."
   ]
  },
  "en": {
   "name": "Noszvaj",
   "title": "Where sci-fi lives in the cellar",
   "story": [
    "Pocem is the part of the village with the cave houses. Hungarians don't know what the name means. Poles get it straight away: *podziemie*, the underground.",
    "Here you didn't build a house, you carved one. In 1935 one villager in five lived in a cave. Later the residents moved out, and since 1997 there has been an artists' colony here. That is why there is a stove that looks back at you with one eye, and a room where it is worth saying something out loud, because your voice sounds quite extraordinary.",
    "Film-makers have found it too: in the second episode of *Dune: Prophecy* this is the home of the Harkonnens. The caves were once carved by the poorest people in the village; in the series, the nastiest family in space moved in."
   ],
   "more": [
    "In 1930, 249 people lived here in 70 caves. A whitewashed wall outside, a room, a kitchen and a stove inside, and a pigsty cut into the rock in the yard. It was cool in summer and warm in winter; only the damp refused to negotiate.",
    "And this was not the Middle Ages. In 1970, 159 people in the village still lived in cave homes. *By then humans had been to the Moon. In Noszvaj they were still living in the rock.*"
   ],
   "why": "Because Arrakis is a long way off, and Noszvaj is on your way.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ \"Barlanglakások parkoló\" car park next to the cemetery: 47.929721, 20.483510. About 5 minutes on foot from there.",
    "🎟️ There is an entrance fee. Bring cash. Opening hours: [barlanglakasok.hu](https://barlanglakasok.hu/)",
    "🏰 If you have more time: the De la Motte mansion is in the village, and Síkfőkút is nearby."
   ]
  }
 },
 {
  "id": "bogacsi-to",
  "region": "bukkalja",
  "day": 1,
  "go": "47.913605,20.519429",
  "photos": [
   "to",
   "to-bukk"
  ],
  "hu": {
   "name": "Bogácsi tó",
   "title": "A békák metrója",
   "story": [
    "Noszvajról Bogácsra tartva egy metró fölött hajtotok át. A békáké.",
    "Tavasszal egyes években ezrével vonulnak a tóhoz petézni, csak hát közben ott van az út. Eleinte önkéntesek segítették át őket, aztán a nemzeti park közel egy kilométeres szakaszon tíz alagutat épített nekik az út alá. *Tíz alagút, jegy nélkül.*",
    "A tónál nincs semmi dolgotok. Pont ez a jó benne: víz, fű, a háttérben a Bükk, és a szendvics, amit reggel becsomagoltatok."
   ],
   "more": [
    "2026 áprilisában egy szombat este nem csak békák jártak a tónál. Egy medve is lejött inni. Egy horgász levideózta, az ország meg végignézte. A medve megszomjazott, ivott, és továbbállt. *Kulturáltabban viselkedett, mint sok turista.*",
    "Ha mégis összefutnátok vele: ne menjetek közelebb, ne etessétek, ne szelfizzetek vele. Ha autóban ültök, maradjatok benne. A park szerint a medve alapvetően kerüli az embert."
   ],
   "why": "Mert a békák is ide tartanak, és ők tudják.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ 47.913605, 20.519429",
    "🐸 Tavasszal, esténként vezessetek lassan: nem mindegyik béka használja a metrót."
   ]
  },
  "pl": {
   "name": "Jezioro w Bogácsu",
   "title": "Metro dla żab",
   "story": [
    "Jadąc z Noszvaj do Bogácsu, przejeżdżacie nad metrem. Żabim.",
    "Wiosną, w niektórych latach tysiącami, wędrują do jeziora, żeby złożyć skrzek, a po drodze mają szosę. Najpierw przenosili je wolontariusze, potem park narodowy zbudował im pod drogą dziesięć tuneli na odcinku prawie kilometra. *Dziesięć tuneli, bez biletów.*",
    "Nad jeziorem nie macie nic do roboty. I to jest w nim najlepsze: woda, trawa, w tle Góry Bukowe i kanapka, którą spakowaliście rano."
   ],
   "more": [
    "W kwietniu 2026 roku, w sobotni wieczór, nad jezioro przyszły nie tylko żaby. Napić się przyszedł też niedźwiedź. Pewien wędkarz go nagrał, a obejrzał cały kraj. Niedźwiedziowi chciało się pić, napił się i poszedł dalej. *Zachował się kulturalniej niż niejeden turysta.*",
    "Gdybyście jednak go spotkali: nie podchodźcie bliżej, nie karmcie go i nie róbcie sobie z nim selfie. Jeśli siedzicie w aucie, zostańcie w środku. Według parku narodowego niedźwiedź z natury unika ludzi."
   ],
   "why": "Bo żaby też tu zmierzają, a one się znają.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ 47.913605, 20.519429",
    "🐸 Wiosną wieczorami jedźcie powoli: nie każda żaba korzysta z metra."
   ]
  },
  "en": {
   "name": "Bogács lake",
   "title": "An underground for frogs",
   "story": [
    "Driving from Noszvaj to Bogács, you pass over an underground line. It belongs to the frogs.",
    "In spring, in some years by the thousand, they make their way to the lake to spawn, and there is a road in between. At first volunteers helped them across, then the national park built ten tunnels for them under a stretch of nearly a kilometre. *Ten tunnels, no tickets.*",
    "There is nothing for you to do at the lake. That is the best thing about it: water, grass, the Bükk mountains in the background and the sandwich you packed this morning."
   ],
   "more": [
    "One Saturday evening in April 2026, frogs were not the only visitors at the lake. A bear came down for a drink. An angler filmed it, and the whole country watched. The bear was thirsty, had a drink and moved on. *It behaved better than many tourists.*",
    "If you do run into it: don’t go closer, don’t feed it and don’t take a selfie with it. If you are in a car, stay inside. According to the national park, bears generally avoid people."
   ],
   "why": "Because the frogs are heading here too, and they know what they are doing.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ 47.913605, 20.519429",
    "🐸 Drive slowly on spring evenings: not every frog takes the underground."
   ]
  }
 },
 {
  "id": "bogacs",
  "region": "bukkalja",
  "day": 1,
  "go": "Cser%C3%A9pi+%C3%BAt,+Bog%C3%A1cs",
  "photos": [
   "bogacs"
  ],
  "hu": {
   "name": "Bogács",
   "title": "Olajat kerestek, fürdőt találtak",
   "story": [
    "Olajra fúrtak, de forró víz jött fel. Máshol ezt kudarcnak hívják, Bogácson 1959-ben medencét építettek rá. A kénes gyógyvíz azóta is folyik, és télen is lehet benne ázni.",
    "Este irány a Cserépi úti pincesor. A pincéket tufába vájták, a gazdák pedig szívesen töltenek. Itt derül ki, miért kétnapos ez a túra.",
    "*Parkolni szinte bárhol lehet. Kóstoló után elhajtani már nem.*"
   ],
   "more": [
    "1955. október 9-én, délután kettő körül, éppen műszakváltás után lezuhant a fúrószár. Megrepedt a kőzet, és feltört a forró víz. A gyógyvizet tehát egy munkahelyi balesetnek köszönhetjük.",
    "A kutat pár nap múlva cementdugóval lezárták. A falu viszont nem felejtette el. Néhány évvel később újra fúrtak, ezúttal szándékosan vízre, a helyiek pedig társadalmi munkában már ásták mellette a medence gödrét. *Ez a hit: kiásni a medencét, mielőtt megjön a víz.*"
   ],
   "why": "Fürdő és bor egy faluban. Kell ennél több indok?",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ A pincesornál szinte bárhol meg lehet állni. A fürdőnél fizetős parkolóra számítsatok.",
    "🍽️ Enni a [Vadvirág éttermet](https://www.vadviragbogacs.hu/) ajánljuk, Táncsics utca 6. Nálunk resztelt borjúmáj, fűszeres sült csirkeszárny és baconös csirkemell volt az asztalon, totál jó a kaja! A nyitvatartást indulás előtt nézzétek meg. *A pincesor előtt kötelező: üres gyomorral a bor rövid történet.*",
    "🍷 Magyarországon a sofőrnek **0,0 ezrelék** a határ. Nem 0,2, mint nálatok. Aki kóstol, az itt alszik.",
    "💶 A kisebb pincékhez legyen nálatok készpénz, forint."
   ]
  },
  "pl": {
   "name": "Bogács",
   "title": "Szukali ropy, znaleźli basen",
   "story": [
    "Wiercili w poszukiwaniu ropy, a trysnęła gorąca woda. Gdzie indziej nazywa się to porażką, w Bogácsu w 1959 roku zbudowali na niej basen. Siarkowa woda lecznicza płynie do dziś i można się w niej moczyć także zimą.",
    "Wieczorem idziemy na ulicę Cserépi, do rzędu winnych piwniczek. Wykuto je w tufie, a gospodarze chętnie nalewają. Tu wychodzi na jaw, dlaczego ta wycieczka trwa dwa dni.",
    "*Zaparkować można prawie wszędzie. Odjechać po degustacji już nie.*"
   ],
   "more": [
    "9 października 1955 roku, około drugiej po południu, zaraz po zmianie szychty, spadła żerdź wiertnicza. Skała pękła i trysnęła gorąca woda. Wodę leczniczą zawdzięczamy więc wypadkowi przy pracy.",
    "Po kilku dniach odwiert zamknięto cementowym korkiem. Wieś jednak o nim nie zapomniała. Parę lat później wiercono znowu, tym razem celowo w poszukiwaniu wody, a mieszkańcy obok, w czynie społecznym, już kopali dół pod basen. *To się nazywa wiara: wykopać basen, zanim przyjdzie woda.*"
   ],
   "why": "Kąpielisko i wino w jednej wsi. Trzeba wam więcej powodów?",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Przy piwniczkach można stanąć prawie wszędzie. Przy kąpielisku nastawcie się na płatny parking.",
    "🍽️ Zjeść polecamy w restauracji [Vadvirág](https://www.vadviragbogacs.hu/), Táncsics utca 6. My mieliśmy na stole smażoną wątróbkę cielęcą, pieczone skrzydełka w przyprawach i pierś kurczaka z bekonem. Jedzenie jest świetne! Przed wyjazdem sprawdźcie godziny otwarcia. *Przed piwniczkami obowiązkowo: na pusty żołądek wino to krótka historia.*",
    "🍷 Na Węgrzech limit dla kierowcy to **0,0 promila**. Nie 0,2 jak u was. Kto degustuje, ten tu nocuje.",
    "💶 Do mniejszych piwniczek weźcie gotówkę, w forintach."
   ]
  },
  "en": {
   "name": "Bogács",
   "title": "They looked for oil and found a pool",
   "story": [
    "They drilled for oil and hot water came up. Elsewhere that is called a failure. In Bogács they built a pool on it in 1959. The sulphurous medicinal water is still flowing, and you can soak in it in winter too.",
    "In the evening we head for the row of wine cellars on Cserépi út. They were carved into tuff, and the owners are happy to pour. This is where you find out why the tour takes two days.",
    "*You can park almost anywhere. Driving off after the tasting is another matter.*"
   ],
   "more": [
    "On 9 October 1955, around two in the afternoon, just after a change of shift, the drill string fell. The rock cracked and hot water burst out. So we owe the healing water to an accident at work.",
    "A few days later the well was sealed with a cement plug. But the village did not forget it. A few years later they drilled again, this time for water on purpose, while the locals were already digging the pool next to it as volunteers. *That is what faith looks like: digging the pool before the water arrives.*"
   ],
   "why": "Baths and wine in one village. Do you need any more reasons?",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ You can stop almost anywhere by the cellars. At the baths, expect paid parking.",
    "🍽️ For food we recommend the [Vadvirág restaurant](https://www.vadviragbogacs.hu/), Táncsics utca 6. We had sautéed calf’s liver, spiced roast chicken wings and chicken breast with bacon, and it was all really good! Check the opening hours before you go. *A must before the cellars: on an empty stomach, wine is a short story.*",
    "🍷 In Hungary the alcohol limit for drivers is **zero**. Not one glass, not half a glass. If you taste, you stay the night.",
    "💶 Bring cash for the smaller cellars, in forints."
   ]
  }
 },
 {
  "id": "cserepfalu",
  "region": "bukkalja",
  "day": 2,
  "go": "Berezdalja+utca,+Cser%C3%A9pfalu",
  "photos": [
   "cserepfalu"
  ],
  "hu": {
   "name": "Cserépfalu",
   "title": "Amerika, 100 méter",
   "story": [
    "Keressétek a Berezdalja utcában az útjelző táblát. Három perc séta, és Amerikában vagytok. Vízum nem kell.",
    "Kisamerika egy elhagyott kőbánya, amelynek a falába a legszegényebbek vájtak maguknak lakást. A gúnynév a nagy gazdasági válság idején ragadt rá: *a tehetősebbek áthajóztak Amerikába, a szegényebbek eljutottak a falu végéig.*",
    "Innen négy perccel arrébb áll a Millenniumi kilátó, amely maga is olyan, mint egy óriási kaptárkő. Aki még bírja, elsétál az Ördögtoronyhoz: több mint hat méter magas igazi kaptárkő, három fülkével.",
    "Cserépfalu lengyel testvértelepülése 1997 óta Klucze. *Vagyis a Bükkalja kulcsa hivatalosan is Lengyelországban van.* 🔑"
   ],
   "more": [
    "A kőbányában előbb kibányászták a követ, aztán beköltöztek a helyére. A lakásból kivájt követ eladták, vagyis itt az építkezés hozta a pénzt, nem vitte. *Ezt a módszert azóta sajnos elfelejtettük.*",
    "Az utolsó lakó 1969-ben költözött ki. Abban az évben, amikor az amerikaiak a Holdra szálltak."
   ],
   "why": "Mert ennél olcsóbban senki sem jut el Amerikába.",
   "knowTitle": "Jó tudni (a Berezdalja utcai táblától)",
   "know": [
    "🕳️ Kisamerika: 100 m, 3 perc",
    "🗼 Millenniumi kilátó: 350 m, 7 perc",
    "🍷 Berezdaljai pincesor: 700 m, 14 perc",
    "😈 Ördögtorony: 2,7 km, 50 perc",
    "⚠️ Kisamerikát csak kívülről nézzétek meg, a korláton túlra ne menjetek: omlik a kő."
   ]
  },
  "pl": {
   "name": "Cserépfalu",
   "title": "Ameryka, 100 metrów",
   "story": [
    "Na ulicy Berezdalja poszukajcie drogowskazu. Trzy minuty spaceru i jesteście w Ameryce. Bez wizy.",
    "Kisamerika, czyli Mała Ameryka, to opuszczony kamieniołom, w którego ścianach najbiedniejsi wykuli sobie mieszkania. Prześmiewcza nazwa przylgnęła do niego w czasie wielkiego kryzysu: *bogatsi popłynęli do Ameryki, biedniejsi doszli na skraj wsi.*",
    "Cztery minuty dalej stoi Wieża Millenijna, która sama wygląda jak ogromny kamień ulowy. Kto ma jeszcze siłę, niech idzie do Diabelskiej Wieży (Ördögtorony): to prawdziwy kamień ulowy, wysoki na ponad sześć metrów, z trzema niszami.",
    "Polską gminą partnerską Cserépfalu są od 1997 roku Klucze. *Czyli klucze do Bükkalji są oficjalnie w Polsce.* 🔑"
   ],
   "more": [
    "W kamieniołomie najpierw wydobyto kamień, a potem ludzie wprowadzili się na jego miejsce. Kamień wykuty z mieszkania sprzedawali, czyli tutaj budowa przynosiła pieniądze, zamiast je pochłaniać. *Niestety od tamtej pory zapomnieliśmy, jak to się robi.*",
    "Ostatni mieszkaniec wyprowadził się w 1969 roku. W tym samym, w którym Amerykanie wylądowali na Księżycu."
   ],
   "why": "Bo taniej do Ameryki nie dolecicie.",
   "knowTitle": "Warto wiedzieć (od drogowskazu na ulicy Berezdalja)",
   "know": [
    "🕳️ Kisamerika: 100 m, 3 minuty",
    "🗼 Wieża Millenijna: 350 m, 7 minut",
    "🍷 Piwniczki Berezdalja: 700 m, 14 minut",
    "😈 Diabelska Wieża: 2,7 km, 50 minut",
    "⚠️ Kisamerikę oglądajcie tylko z zewnątrz i nie przechodźcie za barierkę: kamienie się osypują."
   ]
  },
  "en": {
   "name": "Cserépfalu",
   "title": "America, 100 metres",
   "story": [
    "Look for the signpost on Berezdalja utca. A three-minute walk and you are in America. No visa needed.",
    "Kisamerika, \"Little America\", is an abandoned quarry where the poorest people carved homes into the walls. The mocking name stuck during the Great Depression: *the better-off sailed to America, the poorer ones got as far as the edge of the village.*",
    "Four minutes further on stands the Millennium lookout tower, which looks like a giant beehive stone itself. If you still have the energy, walk on to the Devil's Tower (Ördögtorony): a real beehive stone, more than six metres high, with three niches.",
    "Since 1997 Cserépfalu has been twinned with a Polish municipality called Klucze, which means \"keys\". *So the keys to Bükkalja are officially in Poland.* 🔑"
   ],
   "more": [
    "First they quarried the stone, then people moved into the space it left. They sold the stone they carved out of their homes, so here building a house made money instead of eating it. *Sadly, we have forgotten how to do that.*",
    "The last resident moved out in 1969. The same year the Americans landed on the Moon."
   ],
   "why": "Because you won't get to America any cheaper.",
   "knowTitle": "Good to know (from the signpost on Berezdalja utca)",
   "know": [
    "🕳️ Kisamerika: 100 m, 3 minutes",
    "🗼 Millennium lookout tower: 350 m, 7 minutes",
    "🍷 Berezdalja wine cellars: 700 m, 14 minutes",
    "😈 Devil's Tower: 2.7 km, 50 minutes",
    "⚠️ Look at Kisamerika from the outside only and don't go past the barrier: the rock is crumbling."
   ]
  }
 },
 {
  "id": "suba-lyuk",
  "region": "bukkalja",
  "day": 2,
  "go": "47.955300,20.530650",
  "photos": [
   "tukor",
   "dombormu",
   "csillagok"
  ],
  "wide": "kofejto",
  "hu": {
   "name": "Suba-lyuk",
   "title": "70 ezer év kilátás, reklám nélkül",
   "story": [
    "1932-ben egy barlangban a Hór-völgy oldalában egy fiatal nő és egy hároméves forma gyerek maradványait találták meg. Neandervölgyiek voltak, és nagyjából 70 ezer éve éltek itt. Az út mentén egy dombormű mutatja a családot. Az apa virágot visz az anyának. Úgy látszik, a hazaérkezés szabályai azóta sem változtak.",
    "A barlangon túl van egy félbehagyott kőfejtő. Néha ide járok ki csillagokat fotózni. A Bükki Nemzeti Park 2017 óta nemzetközi csillagoségbolt-park, és itt meg is értitek, miért: leül az ember egy kőre, felnéz, és egy ideig nem mond semmit.",
    "*A neandervölgyieknek reklámmentes kilátásuk volt. Azóta sem változott semmi.*"
   ],
   "more": [
    "1932 telén Dancza János munkanélküli lakatossegéd volt Egerben. Szükségmunkára jelentkezett, és öt társával ásni kezdett ebben a barlangban. Április 27-én előkerült az első magyarországi neandervölgyi. *A munkaügyi hivatal azóta sem közvetített ki senkit ilyen messzire.*",
    "Aztán évekig vitatkoztak, kié a felfedezés: azé, aki megtalálta, vagy azé a tudósé, aki feldolgozta. A barlangot közben átnevezték Mussolini-barlangnak. Ez a név 1945-ig tartott. A Suba-lyuk maradt."
   ],
   "why": "Mert ezt az eget városból nem lehet látni.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Suba-lyuk parkoló: 47.955300, 20.530650",
    "🥾 A kőfejtő kb. 1 km a parkolótól: 47.962917, 20.530533",
    "🍖 A Suba-lyuknál van a [Hórvölgyi Remete étterem](https://hoorvolgyi-remete.hu/). Én remete csülköt ettem burgonyapürével, *csak így szerényen.* A gyerek csirkemellmániás, ő csirkés tortillatekercset kért sajtmártással, kapros öntettel és sült burgonyával. A nyitvatartást indulás előtt nézzétek meg. *A neandervölgyinek a vacsoráért még futnia kellett.*",
    "⚠️ A barlang 45 méterrel a völgy fölött nyílik. A feljáró meredek, omlás- és csúszásveszély van, csak saját felelősségre látogatható. Babakocsival nem járható.",
    "🦇 Denevérek élnek benne: ne zavarjátok őket, és ne gyújtsatok tüzet.",
    "🔦 Éjszakára vigyetek fejlámpát és meleg ruhát, és maradjatok távol a sziklafaltól.",
    "ℹ️ Éjszakai csillagnézés előtt kérdezzétek meg a [nemzeti parkot](https://www.bnpi.hu/), hol szabad."
   ]
  },
  "pl": {
   "name": "Suba-lyuk",
   "title": "70 tysięcy lat widoku bez reklam",
   "story": [
    "W 1932 roku w jaskini na zboczu doliny Hór znaleziono szczątki młodej kobiety i mniej więcej trzyletniego dziecka. Byli neandertalczykami i żyli tu około 70 tysięcy lat temu. Przy drodze ich rodzinę pokazuje płaskorzeźba. Ojciec niesie matce kwiat. Widocznie zasady powrotu do domu nie zmieniły się do dziś.",
    "Za jaskinią jest porzucony kamieniołom. Czasem przyjeżdżam tu fotografować gwiazdy. Bukowy Park Narodowy jest od 2017 roku międzynarodowym parkiem ciemnego nieba i tutaj zrozumiecie dlaczego: człowiek siada na kamieniu, patrzy w górę i przez jakiś czas nic nie mówi.",
    "*Neandertalczycy mieli tu widok bez reklam. Do dziś nic się nie zmieniło.*"
   ],
   "more": [
    "Zimą 1932 roku János Dancza był w Egerze bezrobotnym czeladnikiem ślusarskim. Zgłosił się do robót interwencyjnych i z pięcioma towarzyszami zaczął kopać w tej jaskini. 27 kwietnia znaleźli pierwszego neandertalczyka na Węgrzech. *Żaden urząd pracy nie wysłał już nikogo tak daleko.*",
    "Potem latami spierano się, czyje to odkrycie: tego, kto znalazł, czy uczonego, który znalezisko opracował. Jaskinię w międzyczasie przemianowano na jaskinię Mussoliniego. Ta nazwa przetrwała do 1945 roku. Suba-lyuk została."
   ],
   "why": "Bo takiego nieba z miasta nie zobaczycie.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Parking Suba-lyuk: 47.955300, 20.530650",
    "🥾 Kamieniołom leży ok. 1 km od parkingu: 47.962917, 20.530533",
    "🍖 Przy Suba-lyuk jest restauracja [Hórvölgyi Remete](https://hoorvolgyi-remete.hu/), czyli „Pustelnik z doliny Hór”. Ja zjadłem golonkę pustelnika z purée ziemniaczanym, *ot tak, skromnie.* Dziecko ma bzika na punkcie piersi z kurczaka, więc wzięło tortillę z kurczakiem, sosem serowym, sosem koperkowym i smażonymi ziemniakami. Przed wyjazdem sprawdźcie godziny otwarcia. *Neandertalczyk musiał za swoją kolacją jeszcze pobiegać.*",
    "⚠️ Wejście do jaskini jest 45 metrów nad dnem doliny. Podejście jest strome, grożą osuwające się kamienie i poślizgnięcie, zwiedzanie tylko na własną odpowiedzialność. Nie dla wózków.",
    "🦇 Mieszkają tu nietoperze: nie przeszkadzajcie im i nie rozpalajcie ognia.",
    "🔦 Na noc weźcie czołówkę i ciepłe ubranie i trzymajcie się z dala od skalnej ściany.",
    "ℹ️ Przed nocnym oglądaniem gwiazd zapytajcie [park narodowy](https://www.bnpi.hu/), gdzie wolno."
   ]
  },
  "en": {
   "name": "Suba-lyuk",
   "title": "70,000 years of views without adverts",
   "story": [
    "In 1932 the remains of a young woman and a child of about three were found in a cave on the side of the Hór valley. They were Neanderthals, and they lived here around 70,000 years ago. A relief by the road shows the family. The father is bringing the mother a flower. Apparently the rules for coming home haven't changed since.",
    "Beyond the cave there is an abandoned quarry. I sometimes come out here to photograph the stars. Bükk National Park has been an international dark-sky park since 2017, and here you will understand why: you sit down on a stone, look up, and say nothing for a while.",
    "*The Neanderthals had a view without adverts. Nothing has changed since.*"
   ],
   "more": [
    "In the winter of 1932 János Dancza was an unemployed locksmith’s assistant in Eger. He signed up for relief work and started digging in this cave with five companions. On 27 April they found the first Neanderthal in Hungary. *No job centre has sent anyone that far since.*",
    "Then came years of arguing over whose discovery it was: the man who found it, or the scholar who studied it. Meanwhile the cave was renamed Mussolini Cave. That name lasted until 1945. Suba-lyuk stayed."
   ],
   "why": "Because you can't see a sky like this from the city.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Suba-lyuk car park: 47.955300, 20.530650",
    "🥾 The quarry is about 1 km from the car park: 47.962917, 20.530533",
    "🍖 By Suba-lyuk there’s the [Hórvölgyi Remete](https://hoorvolgyi-remete.hu/) restaurant, the “Hermit of the Hór Valley”. I had the hermit’s pork knuckle with mashed potatoes, *just something modest.* The kid is mad about chicken breast and had a chicken tortilla wrap with cheese sauce, dill dressing and fried potatoes. Check the opening hours before you go. *The Neanderthals still had to run for their dinner.*",
    "⚠️ The cave opens 45 metres above the valley floor. The path up is steep, with a danger of falling rocks and slipping, and you visit at your own risk. Not suitable for pushchairs.",
    "🦇 Bats live here: don't disturb them and don't light a fire.",
    "🔦 For the night, bring a head torch and warm clothes, and keep away from the rock face.",
    "ℹ️ Before stargazing at night, ask the [national park](https://www.bnpi.hu/) where it is allowed."
   ]
  }
 },
 {
  "id": "tibolddaroc",
  "region": "bukkalja",
  "day": 2,
  "go": "47.922478,20.624631",
  "photos": [
   "donat",
   "daroc-barlangok",
   "daroc-kilato",
   "daroc-belso",
   "daroc-tuzhely",
   "daroc-panorama"
  ],
  "wide": "daroc-falu",
  "hu": {
   "name": "Tibolddaróc",
   "title": "Hétemeletes domb",
   "story": [
    "Ide a pizzáért szoktunk járni, a **Royal Büfé & Bárba**. Az egyik legjobb a környéken, és ezt nem csak mi mondjuk. A falu végén viszont van egy domb, és pizza után két választás van: lefekszel, vagy felmész a kilátóba. *Mi az utóbbit szoktuk ajánlani.*",
    "A falu szélén leteszitek a kocsit, és 600 métert sétáltok a szőlők között. *Ennyi már majdnem sport, szóval utána jár még egy szelet.*",
    "A dombtetőn fából épült kilátó áll. Az egyik irányban az Alföld, a másikban a Bükk, alattatok a falu a templommal. Naplementére menjetek. Szent Donát, a szőlősgazdák védőszentje is ott áll, és minden este ugyanazt nézi. *Még nem unta meg.*",
    "A domb oldala pedig lyukas. Barlanglakások vannak benne, egykor hét szinten, egymás fölött: ajtó, ablak, konyha, kőbe vájt tűzhely. *Hétemeletes ház, lift nélkül.*"
   ],
   "more": [
    "1930-ban Tibolddarócnak 2439 lakosa volt, és közülük 1459 barlangban élt. Tízből hat ember! A domboldalon nem volt kút, a vizet vödörben hordták fel. A fűtés viszont olcsó volt, mert a kő tartotta a meleget. Évente többször meszeltek, és volt, ahol még mintát is hengereltek a falra.",
    "1936-ban nagy sajtófelhajtással átadták Mikszáthfalvát: húsz új házat negyven családnak. A régi bútort nem lehetett bevinni, újat kellett csináltatni. Az adó és a fűtés is többe került, mint a barlangban. Hogy senki ne költözzön vissza, az elhagyott barlangokat a hatóság felrobbantotta.",
    "1965-ben újabb 51 ház épült a barlanglakóknak. Akkoriban a falu tanácsának több tagja is barlangban lakott. *Ők legalább tudták, miről szavaznak.*"
   ],
   "why": "Mert a panoráma ingyen van, és pizza is jár mellé.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Kiépített parkoló a faluban nincs. Ott álltok meg, ahol hely van, és nem zavar el a tulaj.",
    "🚗 Mi a falu szélén szoktunk megállni: 47.922478, 20.624631. Onnan 600 méter séta a kilátó, szőlők között.",
    "⛪ A másik lehetőség a templomnál a füves rész: 47.923933, 20.631711.",
    "🛝 A kilátónál pad, fedett asztal és játszótér is van.",
    "⚠️ A barlanglakások régiek, több részben beomlott. Inkább kívülről nézzétek őket.",
    "🍕 [Royal Büfé & Bár](https://maps.app.goo.gl/PQSEezxP2athMBjt6), Ábrányi út 2. A nyitvatartást indulás előtt nézzétek meg."
   ]
  },
  "pl": {
   "name": "Tibolddaróc",
   "title": "Siedmiopiętrowe wzgórze",
   "story": [
    "Przyjeżdżamy tu na pizzę, do **Royal Büfé & Bár**. To jedna z najlepszych w okolicy i nie tylko my tak mówimy. Na końcu wsi jest jednak wzgórze, a po pizzy są dwie możliwości: położyć się albo wejść na wieżę widokową. *My zwykle polecamy to drugie.*",
    "Zostawiacie auto na skraju wsi i idziecie 600 metrów między winnicami. *To już prawie sport, więc potem należy się jeszcze jeden kawałek.*",
    "Na szczycie stoi drewniana wieża widokowa. Z jednej strony Wielka Nizina, z drugiej Góry Bukowe, pod wami wieś z kościołem. Przyjdźcie na zachód słońca. Stoi tam też święty Donat, patron winiarzy, i co wieczór patrzy na to samo. *Jeszcze mu się nie znudziło.*",
    "A zbocze wzgórza jest dziurawe. Są w nim domy wykute w skale, dawniej na siedmiu poziomach, jeden nad drugim: drzwi, okna, kuchnia, palenisko w kamieniu. *Siedmiopiętrowy blok bez windy.*"
   ],
   "more": [
    "W 1930 roku Tibolddaróc miał 2439 mieszkańców, z czego 1459 mieszkało w skale. Sześć osób na dziesięć! Na zboczu nie było studni, wodę noszono pod górę w wiadrach. Za to ogrzewanie było tanie, bo kamień trzymał ciepło. Ściany bielono kilka razy w roku, a gdzieniegdzie nanoszono na nie wałkiem nawet wzory.",
    "W 1936 roku, z wielkim szumem w prasie, otwarto Mikszáthfalvę: dwadzieścia nowych domów dla czterdziestu rodzin. Starych mebli nie wolno było wnieść, trzeba było zamówić nowe. Podatek i ogrzewanie też kosztowały więcej niż w skale. Żeby nikt nie wrócił, władze wysadziły opuszczone jaskinie w powietrze.",
    "W 1965 roku dla mieszkańców jaskiń zbudowano kolejnych 51 domów. W tamtym czasie w jaskiniach mieszkało też kilku członków rady wsi. *Oni przynajmniej wiedzieli, nad czym głosują.*"
   ],
   "why": "Bo panorama jest za darmo, a do tego jest pizza.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ We wsi nie ma urządzonego parkingu. Stajecie tam, gdzie jest miejsce i gdzie nie przegoni was właściciel.",
    "🚗 My zatrzymujemy się na skraju wsi: 47.922478, 20.624631. Stamtąd do wieży jest 600 metrów spaceru między winnicami.",
    "⛪ Druga możliwość to trawnik przy kościele: 47.923933, 20.631711.",
    "🛝 Przy wieży są ławki, zadaszone stoły i plac zabaw.",
    "⚠️ Domy w skale są stare, część się zawaliła. Lepiej oglądajcie je z zewnątrz.",
    "🍕 [Royal Büfé & Bár](https://maps.app.goo.gl/PQSEezxP2athMBjt6), Ábrányi út 2. Przed wyjazdem sprawdźcie godziny otwarcia."
   ]
  },
  "en": {
   "name": "Tibolddaróc",
   "title": "A seven-storey hill",
   "story": [
    "We come here for the pizza, at **Royal Büfé & Bár**. It is one of the best around, and we are not the only ones who say so. But there is a hill at the end of the village, and after pizza you have two options: lie down, or climb the lookout tower. *We usually recommend the second one.*",
    "Leave the car at the edge of the village and walk 600 metres between the vineyards. *That is almost sport, so you have earned another slice.*",
    "A wooden lookout tower stands on the hilltop. The Great Plain is on one side, the Bükk hills on the other, and the village with its church is below you. Go at sunset. Saint Donatus, patron saint of winegrowers, stands there too and looks at the same view every evening. *He is not bored yet.*",
    "And the hillside is full of holes. They are cave homes, once on seven levels, one above the other: doors, windows, kitchens, hearths carved into the rock. *A seven-storey block with no lift.*"
   ],
   "more": [
    "In 1930 Tibolddaróc had 2,439 residents, and 1,459 of them lived in caves. Six out of ten! There was no well on the hillside, so water was carried up in buckets. Heating was cheap, though, because the rock held the warmth. They whitewashed several times a year, and some even rolled patterns onto the walls.",
    "In 1936 Mikszáthfalva was opened with a great press fuss: twenty new houses for forty families. They were not allowed to bring their old furniture and had to have new pieces made. Tax and heating also cost more than in the caves. To stop anyone moving back, the authorities blew up the abandoned caves.",
    "In 1965 another 51 houses were built for the cave dwellers. At the time, several members of the village council lived in caves themselves. *At least they knew what they were voting on.*"
   ],
   "why": "Because the view is free, and there is pizza to go with it.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ There is no proper car park in the village. You stop where there is room and the owner doesn’t chase you off.",
    "🚗 We stop at the edge of the village: 47.922478, 20.624631. From there it is a 600-metre walk to the tower, between vineyards.",
    "⛪ The other option is the grass by the church: 47.923933, 20.631711.",
    "🛝 There are benches, covered tables and a playground by the tower.",
    "⚠️ The cave homes are old and some have partly collapsed. Better to look at them from outside.",
    "🍕 [Royal Büfé & Bár](https://maps.app.goo.gl/PQSEezxP2athMBjt6), Ábrányi út 2. Check the opening hours before you set off."
   ]
  }
 },
 {
  "id": "onod",
  "region": "bukkalja",
  "day": 3,
  "go": "%C3%93nodi%20v%C3%A1r%2C%20%C3%93nod",
  "photos": [
   "onod",
   "onod-udvar",
   "onod-tabla",
   "onod-lepcso",
   "onod-teto",
   "onod-falak",
   "onod-goldyka"
  ],
  "hu": {
   "name": "Ónod",
   "title": "„Eb ura fakó!”",
   "story": [
    "A vár a Sajó partján áll. A török kétszer ostromolta, 1639-ben fel is gyújtotta, később Thököly is, végül a krími tatárok. Ami maradt, abból kastély és templom épült a faluban. *Nálunk már akkor is volt újrahasznosítás.*",
    "Mára egyetlen bástya maradt meg a Sajó partján, de abba be is lehet menni. *Goldyka a hűvös téglapadlót értékelte a legtöbbre.*",
    "1707-ben Rákóczi ide hívta össze az országgyűlést. Az árvíz miatt a túlparton tartották, és nem volt unalmas: a vitában egy követet lekaszaboltak, társát pár nap múlva kivégezték. Aztán „Eb ura fakó, József császár nem királyunk!” kiáltással letették a Habsburgokat. *Szabadon fordítva: kutyának parancsolj, ne nekünk!*",
    "Ugyanebben az évben Rákóczi neve lengyel királyjelöltként is szóba került. *Majdnem közös főnökünk lett.*"
   ],
   "more": [
    "A várat a Czudar család kezdte építeni 1350 körül, a falu templomát vették körül kőfallal. A király engedélyét Czudar Péter nem kérte meg, azt már csak a fiai szerezték be. *A fennmaradási engedély tehát nem mai találmány.*",
    "A bástyákat egy olasz hadmérnök, Alessandro Vedani tervezte. Eger eleste után, 1596-tól Ónod lett az első vonal: később négyszáz gyalogos és ötszáz lovas is elfért itt. A török után a falusiak bontották tovább, és a Sajó két nagy árvize is besegített.",
    "Az 1707-es vita a rézpénzről szólt, amely napról napra kevesebbet ért. Turóc vármegye követei a háború végét sürgették. Rakovszky Menyhért a helyszínen meghalt, Okolicsányi Kristófot kivégezték, Turóc zászlaját és pecsétjét pedig eltörölték. Ez június 6-án kezdődött. A bástyában készült képeim is június 6-iak, csak 311 évvel későbbről. *Mi békésen tárgyaltunk, a mopsz is velünk szavazott.*"
   ],
   "why": "Mert itt egy egész dinasztiának mondtak fel.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ A vár mellett meg lehet állni.",
    "🏰 A bástyába be lehet menni.",
    "🛒 Minden hónap első csütörtökén nagy vásár van a faluban, délelőtt érdemes jönni.",
    "🥪 A harmadik napra pakoljatok szendvicset! Jó étkezdét egyik helyen sem tudunk ajánlani."
   ]
  },
  "pl": {
   "name": "Ónod",
   "title": "„Eb ura fakó!”",
   "story": [
    "Zamek stoi nad rzeką Sajó. Turcy oblegali go dwa razy, a w 1639 roku podpalili. Później podpalił go też Thököly, a na końcu Tatarzy krymscy. Z tego, co zostało, zbudowano we wsi pałac i kościół. *Recykling mieliśmy już wtedy.*",
    "Do dziś nad Sajó przetrwała tylko jedna baszta, ale można wejść do środka. *Goldyka najbardziej doceniła chłodną ceglaną podłogę.*",
    "W 1707 roku Rakoczy zwołał tu sejm. Z powodu powodzi obradowano na drugim brzegu i nie było nudno: w czasie kłótni jednego posła zarąbano szablami, a drugiego kilka dni później stracono. Potem z okrzykiem „Eb ura fakó, cesarz Józef nie jest naszym królem!” zdetronizowano Habsburgów. *W wolnym tłumaczeniu: rozkazuj psu, a nie nam!*",
    "W tym samym roku Rakoczego wymieniano też jako kandydata na króla Polski. *Mało brakowało, a mielibyśmy wspólnego szefa.*"
   ],
   "more": [
    "Budowę zamku zaczęła około 1350 roku rodzina Czudar: otoczyła murem wiejski kościół. Péter Czudar nie zapytał króla o zgodę, pozwolenie załatwili dopiero jego synowie. *Legalizacja samowoli budowlanej to więc nie jest nowy wynalazek.*",
    "Bastiony zaprojektował włoski inżynier Alessandro Vedani. Po upadku Egeru w 1596 roku Ónod znalazł się na pierwszej linii: później mieściło się tu czterystu piechurów i pięciuset jeźdźców. Po Turkach zamek rozbierali dalej mieszkańcy, a pomogły im dwie wielkie powodzie na Sajó.",
    "Kłótnia z 1707 roku dotyczyła miedzianych pieniędzy, które z dnia na dzień traciły wartość. Posłowie komitatu Turóc domagali się końca wojny. Menyhért Rakovszky zginął na miejscu, Kristófa Okolicsányiego stracono, a chorągiew i pieczęć komitatu zniesiono. Zaczęło się to 6 czerwca. Moje zdjęcia z wnętrza baszty też są z 6 czerwca, tylko 311 lat późniejsze. *My obradowaliśmy spokojnie, mops głosował razem z nami.*"
   ],
   "why": "Bo tutaj wręczono wypowiedzenie całej dynastii.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Można stanąć obok zamku.",
    "🏰 Do baszty można wejść.",
    "🛒 W pierwszy czwartek każdego miesiąca we wsi jest duży targ, najlepiej przyjechać przed południem.",
    "🥪 Na trzeci dzień spakujcie kanapki! W żadnym z tych miejsc nie umiemy polecić dobrej restauracji."
   ]
  },
  "en": {
   "name": "Ónod",
   "title": "“Eb ura fakó!”",
   "story": [
    "The castle stands on the bank of the Sajó river. The Ottomans besieged it twice and set it on fire in 1639. Later Thököly burned it too, and finally the Crimean Tatars. What was left became a mansion and a church in the village. *We were already recycling back then.*",
    "Only one bastion is left by the Sajó today, but you can go inside. *What Goldyka appreciated most was the cool brick floor.*",
    "In 1707 Rákóczi called the diet here. Because of a flood it was held on the far bank, and it was not dull: during the debate one delegate was cut down with sabres, and his companion was executed a few days later. Then, shouting “Eb ura fakó, Emperor Joseph is not our king!”, they dethroned the Habsburgs. *Loosely translated: give orders to your dog, not to us!*",
    "In the same year Rákóczi’s name also came up as a candidate for King of Poland. *We nearly shared a boss.*"
   ],
   "more": [
    "The Czudar family began the castle around 1350 by putting a stone wall around the village church. Péter Czudar did not ask the king for permission, and it was his sons who finally got it. *So retrospective planning permission is nothing new.*",
    "The bastions were designed by an Italian engineer, Alessandro Vedani. After Eger fell in 1596, Ónod became the front line: later it could hold four hundred foot soldiers and five hundred horsemen. After the Ottomans, the locals went on dismantling it, with some help from two great floods of the Sajó.",
    "The quarrel of 1707 was about copper money that was losing value by the day. The delegates of Turóc county were pressing for an end to the war. Menyhért Rakovszky died on the spot, Kristóf Okolicsányi was executed, and the county’s flag and seal were abolished. It began on 6 June. My photos inside the bastion were also taken on 6 June, just 311 years later. *Our debate was peaceful, and the pug voted with us.*"
   ],
   "why": "Because this is where an entire dynasty was given notice.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ You can park next to the castle.",
    "🏰 You can go inside the bastion.",
    "🛒 There is a big market in the village on the first Thursday of every month; come in the morning.",
    "🥪 Pack sandwiches for day three! We don’t know a good place to eat at any of these stops."
   ]
  }
 },
 {
  "id": "muhi",
  "region": "bukkalja",
  "day": 3,
  "go": "47.977990,20.912106",
  "photos": [
   "muhi",
   "muhi-domb",
   "muhi-mely",
   "muhi-kereszt",
   "muhi-kopjafa",
   "muhi-kalman",
   "muhi-goldyka",
   "muhi-tetejen",
   "muhi-rozsa"
  ],
  "hu": {
   "name": "Muhi",
   "title": "Két nap, két vereség",
   "story": [
    "1241. április 9-én a lengyelek Legnicánál vesztettek csatát a tatárok ellen. Két nappal később mi következtünk, itt. A dombon hetven körüli fakereszt áll, összevissza dőlve, mint egy szétvert sereg. *Itt mi sem viccelünk.*",
    "A magyar tábort összeláncolt szekerekkel vették körül, a sátrak kötelei közt mozdulni sem lehetett. Ami védelemnek készült, csapda lett.",
    "Keressétek meg Kálmán herceg tábláját! A király öccse volt, és az itt kapott sebeibe halt bele. A felesége Boldog Salomea volt, a krakkói herceg lánya."
   ],
   "more": [
    "Salomea apja Fehér Leszek volt, az öccse pedig Szemérmes Boleszláv, aki később IV. Béla lányát, Szent Kingát vette feleségül. A két család tehát kétszer is összeházasodott. Salomea özvegyen hazament, klarissza apáca lett, és 1673-ban boldoggá avatták.",
    "A krónikás így írta le a tábort: mindenki mintha hálóba lett volna szorítva. A magyarok azt hitték, ez az erősségük, „pedig ez vált legnagyobb veszedelmükre”. Elesett a kalocsai és az esztergomi érsek is. A királyt viszont nem sikerült elfogni. Merre ment? *A következő megállónál kiderül.*",
    "A csata pontos helyét ma is kutatják. A Sajó azóta odébb kanyarodott, és a híd, amelyért a harc folyt, a legújabb kutatások szerint valahol Ónod, Tiszalúc és Muhi között állhatott. Az emlékhely 1991-ben épült, mesterséges dombra."
   ],
   "why": "Mert ez a vereség közös.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Ingyenes parkoló az emlékhely mellett: 47.977990, 20.912106.",
    "🎟️ Egész évben látogatható, belépő nincs.",
    "🚻 Mosdó van.",
    "🐶 Goldyka pórázon járta végig. Félúton lefeküdt, őt is megviselte a történelem."
   ]
  },
  "pl": {
   "name": "Muhi",
   "title": "Dwa dni, dwie klęski",
   "story": [
    "9 kwietnia 1241 roku Polacy przegrali z Tatarami pod Legnicą. Dwa dni później przyszła kolej na nas, właśnie tutaj. Na kopcu stoi około siedemdziesięciu drewnianych krzyży, pochylonych na wszystkie strony jak rozbite wojsko. *Tutaj nawet my nie żartujemy.*",
    "Węgierski obóz otoczono wozami spiętymi łańcuchem, a między linami namiotów nie dało się ruszyć. To, co miało chronić, stało się pułapką.",
    "Odszukajcie tablicę księcia Kolomana! Był młodszym bratem króla i zmarł od ran, które tu odniósł. Jego żoną była błogosławiona Salomea, córka księcia krakowskiego."
   ],
   "more": [
    "Ojcem Salomei był Leszek Biały, a jej młodszym bratem Bolesław Wstydliwy, który później ożenił się ze świętą Kingą, córką Beli IV. Te dwie rodziny połączyły się więc małżeństwem dwa razy. Owdowiała Salomea wróciła do domu, została klaryską, a w 1673 roku ogłoszono ją błogosławioną.",
    "Kronikarz opisał obóz tak: wszyscy byli jakby złapani w sieć. Węgrzy myśleli, że to ich siła, a stało się to ich największą zgubą. Zginęli też arcybiskupi Kalocsy i Ostrzyhomia. Króla jednak nie udało się schwytać. Dokąd uciekł? *Okaże się na następnym przystanku.*",
    "Dokładnego miejsca bitwy szuka się do dziś. Sajó płynie już innym korytem, a most, o który walczono, według najnowszych badań stał gdzieś między Ónodem, Tiszalúc i Muhi. Miejsce pamięci powstało w 1991 roku na sztucznym kopcu."
   ],
   "why": "Bo ta klęska jest wspólna.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Bezpłatny parking obok miejsca pamięci: 47.977990, 20.912106.",
    "🎟️ Otwarte przez cały rok, wstęp wolny.",
    "🚻 Jest toaleta.",
    "🐶 Goldyka przeszła całość na smyczy. W połowie drogi się położyła, historia zmęczyła i ją."
   ]
  },
  "en": {
   "name": "Muhi",
   "title": "Two days, two defeats",
   "story": [
    "On 9 April 1241 the Poles lost to the Mongols at Legnica. Two days later it was our turn, right here. Around seventy wooden crosses stand on the mound, leaning in every direction like a scattered army. *Even we don’t joke here.*",
    "The Hungarian camp was ringed with wagons chained together, and between the tent ropes nobody could move. What was meant as protection became a trap.",
    "Look for Prince Coloman’s plaque! He was the king’s younger brother, and he died of the wounds he received here. His wife was Blessed Salomea, daughter of the Duke of Kraków."
   ],
   "more": [
    "Salomea’s father was Leszek the White, and her younger brother was Bolesław the Chaste, who later married Saint Kinga, the daughter of Béla IV. So the two families were joined by marriage twice. As a widow Salomea went home and became a Poor Clare, and she was beatified in 1673.",
    "The chronicler described the camp like this: everyone was caught as if in a net. The Hungarians thought it was their strength, but it became their greatest danger. The archbishops of Kalocsa and Esztergom also fell. The king, however, got away. Where did he go? *You’ll find out at the next stop.*",
    "The exact site of the battle is still being researched. The Sajó has shifted its bends since then, and according to the latest research the bridge they fought over stood somewhere between Ónod, Tiszalúc and Muhi. The memorial was built in 1991 on an artificial mound."
   ],
   "why": "Because this defeat is one we share.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Free car park next to the memorial: 47.977990, 20.912106.",
    "🎟️ Open all year, no entrance fee.",
    "🚻 There is a toilet.",
    "🐶 Goldyka did the whole walk on a lead. Halfway round she lay down; history wore her out too."
   ]
  }
 },
 {
  "id": "kisgyor",
  "region": "bukkalja",
  "day": 3,
  "go": "48.013046,20.675787",
  "photos": [
   "kisgyor",
   "kisgyor-betlehem",
   "kisgyor-kiralyok",
   "kisgyor-istvan",
   "kisgyor-andras",
   "kisgyor-lepcso",
   "kisgyor-56",
   "kisgyor-harang",
   "kisgyor-oszlop"
  ],
  "wide": "kisgyor-panorama",
  "hu": {
   "name": "Kisgyőr",
   "title": "Ahol a király leült",
   "story": [
    "A legenda szerint IV. Béla Muhitól menekülve itt pihent meg, és ide tetette a székét. A dűlő neve ma is Király széke.",
    "A falu tele van faszobrokkal. A kilátóhoz vezető úton királyok állnak: a tekercses II. András, Béla apja, Szent Kinga nagyapja. *Béla is itt van valahol, de nekem nem sikerült lefotóznom. Aki megtalálja, szóljon!*",
    "A központban augusztusban is áll a betlehem. A három király mögött bicikli. *Régen tevével jöttek.*",
    "A Szent Korona-kilátó 16 méter magas, ingyenes, és közvetlenül alatta lehet parkolni."
   ],
   "more": [
    "A faluban több mint száz faszobor áll, a legtöbbet Kékedi László faragta, aki 2010 óta a polgármester is. *Nálunk a legtöbb polgármester csak az ígéreteket faragja.*",
    "A kilátót 2021. augusztus 28-án avatták fel. A nálam lévő videó 2022. augusztus 28-án készült, vagyis véletlenül pont az első születésnapjára értünk oda. *Tortát nem vittünk.*",
    "II. András kezében az Aranybulla van, amelyet 1222-ben adott ki, és a nemesek jogait foglalta írásba. A falu neve a környék gyűrű alakú földváraiból jön, a „kis” pedig valószínűleg azért került elé, hogy ne keverjék össze Diósgyőrrel. Az 1956-os emlékhelynél is álljatok meg egy percre. *Azt a lengyeleknek nem kell magyarázni.*"
   ],
   "why": "Mert egy menekülő király is megállt itt.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Parkoló közvetlenül a kilátó alatt: 48.013046, 20.675787.",
    "👑 A kilátó ingyenes.",
    "🚲 Biciklivel is fel lehet jutni.",
    "🎄 A betlehem lent, a falu közepén van, nyáron is."
   ]
  },
  "pl": {
   "name": "Kisgyőr",
   "title": "Gdzie usiadł król",
   "story": [
    "Według legendy Bela IV, uciekając spod Muhi, odpoczął właśnie tutaj i kazał postawić sobie krzesło. To miejsce do dziś nazywa się Király széke, czyli Krzesło Króla.",
    "Wieś jest pełna drewnianych rzeźb. Przy drodze do wieży stoją królowie: ten ze zwojem to Andrzej II, ojciec Beli i dziadek świętej Kingi. *Bela też gdzieś tu jest, ale nie udało mi się go sfotografować. Kto go znajdzie, niech da znać!*",
    "W centrum szopka stoi nawet w sierpniu. Za trzema królami rower. *Dawniej przyjeżdżali na wielbłądach.*",
    "Wieża Świętej Korony ma 16 metrów, wstęp jest bezpłatny, a zaparkować można tuż pod nią."
   ],
   "more": [
    "We wsi stoi ponad sto drewnianych rzeźb. Większość wyrzeźbił László Kékedi, który od 2010 roku jest też wójtem. *U nas większość wójtów umie tylko strugać obietnice.*",
    "Wieżę otwarto 28 sierpnia 2021 roku. Moje nagranie jest z 28 sierpnia 2022, czyli przypadkiem trafiliśmy dokładnie na jej pierwsze urodziny. *Tortu nie przywieźliśmy.*",
    "Andrzej II trzyma Złotą Bullę, którą wydał w 1222 roku i w której spisał prawa szlachty. Nazwa wsi pochodzi od okolicznych grodzisk w kształcie pierścienia, a „kis”, czyli „mały”, dodano prawdopodobnie po to, żeby nie mylić jej z Diósgyőrem. Zatrzymajcie się też na chwilę w miejscu pamięci 1956 roku. *Polakom nie trzeba tego tłumaczyć.*"
   ],
   "why": "Bo zatrzymał się tu nawet uciekający król.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Parking tuż pod wieżą: 48.013046, 20.675787.",
    "👑 Wstęp na wieżę jest bezpłatny.",
    "🚲 Można tu też dojechać rowerem.",
    "🎄 Szopka stoi na dole, w środku wsi, także latem."
   ]
  },
  "en": {
   "name": "Kisgyőr",
   "title": "Where the king sat down",
   "story": [
    "Legend says that Béla IV, fleeing from Muhi, stopped to rest here and had his chair set down. The place is still called Király széke, the King’s Chair.",
    "The village is full of wooden statues. Kings line the road to the tower: the one with the scroll is Andrew II, Béla’s father and Saint Kinga’s grandfather. *Béla is here somewhere too, but I never managed to photograph him. If you find him, let me know!*",
    "In the centre, the nativity scene stands even in August. Behind the Three Kings: a bicycle. *They used to come by camel.*",
    "The Holy Crown lookout tower is 16 metres tall and free, and you can park right below it."
   ],
   "more": [
    "There are more than a hundred wooden sculptures in the village, most of them carved by László Kékedi, who has also been the mayor since 2010. *Most of our mayors only carve out promises.*",
    "The tower was opened on 28 August 2021. My video is dated 28 August 2022, so by pure chance we arrived exactly on its first birthday. *We didn’t bring a cake.*",
    "Andrew II is holding the Golden Bull, which he issued in 1222 to set down the rights of the nobles. The village takes its name from the ring-shaped earthworks nearby, and “kis”, meaning “little”, was probably added so nobody would mix it up with Diósgyőr. Stop for a minute at the 1956 memorial too. *Poles won’t need it explained.*"
   ],
   "why": "Because even a king on the run stopped here.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Car park right below the tower: 48.013046, 20.675787.",
    "👑 The tower is free.",
    "🚲 You can get up there by bike too.",
    "🎄 The nativity scene is down in the middle of the village, in summer too."
   ]
  }
 },
 {
  "id": "ujmassa",
  "region": "bukk",
  "day": 1,
  "go": "%C5%90skoh%C3%B3,+%C3%9Ajmassa,+Miskolc",
  "photos": [
   "ujmassa-koho",
   "ujmassa-vizikerek",
   "ujmassa-muhely",
   "ujmassa-szarvasbogar",
   "ujmassa-modell"
  ],
  "hu": {
   "name": "Újmassa",
   "title": "A vas, ami tönkretett egy családfőt",
   "story": [
    "Fazola Henrik Egerben gyönyörű kovácsoltvas kapukat készített. Megállhatott volna itt. Ehelyett vasgyárat alapított a Bükkben, és szegényen halt meg. A fia, Frigyes nem ijedt meg: ő építette ezt a kohót az erdő közepén.",
    "A múzeumban van egy szarvasbogár, amit itt öntöttek. Csizmát húztak le vele. *A 19. század legszebb papucsos megoldása.*",
    "A műhelyben három kovács dolgozik mozdulatlanul. Mögöttük egy fűnyíró. *Valakinek a gyepet is rendben kell tartania.*"
   ],
   "why": "Mert ritka az olyan gyár, ahonnan madárcsicsergés hallatszik.",
   "knowTitle": "Jó tudni",
   "know": [
    "🏛️ A kohót kívülről nézhetitek meg, a gépek és a makettek mellette, a múzeumban vannak. Indulás előtt nézzétek meg, nyitva van-e.",
    "🪲 A szarvasbogarat könnyű elnézni. A csizmahúzót keressétek!"
   ]
  },
  "pl": {
   "name": "Újmassa",
   "title": "Żelazo, które zrujnowało ojca rodziny",
   "story": [
    "Henrik Fazola robił w Egerze przepiękne kute bramy. Mógł na tym poprzestać. Zamiast tego założył w Górach Bukowych hutę żelaza i umarł w biedzie. Jego syn Frigyes się nie przestraszył: to on zbudował ten piec w środku lasu.",
    "W muzeum jest jelonek rogacz, którego odlano właśnie tutaj. Służył do ściągania butów z cholewami. *Najładniejszy sposób na kapcie w całym XIX wieku.*",
    "W warsztacie trzech kowali pracuje bez ruchu. Za nimi stoi kosiarka. *Ktoś musi też zadbać o trawnik.*"
   ],
   "why": "Bo rzadko trafia się huta, w której słychać śpiew ptaków.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🏛️ Piec obejrzycie z zewnątrz, a maszyny i makiety są obok, w muzeum. Przed wyjazdem sprawdźcie, czy jest otwarte.",
    "🪲 Jelonka łatwo przeoczyć. Szukajcie przyrządu do ściągania butów!"
   ]
  },
  "en": {
   "name": "Újmassa",
   "title": "The iron that ruined a family man",
   "story": [
    "Henrik Fazola made beautiful wrought-iron gates in Eger. He could have left it at that. Instead he founded an ironworks in the Bükk hills and died poor. His son Frigyes was not put off: he built this furnace in the middle of the forest.",
    "The museum has a stag beetle that was cast right here. It was used for pulling off boots. *The prettiest way into your slippers in the whole 19th century.*",
    "Three blacksmiths are hard at work in the workshop, without moving. Behind them stands a lawnmower. *Somebody has to look after the grass, too.*"
   ],
   "why": "Because you don’t often find an ironworks where you can hear the birds.",
   "knowTitle": "Good to know",
   "know": [
    "🏛️ You see the furnace from the outside; the machines and models are next to it, in the museum. Check that it’s open before you set off.",
    "🪲 The stag beetle is easy to miss. Look for the bootjack!"
   ]
  }
 },
 {
  "id": "hamori-to",
  "region": "bukk",
  "day": 1,
  "go": "H%C3%A1mori-t%C3%B3,+Lillaf%C3%BCred",
  "photos": [
   "hamori-csonakok",
   "hamori-tukor",
   "hamori-palota",
   "zsofia-kilato"
  ],
  "hu": {
   "name": "Hámori-tó",
   "title": "A gyár, amiben csónakázni lehet",
   "story": [
    "Úgy néz ki, mintha a hegyek közé született volna. Pedig a vasgyárnak kellett a víz, ezért gátat építettek. A gyár elment, a tó maradt. *Azóta itt csak az evezők dolgoznak.*",
    "A tó szinte a Palotaszálló lábánál kezdődik. Kiléptek a kapun, és már csak azt kell eldönteni, ki evez. *A tapasztalat szerint az, aki nem figyelt.*",
    "Csónakból nézve a part csupa béke. Pedig a hegy itt belül üres. Az 1930-as években nagyjából háromezer ember vájta bele a **Sziklát**, egy óriási óvóhelyet. Az ötvenes években ide költözött az ország légvédelmi központja, szigorúan titkosan. A helyiek csak sugdolóztak róla. *Vagyis mindenki tudta.*",
    "A rendszerváltás után a titkos bunkerből diszkó lett. *Ahol addig azt figyelték, jön-e az ellenség, ott a kilencvenes években azt figyelték, jön-e a Kati.* Aztán azt is bezárták, és a Szikla nagyjából húsz évre elaludt. Most a nemzeti parké, és vezetővel be lehet menni. Én még nem voltam bent, de tervben van."
   ],
   "more": [
    "A legenda szerint titkos alagút köti össze a Sziklát a Palotaszálló pincéjével. Bizonyítékot még senki sem talált rá. *Egy jó titkos alagútnál ez így is van rendjén.*",
    "A tó fölött, a hegytetőn áll a Zsófia-kilátó. 1900-ban már állt itt egy, de az 1950-es években lebontották, mert útban volt a Sziklába költöző légvédelemnek. 2022-ben újra felépítették.",
    "Mi csak lentről néztük meg. Előtte esett az eső, és az ösvény csúszott. *A kilátó hetven évet várt, ránk is várhat még egyet.*",
    "A környéknek van egy másik híres sziklája is, a Molnár-szikla. A monda szerint a molnár lánya a molnárlegényt szerette, az apja viszont egy gazdag földesúrnak szánta. A két fiatal kézen fogva ment fel a szikla tetejére, és onnan már nem jöttek vissza. Azt mesélték, éjjelente sírás hallatszott odafentről: az apa siratta a lányát. A szikla tetején kereszt áll."
   ],
   "why": "Mert ez az egyetlen gyári műszak, amit önként is végigülnétek.",
   "knowTitle": "Jó tudni",
   "know": [
    "🚣 Nyáron csónakot lehet bérelni, a part mellett keressétek a „Csónakázó lejárat” táblát.",
    "⚠️ A Zsófia-kilátóhoz erdei ösvény visz fel, nagyjából 1,3 km. Eső után csúszhat, csak jó cipőben induljatok!",
    "🔦 A Sziklába a Bükki Nemzeti Park [vezetett túráin](https://www.bnpi.hu/hu/program-reszletek/urbex-turak-a-lillafuredi-sziklaban) lehet bejutni, csak 18 év fölött. Kevés a hely, úgyhogy előre nézzétek meg az időpontokat. *Egyedül ne próbálkozzatok, a légvédelem se szerette.*"
   ]
  },
  "pl": {
   "name": "Jezioro Hámori",
   "title": "Fabryka, po której pływa się łódką",
   "story": [
    "Wygląda, jakby urodziło się między górami. A tymczasem huta potrzebowała wody, więc zbudowano tamę. Huta odeszła, jezioro zostało. *Od tamtej pory pracują tu tylko wiosła.*",
    "Jezioro zaczyna się prawie u stóp hotelu Palota. Wychodzicie za bramę i zostaje tylko ustalić, kto wiosłuje. *Z doświadczenia: ten, kto nie uważał.*",
    "Z łódki brzeg wygląda na oazę spokoju. A tymczasem góra jest tu w środku pusta. W latach 30. XX wieku około trzech tysięcy ludzi wykuło w niej **Szikla**, czyli „Skałę”, ogromny schron. W latach 50. wprowadziło się tu, w ścisłej tajemnicy, centrum obrony przeciwlotniczej całego kraju. Miejscowi tylko o nim szeptali. *Czyli wiedzieli wszyscy.*",
    "Po zmianie ustroju z tajnego bunkra zrobiono dyskotekę. *Tam, gdzie dawniej wypatrywano wroga, w latach 90. wypatrywano dziewczyn.* Potem i ją zamknięto, a Szikla zasnęła na jakieś dwadzieścia lat. Dziś należy do parku narodowego i można tam wejść z przewodnikiem. Ja jeszcze nie byłem, ale mam to w planach."
   ],
   "more": [
    "Według legendy tajny tunel łączy bunkier z piwnicą hotelu Palota. Dowodu nikt jeszcze nie znalazł. *Przy porządnym tajnym tunelu tak właśnie powinno być.*",
    "Nad jeziorem, na szczycie góry, stoi wieża widokowa Zsófia. W 1900 roku już tu była, ale w latach 50. ją rozebrano, bo przeszkadzała obronie przeciwlotniczej, która wprowadzała się do bunkra. W 2022 roku zbudowano ją od nowa.",
    "My widzieliśmy ją tylko z dołu. Wcześniej padało i ścieżka była śliska. *Wieża czekała siedemdziesiąt lat, na nas poczeka jeszcze trochę.*",
    "Okolica ma też drugą słynną skałę, Molnár-szikla, czyli Skałę Młynarza. Według legendy córka młynarza kochała młynarczyka, ale ojciec chciał ją wydać za bogatego dziedzica. Młodzi weszli na szczyt skały, trzymając się za ręce, i już stamtąd nie wrócili. Opowiadano, że nocami słychać było z góry płacz: to ojciec opłakiwał córkę. Na szczycie skały stoi krzyż."
   ],
   "why": "Bo to jedyna zmiana w fabryce, którą odsiedzicie z własnej woli.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🚣 Latem można wypożyczyć łódkę. Przy brzegu szukajcie tablicy „Csónakázó lejárat”, czyli zejście do łódek.",
    "⚠️ Na wieżę widokową Zsófia prowadzi leśna ścieżka, około 1,3 km. Po deszczu bywa ślisko, idźcie tylko w dobrych butach!",
    "🔦 Do bunkra Szikla można wejść tylko na [wycieczkach z przewodnikiem](https://www.bnpi.hu/hu/program-reszletek/urbex-turak-a-lillafuredi-sziklaban) Parku Narodowego Gór Bukowych, od 18 lat. Miejsc jest mało, więc terminy sprawdźcie wcześniej. *Nie próbujcie sami, obrona przeciwlotnicza też tego nie lubiła.*"
   ]
  },
  "en": {
   "name": "Lake Hámori",
   "title": "The factory you can row a boat on",
   "story": [
    "It looks as if it had been born among the hills. In fact the ironworks needed water, so they built a dam. The ironworks left, the lake stayed. *Since then, only the oars have been working here.*",
    "The lake begins almost at the foot of the Palace Hotel. You step out of the gate, and all that’s left to decide is who rows. *In my experience, whoever wasn’t paying attention.*",
    "Seen from a boat, the shore is all peace and quiet. But the hill is hollow here. In the 1930s about three thousand people carved **Szikla**, “the Rock”, into it: a huge shelter. In the fifties the country’s air defence centre moved in, in strict secrecy. The locals only whispered about it. *In other words, everybody knew.*",
    "After communism ended, the secret bunker became a disco. *Where they used to watch for the enemy, in the nineties they watched for the girls.* Then that closed, too, and Szikla fell asleep for about twenty years. Now it belongs to the national park, and you can go in with a guide. I haven’t been inside yet, but it’s on my list."
   ],
   "more": [
    "Legend says a secret tunnel links the bunker to the cellar of the Palace Hotel. Nobody has found any proof yet. *Which is just as it should be with a good secret tunnel.*",
    "The Zsófia lookout tower stands on the hilltop above the lake. There was already one here in 1900, but it was pulled down in the 1950s because it was in the way of the air defence moving into the bunker. It was rebuilt in 2022.",
    "We only saw it from below. It had been raining and the path was slippery. *The tower waited seventy years; it can wait a little longer for us.*",
    "There is another famous rock nearby, Molnár-szikla, the Miller’s Rock. Legend says the miller’s daughter loved the miller’s apprentice, but her father meant her for a rich landowner. The two young people walked hand in hand to the top of the rock and never came back. People said they could hear weeping up there at night: the father mourning his daughter. A cross stands on top of the rock."
   ],
   "why": "Because it’s the only factory shift you would sit through of your own free will.",
   "knowTitle": "Good to know",
   "know": [
    "🚣 You can hire a boat in summer. Look for the sign “Csónakázó lejárat” (the way down to the boats) by the shore.",
    "⚠️ A forest path of about 1.3 km leads up to the Zsófia lookout tower. It can be slippery after rain, so wear proper shoes!",
    "🔦 You can only enter Szikla on the [guided tours](https://www.bnpi.hu/hu/program-reszletek/urbex-turak-a-lillafuredi-sziklaban) of the Bükk National Park, and only if you’re over 18. Places are limited, so check the dates in advance. *Don’t try it on your own; the air defence didn’t like that, either.*"
   ]
  }
 },
 {
  "id": "lillafured",
  "region": "bukk",
  "day": 1,
  "go": "Palotasz%C3%A1ll%C3%B3,+Lillaf%C3%BCred",
  "photos": [
   "lillafured-palota",
   "lillafured-varfal",
   "lillafured-fuggokert",
   "lillafured-kert",
   "lillafured-vizeses",
   "lillafured-patak",
   "lillafured-kisvasut",
   "lillafured-kapu",
   "lillafured-barlang"
  ],
  "hu": {
   "name": "Lillafüred",
   "title": "A palota, ahonnan megszöktek",
   "story": [
    "Palota, függőkert, várfal, vízesés. A várfal sosem látott ostromot, a vízesést pedig emberek terelték ide. Mégis minden működik.",
    "És az a kert! Amikor a szállónak helyet vágtak a meredek hegyoldalban, ott maradt egy hegynyi föld és kő. Más elhordatta volna. Itt teraszokat építettek belőle, és teleültették virággal. *A világ legszebb építési törmeléke.*",
    "Teraszról teraszra lehet lesétálni egészen a vízesésig, a kert alján pedig játszótér várja a gyerekeket. Lefelé mindenki a virágokat nézi. *Felfelé a padokat.*",
    "1933-ban írók tanácskoztak itt. József Attila kisétált közülük, és megírta az *Ódát*, az egyik legszebb magyar szerelmes verset. *Az értekezletre már senki sem emlékszik.* A költő szobra az egyik teraszon áll, mellette kőbe vésve a vers néhány sora."
   ],
   "why": "Mert innen eddig csak a tanácskozásokról akart megszökni valaki.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Lillafüreden szinte mindenhol fizetni kell. Van néhány kialakított nagyobb parkoló, például [ez](https://www.google.com/maps/search/?api=1&query=48.10037,20.62202). Az élelmesebbek ott hagyják az autót, ahol tudják, de ti ne kövessétek őket: *a bírság rosszabb szuvenír, mint a hűtőmágnes.*",
    "🍴 Éhesen se essetek kétségbe: [itt](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) egy csomó kajálda van egymás mellett, és jót lehet enni. *Nevet ne kérdezzetek, az orrotok majd eligazít.*",
    "🚂 Az erdei kisvasút Miskolcról jön fel ide. Ha van időtök, a vonat ablakából is szép az erdő."
   ]
  },
  "pl": {
   "name": "Lillafüred",
   "title": "Pałac, z którego uciekł poeta",
   "story": [
    "Pałac, wiszące ogrody, mury obronne, wodospad. Mury nigdy nie widziały oblężenia, a wodospad skierowali tu ludzie. A mimo to wszystko działa.",
    "A ten ogród! Kiedy na stromym zboczu wykuwano miejsce pod hotel, została cała góra ziemi i kamieni. Ktoś inny kazałby ją wywieźć. Tutaj zbudowano z niej tarasy i obsadzono je kwiatami. *Najpiękniejszy gruz budowlany świata.*",
    "Z tarasu na taras można zejść aż do wodospadu, a na dole ogrodu na dzieci czeka plac zabaw. W dół wszyscy patrzą na kwiaty. *Pod górę na ławki.*",
    "W 1933 roku obradowali tu pisarze. Attila József wymknął się z obrad i napisał *Odę*, jeden z najpiękniejszych węgierskich wierszy miłosnych. *Samej narady nikt już nie pamięta.* Pomnik poety stoi na jednym z tarasów, a obok wykuto w kamieniu kilka wersów wiersza."
   ],
   "why": "Bo stąd ludzie uciekają najwyżej z narad.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ W Lillafüred prawie wszędzie trzeba płacić za parkowanie. Jest kilka większych parkingów, na przykład [ten](https://www.google.com/maps/search/?api=1&query=48.10037,20.62202). Sprytniejsi zostawiają auto, gdzie się da, ale nie bierzcie z nich przykładu: *mandat to gorsza pamiątka niż magnes na lodówkę.*",
    "🍴 Głodni nie wpadajcie w rozpacz: [tutaj](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) bary stoją jeden obok drugiego i można dobrze zjeść. *O nazwę nie pytajcie, nos was zaprowadzi.*",
    "🚂 Przyjeżdża tu leśna kolejka z Miszkolca. Jeśli macie czas, las jest piękny także z okna wagonika."
   ]
  },
  "en": {
   "name": "Lillafüred",
   "title": "The palace a poet slipped away from",
   "story": [
    "A palace, hanging gardens, castle walls, a waterfall. The walls never saw a siege, and it was people who led the waterfall here. And yet it all works.",
    "And that garden! When they cut a place for the hotel into the steep hillside, a whole mountain of earth and stone was left over. Others would have had it carted away. Here they built terraces out of it and filled them with flowers. *The most beautiful building rubble in the world.*",
    "You can stroll down from terrace to terrace all the way to the waterfall, and at the bottom of the garden there’s a playground for the children. On the way down everybody looks at the flowers. *On the way up, at the benches.*",
    "In 1933 writers held a meeting here. The poet Attila József slipped out and wrote *Ode*, one of the most beautiful Hungarian love poems. *Nobody remembers the meeting any more.* The poet’s statue stands on one of the terraces, with a few lines of the poem carved in stone beside it."
   ],
   "why": "Because the only thing people run away from here is meetings.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ You have to pay for parking almost everywhere in Lillafüred. There are a few larger car parks, for example [this one](https://www.google.com/maps/search/?api=1&query=48.10037,20.62202). The crafty ones leave their car wherever they can, but don’t copy them: *a fine is a worse souvenir than a fridge magnet.*",
    "🍴 No need to despair if you’re hungry: [here](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) you’ll find a whole lot of eateries side by side, and the food is good. *Don’t ask me for a name; follow your nose.*",
    "🚂 The forest railway comes up here from Miskolc. If you have time, the forest looks lovely from the train window, too."
   ]
  }
 },
 {
  "id": "bukkszentkereszt",
  "region": "bukk",
  "day": 1,
  "go": "B%C3%BCkkszentkereszt",
  "photos": [
   "szentkereszt-falu",
   "szentkereszt-tabla",
   "szentkereszt-kovek",
   "szentkereszt-kapolna",
   "szentkereszt-szobor",
   "szentkereszt-pad",
   "szentkereszt-bukk",
   "szentkereszt-kilato",
   "szentkereszt-osveny"
  ],
  "hu": {
   "name": "Bükkszentkereszt",
   "title": "Ahol Szűz Mária is leült egy kicsit",
   "story": [
    "A legenda szerint Szűz Mária erre járt, elfáradt, és megpihent egy kövön az erdőben. A kő felvette az ülése formáját. Azóta sokan jönnek ide gyógyulást keresni, főleg nők, akik gyermekre várnak.",
    "A valóság sem rossz: a falut csak 1755-ben alapították az üveghuta munkásainak, és a Kácsra tartó zarándokok ennél a kőnél pihentek meg. *Lehet, hogy tényleg gyógyít. Lehet, hogy csak az segít, hogy végre leülünk.*",
    "A falut 1940-ig Újhutának hívták, az üveghuta miatt. Cseh, szlovák, lengyel, rutén és német üvegfúvók jöttek ide a hegy tetejére, mert itthon kevesen értettek hozzá. *Vagyis a falu előbb volt nemzetközi, mint térképen.* Az üveg történetét ma egy régi csordaházban berendezett múzeum meséli el.",
    "Itt élt Szabó Gyuri bácsi, a bükki füvesember is. A füvekről a nagymamájától tanult, és 94 évet élt. *Ennél jobb reklám nem kell a gyógyteának.*",
    "Ma hárslevél alakú kert őrzi, amit tudott: nagyjából 150 gyógynövény és egy levendulalabirintus."
   ],
   "why": "Mert itt a semmittevés is gyógymód.",
   "knowTitle": "Jó tudni",
   "know": [
    "🌿 Gyuri bácsi [gyógynövénykertje](https://www.gyorgytea.hu/gyuri-bacsi-gyogynovenykertje/gyuri-bacsi-gyogynovenykertje/) belépős, májustól őszig látogatható. A nyitvatartást indulás előtt nézzétek meg.",
    "🪨 A Boldogasszony kövénél gallyat törni, fakérget lehántani, követ megbontani és elvinni tilos. *Leülni szabad.*",
    "🔭 A falu fölötti réten áll a [Kis-Dél kilátó](https://www.google.com/maps/search/?api=1&query=48.0728442,20.6263744). Földút visz fel hozzá, fentről az egész Bükk a tiétek."
   ]
  },
  "pl": {
   "name": "Bükkszentkereszt",
   "title": "Tu nawet Maryja na chwilę usiadła",
   "story": [
    "Legenda mówi, że szła tędy Maryja, zmęczyła się i odpoczęła w lesie na kamieniu. Na kamieniu został ślad. Od tamtej pory wielu ludzi szuka tu uzdrowienia, a zwłaszcza kobiety, które czekają na dziecko.",
    "Prawda też jest niezła: wieś założono dopiero w 1755 roku dla robotników huty szkła, a przy tym kamieniu odpoczywali pielgrzymi w drodze do Kács. *Może naprawdę uzdrawia. A może pomaga samo to, że wreszcie siadamy.*",
    "Do 1940 roku wieś nazywała się Újhuta, czyli Nowa Huta. *Tak, naprawdę.* Na szczyt góry sprowadzono czeskich, słowackich, polskich, rusińskich i niemieckich dmuchaczy szkła, bo na miejscu mało kto się na tym znał. *Wieś była więc międzynarodowa, zanim trafiła na mapę.* Historię szkła opowiada dziś muzeum w dawnym domu pasterza.",
    "Mieszkał tu też wujek Gyuri, czyli György Szabó, słynny zielarz z Gór Bukowych. O ziołach uczyła go babcia, a dożył 94 lat. *Lepszej reklamy ziołowa herbata nie potrzebuje.*",
    "Jego wiedzy strzeże dziś ogród w kształcie liścia lipy: około 150 ziół i lawendowy labirynt."
   ],
   "why": "Bo tutaj nawet nicnierobienie jest terapią.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🌿 [Ogród ziołowy](https://www.gyorgytea.hu/gyuri-bacsi-gyogynovenykertje/gyuri-bacsi-gyogynovenykertje/) wujka Gyuriego jest płatny i czynny od maja do jesieni. Przed wyjazdem sprawdźcie godziny otwarcia.",
    "🪨 Przy kamieniu Matki Bożej (Boldogasszony köve) nie wolno łamać gałęzi, zdzierać kory ani odłupywać i zabierać kamieni. *Usiąść wolno.*",
    "🔭 Na łące nad wsią stoi [wieża widokowa Kis-Dél](https://www.google.com/maps/search/?api=1&query=48.0728442,20.6263744). Prowadzi do niej polna droga, a z góry całe Góry Bukowe są wasze."
   ]
  },
  "en": {
   "name": "Bükkszentkereszt",
   "title": "Where even the Virgin Mary sat down for a bit",
   "story": [
    "Legend has it that the Virgin Mary passed this way, grew tired and rested on a stone in the forest. The stone took on the shape of her seat. Many people have come here for healing ever since, above all women hoping for a child.",
    "The truth isn’t bad either: the village was only founded in 1755, for the workers of a glassworks, and pilgrims on their way to Kács used to rest by this stone. *Maybe it really does heal. Maybe it just helps that we finally sit down.*",
    "Until 1940 the village was called Újhuta, “New Glassworks”. Czech, Slovak, Polish, Ruthenian and German glassblowers came up here to the top of the hill, because few people in the area knew the craft. *So the village was international before it was on the map.* Today a museum in an old herdsman’s house tells the story of the glass.",
    "This was also the home of Uncle Gyuri, György Szabó, the famous herbalist of the Bükk. He learned about herbs from his grandmother and lived to be 94. *Herbal tea needs no better advertisement.*",
    "Today a garden shaped like a linden leaf preserves what he knew: about 150 herbs and a lavender maze."
   ],
   "why": "Because here even doing nothing counts as a cure.",
   "knowTitle": "Good to know",
   "know": [
    "🌿 Uncle Gyuri’s [herb garden](https://www.gyorgytea.hu/gyuri-bacsi-gyogynovenykertje/gyuri-bacsi-gyogynovenykertje/) charges admission and is open from May to autumn. Check the opening hours before you set off.",
    "🪨 At Our Lady’s Stone (Boldogasszony köve) you must not break branches, strip bark, or chip and take away the stones. *Sitting down is allowed.*",
    "🔭 The [Kis-Dél lookout tower](https://www.google.com/maps/search/?api=1&query=48.0728442,20.6263744) stands in the meadow above the village. A dirt track leads up to it, and from the top the whole Bükk is yours."
   ]
  }
 },
 {
  "id": "repashuta",
  "region": "bukk",
  "day": 1,
  "go": "R%C3%A9p%C3%A1shuta",
  "photos": [
   "repashuta"
  ],
  "hu": {
   "name": "Répáshuta",
   "title": "A föld alól egyenesen a csillagokig",
   "story": [
    "Gyerekkoromban sokszor jártunk ide. Kép nem maradt róla, csak emlék, úgyhogy ezt is el kell hinnetek nekem.",
    "A falu egy üveghuta mellett született 1790 körül, a Gyertyán-völgyben. Amikor az üveggyártás megszűnt, a lakók lassan átköltöztek a mostani völgybe. *Itt nem az emberek mentek haza a faluba, hanem a falu ment utánuk.*",
    "Innen nagyjából egy kilométer séta a Balla-barlang. 1909-ben Hillebrand Jenő régész egy ősember kisgyermek koponyáját találta meg benne. Nagy, tágas terem, lámpával bárki bemehet.",
    "Répáshutát minden oldalról a Bükk öleli körül. Nincs tömeg, nincs hangzavar, csak erdő, akármerre nézel. Olyan, mintha a hegy eldugta volna magának.",
    "Aztán nézzetek fel! Itt áll a Bükki Csillagda, planetáriummal és távcsövekkel, egy olyan erdő közepén, ahol este tényleg sötét van. (Máshol a sötét hiba, itt látnivaló.) *Egy délután alatt az ősembertől az űrig. Budapesten ennyi idő alatt parkolóhelyet se találsz.*"
   ],
   "why": "Mert ez egy egész falunyi hegyi menedék. A turistabuszok nem találták meg, *és mi sem mondjuk el nekik.*",
   "knowTitle": "Jó tudni",
   "know": [
    "🔦 A Balla-barlang szabadon látogatható, de lámpa kell hozzá.",
    "🔭 A [Bükki Csillagda](https://www.bukkicsillagda.hu/hu/nyitvatartas) nem minden nap van nyitva, viszont néha esti program is van.",
    "🏠 A faluban tájház is van, ha a barlang és az űr közé beférne még egy kis történelem."
   ]
  },
  "pl": {
   "name": "Répáshuta",
   "title": "Spod ziemi prosto do gwiazd",
   "story": [
    "W dzieciństwie często tu bywaliśmy. Zdjęć nie mam, zostały tylko wspomnienia, więc tym razem też musicie mi uwierzyć na słowo.",
    "Wieś powstała około 1790 roku przy hucie szkła, w dolinie Gyertyán. Kiedy huta przestała działać, mieszkańcy powoli przenieśli się do dzisiejszej doliny. *Tutaj to nie ludzie wracali do wsi, tylko wieś poszła za ludźmi.*",
    "Mniej więcej kilometr spaceru stąd jest jaskinia Balla. W 1909 roku archeolog Jenő Hillebrand znalazł w niej czaszkę małego dziecka z epoki kamienia. To duża, przestronna sala, z latarką może wejść każdy.",
    "Góry Bukowe otaczają Répáshutę ze wszystkich stron. Nie ma tłumu, nie ma hałasu, tylko las, gdziekolwiek spojrzysz. Jakby góra schowała ją dla siebie.",
    "A potem spójrzcie w górę! Stoi tu obserwatorium Bükki Csillagda, z planetarium i teleskopami, w środku lasu, w którym wieczorem naprawdę jest ciemno. (Gdzie indziej ciemność to awaria, tutaj to atrakcja.) *W jedno popołudnie od jaskiniowca do kosmosu. W Budapeszcie w tym czasie nie znajdziesz nawet miejsca do parkowania.*"
   ],
   "why": "Bo to schronisko górskie wielkości całej wsi. Autokary z turystami jeszcze tu nie trafiły, *a my im nie powiemy.*",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🔦 Do jaskini Balla można wejść swobodnie, ale potrzebna jest latarka.",
    "🔭 [Obserwatorium](https://www.bukkicsillagda.hu/hu/nyitvatartas) nie jest otwarte codziennie, za to czasem mają też program wieczorny.",
    "🏠 We wsi jest też izba regionalna, gdyby między jaskinią a kosmosem zmieściło się jeszcze trochę historii."
   ]
  },
  "en": {
   "name": "Répáshuta",
   "title": "From under the ground straight to the stars",
   "story": [
    "We came here a lot when I was a child. No photos have survived, only memories, so you’ll have to take my word for this one, too.",
    "The village was born beside a glassworks around 1790, in the Gyertyán valley. When glassmaking ended, the people slowly moved over to the present valley. *Here it wasn’t the people who went home to the village, it was the village that followed the people.*",
    "Balla Cave is about a kilometre’s walk from here. In 1909 the archaeologist Jenő Hillebrand found the skull of a small Stone Age child in it. It is one big, roomy chamber, and anyone with a torch can go in.",
    "The Bükk hugs Répáshuta from every side. No crowds, no noise, just forest wherever you look. As if the hills had hidden it away for themselves.",
    "Then look up! The Bükk Observatory stands here, with a planetarium and telescopes, in the middle of a forest where it really does get dark at night. (Elsewhere darkness is a fault; here it’s an attraction.) *From cavemen to outer space in one afternoon. In Budapest you wouldn’t even find a parking space in that time.*"
   ],
   "why": "Because it’s a mountain hut the size of a whole village. The tour buses haven’t found it, *and we’re not telling them.*",
   "knowTitle": "Good to know",
   "know": [
    "🔦 You can walk into Balla Cave freely, but you’ll need a torch.",
    "🔭 The [observatory](https://www.bukkicsillagda.hu/hu/nyitvatartas) isn’t open every day, but sometimes there’s an evening programme, too.",
    "🏠 There’s also a village museum house, in case you can fit a little more history in between the cave and outer space."
   ]
  }
 },
 {
  "id": "az-ut",
  "region": "bukk",
  "day": 1,
  "go": "Fels%C5%91t%C3%A1rk%C3%A1ny&origin=Lillaf%C3%BCred",
  "photos": [
   "az-ut",
   "lombok"
  ],
  "hu": {
   "name": "Az út",
   "title": "Lillafüred és Felsőtárkány között: az út, amit nem fogsz elfelejteni",
   "story": [
    "Erről az útról nincs képem. Akkor még nem volt fedélzeti kamera az autóban, így nektek kell elképzelnetek.",
    "Kanyar kanyart követ. A fák a fejed fölött összeborulnak, mintha zöld alagútban mennél. Aztán az egyik kanyarban egyszer csak kinyílik az erdő, és lelátsz a Bükk lábáig. Mire felkiáltanál, már megint fák között vagy.",
    "Mi egy Peugeot 3008-cal mentünk, elhúzott panorámatetővel. Ha nektek is van ilyen, itt derül ki, miért fizettetek érte.",
    "*A sofőr az utat nézze, a többiek az eget. Visszafelé cseréljetek!*"
   ],
   "why": "Mert ezen az úton nem az a kérdés, mikor értek oda.",
   "knowTitle": "Jó tudni",
   "know": [
    "🪨 Felsőtárkány határában, a szurdok-sziklánál kőomlás miatt le van zárva az út egy darabja (2026 végén még így volt). Ne forduljatok vissza! Mellette egy rövid, aszfaltozott kerülő visz tovább. [Itt van a térképen](https://www.google.com/maps/search/?api=1&query=47.98282,20.44008).",
    "🐢 Lassan menjetek: sok a kanyar, és kerékpárosok, motorosok is járnak erre.",
    "❄️ Télen indulás előtt nézzétek meg, járható-e.",
    "🪧 *Magyarországon még a szikla is azt mondja: itt fordulj le!*"
   ]
  },
  "pl": {
   "name": "Droga",
   "title": "Z Lillafüred do Felsőtárkány: droga, której nie zapomnisz",
   "story": [
    "Tej drogi nie mam na zdjęciach. Nie było wtedy jeszcze kamery w aucie, więc musicie ją sobie wyobrazić.",
    "Zakręt za zakrętem. Drzewa schodzą się nad głową, jakbyś jechał zielonym tunelem. A potem na jednym z zakrętów las nagle się otwiera i widać wszystko aż do podnóża gór. Zanim zdążysz krzyknąć z zachwytu, znów jesteś między drzewami.",
    "My jechaliśmy Peugeotem 3008 z odsłoniętym dachem panoramicznym. Jeśli też taki macie, tutaj wreszcie zrozumiecie, za co zapłaciliście.",
    "*Kierowca patrzy na drogę, reszta w niebo. W drodze powrotnej zamiana!*"
   ],
   "why": "Bo na tej drodze nikt nie pyta, kiedy będziemy na miejscu.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🪨 Tuż przed Felsőtárkány, przy skałach wąwozu, kawałek drogi jest zamknięty, bo osypały się kamienie (tak było jeszcze pod koniec 2026 roku). Nie zawracajcie! Obok prowadzi krótki asfaltowy objazd. [Tu jest na mapie](https://www.google.com/maps/search/?api=1&query=47.98282,20.44008).",
    "🐢 Jedźcie powoli: dużo zakrętów, a do tego rowerzyści i motocykliści.",
    "❄️ Zimą przed wyjazdem sprawdźcie, czy droga jest przejezdna.",
    "🪧 *Na Węgrzech nawet skała mówi: skręć tutaj!*"
   ]
  },
  "en": {
   "name": "The road",
   "title": "From Lillafüred to Felsőtárkány: the road you won’t forget",
   "story": [
    "I have no photo of this road. We didn’t have a dashcam in the car back then, so you’ll have to imagine it.",
    "One bend follows another. The trees lean together above your head as if you were driving through a green tunnel. Then, on one of the bends, the forest suddenly opens up and you can see all the way down to the foot of the hills. Before you can shout, you’re back among the trees.",
    "We drove it in a Peugeot 3008 with the panoramic roof uncovered. If you have one too, this is where you find out what you paid for.",
    "*The driver watches the road, everyone else watches the sky. Swap on the way back!*"
   ],
   "why": "Because on this road nobody asks when you’ll get there.",
   "knowTitle": "Good to know",
   "know": [
    "🪨 Just outside Felsőtárkány, by the rocks of the gorge, a short stretch of the road is closed because of a rockfall (still the case at the end of 2026). Don’t turn back! A short paved detour runs right beside it. [Here it is on the map](https://www.google.com/maps/search/?api=1&query=47.98282,20.44008).",
    "🐢 Take it slowly: there are plenty of bends, and cyclists and motorcyclists use this road, too.",
    "❄️ In winter, check that it’s passable before you set off.",
    "🪧 *In Hungary even the rocks say: turn off here!*"
   ]
  }
 },
 {
  "id": "felsotarkany",
  "region": "bukk",
  "day": 1,
  "go": "Fels%C5%91t%C3%A1rk%C3%A1nyi-t%C3%B3",
  "photos": [
   "tarkany-csonak",
   "tarkany-to",
   "tarkany-kigyo",
   "tarkany-felhok",
   "tarkany-kopark"
  ],
  "hu": {
   "name": "Felsőtárkány",
   "title": "Ahol az út végén kifújod magad",
   "story": [
    "Az út után az ember leül egy tó mellé, és egy darabig nem szól semmit. Erre való ez a hely.",
    "A tavat a Szikla-forrás táplálja, a 18. században duzzasztották fel, hogy legyen vizük a malmoknak. *A malmok eltűntek, a tó maradt. A Bükkben úgy látszik, ez így szokás.*",
    "Minket egy kígyó fogadott. Kijött a sétányra, körülnézett, és visszament úszni. Szerintem ő is csak pihenni jött.",
    "Akinek a nap végén is van ereje, a tó partján via ferrata-felszerelést bérelhet, és felmászhat a sziklára. Akinek nincs, leül a partra, és nézi, ahogy mások másznak. *Ez is sport.*"
   ],
   "more": [
    "Az erdőben egykor karthauzi szerzetesek éltek, a völgyüket Segedelem völgyének hívták. A 16. században, a törökök elől elhagyták a kolostort. A romjaira 1929–30-ban bukkantak rá, **amikor azt az utat építették, amelyen idáig jöttetek**."
   ],
   "why": "Mert egy ilyen út után nem lehet csak úgy hazamenni.",
   "knowTitle": "Jó tudni",
   "know": [
    "🚂 Az [erdei kisvasút](https://www.egererdo.hu/erdei-vasutak) a tó mellől is indul, szezonban. Nézzétek meg a menetrendet!",
    "🧗 A [via ferratához](https://tarkanyferrata.hu/index.php/szolgaltatasok/) a tóparti faházaknál lehet felszerelést bérelni.",
    "🅿️ A via ferrata melletti parkoló a források szerint ingyenes, de nyáron gyorsan megtelik."
   ]
  },
  "pl": {
   "name": "Felsőtárkány",
   "title": "Tu, na końcu drogi, łapie się oddech",
   "story": [
    "Po takiej drodze człowiek siada nad jeziorem i przez chwilę nic nie mówi. Właśnie do tego jest to miejsce.",
    "Jezioro zasila źródło Szikla-forrás. Spiętrzono je w XVIII wieku, żeby młyny miały wodę. *Młyny zniknęły, jezioro zostało. W Górach Bukowych to chyba taki zwyczaj.*",
    "Nas przywitał wąż. Wyszedł na ścieżkę, rozejrzał się i wrócił popływać. Myślę, że on też przyszedł tylko odpocząć.",
    "Kto pod koniec dnia ma jeszcze siłę, może nad jeziorem wypożyczyć sprzęt na via ferratę i wspiąć się na skałę. Kto nie ma, siada na brzegu i patrzy, jak wspinają się inni. *To też sport.*"
   ],
   "more": [
    "W tutejszym lesie mieszkali kiedyś kartuzi, a ich dolinę nazywano Doliną Pomocy. W XVI wieku opuścili klasztor, uciekając przed Turkami. Na jego ruiny natrafiono w latach 1929–1930, **kiedy budowano drogę, którą tu przyjechaliście**."
   ],
   "why": "Bo po takiej drodze nie da się tak po prostu wrócić do domu.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🚂 [Leśna kolejka](https://www.egererdo.hu/erdei-vasutak) w sezonie odjeżdża także znad jeziora. Sprawdźcie rozkład!",
    "🧗 Sprzęt na [via ferratę](https://tarkanyferrata.hu/index.php/szolgaltatasok/) można wypożyczyć w drewnianych domkach nad jeziorem.",
    "🅿️ Parking przy via ferracie jest według naszych źródeł bezpłatny, ale latem szybko się zapełnia."
   ]
  },
  "en": {
   "name": "Felsőtárkány",
   "title": "Where you catch your breath at the end of the road",
   "story": [
    "After a road like that you sit down by a lake and say nothing for a while. That is what this place is for.",
    "The lake is fed by the Szikla spring. It was dammed in the 18th century to give the mills their water. *The mills disappeared, the lake stayed. That seems to be the custom in the Bükk.*",
    "We were welcomed by a snake. It came out onto the path, had a look around and went back for a swim. I think it was only there for a rest, too.",
    "If you still have some energy at the end of the day, you can hire via ferrata gear by the lake and climb the rock. If you don’t, sit on the shore and watch the others climb. *That’s a sport, too.*"
   ],
   "more": [
    "Carthusian monks once lived in this forest, in what was called the Valley of Help. They abandoned the monastery in the 16th century, fleeing the Ottomans. Its ruins were found in 1929–30, **when they were building the very road that brought you here**."
   ],
   "why": "Because after a road like that you can’t simply go home.",
   "knowTitle": "Good to know",
   "know": [
    "🚂 In season, the [forest railway](https://www.egererdo.hu/erdei-vasutak) also leaves from beside the lake. Check the timetable!",
    "🧗 You can hire gear for the [via ferrata](https://tarkanyferrata.hu/index.php/szolgaltatasok/) at the wooden cabins by the lake.",
    "🅿️ According to our sources the car park by the via ferrata is free, but it fills up quickly in summer."
   ]
  }
 },
 {
  "id": "szarvasko",
  "region": "bukk",
  "day": 2,
  "go": "47.988328,20.330790",
  "photos": [
   "szarvasko-falu",
   "szarvasko-szikla",
   "szarvasko-kozpont",
   "szarvasko-osveny",
   "szarvasko-kilato",
   "szarvasko-tabla",
   "szarvasko-fal",
   "szarvasko-sarkany",
   "szarvasko-posta",
   "szarvasko-postatabla"
  ],
  "wide": "szarvasko-panorama",
  "hu": {
   "name": "Szarvaskő",
   "title": "Két kilátó, amelyik egymást nézte",
   "story": [
    "Szarvaskő fölött két domb áll, szemben egymással. Az egyiken vár volt, a másikon mobiltorony. *Mindkettőt azért építették, hogy messzire elérjen.*",
    "A várba a falu közepéből sétáltunk fel az erdőn át. A monda szerint vadászkutyák kergettek fel ide egy szarvast. Nem volt hova futnia, ezért a mélybe vetette magát, és róla kapta a nevét a vár meg a falu. A várból mára egy tábla maradt, egy kis fal a bozótban, és a kilátás. *A kilátást nem tudták elvinni.*",
    "A szemközti dombon a Vodafone tornya köré kilátót építettek, onnan is lenéztünk. 2026 nyarán lebontották. A képeken még megvan.",
    "Lent patak csobog a házak között, a gyerekeket fából épített mozdony várja, a vizet pedig egy sárkányfejű csap adja. *Tüzet nem okád, kipróbáltuk.*"
   ],
   "more": [
    "A Borsod utcában áll a régi Magyar Királyi Posta. 1928-ban épült, a két világháború között innen mentek a levelek, a postamestert Papp Endrének hívták. *A képeslap akkor pár nap alatt ért oda. Ma is, csak drágábban.*",
    "A várhegyen geológiai tanösvény vezet végig. A sziklák egy része párnaláva, ami tenger alatt szilárdult meg. *Olyan párna, amire senki nem hajtaná le a fejét.*"
   ],
   "why": "Mert a kilátó eltűnt, de a völgy szerencsére nem volt rácsavarozva.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Az autót [itt](https://www.google.com/maps/search/?api=1&query=47.988328,20.330790) hagyjátok a faluközpontban, onnan már gyalog megy minden: a patak, a posta és a várhegy is.",
    "🥾 A várhegyre a faluközpontban a „Vár-rom” tábla mutatja az irányt. Arra jár az Országos Kéktúra is.",
    "✉️ A régi postát az utcáról nézzétek meg, magánháznak tűnik.",
    "⚠️ A régi térképek még mutatják a kilátót a Major-tetőn. Ne induljatok el érte!"
   ]
  },
  "pl": {
   "name": "Szarvaskő",
   "title": "Dwa punkty widokowe, które patrzyły na siebie",
   "story": [
    "Nad Szarvaskő stoją naprzeciw siebie dwa wzgórza. Na jednym był zamek, na drugim maszt telefonii komórkowej. *Oba zbudowano po to, żeby sięgały daleko.*",
    "Na wzgórze zamkowe poszliśmy pieszo przez las, z samego środka wsi. Według legendy psy myśliwskie zapędziły tu jelenia. Nie miał dokąd uciekać, więc rzucił się w przepaść, i to od niego wzięły nazwę zamek i wieś. Po zamku została dziś tabliczka, kawałek muru w zaroślach i widok. *Widoku nie dało się wynieść.*",
    "Na wzgórzu naprzeciwko wokół masztu Vodafone zbudowano wieżę widokową, stamtąd też popatrzyliśmy w dół. Latem 2026 roku ją rozebrano. Na zdjęciach jeszcze stoi.",
    "Na dole między domami szumi potok, na dzieci czeka drewniana lokomotywa, a wodę podaje kran z głową smoka. *Ogniem nie zieje, sprawdziliśmy.*"
   ],
   "more": [
    "Przy ulicy Borsod stoi dawna Królewska Poczta Węgierska. Zbudowano ją w 1928 roku, w okresie międzywojennym stąd wychodziły listy, a poczmistrz nazywał się Endre Papp. *Pocztówka szła wtedy kilka dni. Dziś też, tylko drożej.*",
    "Wzgórzem zamkowym prowadzi ścieżka geologiczna. Część skał to lawa poduszkowa, która zastygła pod morzem. *Poduszka, na której nikt nie chciałby położyć głowy.*"
   ],
   "why": "Bo wieża zniknęła, ale doliny na szczęście nikt do niej nie przykręcił.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Samochód zostawcie [tutaj](https://www.google.com/maps/search/?api=1&query=47.988328,20.330790), w centrum wsi. Dalej wszędzie dojdziecie pieszo: nad potok, do starej poczty i na wzgórze zamkowe.",
    "🥾 Drogę na wzgórze zamkowe wskazuje w centrum wsi tablica „Vár-rom”, czyli ruiny zamku. Tędy biegnie też Országos Kéktúra, węgierski Szlak Niebieski.",
    "✉️ Starą pocztę obejrzyjcie z ulicy, to najwyraźniej prywatny dom.",
    "⚠️ Stare mapy wciąż pokazują wieżę widokową na Major-tető. Nie jedźcie jej szukać!"
   ]
  },
  "en": {
   "name": "Szarvaskő",
   "title": "Two lookouts that used to face each other",
   "story": [
    "Two hills face each other above Szarvaskő. One had a castle, the other a phone mast. *Both were built to reach a long way.*",
    "We walked up to the castle through the forest from the middle of the village. Legend says hunting dogs chased a stag up here. It had nowhere left to run, so it leapt into the depths, and it gave both the castle and the village their name: Stag Rock. What’s left of the castle today is a sign, a bit of wall in the bushes, and the view. *Nobody could carry off the view.*",
    "On the hill opposite they built a lookout tower around the Vodafone mast, and we looked down from there, too. It was taken down in the summer of 2026. In the pictures it is still standing.",
    "Down below a stream runs between the houses, a wooden locomotive waits for the children, and the water comes from a tap with a dragon’s head. *It doesn’t breathe fire. We checked.*"
   ],
   "more": [
    "The old Royal Hungarian Post Office stands in Borsod utca. It was built in 1928, letters left from here between the two world wars, and the postmaster was called Endre Papp. *A postcard took a few days back then. It still does, it just costs more.*",
    "A geological trail runs across the castle hill. Some of the rock is pillow lava that set under the sea. *The kind of pillow nobody would want to lay their head on.*"
   ],
   "why": "Because the tower is gone, but luckily nobody had bolted the valley to it.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Leave the car [here](https://www.google.com/maps/search/?api=1&query=47.988328,20.330790) in the village centre. You can walk everywhere from there: the stream, the old post office and the castle hill.",
    "🥾 In the village centre the “Vár-rom” (castle ruin) sign points the way to the castle hill. The National Blue Trail passes this way, too.",
    "✉️ Look at the old post office from the street, it seems to be a private house.",
    "⚠️ Old maps still show the lookout tower on Major-tető. Don’t set off to find it!"
   ]
  }
 },
 {
  "id": "monosbel",
  "region": "bukk",
  "day": 2,
  "go": "M%C3%B3nosb%C3%A9l+vas%C3%BAt%C3%A1llom%C3%A1s",
  "photos": [
   "monosbel-rakodo"
  ],
  "hu": {
   "name": "Mónosbél",
   "title": "Ahol a szén repülve érkezett",
   "story": [
    "Mónosbélen a legtöbben csak átgurulnak. Aztán valaki kinéz az ablakon, és megkérdezi: *„Az meg mi volt?!”*",
    "Az, kérem, az Egercsehi Szénbánya szénrakodója. Fából van, és 1911 óta áll a lábán. A szén 11,5 kilométeren át, drótkötélen himbálózva érkezett ide a dombok fölött, itt pedig vagonokba pakolták. *Más vidékeken libegő viszi fel a turistát. Itt a szén utazott így, és még a kilátásra sem figyelt.*",
    "A bánya bezárt, a kötélpálya eltűnt. Ez a fekete óriás itt maradt, mintha még várná a következő szállítmányt."
   ],
   "more": [
    "A falu nevében a malmok is benne vannak, és egy régi vízimalom ma is megvan a Barátkertben. A forrásokból kiváló mész pedig egy egész dombot rakott le, helyenként 25–30 méter vastagon. *Itt még a víz is építkezik.*"
   ],
   "why": "Mert öt perc az egész, de utána egész Szilvásváradig erről fogtok beszélni.",
   "knowTitle": "Jó tudni",
   "know": [
    "🏚️ Az útról és a kerítés mögül nézzétek! Öreg faépület, bemenni és felmászni rá veszélyes.",
    "💧 A [vízimalom](https://www.google.com/maps/search/?api=1&query=48.033375,20.331131) régóta nem jár, de látnivalónak szép."
   ]
  },
  "pl": {
   "name": "Mónosbél",
   "title": "Tu węgiel przylatywał",
   "story": [
    "Przez Mónosbél większość tylko przejeżdża. Aż ktoś wygląda przez okno i pyta: *„A co to było?!”*",
    "To, proszę państwa, ładownia węgla kopalni Egercsehi. Jest z drewna i stoi na własnych nogach od 1911 roku. Węgiel przyjeżdżał tu kolejką linową, 11,5 kilometra, kołysząc się nad wzgórzami, a na miejscu ładowano go do wagonów. *Gdzie indziej kolejka linowa wozi turystów. Tutaj woziła węgiel, a on nawet nie patrzył na widoki.*",
    "Kopalnię zamknięto, kolejka zniknęła. Ten czarny olbrzym został, jakby wciąż czekał na następny transport."
   ],
   "more": [
    "Młyny są nawet w nazwie wsi, a jeden stary młyn wodny stoi do dziś w części zwanej Barátkert. Wapień z tutejszych źródeł usypał zaś całe wzgórze, miejscami grube na 25–30 metrów. *Tutaj nawet woda buduje.*"
   ],
   "why": "Bo to tylko pięć minut, a potem będziecie o tym rozmawiać aż do Szilvásvárad.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🏚️ Oglądajcie z drogi, zza ogrodzenia! To stary drewniany budynek, wchodzenie do środka i wspinanie się jest niebezpieczne.",
    "💧 [Młyn wodny](https://www.google.com/maps/search/?api=1&query=48.033375,20.331131) od dawna nie pracuje, ale miło na niego popatrzeć."
   ]
  },
  "en": {
   "name": "Mónosbél",
   "title": "Where the coal came flying in",
   "story": [
    "Most people just roll through Mónosbél. Then somebody looks out of the window and asks: *“What on earth was that?!”*",
    "That, dear passengers, is the coal loader of the Egercsehi mine. It’s made of wood and has been on its feet since 1911. The coal came swinging over the hills on a cableway, 11.5 kilometres of it, and was loaded into railway wagons here. *Elsewhere the cable car is for tourists. Here the coal got the ride, and it didn’t even look at the view.*",
    "The mine closed, the cableway disappeared. This black giant stayed, as if it were still waiting for the next delivery."
   ],
   "more": [
    "The mills are even in the village’s name, and one old watermill still stands in the part called Barátkert. The limestone left behind by the springs has built up a whole hill, 25–30 metres thick in places. *Here even the water is in construction.*"
   ],
   "why": "Because it takes five minutes, and you’ll be talking about it all the way to Szilvásvárad.",
   "knowTitle": "Good to know",
   "know": [
    "🏚️ Look at it from the road, from behind the fence! It’s an old timber building; going in or climbing it is dangerous.",
    "💧 The [watermill](https://www.google.com/maps/search/?api=1&query=48.033375,20.331131) stopped working long ago, but it’s still nice to look at."
   ]
  }
 },
 {
  "id": "belapatfalva",
  "region": "bukk",
  "day": 2,
  "go": "B%C3%A9lap%C3%A1tfalvi+ciszterci+ap%C3%A1ts%C3%A1g",
  "photos": [
   "apatsag-oldal",
   "belko",
   "belapatfalva-utca",
   "apatsag-allvany",
   "apatsag-rozsa",
   "apatsag-forras",
   "apatsag-erdo"
  ],
  "hu": {
   "name": "Bélapátfalva",
   "title": "A templom, ami már a tatárokat is kivárta",
   "story": [
    "1232-ben alapították a ciszterci apátságot. Kilenc évvel később jöttek a tatárok, és az építkezés leállt. *Mindenki ismer ilyen felújítást.* Aztán mégis befejezték, és a templom ma is ott áll a Bél-kő alatt.",
    "2025 tavaszán jártunk ott, és állványok között találtuk, kerítés mögött. 2026-ban elkészült, megnyílt, majd két hónap múlva megint bezárt. *Nyolcszáz éve áll. Nem kapkod.*",
    "Fölötte a Bél-kő olyan, mintha óriásoknak faragtak volna bele lépcsőt. Pedig emberek csinálták: közel száz évig innen hordták a mészkövet a cementgyárba, vagy hétmillió köbmétert. Ma védett terület, és az erdő lépcsőnként foglalja vissza."
   ],
   "more": [
    "A monda szerint a hegyet IV. Béla király egy Beél nevű vitéznek adta, mert megmentette őt a bükki bujdosás idején. *Egy egész hegyet! Ma egy oklevelet kapna, meg egy tollat.*"
   ],
   "why": "Mert a templomot kívülről is érdemes megnézni, a hegyet pedig nem lehet bezárni.",
   "knowTitle": "Jó tudni",
   "know": [
    "⛪ Az apátság 2026 nyarán bezárt, és újranyitásról még nem találtunk hírt. Indulás előtt nézzétek meg, nyitva van-e.",
    "🥾 A Bél-kőre tanösvény visz fel, a tetején kilátóhely vár.",
    "💧 A templomnál forrás is van. Amikor ott jártunk, az építkezés miatt tilos volt inni belőle, úgyhogy előbb olvassátok el a táblát."
   ]
  },
  "pl": {
   "name": "Bélapátfalva",
   "title": "Kościół, który przeczekał nawet Tatarów",
   "story": [
    "Opactwo cystersów założono w 1232 roku. Dziewięć lat później przyszli Tatarzy i budowa stanęła. *Każdy zna taki remont.* Potem jednak ją dokończono, a kościół do dziś stoi pod górą Bél-kő.",
    "Byliśmy tam wiosną 2025 roku i zastaliśmy go w rusztowaniach, za ogrodzeniem. W 2026 roku był gotowy, otworzył się, a po dwóch miesiącach znów go zamknięto. *Stoi od ośmiuset lat. Nie spieszy się.*",
    "Nad nim góra Bél-kő wygląda, jakby ktoś wykuł w niej schody dla olbrzymów. A to dzieło ludzi: przez prawie sto lat wożono stąd wapień do cementowni, jakieś siedem milionów metrów sześciennych. Dziś to teren chroniony, a las odzyskuje go stopień po stopniu."
   ],
   "more": [
    "Według legendy król Béla IV podarował tę górę rycerzowi imieniem Beél, który uratował go, gdy król ukrywał się w Górach Bukowych. *Całą górę! Dziś dostałby dyplom i długopis.*"
   ],
   "why": "Bo kościół warto zobaczyć nawet z zewnątrz, a góry nie da się zamknąć.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "⛪ Latem 2026 roku opactwo zamknięto i nie znaleźliśmy jeszcze wiadomości o ponownym otwarciu. Przed wyjazdem sprawdźcie, czy jest czynne.",
    "🥾 Na Bél-kő prowadzi ścieżka przyrodnicza, a na górze czeka punkt widokowy.",
    "💧 Przy kościele jest też źródło. Kiedy tam byliśmy, z powodu budowy nie wolno było z niego pić, więc najpierw przeczytajcie tabliczkę."
   ]
  },
  "en": {
   "name": "Bélapátfalva",
   "title": "The church that even outwaited the Mongols",
   "story": [
    "The Cistercian abbey was founded in 1232. Nine years later the Mongols came and the building work stopped. *We all know a renovation like that.* In the end they did finish it, and the church still stands below Bél-kő.",
    "We were there in the spring of 2025 and found it in scaffolding, behind a fence. In 2026 it was finished, it opened, and two months later it closed again. *It has been standing for eight hundred years. It’s in no hurry.*",
    "Above it, Bél-kő looks as if somebody had carved a staircase for giants. People did that: for almost a hundred years they carried limestone from here to the cement works, some seven million cubic metres of it. Today it is a protected area, and the forest is taking it back step by step."
   ],
   "more": [
    "Legend says King Béla IV gave the mountain to a warrior called Beél, who had saved him while he was hiding in the Bükk. *A whole mountain! Today he’d get a certificate and a pen.*"
   ],
   "why": "Because the church is worth seeing even from outside, and nobody can close the mountain.",
   "knowTitle": "Good to know",
   "know": [
    "⛪ The abbey closed in the summer of 2026, and we haven’t found any news of it reopening yet. Check before you set off.",
    "🥾 A nature trail leads up Bél-kő, with a viewpoint at the top.",
    "💧 There’s a spring by the church, too. When we were there, drinking from it was forbidden because of the building work, so read the sign first."
   ]
  }
 },
 {
  "id": "szilvasvarad",
  "region": "bukk",
  "day": 2,
  "go": "48.095156,20.392199",
  "photos": [
   "fatyol-vizeses",
   "szalajka-damok",
   "szalajka-pisztrang",
   "szalajka-to",
   "szalajka-sziklavizeses",
   "istallosko-barlang",
   "szilvas-eso",
   "szilvas-kilato",
   "karpatok-ore"
  ],
  "wide": "szilvas-panorama",
  "hu": {
   "name": "Szilvásvárad",
   "title": "Ahová vissza kell jönni",
   "story": [
    "Télen, esőben és nyáron is jártam itt, sokszor. *Még mindig nem végeztem vele.*",
    "A Szalajka név a hamuzsírból jön, latinul *sal alcali*. Fahamuból főzték, és üveg meg szappan készült belőle. *Ennyi idő alatt a latin is elfárad: szalalkáli, szalajka.*",
    "A Szalajka-völgyben a patak mellett sétáltok, és egyszer csak ott a Fátyol-vízesés. A víz lépcsőről lépcsőre csorog le, mintha ráérne. *Ti is érjetek rá.* A tóban annyi a pisztráng, hogy alig látni tőlük a kavicsot, a dámszarvasok pedig úgy fekszenek a fűben, mintha ők vettek volna belépőt.",
    "Felfelé vihet a kisvasút, lefelé jöjjetek gyalog. Útközben ott az erdei múzeum, ahol a szénégetők és a hamuzsírfőzők élete látszik, meg a sziklából kibukó forrás. A végén jöhet a sült vagy füstölt pisztráng. *Előtte ne nézzetek a szemébe a tóban.*",
    "Feljebb nyílik az Istállós-kői-barlang. Jégkorszaki vadászok tüzeltek benne, és egy barlangi medve csontjából készült furulyát is találtak itt. *Tűz, társaság, zene. A magyar kirándulás azóta se sokat változott.*",
    "A falu fölött, a Millenniumi kilátóból az egész Bükk a lábatok előtt van. Ha jön az eső, azt is innen látni a legszebben. *Futni utána már kevésbé szép.*"
   ],
   "more": [
    "Itt él a lipicai ménes, és a lovaknak saját múzeumuk is van egy régi grófi istállóban. *Nálunk a dolgozószoba sincs ilyen szép.*",
    "A Kárpátok őre tölgyfából faragott katona. Egy 1915-ös kolozsvári szobor emlékét őrzi, amely 1918-ban elpusztult."
   ],
   "why": "Mert egy völgyben kaptok vízesést, barlangot, tavat, szarvast és pisztrángot. *Az utolsót tányéron is.*",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ A [parkoló](https://www.google.com/maps/search/?api=1&query=48.095156,20.392199) a völgy bejáratánál fizetős. Kérhettek olyan jegyet is, amivel autóval behajthattok, és így egészen a Millenniumi kilátó alatti parkolóig felmehettek. Onnan már csak egy rövid, de meredek séta van hátra. *A lábatok hálás lesz. A kocsi kevésbé.*",
    "🚗 Az Olasz-kapuhoz is fel lehet hajtani, a feltételeket [itt](https://szilvasvarad.hu/hu/latnivalok/olasz-kapu) nézzétek meg.",
    "🗼 A kilátó terasza 20 méter magasan van. A nyitvatartást [itt](https://www.szilvasvarad.hu/hu/latnivalok/milleniumi-kilato) találjátok.",
    "🔦 A barlanghoz meredek az út, zárt cipő és lámpa jól jön.",
    "💧 A vízesés eső vagy hóolvadás után a legszebb."
   ]
  },
  "pl": {
   "name": "Szilvásvárad",
   "title": "Tu trzeba wrócić",
   "story": [
    "Byłem tu zimą, w deszczu i latem, wiele razy. *I wciąż nie skończyłem.*",
    "Nazwa Szalajka wzięła się od potażu, po łacinie *sal alcali*. Warzono go z popiołu drzewnego, a potem robiono z niego szkło i mydło. *Przez tyle lat nawet łacina się męczy: szalalkáli, szalajka.*",
    "W dolinie Szalajka idziecie wzdłuż potoku i nagle jest: wodospad Fátyol, czyli Welon. Woda spływa ze stopnia na stopień, jakby miała czas. *Wy też go sobie dajcie.* W jeziorze jest tyle pstrągów, że ledwo widać spod nich kamyki, a daniele leżą w trawie tak, jakby to one kupiły bilet.",
    "W górę może was zawieźć leśna kolejka, w dół idźcie pieszo. Po drodze jest leśne muzeum, które pokazuje życie węglarzy i ludzi warzących potaż, oraz źródło bijące prosto ze skały. Na koniec czas na pieczonego albo wędzonego pstrąga. *Wcześniej nie patrzcie mu w jeziorze w oczy.*",
    "Wyżej otwiera się jaskinia Istállós-kő. Łowcy z epoki lodowcowej palili w niej ogniska, a archeolodzy znaleźli tu też flet z kości niedźwiedzia jaskiniowego. *Ogień, towarzystwo, muzyka. Węgierska wycieczka od tamtej pory niewiele się zmieniła.*",
    "Nad wsią, z Wieży Milenijnej, macie u stóp całe Góry Bukowe. Kiedy nadchodzi deszcz, też najładniej widać go stąd. *Ucieczka przed nim jest już mniej ładna.*"
   ],
   "more": [
    "Mieszka tu stado lipicanów, a konie mają nawet własne muzeum w dawnej hrabiowskiej stajni. *U nas nawet gabinet nie jest taki ładny.*",
    "Strażnik Karpat to żołnierz wyrzeźbiony z dębu. Przypomina o pomniku z 1915 roku z Kolozsváru (dziś Kluż-Napoka), który zniszczono w 1918 roku."
   ],
   "why": "Bo w jednej dolinie dostajecie wodospad, jaskinię, jezioro, daniele i pstrągi. *Te ostatnie także na talerzu.*",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ [Parking](https://www.google.com/maps/search/?api=1&query=48.095156,20.392199) przy wejściu do doliny jest płatny. Możecie też poprosić o bilet, który pozwala wjechać samochodem, i dojechać aż na parking pod Wieżą Milenijną. Stamtąd zostaje już tylko krótki, ale stromy spacer. *Nogi wam podziękują. Samochód trochę mniej.*",
    "🚗 Można też wjechać do Olasz-kapu, warunki sprawdźcie [tutaj](https://szilvasvarad.hu/hu/latnivalok/olasz-kapu).",
    "🗼 Taras wieży jest na wysokości 20 metrów. Godziny otwarcia znajdziecie [tutaj](https://www.szilvasvarad.hu/hu/latnivalok/milleniumi-kilato).",
    "🔦 Do jaskini prowadzi stroma ścieżka, przydadzą się pełne buty i latarka.",
    "💧 Wodospad jest najpiękniejszy po deszczu albo po roztopach."
   ]
  },
  "en": {
   "name": "Szilvásvárad",
   "title": "The place you have to come back to",
   "story": [
    "I’ve been here in winter, in the rain and in summer, many times. *I’m still not done with it.*",
    "The name Szalajka comes from potash, *sal alcali* in Latin. It was boiled from wood ash and used for making glass and soap. *After all that time even Latin gets tired: szalalkáli, szalajka.*",
    "You walk along the stream in the Szalajka valley, and suddenly there it is: Fátyol, the Veil Waterfall. The water trickles down from step to step as if it had all day. *Take all day, too.* There are so many trout in the lake that you can hardly see the pebbles, and the fallow deer lie in the grass as if they were the ones who’d bought a ticket.",
    "The little train can take you up; come back down on foot. On the way there’s the forest museum, which shows how the charcoal burners and potash makers lived, and a spring that gushes straight out of the rock. Finish with grilled or smoked trout. *Just don’t look it in the eye at the lake first.*",
    "Further up is the mouth of Istállós-kő cave. Ice Age hunters lit their fires in it, and a flute made from a cave bear’s bone was found here, too. *Fire, friends, music. A Hungarian day out hasn’t changed much since.*",
    "From the Millennium lookout above the village you have the whole Bükk at your feet. When rain is coming, this is the best place to watch that, too. *Running from it afterwards is less pretty.*"
   ],
   "more": [
    "A Lipizzaner stud lives here, and the horses even have their own museum in an old count’s stable. *Not even my study is that nice.*",
    "The Guardian of the Carpathians is a soldier carved from oak. He recalls a 1915 monument in Kolozsvár (today Cluj-Napoca) that was destroyed in 1918."
   ],
   "why": "Because one valley gives you a waterfall, a cave, a lake, deer and trout. *The last one on a plate, too.*",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ The [car park](https://www.google.com/maps/search/?api=1&query=48.095156,20.392199) at the entrance to the valley is paid. You can also ask for a ticket that lets you drive in, all the way to the car park below the Millennium lookout. From there it’s only a short but steep walk. *Your legs will be grateful. The car less so.*",
    "🚗 You can also drive up to Olasz-kapu; check the conditions [here](https://szilvasvarad.hu/hu/latnivalok/olasz-kapu).",
    "🗼 The terrace of the lookout is 20 metres up. You’ll find the opening hours [here](https://www.szilvasvarad.hu/hu/latnivalok/milleniumi-kilato).",
    "🔦 The path to the cave is steep; closed shoes and a torch come in handy.",
    "💧 The waterfall is at its best after rain or when the snow melts."
   ]
  }
 },
 {
  "id": "lazberc",
  "region": "bukk",
  "day": 2,
  "go": "48.205857,20.478568",
  "photos": [
   "lazberc-to",
   "lazberc-tabla",
   "lazberc-torony",
   "lazberc-haz",
   "lazberc-csillogas"
  ],
  "wide": "lazberc-panorama",
  "hu": {
   "name": "Lázbérci víztározó",
   "title": "A tó, amit csak nézni szabad",
   "story": [
    "Szilvásváradról továbbmentek, át a hegyen. Ahogy a 2506-os úton lefelé kanyarogtok, egy helyen kinyílik az erdő, és ott van alattatok egy tó. *Ilyenkor a kocsiban mindenki egyszerre mondja ki ugyanazt a szót. Szótárban ne keressétek.*",
    "Lent, a gáton egy tábla fogad. Tilos fürdeni, horgászni, csónakázni, sátorozni, tüzet rakni, szemetelni, vegyszert használni, autóval behajtani, és a kutyát se vigyétek be. *Kilenc tiltás. Nézni szabad, azt elfelejtették kiírni.*",
    "Jó okuk van rá: ez a tó mintegy 150 ezer ember ivóvize. *A saját poharába az ember se lép bele.*",
    "Körbe nem jártuk, a gátnál és a közelében nézelődtünk. *Valamit a tónak is meg kell hagyni legközelebbre.*"
   ],
   "more": [
    "Az 1960-as évek végén a Bán-patak völgyét zárták el gáttal, így lett a tó. A partján egy ház áll, a homlokzatán hajókormánnyal. *Egy olyan tónál, ahol csónakázni is tilos. Ezt hívják optimizmusnak.*"
   ],
   "why": "Mert két nap jövés-menés után jólesik egy hely, ahol tényleg semmit sem lehet csinálni.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Megállni [itt](https://www.google.com/maps/search/?api=1&query=48.205857,20.478568) tudtok.",
    "🚗 A 2506-os úton lefelé figyeljétek a kilátást. *Aki vezet, az utat.*",
    "💧 A képek 2025 májusában készültek, tele tóval. 2026 őszén nagyon alacsony volt a víz, úgyhogy lehet, hogy most más látvány fogad.",
    "🥾 A tó az Upponyi-szoros közelében van. Mi odáig nem mentünk el, ha ti igen, küldjetek képet!"
   ]
  },
  "pl": {
   "name": "Zbiornik Lázbérc",
   "title": "Jezioro, na które wolno tylko patrzeć",
   "story": [
    "Z Szilvásvárad jedziecie dalej, przez góry. Kiedy drogą 2506 zjeżdżacie zakrętami w dół, w jednym miejscu las się otwiera, a pod wami leży jezioro. *W takiej chwili wszyscy w samochodzie mówią naraz to samo słowo. Nie szukajcie go w słowniku.*",
    "Na dole, przy zaporze, wita was tablica. Nie wolno się kąpać, łowić ryb, pływać łódką, biwakować, palić ognisk, śmiecić, używać chemikaliów, wjeżdżać samochodem ani wprowadzać psa. *Dziewięć zakazów. Patrzeć wolno, tylko zapomnieli to napisać.*",
    "Mają dobry powód: to woda pitna dla około 150 tysięcy ludzi. *Do własnej szklanki też się nie wchodzi.*",
    "Nie obeszliśmy jeziora dookoła, rozglądaliśmy się przy zaporze i w pobliżu. *Coś trzeba zostawić na następny raz.*"
   ],
   "more": [
    "Pod koniec lat 60. XX wieku dolinę potoku Bán przegrodzono zaporą i tak powstało jezioro. Na brzegu stoi dom z kołem sterowym na fasadzie. *Nad jeziorem, po którym nie wolno pływać nawet łódką. To się nazywa optymizm.*"
   ],
   "why": "Bo po dwóch dniach w drodze dobrze jest trafić tam, gdzie naprawdę nic nie wolno robić.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Zatrzymać się możecie [tutaj](https://www.google.com/maps/search/?api=1&query=48.205857,20.478568).",
    "🚗 Zjeżdżając drogą 2506, wypatrujcie widoku. *Kierowca niech wypatruje drogi.*",
    "💧 Zdjęcia są z maja 2025 roku, kiedy jezioro było pełne. Jesienią 2026 roku poziom wody był bardzo niski, więc możecie zobaczyć coś innego.",
    "🥾 Niedaleko jeziora jest wąwóz Uppony (Upponyi-szoros). My tam nie dotarliśmy, a jeśli wam się uda, przyślijcie zdjęcie!"
   ]
  },
  "en": {
   "name": "Lázbérc Reservoir",
   "title": "The lake you are only allowed to look at",
   "story": [
    "From Szilvásvárad you carry on over the hills. As you wind down road 2506, the forest opens up in one place, and there is a lake below you. *At that moment everyone in the car says the same word at once. Don’t look it up in a dictionary.*",
    "Down at the dam a sign welcomes you. No swimming, no fishing, no boating, no camping, no fires, no litter, no chemicals, no cars, and no dogs either. *Nine bans. Looking is allowed, they just forgot to mention it.*",
    "They have a good reason: this is the drinking water of some 150,000 people. *You wouldn’t step into your own glass, either.*",
    "We didn’t walk all the way round, we just looked around at the dam and nearby. *You have to leave something for next time.*"
   ],
   "more": [
    "In the late 1960s the valley of the Bán stream was closed off with a dam, and that is how the lake was made. A house stands on the shore with a ship’s wheel on its front. *By a lake where even rowing is forbidden. That’s what you call optimism.*"
   ],
   "why": "Because after two days on the go it’s nice to find a place where there is truly nothing you’re allowed to do.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ You can stop [here](https://www.google.com/maps/search/?api=1&query=48.205857,20.478568).",
    "🚗 Look out for the view on the way down road 2506. *If you’re driving, look out for the road.*",
    "💧 The pictures are from May 2025, when the lake was full. In the autumn of 2026 the water was very low, so you may find a different sight now.",
    "🥾 The Uppony gorge (Upponyi-szoros) is near the lake. We didn’t get that far; if you do, send us a picture!"
   ]
  }
 },
 {
  "id": "szerencs",
  "region": "zemplen",
  "day": 1,
  "go": "R%C3%A1k%C3%B3czi-v%C3%A1r,+Szerencs",
  "photos": [
   "szerencs-kapu",
   "szerencs-korforgalom",
   "szerencs-cukorgyar",
   "szerencs-varkapu",
   "szerencs-muzeum",
   "szerencs-agyu"
  ],
  "hu": {
   "name": "Szerencs",
   "title": "A kapu, amit megtépett a szél",
   "story": [
    "Tokaj-Hegyaljának van bejárati kapuja. Két kőtorony áll az út két oldalán, kerítés nincs hozzá. *Aki eltéveszti, az nagyon akarta.*",
    "2022-ben egy vihar megtépte, négy évig várt a javításra. 2026 nyarán újra kinyitott. *Magyarországon még a kapu is tudja, hogy türelem kell hozzá.*",
    "Odébb a körforgalom közepén három domb, rajta korona és kettős kereszt: fél magyar címer, elsőbbségadással. *Aki elnézte a kijáratot, még egyszer megcsodálhatja.*",
    "A háztetők mögött két téglakémény áll. 1889-ben itt épült fel Európa akkori legnagyobb cukorgyára, 1923-ban mellette csokit kezdtek gyártani. A cukorgyár 2008-ban bezárt. *A kémények maradtak, hogy legyen, ami emlékszik rá.*",
    "A csokit viszont nem lehetett csak úgy abbahagyni. *Aki próbálta már, tudja.*"
   ],
   "why": "Mert egy borvidék, ami csokoládéval kezdődik, nem lehet rossz.",
   "knowTitle": "Jó tudni",
   "know": [
    "🏰 A Rákóczi-várban a Zempléni Múzeum a csokigyártás történetéről is mesél. Indulás előtt [nézzétek meg](https://www.zemplenimuzeum.hu/), nyitva van-e.",
    "🔭 A kapu tornyaiból belátni a borvidékre, és új parkolók is készültek mellette. A képem még a vihar előtti, most kicsit másképp nézhet ki."
   ]
  },
  "pl": {
   "name": "Szerencs",
   "title": "Brama, którą poszarpał wiatr",
   "story": [
    "Region Tokaj-Hegyalja ma swoją bramę wjazdową. Dwie kamienne wieże stoją po obu stronach drogi, płotu nie ma. *Kto ją przegapi, ten bardzo się starał.*",
    "W 2022 roku poszarpała ją burza i przez cztery lata czekała na naprawę. Latem 2026 roku znów ją otwarto. *Na Węgrzech nawet brama wie, że trzeba mieć cierpliwość.*",
    "Kawałek dalej, na środku ronda, są trzy wzgórza, a na nich korona i podwójny krzyż: pół węgierskiego herbu z obowiązkiem ustąpienia pierwszeństwa. *Kto przegapił zjazd, może go podziwiać jeszcze raz.*",
    "Za dachami stoją dwa ceglane kominy. W 1889 roku zbudowano tu największą wówczas cukrownię w Europie, a w 1923 roku obok zaczęto robić czekoladę. Cukrownię zamknięto w 2008 roku. *Kominy zostały, żeby ktoś o niej pamiętał.*",
    "Z czekoladą nie dało się jednak tak po prostu skończyć. *Kto próbował, ten wie.*"
   ],
   "why": "Bo region winiarski, który zaczyna się od czekolady, nie może być zły.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🏰 W zamku Rakoczych mieści się Muzeum Zemplén, które opowiada też o historii czekolady. Przed wyjazdem [sprawdźcie](https://www.zemplenimuzeum.hu/), czy jest otwarte.",
    "🔭 Z wież bramy widać region winiarski, a obok powstały nowe parkingi. Moje zdjęcie jest jeszcze sprzed burzy, teraz brama może wyglądać trochę inaczej."
   ]
  },
  "en": {
   "name": "Szerencs",
   "title": "The gate the wind tore at",
   "story": [
    "The Tokaj-Hegyalja wine region has a front gate. Two stone towers stand on either side of the road, with no fence attached. *If you miss it, you were really trying.*",
    "A storm tore at it in 2022, and it waited four years to be repaired. In the summer of 2026 it opened again. *In Hungary even the gate knows you need patience.*",
    "A little further on, in the middle of a roundabout, there are three hills with a crown and a double cross on top: half the Hungarian coat of arms, and you have to give way to it. *If you missed your exit, you can admire it once more.*",
    "Two brick chimneys rise behind the rooftops. In 1889 what was then the largest sugar factory in Europe was built here, and in 1923 they started making chocolate next door. The sugar factory closed in 2008. *The chimneys stayed, so that something would remember it.*",
    "But you couldn’t just give up the chocolate. *Anyone who has tried knows.*"
   ],
   "why": "Because a wine region that starts with chocolate can’t be bad.",
   "knowTitle": "Good to know",
   "know": [
    "🏰 The Zemplén Museum in Rákóczi Castle also tells the story of the chocolate. [Check](https://www.zemplenimuzeum.hu/) that it’s open before you set off.",
    "🔭 You can look out over the wine region from the towers of the gate, and there are new car parks beside it. My photo is from before the storm, so it may look a little different now."
   ]
  }
 },
 {
  "id": "tarcal",
  "region": "zemplen",
  "day": 1,
  "go": "48.127704,21.348782",
  "photos": [
   "tarcal-banyato",
   "tarcal-szobor",
   "tarcal-lepcso",
   "tarcal-kilatas",
   "tarcal-tilos",
   "tarcal-goldyka",
   "tarcal-sziklan",
   "tarcal-to"
  ],
  "hu": {
   "name": "Tarcal",
   "title": "Fürdeni tilos, fürödni is",
   "story": [
    "A falu fölött áll egy 8,5 méteres, 50 tonnás gránit Krisztus. Nem kicsi. *Alulról nézve az ember azonnal átgondolja az elmúlt hetét.*",
    "Lépcső visz fel hozzá, és a szobor minden lépéssel nagyobb. Fentről látni Tarcalt, a szőlőket, tiszta időben pedig egészen Tiszaújvárosig. *A lépcső hosszú. A kilátás jó kifogás, hogy közben megálljunk.*",
    "A domb túloldalán ott a bányató. Régen követ fejtettek itt, most türkizkék víz áll a sziklafalak között. Tengerszemnek is hívják, *pedig a tenger innen elég messze van.*",
    "Fürdeni tilos. Fürödni is tilos. Mindkettőt felfestették a sziklákra, három felkiáltójellel. *Aki még keresne egy harmadik igét, annak ott az omlásveszély.*"
   ],
   "why": "Mert ennyi áldás és ennyi tiltás ritkán fér el egy dombon.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Az autót [itt](https://www.google.com/maps/search/?api=1&query=48.127704,21.348782), a templomnál hagyjátok. Onnan gyalog 561 méter a szobor, és 65 méter fölfelé.",
    "♿ A szobornál akadálymentes parkolóhely is van.",
    "⚠️ A tónál omlásveszély van: ne menjetek a sziklafal alá, és ne ússzatok!"
   ]
  },
  "pl": {
   "name": "Tarcal",
   "title": "Kąpiel wzbroniona. Dwa razy",
   "story": [
    "Nad wsią stoi granitowy Chrystus: 8,5 metra i 50 ton. Mały nie jest. *Kiedy patrzy się na niego z dołu, człowiek od razu robi rachunek sumienia z ostatniego tygodnia.*",
    "Prowadzą do niego schody, a z każdym stopniem figura jest większa. Z góry widać Tarcal, winnice, a przy dobrej pogodzie nawet Tiszaújváros. *Schody są długie. Widok to dobra wymówka, żeby po drodze przystanąć.*",
    "Po drugiej stronie wzgórza jest jezioro w dawnym kamieniołomie. Kiedyś wydobywano tu kamień, dziś między skalnymi ścianami stoi turkusowa woda. Po węgiersku nazywają je też *tengerszem*, czyli morskie oko, *choć do morza jest stąd dość daleko.*",
    "Kąpać się nie wolno. Napisali to na skałach dwa razy, dwoma różnymi czasownikami, za każdym razem z trzema wykrzyknikami. *A gdyby ktoś szukał trzeciego powodu, na kolejnej skale jest ostrzeżenie przed osuwiskiem.*"
   ],
   "why": "Bo tyle błogosławieństwa i tyle zakazów rzadko mieści się na jednym wzgórzu.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Auto zostawcie [tutaj](https://www.google.com/maps/search/?api=1&query=48.127704,21.348782), przy kościele. Stamtąd do figury jest 561 metrów pieszo i 65 metrów w górę.",
    "♿ Przy figurze jest też miejsce parkingowe dla osób z niepełnosprawnościami.",
    "⚠️ Nad jeziorem mogą osuwać się skały: nie podchodźcie pod ścianę i nie pływajcie!"
   ]
  },
  "en": {
   "name": "Tarcal",
   "title": "No bathing. No bathing, either",
   "story": [
    "A granite Christ stands above the village, 8.5 metres tall and weighing 50 tonnes. He is not small. *Looking up from below, you immediately think back over your past week.*",
    "Steps lead up to him, and with every step the statue gets bigger. From the top you can see Tarcal, the vineyards and, on a clear day, all the way to Tiszaújváros. *The steps are long. The view is a good excuse to stop on the way.*",
    "On the other side of the hill is the quarry lake. They used to cut stone here; now turquoise water lies between the rock faces. In Hungarian it’s also called a *tengerszem*, an “eye of the sea”, *although the sea is quite a long way from here.*",
    "Bathing is forbidden. They painted it on the rocks twice, with two different verbs and three exclamation marks each. *If you’re still looking for a third reason, the next rock warns of falling stones.*"
   ],
   "why": "Because you rarely find so much blessing and so many bans on one hill.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Leave the car [here](https://www.google.com/maps/search/?api=1&query=48.127704,21.348782), by the church. From there it’s a 561-metre walk to the statue, and 65 metres up.",
    "♿ There is also an accessible parking space by the statue.",
    "⚠️ Rocks may fall by the lake: stay away from the foot of the cliff, and don’t swim!"
   ]
  }
 },
 {
  "id": "tallya",
  "region": "zemplen",
  "day": 1,
  "go": "T%C3%A1llya",
  "photos": [
   "tallya-templom",
   "tallya-haz"
  ],
  "hu": {
   "name": "Tállya",
   "title": "Ahol a szent is szüretel",
   "story": [
    "1992-ben szakemberek kimérték, hogy Európa mértani közepe Tállya. Azóta több település is kimérte, hogy nem. *Európa ilyen: a közepén sem tud megegyezni.* Az emlékére négyméteres, fából faragott főnixmadár áll a főút mellett.",
    "A katolikus templom egyik oltárképén Szent Vencel szüretel. *Hegyalján a szentség nem mentesít a munka alól.* A bort is előtte szentelik meg.",
    "Az evangélikusoknál Kossuth Lajost keresztelték, bár az anyakönyv leégett. A templomuk alá pince nyúlik, és egyszer be is szakadt, a tornyot 1931-ben kellett miatta rendbe tenni. *Itt a bor még a templomnál is mélyebbről jön.*",
    "Egy tállyai háznak a mása a Szentendrei Skanzenben áll. *Néha a látnivaló is kirándul.*",
    "Mi 2013-ban egy koncertre jöttünk ide, egy egész sült kacsával a hasunkban. *A kacsa története a következő megállónál.*"
   ],
   "why": "Mert innen Európában minden irány kifelé visz.",
   "knowTitle": "Jó tudni",
   "know": [
    "⛪ A templom belseje a látnivaló. Ha zárva van, a plébánián érdemes érdeklődni.",
    "🍷 A szamorodni nevű tokaji bor neve lengyelül van: *samorodny*, vagyis ahogy magától termett. A lengyel kereskedők évszázadokon át vitték innen a bort Krakkóba. *A nevet itt hagyták.*"
   ]
  },
  "pl": {
   "name": "Tállya",
   "title": "Gdzie nawet święty zbiera winogrona",
   "story": [
    "W 1992 roku specjaliści wymierzyli, że geometryczny środek Europy to Tállya. Od tamtej pory kilka innych miejscowości wymierzyło, że nie. *Taka już jest Europa: nawet co do środka nie umie się dogadać.* Na pamiątkę przy głównej drodze stoi czterometrowy feniks wyrzeźbiony z drewna.",
    "Na jednym z obrazów ołtarzowych w kościele katolickim święty Wacław zbiera winogrona. *W Hegyalji świętość nie zwalnia z pracy.* Przed nim święci się też wino.",
    "U ewangelików ochrzczono Lajosa Kossutha, choć księga metrykalna spłonęła. Pod ich kościół sięga piwnica, która kiedyś się zawaliła, i w 1931 roku trzeba było przez to naprawiać wieżę. *Wino pochodzi tu z jeszcze głębszych warstw niż kościół.*",
    "Kopia jednego z domów z Tállyi stoi w skansenie w Szentendre. *Czasem i zabytek jedzie na wycieczkę.*",
    "My przyjechaliśmy tu w 2013 roku na koncert, z całą pieczoną kaczką w brzuchu. *Historia kaczki na następnym przystanku.*"
   ],
   "why": "Bo stąd każdy kierunek w Europie prowadzi na zewnątrz.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "⛪ Najciekawsze jest wnętrze kościoła. Jeśli jest zamknięty, warto zapytać na plebanii.",
    "🍷 Nazwa tokajskiego wina szamorodni pochodzi z polskiego: *samorodny*, czyli taki, jaki sam się urodził. Polscy kupcy przez stulecia wozili stąd wino do Krakowa. *Nazwę zostawili tutaj.*"
   ]
  },
  "en": {
   "name": "Tállya",
   "title": "Where even the saint picks grapes",
   "story": [
    "In 1992 experts worked out that the geometric centre of Europe is Tállya. Since then several other places have worked out that it isn’t. *That’s Europe for you: it can’t even agree on its own middle.* A four-metre phoenix carved from wood stands by the main road to mark the spot.",
    "On one of the altarpieces in the Catholic church, Saint Wenceslas is picking grapes. *In Hegyalja, being a saint doesn’t get you out of work.* The wine is blessed in front of him, too.",
    "The Lutherans baptised Lajos Kossuth, the great Hungarian statesman, although the register burned. A cellar runs under their church; it once caved in, and the tower had to be repaired in 1931 because of it. *Here the wine comes from even deeper down than the church.*",
    "A copy of a house from Tállya stands in the open-air museum in Szentendre. *Sometimes the sights go on a trip, too.*",
    "We came here for a concert in 2013, with a whole roast duck inside us. *The story of the duck is at the next stop.*"
   ],
   "why": "Because from here every direction in Europe leads outwards.",
   "knowTitle": "Good to know",
   "know": [
    "⛪ The inside of the church is the thing to see. If it’s closed, try asking at the parish office.",
    "🍷 The Tokaj wine called szamorodni has a Polish name: *samorodny*, the way it was born. Polish merchants carried wine from here to Kraków for centuries. *They left the name behind.*"
   ]
  }
 },
 {
  "id": "boldogkovaralja",
  "region": "zemplen",
  "day": 1,
  "go": "48.344728,21.232518",
  "photos": [
   "boldogko-var",
   "boldogko-2013",
   "boldogko-2025",
   "boldogko-hid",
   "boldogko-gyilokjaro",
   "boldogko-olomkatona",
   "boldogko-lovag",
   "boldogko-kacsa",
   "boldogko-ketrec",
   "boldogko-falu"
  ],
  "hu": {
   "name": "Boldogkőváralja",
   "title": "A lovag, akinek egy forintja hiányzott",
   "story": [
    "A monda szerint egy Bodó nevű aszalómester bújtatta el IV. Bélát a tatárok elől. A király birtokot adott neki, cserébe várat kért. Bodónak hét lánya volt, és a kérőknek egy-egy évet kellett dolgozniuk az építkezésen. Hét év alatt fel is épült a vár. *Azóta sem találtak ki jobb módszert a munkaerőhiányra.*",
    "A vártól fahíd vezet ki egy keskeny sziklára, a végén kis kilátóval. Alattatok a falu, körben a Zemplén. *Itt derül ki, ki az, aki azt mondta, hogy nincs tériszonya.*",
    "Bent ólomkatonák csatáznak hatalmas terepasztalokon. Van szégyenketrec, amiben nem lehet felegyenesedni, *a fapados repülés őse*, és egy tábla a 17. századi árakkal: egy pisztoly 8 forint, egy közönséges szablya 2, egy pár dupla páncélkesztyű is 2.",
    "A páncélos lovag bal kezén 2013-ban csak bőrkesztyű volt. *Neki pont egy forintja hiányzott. Ha azóta összegyűlt, szóljatok!*",
    "A vár alatt van egy középkori étterem. 2013-ban ültünk be a haverommal, egy tállyai koncertre menet. Egész sült kacsa jött, lila káposztával, puliszkával és sörrel. Evőeszköznek kaptunk mellé egy nagy kést és egy jókora fakanalat. *A többit a kezünkre bízták.*",
    "Hoztak mellé egy nagy tál vizet, citromkarikákkal. Néztem, hogy ez mi lehet. Leves? Limonádé? *Kézmosó.* Aki akart, beöltözhetett egy apródköpenybe, abba lehetett kezet törölni. *Életemben először volt hivatalos, hogy a ruhámba törlöm a kezem.*"
   ],
   "why": "Mert 2013-ban itt voltunk, és 2025-ben megint. *A vár nem változott. Mi se. Na jó, a vár nem.*",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Az autót a vár alatti parkolóban hagyjátok, onnan pár perc séta fölfelé. Úgy tudom, most ingyenes, de a helyszíni táblát azért nézzétek meg.",
    "🍗 Az étterem neve **Castrum Boldua**. Asztalt [foglaljatok előre](https://boldogkovara.hu/vendeglatok-latnivalok/)! *Végre egy hely, ahol a gyerek rendesen eszik.*",
    "📅 Indulás előtt nézzétek meg a [nyitvatartást](https://boldogkovara.hu/): a várat felújítják, és emiatt hétköznap zárva lehet. Az étterem télen nem minden nap van nyitva.",
    "🥾 A fahídhoz zárt cipőt hozzatok."
   ]
  },
  "pl": {
   "name": "Boldogkőváralja",
   "title": "Rycerz, któremu zabrakło jednego forinta",
   "story": [
    "Według legendy niejaki Bodó, który suszył owoce, ukrył króla Belę IV przed Tatarami. Król dał mu ziemię, ale w zamian chciał zamku. Bodó miał siedem córek, a każdy zalotnik musiał przepracować rok na budowie. Po siedmiu latach zamek stał. *Do dziś nie wymyślono lepszego sposobu na brak rąk do pracy.*",
    "Z zamku drewniany most prowadzi na wąską skałę, a na jej końcu jest mały punkt widokowy. Pod wami wieś, dookoła góry Zemplén. *Tutaj wychodzi na jaw, kto kłamał, że nie ma lęku wysokości.*",
    "W środku ołowiane żołnierzyki toczą bitwy na ogromnych makietach. Jest klatka hańby, w której nie da się wyprostować, *prababcia tanich linii lotniczych*, i tablica z cenami z XVII wieku: pistolet 8 forintów, zwykła szabla 2, para podwójnych rękawic pancernych też 2.",
    "Rycerz w zbroi miał w 2013 roku na lewej dłoni tylko skórzaną rękawiczkę. *Zabrakło mu dokładnie jednego forinta. Jeśli już uzbierał, dajcie znać!*",
    "Pod zamkiem jest średniowieczna restauracja. W 2013 roku wstąpiliśmy tam z kumplem w drodze na koncert w Tállyi. Podali całą pieczoną kaczkę z czerwoną kapustą, mamałygą i piwem. Ze sztućców dostaliśmy duży nóż i porządną drewnianą łyżkę. *Resztę powierzono naszym rękom.*",
    "Do tego przynieśli dużą misę wody z plasterkami cytryny. Patrzę i myślę: co to może być? Zupa? Lemoniada? *Do mycia rąk.* Kto chciał, mógł się przebrać w strój giermka i w niego wycierać ręce. *Pierwszy raz w życiu oficjalnie wycierałem ręce w ubranie.*"
   ],
   "why": "Bo byliśmy tu w 2013 roku i znowu w 2025. *Zamek się nie zmienił. My też nie. No dobrze, zamek nie.*",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Auto zostawcie na parkingu pod zamkiem, stamtąd to kilka minut pod górę. O ile wiem, teraz jest bezpłatny, ale spójrzcie na tablicę na miejscu.",
    "🍗 Restauracja nazywa się **Castrum Boldua**. Stolik [zarezerwujcie wcześniej](https://boldogkovara.hu/vendeglatok-latnivalok/)! *Nareszcie miejsce, w którym dziecko je jak należy.*",
    "📅 Przed wyjazdem sprawdźcie [godziny otwarcia](https://boldogkovara.hu/): zamek jest remontowany i w dni powszednie może być zamknięty. Restauracja zimą nie działa codziennie.",
    "🥾 Na drewniany most załóżcie pełne buty."
   ]
  },
  "en": {
   "name": "Boldogkőváralja",
   "title": "The knight who was one forint short",
   "story": [
    "Legend says a fruit-drier called Bodó hid King Béla IV from the Mongols. The king gave him land and asked for a castle in return. Bodó had seven daughters, and each suitor had to work on the building for a year. Seven years later the castle was finished. *Nobody has come up with a better answer to a labour shortage since.*",
    "From the castle a wooden bridge leads out onto a narrow rock, with a small lookout at the end. The village is below you, the Zemplén hills all around. *This is where you find out who lied about not being afraid of heights.*",
    "Inside, tin soldiers fight battles on huge dioramas. There’s a cage of shame you can’t stand up straight in, *the ancestor of budget airlines*, and a board with 17th-century prices: a pistol cost 8 forints, an ordinary sabre 2, and a pair of double armoured gloves 2 as well.",
    "In 2013 the knight in armour had only a leather glove on his left hand. *He was exactly one forint short. If he has saved up since, let me know!*",
    "There’s a medieval restaurant below the castle. A friend and I sat down there in 2013, on our way to a concert in Tállya. Out came a whole roast duck with red cabbage, polenta and beer. For cutlery we got a big knife and a hefty wooden spoon. *The rest was left to our hands.*",
    "They also brought a big bowl of water with slices of lemon in it. I wondered what it could be. Soup? Lemonade? *It was for washing your hands.* If you liked, you could dress up in a page’s tunic and wipe your hands on that. *The first time in my life I was officially allowed to wipe my hands on my clothes.*"
   ],
   "why": "Because we were here in 2013, and again in 2025. *The castle hasn’t changed. Neither have we. All right, the castle hasn’t.*",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ Leave the car in the car park below the castle; it’s a few minutes’ walk up from there. As far as I know it’s free at the moment, but have a look at the sign.",
    "🍗 The restaurant is called **Castrum Boldua**. [Book a table](https://boldogkovara.hu/vendeglatok-latnivalok/) in advance! *At last, a place where children eat properly.*",
    "📅 Check the [opening hours](https://boldogkovara.hu/) before you set off: the castle is being renovated and may be closed on weekdays. In winter the restaurant isn’t open every day.",
    "🥾 Wear proper shoes for the wooden bridge."
   ]
  }
 },
 {
  "id": "szegilong",
  "region": "zemplen",
  "day": 2,
  "go": "Szegilong",
  "photos": [
   "szegilong-emu"
  ],
  "hu": {
   "name": "Szegilong",
   "title": "Terepszemle két emuval",
   "story": [
    "Szegilong nem volt betervezve. Goldykának pisilnie kellett, ezért megálltunk. *Ő a szerkesztőségben a fűminőségért felel, úgyhogy hivatalosan ez munka volt.*",
    "A kerítés mögött pedig ott állt két emu. Tokaj-Hegyalján az ember várra számít, borra, esetleg gólyára. *Ausztráliára kevésbé.*",
    "Megkérdeztük tőlük, merre tovább. Az egyik balra nézett, a másik jobbra. *Így mentünk Sárospatakra.*"
   ],
   "why": "Mert a legjobb megállót nem mindig a sofőr választja.",
   "knowTitle": "Jó tudni",
   "know": [
    "🐦 Az emuk valakihez tartoznak: kerítésen kívülről nézzétek, és ne etessétek őket. *Azt, hogy ma is ott vannak-e, nem garantáljuk. Goldyka se kapott róla igazolást.*"
   ]
  },
  "pl": {
   "name": "Szegilong",
   "title": "Inspekcja terenu z dwoma emu",
   "story": [
    "Szegilong nie było w planie. Goldyka musiała się wysiusiać, więc stanęliśmy. *W redakcji odpowiada za jakość trawy, więc oficjalnie to była praca.*",
    "A za płotem stały dwa emu. W regionie Tokaju człowiek spodziewa się zamku, wina, ewentualnie bociana. *Australii raczej mniej.*",
    "Zapytaliśmy je, którędy dalej. Jedno spojrzało w lewo, drugie w prawo. *I tak pojechaliśmy do Sárospatak.*"
   ],
   "why": "Bo najlepszego przystanku nie zawsze wybiera kierowca.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🐦 Emu do kogoś należą: oglądajcie je zza płotu i nie karmcie. *Nie gwarantujemy, że nadal tam są. Goldyka też nie dostała zaświadczenia.*"
   ]
  },
  "en": {
   "name": "Szegilong",
   "title": "A field inspection with two emus",
   "story": [
    "Szegilong wasn’t in the plan. Goldyka needed a wee, so we stopped. *She is in charge of grass quality on our staff, so officially this was work.*",
    "And there, behind the fence, stood two emus. In the Tokaj region you expect a castle, wine, perhaps a stork. *Australia, not so much.*",
    "We asked them the way. One looked left, the other looked right. *And that’s how we got to Sárospatak.*"
   ],
   "why": "Because it isn’t always the driver who picks the best stop.",
   "knowTitle": "Good to know",
   "know": [
    "🐦 The emus belong to somebody: watch them from outside the fence, and don’t feed them. *We can’t promise they’re still there. Goldyka didn’t get it in writing, either.*"
   ]
  }
 },
 {
  "id": "sarospatak",
  "region": "zemplen",
  "day": 2,
  "go": "48.314825,21.565432",
  "photos": [
   "patak-torony",
   "patak-agyu",
   "patak-szobor",
   "patak-templom",
   "patak-kapu",
   "patak-tabla",
   "patak-pad",
   "patak-jatszoter"
  ],
  "hu": {
   "name": "Sárospatak",
   "title": "Indokolatlanul szétszórt ágyúk",
   "story": [
    "Sárospatakon az ember ágyúba botlik. Először azt hittük, itt felejtették őket. *Aztán kiderült, hogy itt gyártották.* I. Rákóczi György ágyúöntő műhelyében 1631 és 1648 között legalább nyolcvan készült. A műhely ma múzeum.",
    "A várban van egy kerek erkélyszoba, a mennyezetén rózsával. Latinul *sub rosa*, a rózsa alatt: ami itt elhangzik, az titok. A hagyomány szerint a Habsburgok ellen itt szervezkedtek. *Ma belépővel lehet titkolózni.*",
    "A templom előtt bronz ló, rajta Szent Erzsébet, mellette a férje. A pillanatot ábrázolja, amikor elindulnak Patakról Wartburg felé. A közeli padon ez áll: „II. Endre édes leánya, Szent Erzsébet hazaérkezett.” *A szobron még indul, a padon már itthon van.*",
    "A régi városkapu felirata 1541-ből való: „Boldog az a város, amelyben Isten igéje prédikáltatik.” Az angol fordításba egy betűhiba csúszott: *which* helyett *witch*. *Boszorkányt azért nem láttunk.*"
   ],
   "why": "Mert ennyi ágyú között életetekben nem voltatok ilyen biztonságban.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ Az autót [itt](https://www.google.com/maps/search/?api=1&query=48.314825,21.565432) hagytuk, a vár közelében. A térkép buszparkolónak hívja, de 2017-ben autóknak is volt hely. A táblát azért nézzétek meg. *Mi autóval voltunk, de sokan voltunk benne.*",
    "🌳 A várkert kapuja a 2017-es tábla szerint egész évben nyitva, 5 és 22 óra között. A múzeum nyitvatartását külön [nézzétek meg](https://rakoczimuzeum.hu/).",
    "🐶 A kutyát pórázon vigyétek. A falakra mászni tilos és életveszélyes.",
    "🛝 A várfal alatt játszótér van, saját faerőddel.",
    "🇵🇱 II. Rákóczi Ferenc, a vár egykori ura 1701-ben Lengyelországba szökött a bécsújhelyi börtönből. *Jó barátot jó időben kell találni.*"
   ]
  },
  "pl": {
   "name": "Sárospatak",
   "title": "Armaty rozrzucone bez powodu",
   "story": [
    "W Sárospatak człowiek potyka się o armaty. Najpierw myśleliśmy, że ktoś je tu zapomniał. *Potem się okazało, że tu je robiono.* W odlewni Jerzego I Rakoczego w latach 1631–1648 powstało ich co najmniej osiemdziesiąt. Dziś odlewnia jest muzeum.",
    "W zamku jest okrągły pokój w wykuszu, z różą na sklepieniu. Po łacinie *sub rosa*, pod różą: co tu się powie, zostaje tajemnicą. Według tradycji to tutaj spiskowano przeciwko Habsburgom. *Dziś spiskować można po kupieniu biletu.*",
    "Przed kościołem stoi koń z brązu, na nim święta Elżbieta, a obok jej mąż. To chwila, w której wyruszają z Patak do Wartburga. Na ławce w pobliżu czytamy po węgiersku: „Święta Elżbieta, córka Andrzeja II, wróciła do domu”. *Na pomniku dopiero wyjeżdża, na ławce już jest w domu.*",
    "Napis na starej bramie miejskiej pochodzi z 1541 roku: „Szczęśliwe to miasto, w którym głosi się słowo Boże”. Do angielskiego tłumaczenia wkradła się literówka: zamiast *which* (które) jest *witch*, czyli czarownica. *Czarownicy jednak nie widzieliśmy.*"
   ],
   "why": "Bo wśród tylu armat jeszcze nigdy nie byliście tak bezpieczni.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ Auto zostawiliśmy [tutaj](https://www.google.com/maps/search/?api=1&query=48.314825,21.565432), blisko zamku. Mapa nazywa to parkingiem dla autobusów, ale w 2017 roku było też miejsce dla aut. Spójrzcie jednak na znak. *My byliśmy autem, ale było nas w nim sporo.*",
    "🌳 Według tablicy z 2017 roku brama ogrodu zamkowego jest otwarta przez cały rok od 5 do 22. Godziny otwarcia muzeum [sprawdźcie](https://rakoczimuzeum.hu/) osobno.",
    "🐶 Psa prowadźcie na smyczy. Wchodzenie na mury jest zabronione i grozi śmiercią.",
    "🛝 Pod murem zamkowym jest plac zabaw z własną drewnianą twierdzą.",
    "🇵🇱 Franciszek II Rakoczy, dawny pan tego zamku, w 1701 roku uciekł z więzienia w Wiener Neustadt do Polski. *Dobrego przyjaciela trzeba znaleźć w dobrym momencie.*"
   ]
  },
  "en": {
   "name": "Sárospatak",
   "title": "Cannons scattered for no good reason",
   "story": [
    "In Sárospatak you keep tripping over cannons. At first we thought somebody had left them behind. *Then it turned out they were made here.* At least eighty were cast in György Rákóczi I’s foundry between 1631 and 1648. Today the foundry is a museum.",
    "The castle has a round bay room with a rose on its ceiling. In Latin that’s *sub rosa*, under the rose: whatever is said here stays secret. Tradition says this is where they plotted against the Habsburgs. *These days you can keep secrets here with a valid ticket.*",
    "In front of the church stands a bronze horse with Saint Elizabeth on its back and her husband beside her. It shows the moment they set off from Patak for Wartburg. A bench nearby says, in Hungarian: “Saint Elizabeth, daughter of Andrew II, has come home.” *On the statue she’s just leaving; on the bench she’s already back.*",
    "The inscription on the old town gate dates from 1541. The plaque translates it as “Happy is the very town in witch God’s Word is preached”. *Yes, witch. We didn’t see one, though.*"
   ],
   "why": "Because you’ve never been so safe among so many cannons.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ We left the car [here](https://www.google.com/maps/search/?api=1&query=48.314825,21.565432), close to the castle. The map calls it a coach park, but in 2017 there was room for cars, too. Check the sign, though. *We came by car, but there were a lot of us in it.*",
    "🌳 According to the board in 2017, the castle garden gate is open all year from 5 am to 10 pm. [Check](https://rakoczimuzeum.hu/) the museum’s opening hours separately.",
    "🐶 Keep your dog on a lead. Climbing on the walls is forbidden and could kill you.",
    "🛝 There’s a playground below the castle wall, with its own wooden fortress.",
    "🇵🇱 Ferenc Rákóczi II, once lord of this castle, escaped from prison in Wiener Neustadt to Poland in 1701. *It pays to find a good friend at the right time.*"
   ]
  }
 },
 {
  "id": "tengerszem",
  "region": "zemplen",
  "day": 2,
  "go": "48.351153,21.567217",
  "photos": [
   "tengerszem-kapu",
   "tengerszem-hasadek",
   "tengerszem-tukor",
   "tengerszem-felulrol",
   "tengerszem-fal",
   "tengerszem-ut",
   "tengerszem-vissza",
   "tengerszem-goldyka",
   "tengerszem-alvas"
  ],
  "hu": {
   "name": "Megyer-hegyi tengerszem",
   "title": "A fordított világ",
   "story": [
    "Egy hosszú, köves úton mentünk fel, szőlők között. Félúton érdemes visszanézni: gyönyörű. *És legalább látszik, miért fáj a lábad.*",
    "Fent sziklafalak között ott a tó. Olyan sima volt a víze, hogy ha belenéztél, egy fordított világ nézett vissza: lent az ég, fejjel lefelé a fák. *Mi egyenesen álltunk, azt hiszem.*",
    "Pedig ezt nem a természet kezdte. A 15. századtól malomkövet fejtettek itt, kézi erővel, a végén évi 300-450 darabot. 1907-ben abbahagyták, a gödör megtelt vízzel. 2011-ben egy internetes szavazáson ez lett Magyarország legszebb természeti csodája. *Négyszáz év munka, és a természet vitte el a díjat.*",
    "Goldyka kölyökként végigcsinálta. A végén elaludt a gazdi karjában. *A fűminőség kiváló, a jelentést másnap írta meg.*"
   ],
   "why": "Mert itt az ég is lent van.",
   "knowTitle": "Jó tudni",
   "know": [
    "🅿️ 2017-ben még [lent, az út mellett](https://www.google.com/maps/search/?api=1&query=48.338616,21.579351) parkoltunk. Azóta van egy [rendes parkoló](https://www.google.com/maps/search/?api=1&query=48.351153,21.567217) jóval feljebb, légvonalban bő másfél kilométerrel közelebb. *Mi ezt gyalog tudtuk meg.*",
    "🥾 Zárt cipő kell. A tó 6,5 méter mély, a sziklák széle meredek.",
    "🪧 A tó körül 1,1 kilométeres tanösvény visz végig, táblákkal a malomkövekről."
   ]
  },
  "pl": {
   "name": "Morskie Oko na Megyer-hegy",
   "title": "Świat na opak",
   "story": [
    "Tak, tutaj też jest Morskie Oko. *I nie trzeba stać w kolejce.* Szliśmy pod górę długą, kamienistą drogą między winnicami. W połowie warto się obejrzeć: przepięknie. *I przynajmniej widać, dlaczego bolą was nogi.*",
    "Na górze, między skalnymi ścianami, jest jezioro. Woda była tak gładka, że kiedy się w nią spojrzało, patrzył na nas świat na opak: niebo na dole, drzewa do góry nogami. *My staliśmy prosto. Tak mi się wydaje.*",
    "A przecież to nie natura zaczęła. Od XV wieku ręcznie wykuwano tu kamienie młyńskie, pod koniec 300–450 sztuk rocznie. W 1907 roku przestano, a wyrobisko wypełniła woda. W 2011 roku w internetowym głosowaniu jezioro uznano za najpiękniejszy cud natury na Węgrzech. *Czterysta lat pracy, a nagrodę zgarnęła natura.*",
    "Goldyka jako szczeniak przeszła całą trasę. Na koniec zasnęła na rękach. *Jakość trawy doskonała, raport napisała następnego dnia.*"
   ],
   "why": "Bo tutaj nawet niebo jest na dole.",
   "knowTitle": "Warto wiedzieć",
   "know": [
    "🅿️ W 2017 roku parkowaliśmy jeszcze [na dole, przy drodze](https://www.google.com/maps/search/?api=1&query=48.338616,21.579351). Od tamtej pory powstał [porządny parking](https://www.google.com/maps/search/?api=1&query=48.351153,21.567217) dużo wyżej, w linii prostej ponad półtora kilometra bliżej. *My tę odległość poznaliśmy pieszo.*",
    "🥾 Potrzebne są pełne buty. Jezioro ma 6,5 metra głębokości, a krawędzie skał są strome.",
    "🪧 Wokół jeziora prowadzi ścieżka edukacyjna o długości 1,1 km, z tablicami o kamieniach młyńskich."
   ]
  },
  "en": {
   "name": "Megyer-hegy tarn",
   "title": "The upside-down world",
   "story": [
    "We walked up a long, stony road between the vineyards. Look back halfway: it’s beautiful. *And at least you can see why your legs hurt.*",
    "At the top, between walls of rock, lies the lake. The water was so smooth that when you looked into it, an upside-down world looked back: sky at the bottom, trees on their heads. *We were the right way up. I think.*",
    "And yet nature didn’t start this. From the 15th century millstones were cut here by hand, 300 to 450 a year towards the end. In 1907 they stopped, and the pit filled with water. In 2011 it was voted Hungary’s most beautiful natural wonder in an online poll. *Four hundred years of work, and nature took the prize.*",
    "Goldyka did the whole walk as a puppy. At the end she fell asleep in our arms. *Grass quality excellent; she wrote up the report the next day.*"
   ],
   "why": "Because here even the sky is down below.",
   "knowTitle": "Good to know",
   "know": [
    "🅿️ In 2017 we still parked [at the bottom, by the road](https://www.google.com/maps/search/?api=1&query=48.338616,21.579351). Since then a [proper car park](https://www.google.com/maps/search/?api=1&query=48.351153,21.567217) has appeared much higher up, over a kilometre and a half closer as the crow flies. *We learned that distance on foot.*",
    "🥾 You need proper shoes. The lake is 6.5 metres deep and the edges of the rocks are steep.",
    "🪧 A 1.1 km nature trail runs around the lake, with boards about the millstones."
   ]
  }
 }
];
// A képek mérete, leírása (alt) és képaláírása (cap) nyelvenként. big: van élesebb, …-nagy.webp változat is, ez csak nagyításkor töltődik le.
const PHOTOS = {
 "derenk": {
  "svg": true,
  "w": 800,
  "h": 560,
  "hu": {
   "alt": "Rajz: fehér kápolna egy erdei tisztáson, elöl somág piros bogyókkal",
   "cap": "Rajz: így képzelem, amíg oda nem érek"
  },
  "pl": {
   "alt": "Rysunek: biała kaplica na leśnej polanie, z przodu gałąź derenia z czerwonymi owocami",
   "cap": "Rysunek: tak to sobie wyobrażam, dopóki tam nie dotrę"
  },
  "en": {
   "alt": "Drawing: white chapel in a forest clearing, a branch of red cornelian cherries in front",
   "cap": "Drawing: how I picture it until I get there"
  }
 },
 "bogacs": {
  "svg": true,
  "w": 800,
  "h": 560,
  "hu": {
   "alt": "Rajz: esti pincesor a domboldalban, előtte gőzölgő medence, benne fürdőző borospohárral",
   "cap": "Rajz: pincesor és fürdő egy képen. A valóságban azért arrébb vannak."
  },
  "pl": {
   "alt": "Rysunek: wieczorem rząd piwniczek na zboczu, przed nimi parujący basen i kąpiący się z kieliszkiem wina",
   "cap": "Rysunek: piwniczki i kąpielisko na jednym obrazku. W rzeczywistości nie są tak blisko."
  },
  "en": {
   "alt": "Drawing: a row of cellars on a hillside at night, a steaming pool with a bather and a glass of wine",
   "cap": "Drawing: cellars and baths in one picture. In real life they are not this close."
  }
 },
 "cserepfalu": {
  "svg": true,
  "w": 800,
  "h": 560,
  "hu": {
   "alt": "Rajz: fehér sziklafal sötét üregekkel, előtte korlát, mellette útjelző tábla",
   "cap": "Rajz: Kisamerika, a kilátó és az útjelző"
  },
  "pl": {
   "alt": "Rysunek: biała ściana skalna z ciemnymi otworami, przed nią barierka, obok drogowskaz",
   "cap": "Rysunek: Kisamerika, wieża widokowa i drogowskaz"
  },
  "en": {
   "alt": "Drawing: white rock face with dark openings behind a barrier, a signpost beside it",
   "cap": "Drawing: Kisamerika, the lookout tower and the signpost"
  }
 },
 "templom-to": {
  "w": 1125,
  "h": 1000,
  "small": 800,
  "hu": {
   "alt": "Kéttornyú templom a tó partján, elöl elmosódott fűszálak",
   "cap": "A Jézus Szíve templom a Kavicsos-tónál, fűszál-magasságból"
  },
  "pl": {
   "alt": "Kościół z dwiema wieżami nad jeziorem, z przodu rozmyta trawa",
   "cap": "Kościół Najświętszego Serca Jezusowego nad jeziorem Kavicsos, z perspektywy trawy"
  },
  "en": {
   "alt": "Church with two towers on a lake shore, blurred grass in front",
   "cap": "The Church of the Sacred Heart by Kavicsos lake, from grass level"
  }
 },
 "templom": {
  "w": 995,
  "h": 1700,
  "small": 600,
  "hu": {
   "alt": "A templom homlokzata közelről, a bejárathoz lépcső és rámpa vezet",
   "cap": "Lépcső balra, rámpa jobbra"
  },
  "pl": {
   "alt": "Kościół z bliska, do wejścia prowadzą schody i podjazd",
   "cap": "Schody po lewej, podjazd po prawej"
  },
  "en": {
   "alt": "The church close up, with steps and a ramp to the entrance",
   "cap": "Steps on the left, ramp on the right"
  }
 },
 "kovesd-felirat": {
  "w": 1310,
  "h": 785,
  "small": 800,
  "hu": {
   "alt": "Nagy fehér MEZŐKÖVESD felirat egy téren, előtte szökőkút",
   "cap": "Kötelező szelfipont"
  },
  "pl": {
   "alt": "Duży biały napis MEZŐKÖVESD na placu, przed nim fontanna",
   "cap": "Obowiązkowe miejsce na selfie"
  },
  "en": {
   "alt": "Large white MEZŐKÖVESD letters on a square with a fountain in front",
   "cap": "The compulsory selfie spot"
  }
 },
 "kutyak": {
  "w": 1070,
  "h": 920,
  "small": 800,
  "hu": {
   "alt": "Két mopsz és egy fekete tacskó egymás mellett a szőnyegen",
   "cap": "Szerkesztőségi értekezlet: Goldyka, Archie és Buksi. Határozat: séta."
  },
  "pl": {
   "alt": "Dwa mopsy i czarny jamnik obok siebie na dywanie",
   "cap": "Zebranie redakcji: Goldyka, Archie i Buksi. Decyzja: spacer."
  },
  "en": {
   "alt": "Two pugs and a black dachshund side by side on a rug",
   "cap": "Editorial meeting: Goldyka, Archie and Buksi. Decision: walk."
  }
 },
 "mopszgaleria": {
  "w": 1600,
  "h": 428,
  "small": 800,
  "hu": {
   "alt": "Nyolc fotó mopszokról a zöld fűben",
   "cap": "Városfotók: 3. Kutyafotók: folytatása következik."
  },
  "pl": {
   "alt": "Osiem zdjęć mopsów na zielonej trawie",
   "cap": "Zdjęcia miasta: 3. Zdjęcia psów: ciąg dalszy nastąpi."
  },
  "en": {
   "alt": "Eight photos of pugs on green grass",
   "cap": "Photos of the town: 3. Photos of the dogs: to be continued."
  }
 },
 "buksi": {
  "w": 920,
  "h": 740,
  "small": 800,
  "hu": {
   "alt": "Fekete tacskó közelről, kérlelő szemmel",
   "cap": "Buksi várja a képeket. És a vacsorát."
  },
  "pl": {
   "alt": "Czarny jamnik z bliska, z proszącym spojrzeniem",
   "cap": "Buksi czeka na zdjęcia. I na kolację."
  },
  "en": {
   "alt": "Black dachshund close up with pleading eyes",
   "cap": "Buksi is waiting for your photos. And for dinner."
  }
 },
 "kaptarko": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kúp alakú, szürke szikla, oldalában kifaragott fülkékkel",
   "cap": "Kaptárkő a Vén-hegyen"
  },
  "pl": {
   "alt": "Stożkowata szara skała z wykutymi niszami",
   "cap": "Kamień ulowy na wzgórzu Vén-hegy"
  },
  "en": {
   "alt": "Cone-shaped grey rock with niches carved into its side",
   "cap": "A beehive stone on Vén-hegy hill"
  }
 },
 "fa-kilato": {
  "w": 1125,
  "h": 1640,
  "small": 600,
  "hu": {
   "alt": "Magas fakilátó, tetején magyar zászlóval",
   "cap": "A fakilátó a Nagyvölgy-tetőn"
  },
  "pl": {
   "alt": "Wysoka drewniana wieża widokowa z węgierską flagą",
   "cap": "Drewniana wieża na Nagyvölgy-tető"
  },
  "en": {
   "alt": "Tall wooden lookout tower with a Hungarian flag on top",
   "cap": "The wooden tower on Nagyvölgy-tető"
  }
 },
 "ko-kilato": {
  "w": 1125,
  "h": 1640,
  "small": 600,
  "hu": {
   "alt": "Kerek kőtorony kék korláttal a tetején",
   "cap": "A kőkilátó, pár lépéssel arrébb"
  },
  "pl": {
   "alt": "Okrągła kamienna wieża z niebieską barierką na szczycie",
   "cap": "Kamienna wieża, parę kroków dalej"
  },
  "en": {
   "alt": "Round stone tower with a blue railing on top",
   "cap": "The stone tower, a few steps away"
  }
 },
 "szomolya-felirat": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "SZOMOLYA felirat egy füves dombon, felette két óriás cseresznye",
   "cap": "Itt a cseresznye a főnök"
  },
  "pl": {
   "alt": "Napis SZOMOLYA na trawiastym wzgórku, nad nim dwie wielkie czereśnie",
   "cap": "Tu rządzi czereśnia"
  },
  "en": {
   "alt": "SZOMOLYA sign on a grassy mound with two giant cherries above",
   "cap": "The cherry is in charge here"
  }
 },
 "tanosveny-kapu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fakapu „Kaptárkő tanösvény” felirattal, mögötte fémlépcső",
   "cap": "A tanösvény kapuja: innen jönnek a lépcsők"
  },
  "pl": {
   "alt": "Drewniana brama z napisem „Kaptárkő tanösvény”, za nią metalowe schody",
   "cap": "Brama ścieżki: stąd zaczynają się schody"
  },
  "en": {
   "alt": "Wooden gate reading “Kaptárkő tanösvény” with metal steps behind it",
   "cap": "The trail gate: this is where the steps begin"
  }
 },
 "barlanghaz": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fehér sziklába vájt házak ablakokkal és ajtókkal, tetejükön fű nő",
   "cap": "Barlanglakások a Pocemben"
  },
  "pl": {
   "alt": "Domy wykute w białej skale, z oknami i drzwiami, na dachu rośnie trawa",
   "cap": "Domy wykute w skale w Pocem"
  },
  "en": {
   "alt": "Houses carved into white rock, with windows and doors and grass on top",
   "cap": "Cave houses in Pocem"
  }
 },
 "barlang-panorama": {
  "big": 2000,
  "w": 1600,
  "h": 488,
  "small": 800,
  "hu": {
   "alt": "Barlangterem széles képe kemencével, padokkal és rácsos ablakkal",
   "cap": "Jobbra a kemence, amelyik visszanéz"
  },
  "pl": {
   "alt": "Szeroki widok jaskiniowej izby z piecem, ławami i kratowanym oknem",
   "cap": "Po prawej piec, który na was patrzy"
  },
  "en": {
   "alt": "Wide view of a cave room with a stove, benches and a lattice window",
   "cap": "On the right, the stove that looks back"
  }
 },
 "fonohaz": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fehérre meszelt barlangszoba hosszú faasztallal",
   "cap": "Bent is minden kőből van, csak a bútor nem"
  },
  "pl": {
   "alt": "Pobielona izba w skale z długim drewnianym stołem",
   "cap": "W środku też wszystko jest z kamienia, oprócz mebli"
  },
  "en": {
   "alt": "Whitewashed cave room with a long wooden table",
   "cap": "Inside, everything is stone except the furniture"
  }
 },
 "to": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Tó fodrozódó vízzel, partján fák, a távolban hegyek",
   "cap": "A bogácsi tó, háttérben a Bükk"
  },
  "pl": {
   "alt": "Jezioro z drobnymi falami, drzewa na brzegu, w oddali góry",
   "cap": "Jezioro w Bogácsu, w tle Góry Bukowe"
  },
  "en": {
   "alt": "Lake with rippling water, trees on the shore and hills far away",
   "cap": "Bogács lake with the Bükk mountains behind"
  }
 },
 "to-bukk": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Csendes tó, mögötte dombok és a Bükk kék vonulata",
   "cap": "Program: ülni és nézni"
  },
  "pl": {
   "alt": "Spokojne jezioro, za nim wzgórza i niebieskie pasmo Gór Bukowych",
   "cap": "Program: siedzieć i patrzeć"
  },
  "en": {
   "alt": "Calm lake with hills and the blue line of the Bükk behind",
   "cap": "Programme: sit and look"
  }
 },
 "tukor": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Erdei út fölött felhős ég, amely tükörképként megjelenik a víz felszínén",
   "cap": "Ugyanaz a völgy, kétszer"
  },
  "pl": {
   "alt": "Niebo z chmurami nad leśną drogą, odbite w wodzie jak w lustrze",
   "cap": "Ta sama dolina, dwa razy"
  },
  "en": {
   "alt": "Cloudy sky above a forest road, mirrored in the water",
   "cap": "The same valley, twice"
  }
 },
 "dombormu": {
  "w": 1125,
  "h": 1560,
  "small": 600,
  "hu": {
   "alt": "Szürke dombormű: férfi virágot nyújt egy nőnek, köztük gyerek",
   "cap": "A neandervölgyi család. Borsos István domborműve, 1998"
  },
  "pl": {
   "alt": "Szara płaskorzeźba: mężczyzna podaje kobiecie kwiat, między nimi dziecko",
   "cap": "Rodzina neandertalczyków. Płaskorzeźba: István Borsos, 1998"
  },
  "en": {
   "alt": "Grey relief: a man offers a woman a flower, a child stands between them",
   "cap": "The Neanderthal family. Relief by István Borsos, 1998"
  }
 },
 "kofejto": {
  "big": 1880,
  "w": 1600,
  "h": 591,
  "small": 800,
  "hu": {
   "alt": "Széles, szürke és vöröses sziklafal, előtte kövek és fű",
   "cap": "A félbehagyott kőfejtő nappal"
  },
  "pl": {
   "alt": "Szeroka szaro-czerwona ściana skalna, przed nią kamienie i trawa",
   "cap": "Porzucony kamieniołom w dzień"
  },
  "en": {
   "alt": "Wide grey and reddish rock face with stones and grass in front",
   "cap": "The abandoned quarry by day"
  }
 },
 "csillagok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Csillagos égbolt, alul a domb fekete körvonala, középen egy nagyon fényes pont",
   "cap": "És a völgy éjjel"
  },
  "pl": {
   "alt": "Rozgwieżdżone niebo, na dole czarny zarys wzgórza, pośrodku bardzo jasny punkt",
   "cap": "A dolina nocą"
  },
  "en": {
   "alt": "Starry sky with the black outline of a hill and one very bright point",
   "cap": "And the valley at night"
  }
 },
 "donat": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kőszobor oszlopon naplementében, narancssárga és lila ég alatt, a völgyben a falu házai",
   "cap": "Szent Donát munkaidőben"
  },
  "pl": {
   "alt": "Kamienna figura na kolumnie o zachodzie słońca, pod pomarańczowo-fioletowym niebem, w dolinie domy wsi",
   "cap": "Święty Donat w godzinach pracy"
  },
  "en": {
   "alt": "Stone statue on a column at sunset under an orange and purple sky, village houses in the valley",
   "cap": "Saint Donatus during working hours"
  }
 },
 "daroc-barlangok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Domboldalba vájt barlanglakások ajtókkal és ablakokkal, fölöttük fakilátó és magyar zászló",
   "cap": "Lent a lakások, fent a kilátó"
  },
  "pl": {
   "alt": "Domy wykute w zboczu, z drzwiami i oknami, nad nimi drewniana wieża widokowa i węgierska flaga",
   "cap": "Na dole mieszkania, na górze wieża"
  },
  "en": {
   "alt": "Cave homes with doors and windows carved into a hillside, a wooden lookout tower and a Hungarian flag above",
   "cap": "Homes below, lookout above"
  }
 },
 "daroc-kilato": {
  "w": 1200,
  "h": 1668,
  "small": 600,
  "hu": {
   "alt": "Nyolcszögletű, emeletes fakilátó színes kővel burkolt alapon, a boltíves aljában asztalok és padok",
   "cap": "A kilátó. Az aljában is lehet ülni."
  },
  "pl": {
   "alt": "Ośmiokątna drewniana wieża widokowa na podstawie z kolorowego kamienia, pod łukiem stoły i ławki",
   "cap": "Wieża. Na dole też można usiąść."
  },
  "en": {
   "alt": "Octagonal wooden lookout tower on a base of coloured stone, with tables and benches under the arch",
   "cap": "The tower. You can sit at the bottom too."
  }
 },
 "daroc-belso": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Barlanglakás belseje narancsszínű falmaradványokkal, két ablakkal és kilátással a fákra",
   "cap": "Volt, aki narancssárgára festette a nappalit"
  },
  "pl": {
   "alt": "Wnętrze domu w skale z resztkami pomarańczowej farby, dwoma oknami i widokiem na drzewa",
   "cap": "Ktoś pomalował salon na pomarańczowo"
  },
  "en": {
   "alt": "Inside a cave home with remains of orange paint, two windows and a view of the trees",
   "cap": "Somebody painted the living room orange"
  }
 },
 "daroc-tuzhely": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kőbe vájt tűzhely egy meszelt falú barlangkonyhában, fölötte kormos mennyezet",
   "cap": "Beépített konyha, szó szerint"
  },
  "pl": {
   "alt": "Palenisko wykute w skale, w kuchni o bielonych ścianach, nad nim okopcony sufit",
   "cap": "Kuchnia w zabudowie, dosłownie"
  },
  "en": {
   "alt": "Hearth carved into the rock in a whitewashed cave kitchen, with a sooty ceiling above",
   "cap": "A fitted kitchen, literally"
  }
 },
 "daroc-panorama": {
  "big": 2000,
  "w": 1600,
  "h": 469,
  "small": 800,
  "hu": {
   "alt": "Mohos sziklafal több barlanglakás bejáratával, az egyik nyílásban vöröses festett fal",
   "cap": "Egy utca, ahol a házszám a sziklára került volna"
  },
  "pl": {
   "alt": "Omszała skalna ściana z wejściami do kilku domów, w jednym widać czerwonawą ścianę",
   "cap": "Ulica, na której numer domu wisiałby na skale"
  },
  "en": {
   "alt": "Mossy rock face with the entrances of several cave homes, a reddish painted wall showing in one",
   "cap": "A street where the house number would go on the rock"
  }
 },
 "daroc-falu": {
  "big": 2000,
  "w": 1600,
  "h": 621,
  "small": 800,
  "hu": {
   "alt": "Széles kilátás a dombtetőről: piros tetős falu templommal, elöl magyar zászló és a fehér szobor",
   "cap": "Tibolddaróc a kilátóból"
  },
  "pl": {
   "alt": "Szeroki widok ze wzgórza: wieś z czerwonymi dachami i kościołem, z przodu węgierska flaga i biała figura",
   "cap": "Tibolddaróc z wieży widokowej"
  },
  "en": {
   "alt": "Wide view from the hilltop: a village of red roofs with a church, a Hungarian flag and the white statue in front",
   "cap": "Tibolddaróc from the lookout"
  }
 },
 "onod": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Piros cseréptetős, vaskos kőbástya lőrésekkel, a zöld várárok szélén",
   "cap": "Az egyetlen megmaradt bástya"
  },
  "pl": {
   "alt": "Masywna kamienna baszta z czerwonym dachem i strzelnicami, nad zieloną fosą",
   "cap": "Jedyna ocalała baszta"
  },
  "en": {
   "alt": "A stout stone bastion with a red tiled roof and gun ports above a green moat",
   "cap": "The only bastion left standing"
  }
 },
 "onod-udvar": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kavicsos udvar alacsony kőfalak között, a végében boltíves ajtó a bástyán",
   "cap": "Erre tessék, nyitva van"
  },
  "pl": {
   "alt": "Żwirowy dziedziniec między niskimi murami, na końcu łukowe drzwi baszty",
   "cap": "Proszę wejść, otwarte"
  },
  "en": {
   "alt": "Gravel yard between low stone walls leading to the arched door of the bastion",
   "cap": "This way, it’s open"
  }
 },
 "onod-tabla": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fekete emléktábla arany betűkkel a kőfalon, rajta az 1707-es országgyűlés és az „Eb ura fakó” kiáltás",
   "cap": "A felmondólevél"
  },
  "pl": {
   "alt": "Czarna tablica ze złotymi literami o sejmie z 1707 roku i okrzyku „Eb ura fakó”",
   "cap": "Wypowiedzenie na piśmie"
  },
  "en": {
   "alt": "Black plaque with gold lettering about the 1707 diet and the cry “Eb ura fakó”",
   "cap": "The letter of dismissal"
  }
 },
 "onod-lepcso": {
  "w": 1200,
  "h": 2133,
  "small": 600,
  "hu": {
   "alt": "Csigalépcső egy boltíves, fehérre meszelt teremben, téglapadlóval",
   "cap": "Fel a padlásra"
  },
  "pl": {
   "alt": "Kręcone schody w sklepionej, bielonej sali z ceglaną podłogą",
   "cap": "Na górę, pod dach"
  },
  "en": {
   "alt": "Spiral staircase in a vaulted whitewashed room with a brick floor",
   "cap": "Up to the roof space"
  }
 },
 "onod-teto": {
  "w": 1200,
  "h": 2133,
  "small": 600,
  "hu": {
   "alt": "A bástya tetőszerkezete belülről: középen egy oszlop, amelyből legyezőként ágaznak szét a gerendák",
   "cap": "Fejjel lefelé fordított esernyő"
  },
  "pl": {
   "alt": "Więźba dachowa od środka: z jednego słupa rozchodzą się belki jak wachlarz",
   "cap": "Parasol dla baszty"
  },
  "en": {
   "alt": "The roof from inside: beams fanning out from a single central post",
   "cap": "An umbrella for a bastion"
  }
 },
 "onod-falak": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Magas kőfal a fák között, a tetején fű és romos téglafal",
   "cap": "A többi bástyából ennyi maradt"
  },
  "pl": {
   "alt": "Wysoki kamienny mur wśród drzew, na nim trawa i ruiny z cegły",
   "cap": "Tyle zostało z reszty"
  },
  "en": {
   "alt": "A tall stone wall among trees, with grass and brick ruins on top",
   "cap": "What is left of the rest"
  }
 },
 "onod-goldyka": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mopsz hason elterülve a vörös téglapadlón",
   "cap": "Goldyka elfoglalta a várat. A török is így csinálta, csak hangosabban."
  },
  "pl": {
   "alt": "Mops rozpłaszczony na czerwonej ceglanej podłodze",
   "cap": "Goldyka zdobyła zamek. Turcy robili to głośniej."
  },
  "en": {
   "alt": "A pug lying flat on a red brick floor",
   "cap": "Goldyka has taken the castle. The Ottomans were louder about it."
  }
 },
 "muhi": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Hosszú fapalló vezet egy dombhoz, amelyen tucatnyi megdőlt fakereszt áll, középen magas kettős kereszttel",
   "cap": "A muhi emlékhely"
  },
  "pl": {
   "alt": "Długi drewniany pomost prowadzi do kopca z dziesiątkami pochylonych krzyży i wysokim podwójnym krzyżem pośrodku",
   "cap": "Miejsce pamięci w Muhi"
  },
  "en": {
   "alt": "A long wooden walkway leads to a mound covered in leaning wooden crosses, with a tall double cross in the middle",
   "cap": "The memorial at Muhi"
  }
 },
 "muhi-domb": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Megdőlt fakeresztek a domb gerincén, a kék ég előtt",
   "cap": "Mint egy szétvert sereg"
  },
  "pl": {
   "alt": "Pochylone drewniane krzyże na grzbiecie kopca, na tle nieba",
   "cap": "Jak rozbite wojsko"
  },
  "en": {
   "alt": "Leaning wooden crosses along the top of the mound against the sky",
   "cap": "Like a scattered army"
  }
 },
 "muhi-mely": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kilátás felfelé egy mély, kővel bélelt gödörből, középen oszlop a kettős kereszttel, körben az ég",
   "cap": "A domb belseje. Innen csak az eget látni."
  },
  "pl": {
   "alt": "Widok w górę z głębokiego, wyłożonego kamieniem dołu: kolumna z podwójnym krzyżem i niebo",
   "cap": "Wnętrze kopca. Stąd widać tylko niebo."
  },
  "en": {
   "alt": "Looking up from a deep stone-lined pit to a column with the double cross and the sky",
   "cap": "Inside the mound. All you see is sky."
  }
 },
 "muhi-kereszt": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Fából faragott feszület, mögötte a domb a keresztekkel és a fapalló",
   "cap": "Faragott feszület a domb lábánál"
  },
  "pl": {
   "alt": "Rzeźbiony drewniany krucyfiks, za nim kopiec z krzyżami i pomost",
   "cap": "Rzeźbiony krucyfiks u stóp kopca"
  },
  "en": {
   "alt": "Carved wooden crucifix with the mound of crosses and the walkway behind",
   "cap": "A carved crucifix at the foot of the mound"
  }
 },
 "muhi-kopjafa": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Faragott faoszlop, rajta piros-fehér-zöld szalagok és koszorúk",
   "cap": "A szalagokat ma is hozzák"
  },
  "pl": {
   "alt": "Rzeźbiony drewniany słup z wieńcami i czerwono-biało-zielonymi wstążkami",
   "cap": "Wstążki przynosi się do dziś"
  },
  "en": {
   "alt": "Carved wooden post with wreaths and red, white and green ribbons",
   "cap": "People still bring ribbons"
  }
 },
 "muhi-kalman": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fémkeretes emléktábla: a gödöllői premontreiek állították Kálmán hercegnek 2000-ben",
   "cap": "Kálmán herceg táblája"
  },
  "pl": {
   "alt": "Tablica pamiątkowa księcia Kolomana, ufundowana w 2000 roku przez premonstratensów z Gödöllő",
   "cap": "Tablica księcia Kolomana"
  },
  "en": {
   "alt": "Plaque to Prince Coloman, placed in 2000 by the Premonstratensians of Gödöllő",
   "cap": "Prince Coloman’s plaque"
  }
 },
 "muhi-goldyka": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mopsz fekszik a fapallón, mohos kövek mellett",
   "cap": "Goldyka félúton pihenőt kért"
  },
  "pl": {
   "alt": "Mops leży na drewnianym pomoście obok omszałych kamieni",
   "cap": "Goldyka w połowie drogi poprosiła o przerwę"
  },
  "en": {
   "alt": "A pug lying on the wooden walkway beside mossy stones",
   "cap": "Goldyka asked for a break halfway"
  }
 },
 "muhi-tetejen": {
  "w": 1600,
  "h": 918,
  "small": 800,
  "hu": {
   "alt": "A domb tetején korlát és kőfal veszi körül a mélyedést, fölötte a kettős kereszt a haranggal",
   "cap": "Fent, a harang alatt"
  },
  "pl": {
   "alt": "Na szczycie kopca zagłębienie otoczone kamiennym murem i barierką, nad nim podwójny krzyż z dzwonem",
   "cap": "Na górze, pod dzwonem"
  },
  "en": {
   "alt": "The top of the mound: a railing and stone wall around the pit, the double cross with its bell above",
   "cap": "At the top, beneath the bell"
  }
 },
 "muhi-rozsa": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Piros rózsabimbó közelről, mögötte elmosódva a keresztes domb",
   "cap": "A keresztek előtt rózsák nyílnak"
  },
  "pl": {
   "alt": "Pąk czerwonej róży z bliska, w tle rozmyty kopiec z krzyżami",
   "cap": "Przed krzyżami kwitną róże"
  },
  "en": {
   "alt": "Close-up of a red rosebud with the mound of crosses blurred behind",
   "cap": "Roses bloom in front of the crosses"
  }
 },
 "kisgyor": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Korona alakú, háromszintes fakilátó faragott oszlopokkal, a bejárat mellett biciklik",
   "cap": "A Szent Korona-kilátó. Tényleg korona van a tetején."
  },
  "pl": {
   "alt": "Trzypoziomowa drewniana wieża widokowa zwieńczona koroną, przy wejściu rowery",
   "cap": "Wieża Świętej Korony. Naprawdę ma koronę."
  },
  "en": {
   "alt": "Three-level wooden lookout tower topped with a crown, bicycles by the door",
   "cap": "The Holy Crown tower. It really does wear a crown."
  }
 },
 "kisgyor-betlehem": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Életnagyságú fa betlehem szabad téren, fészerrel, faragott alakokkal és kis tornyokkal, nyári zöldben",
   "cap": "Karácsony, augusztusban"
  },
  "pl": {
   "alt": "Drewniana szopka naturalnej wielkości pod gołym niebem, wśród letniej zieleni",
   "cap": "Boże Narodzenie w sierpniu"
  },
  "en": {
   "alt": "Life-size wooden nativity scene outdoors, surrounded by summer greenery",
   "cap": "Christmas in August"
  }
 },
 "kisgyor-kiralyok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "A három király fából faragva, az egyik mögött bicikli támaszkodik",
   "cap": "Napkeletről, két keréken"
  },
  "pl": {
   "alt": "Trzej królowie wyrzeźbieni w drewnie, za jednym stoi oparty rower",
   "cap": "Ze Wschodu, na dwóch kółkach"
  },
  "en": {
   "alt": "The Three Kings carved in wood, a bicycle leaning behind one of them",
   "cap": "From the East, on two wheels"
  }
 },
 "kisgyor-istvan": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Szakállas király faragott faszobra palástban, kezében kettős keresztes bottal",
   "cap": "Szent István, az első"
  },
  "pl": {
   "alt": "Drewniana rzeźba brodatego króla w płaszczu, z laską zakończoną podwójnym krzyżem",
   "cap": "Święty Stefan, pierwszy król"
  },
  "en": {
   "alt": "Wooden statue of a bearded king in a cloak holding a staff with a double cross",
   "cap": "Saint Stephen, the first king"
  }
 },
 "kisgyor-andras": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Koronás király faragott faszobra, kezében tekerccsel",
   "cap": "II. András, Szent Kinga nagyapja"
  },
  "pl": {
   "alt": "Drewniana rzeźba króla w koronie, ze zwojem w dłoni",
   "cap": "Andrzej II, dziadek świętej Kingi"
  },
  "en": {
   "alt": "Wooden statue of a crowned king holding a scroll",
   "cap": "Andrew II, grandfather of Saint Kinga"
  }
 },
 "kisgyor-lepcso": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "A kilátó fa csigalépcsője alulról nézve",
   "cap": "Felfelé csak egy irány van"
  },
  "pl": {
   "alt": "Drewniane kręcone schody wieży widziane od dołu",
   "cap": "W górę prowadzi tylko jedna droga"
  },
  "en": {
   "alt": "The tower’s wooden spiral staircase seen from below",
   "cap": "Only one way up"
  }
 },
 "kisgyor-harang": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Faragott fa harangláb zsindelyes csúccsal, muskátlikkal",
   "cap": "A harangláb a falu közepén"
  },
  "pl": {
   "alt": "Rzeźbiona drewniana dzwonnica z gontowym hełmem i pelargoniami",
   "cap": "Dzwonnica w środku wsi"
  },
  "en": {
   "alt": "Carved wooden belfry with a shingled spire and flowers",
   "cap": "The belfry in the middle of the village"
  }
 },
 "kisgyor-56": {
  "w": 1600,
  "h": 1011,
  "small": 800,
  "hu": {
   "alt": "Két faragott faszobor a fák alatt, az 1956-os emlékhelyen",
   "cap": "Az 1956-os emlékhely"
  },
  "pl": {
   "alt": "Dwie drewniane rzeźby pod drzewami w miejscu pamięci 1956 roku",
   "cap": "Miejsce pamięci 1956 roku"
  },
  "en": {
   "alt": "Two carved wooden sculptures under the trees at the 1956 memorial",
   "cap": "The 1956 memorial"
  }
 },
 "kisgyor-oszlop": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Hosszú hajú férfi alakja a harangláb oszlopába faragva, korsóval",
   "cap": "Itt az oszlopnak is arca van"
  },
  "pl": {
   "alt": "Postać długowłosego mężczyzny z dzbanem wyrzeźbiona w słupie dzwonnicy",
   "cap": "Tu nawet słup ma twarz"
  },
  "en": {
   "alt": "A long-haired man with a jug carved into a post of the belfry",
   "cap": "Even the posts have faces here"
  }
 },
 "kisgyor-panorama": {
  "w": 1600,
  "h": 702,
  "small": 800,
  "big": 2000,
  "hu": {
   "alt": "Széles kilátás a toronyból: erdős hegyoldal, a távolban a síkság, lent a kavicsos parkoló",
   "cap": "A kilátás. Balra lent a parkoló, ennél közelebb nem lehet."
  },
  "pl": {
   "alt": "Szeroki widok z wieży: zalesione zbocze, w oddali równina, na dole żwirowy parking",
   "cap": "Widok z wieży. Na dole parking, bliżej się nie da."
  },
  "en": {
   "alt": "Wide view from the tower: wooded slope, the plain in the distance, the gravel car park below",
   "cap": "The view. That’s the car park below, it doesn’t get any closer."
  }
 },
 "ujmassa-koho": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kőből rakott, szögletes régi kohó egy erdei tisztáson, felülről",
   "cap": "A kohó, ami miatt minden elkezdődött"
  },
  "pl": {
   "alt": "Stary kamienny piec hutniczy na leśnej polanie, widziany z góry",
   "cap": "Piec, od którego wszystko się zaczęło"
  },
  "en": {
   "alt": "Old square stone furnace in a forest clearing, seen from above",
   "cap": "The furnace that started it all"
  }
 },
 "ujmassa-vizikerek": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fa vízikerék egy sötétbarna deszkaépület oldalán, mellette fakorlát",
   "cap": "A vízikerék. A tábla szerint a korlátra mászni életveszélyes."
  },
  "pl": {
   "alt": "Drewniane koło wodne przy ciemnobrązowym budynku z desek",
   "cap": "Koło wodne. Tablica ostrzega, że wspinanie się na barierkę grozi śmiercią."
  },
  "en": {
   "alt": "Wooden waterwheel on the side of a dark brown timber building",
   "cap": "The waterwheel. The sign says climbing the railing is life-threatening."
  }
 },
 "ujmassa-muhely": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Régi kovácsműhely három kovácsfigurával, üllőkkel és fogókkal, hátul egy fűnyíró",
   "cap": "Három kovács és egy fűnyíró"
  },
  "pl": {
   "alt": "Stara kuźnia z trzema figurami kowali, kowadłami i szczypcami, w głębi kosiarka",
   "cap": "Trzech kowali i jedna kosiarka"
  },
  "en": {
   "alt": "Old smithy with three blacksmith figures, anvils and tongs, a lawnmower at the back",
   "cap": "Three blacksmiths and a lawnmower"
  }
 },
 "ujmassa-szarvasbogar": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Szarvasbogár alakú öntöttvas csizmahúzó egy múzeumi tárlóban",
   "cap": "Szarvasbogár, foglalkozása: csizmahúzó"
  },
  "pl": {
   "alt": "Żeliwny przyrząd do ściągania butów w kształcie jelonka rogacza w muzealnej gablocie",
   "cap": "Jelonek rogacz, z zawodu ściągacz butów"
  },
  "en": {
   "alt": "Cast-iron bootjack in the shape of a stag beetle in a museum case",
   "cap": "A stag beetle, bootjack by profession"
  }
 },
 "ujmassa-modell": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "A kohó makettje a múzeumban, körülötte gerendák és apró udvar",
   "cap": "A kohó kicsiben, a múzeumban"
  },
  "pl": {
   "alt": "Makieta pieca w muzeum, wokół belki i małe podwórze",
   "cap": "Piec w miniaturze, w muzeum"
  },
  "en": {
   "alt": "Model of the furnace in the museum, with beams and a tiny yard around it",
   "cap": "The furnace in miniature, in the museum"
  }
 },
 "hamori-csonakok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Színes evezős csónakok a zöld vizű tavon, kétoldalt faágak",
   "cap": "Délutáni műszak a tavon"
  },
  "pl": {
   "alt": "Kolorowe łódki wiosłowe na zielonym jeziorze, po bokach gałęzie",
   "cap": "Popołudniowa zmiana na jeziorze"
  },
  "en": {
   "alt": "Colourful rowing boats on a green lake, framed by branches",
   "cap": "The afternoon shift on the lake"
  }
 },
 "hamori-tukor": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Zöld víztükör, benne az erdős, sziklás hegyoldal tükörképe",
   "cap": "A hegy itt kétszer van meg"
  },
  "pl": {
   "alt": "Zielona tafla jeziora, w której odbija się zalesione, skaliste zbocze",
   "cap": "Tutaj góra jest w dwóch egzemplarzach"
  },
  "en": {
   "alt": "Green lake surface reflecting the rocky, wooded hillside",
   "cap": "Here you get the hill twice"
  }
 },
 "hamori-palota": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Sárga csónak a tavon, a lombok között a palota tornya látszik",
   "cap": "Keressétek a palotát a levelek között"
  },
  "pl": {
   "alt": "Żółta łódka na jeziorze, między liśćmi widać wieżę pałacu",
   "cap": "Znajdźcie pałac między liśćmi"
  },
  "en": {
   "alt": "Yellow boat on the lake, the palace tower showing through the leaves",
   "cap": "Find the palace among the leaves"
  }
 },
 "zsofia-kilato": {
  "w": 1440,
  "h": 810,
  "small": 800,
  "hu": {
   "alt": "Erdős hegytető, a fák fölött egy kilátótorony teteje látszik",
   "cap": "A Zsófia-kilátó, ahogy mi láttuk: lentről"
  },
  "pl": {
   "alt": "Zalesiony szczyt, nad drzewami widać czubek wieży widokowej",
   "cap": "Wieża Zsófia tak, jak ją widzieliśmy: z dołu"
  },
  "en": {
   "alt": "Wooded hilltop with the top of a lookout tower above the trees",
   "cap": "The Zsófia tower as we saw it: from below"
  }
 },
 "lillafured-palota": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kastélyszerű szálloda zöld tetejű toronnyal, előtte autók",
   "cap": "A palota. Az autók nem a korszakból valók."
  },
  "pl": {
   "alt": "Hotel przypominający zamek, z wieżą o zielonym dachu, przed nim samochody",
   "cap": "Pałac. Samochody nie są z epoki."
  },
  "en": {
   "alt": "Castle-like hotel with a green-roofed tower, cars in front",
   "cap": "The palace. The cars are not from the period."
  }
 },
 "lillafured-varfal": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Magas kőfal kerek bástyával, mögötte a szálloda tornya",
   "cap": "Várfal, ami sosem látott ostromot"
  },
  "pl": {
   "alt": "Wysoki kamienny mur z okrągłą basztą, za nim wieża hotelu",
   "cap": "Mury, które nigdy nie widziały oblężenia"
  },
  "en": {
   "alt": "High stone wall with a round bastion, the hotel tower behind it",
   "cap": "Castle walls that never saw a siege"
  }
 },
 "lillafured-fuggokert": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Tarka, mintás virágágyás a függőkertben, körülötte sétány",
   "cap": "A függőkert. Valakinek ezt mind locsolnia kell."
  },
  "pl": {
   "alt": "Kolorowy, wzorzysty kwietnik w wiszących ogrodach, wokół alejka",
   "cap": "Wiszące ogrody. Ktoś to wszystko musi podlewać."
  },
  "en": {
   "alt": "Colourful patterned flower bed in the hanging gardens, with a path around it",
   "cap": "The hanging gardens. Somebody has to water all this."
  }
 },
 "lillafured-vizeses": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Magas, vékony vízesés zuhan le egy mohás sziklafalon",
   "cap": "A vízesés, amit ide kellett terelni"
  },
  "pl": {
   "alt": "Wysoki, wąski wodospad na omszałej skale",
   "cap": "Wodospad, który trzeba było tu skierować"
  },
  "en": {
   "alt": "Tall, thin waterfall running down a mossy rock face",
   "cap": "The waterfall that had to be led here"
  }
 },
 "lillafured-patak": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Kőmederben futó patak kis zúgókkal a fák alatt",
   "cap": "A patak, mielőtt híres lesz"
  },
  "pl": {
   "alt": "Potok w kamiennym korycie z małymi progami, pod drzewami",
   "cap": "Potok, zanim stanie się sławny"
  },
  "en": {
   "alt": "Stream running over small steps in a stone channel under the trees",
   "cap": "The stream before it becomes famous"
  }
 },
 "lillafured-kisvasut": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Vasúti híd betonlábakon a zöld erdőben",
   "cap": "A lillafüredi kisvasút hídja az erdőben"
  },
  "pl": {
   "alt": "Most kolejowy na betonowych filarach w zielonym lesie",
   "cap": "Most leśnej kolejki z Lillafüred"
  },
  "en": {
   "alt": "Railway bridge on concrete pillars in a green forest",
   "cap": "The Lillafüred forest railway’s bridge in the woods"
  }
 },
 "lillafured-kapu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Boltíves kőkapu csapóráccsal, mögötte napsütötte sétány",
   "cap": "A kapu, amin mindenki átjut ostrom nélkül"
  },
  "pl": {
   "alt": "Kamienna brama z kratą, za nią słoneczna alejka",
   "cap": "Brama, przez którą każdy przejdzie bez oblężenia"
  },
  "en": {
   "alt": "Arched stone gate with a portcullis, a sunny path beyond",
   "cap": "The gate everyone gets through without a siege"
  }
 },
 "lillafured-barlang": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kőfal „Szent István-barlang” felirattal, mellette rácsos kapu",
   "cap": "A Szent István-barlang bejárata"
  },
  "pl": {
   "alt": "Kamienny mur z napisem „Szent István-barlang”, obok zakratowana brama",
   "cap": "Wejście do Jaskini Świętego Stefana"
  },
  "en": {
   "alt": "Stone wall with the words “Szent István-barlang” beside a barred gate",
   "cap": "The entrance to St Stephen’s Cave"
  }
 },
 "szentkereszt-falu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Piros tetős falu a dombok között, elöl száraz fűvel borított rét",
   "cap": "Bükkszentkereszt a rétről"
  },
  "pl": {
   "alt": "Wieś z czerwonymi dachami między wzgórzami, z przodu łąka z suchą trawą",
   "cap": "Bükkszentkereszt widziany z łąki"
  },
  "en": {
   "alt": "Red-roofed village among the hills, a meadow of dry grass in front",
   "cap": "Bükkszentkereszt from the meadow"
  }
 },
 "szentkereszt-tabla": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Faragott fa útjelző: Boldogasszony-köve",
   "cap": "Itt forduljatok le. A szó szoros értelmében."
  },
  "pl": {
   "alt": "Rzeźbiony drewniany drogowskaz: Boldogasszony-köve",
   "cap": "Tu skręćcie. Dosłownie."
  },
  "en": {
   "alt": "Carved wooden signpost: Boldogasszony-köve",
   "cap": "Turn off here. Quite literally."
  }
 },
 "szentkereszt-kovek": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Nagy, repedezett sziklák az erdő közepén",
   "cap": "Boldogasszony köve"
  },
  "pl": {
   "alt": "Duże, spękane skały w środku lasu",
   "cap": "Kamień Matki Bożej"
  },
  "en": {
   "alt": "Large, cracked rocks in the middle of the forest",
   "cap": "Our Lady’s Stone"
  }
 },
 "szentkereszt-kapolna": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Két ember háttal áll egy fatetős kis kápolna előtt, bent Mária-szobor és virágok",
   "cap": "Itt mindenki elcsendesedik egy percre"
  },
  "pl": {
   "alt": "Dwie osoby stoją tyłem przed małą drewnianą kapliczką z figurą Maryi i kwiatami",
   "cap": "Tutaj każdy na chwilę milknie"
  },
  "en": {
   "alt": "Two people seen from behind at a small wooden shrine with a statue of Mary and flowers",
   "cap": "Everyone goes quiet here for a minute"
  }
 },
 "szentkereszt-szobor": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Fából faragott Mária-szobor a gyermek Jézussal, körülötte virágok",
   "cap": "Mária, fából faragva"
  },
  "pl": {
   "alt": "Drewniana rzeźba Maryi z Dzieciątkiem, wokół kwiaty",
   "cap": "Maryja wyrzeźbiona w drewnie"
  },
  "en": {
   "alt": "Carved wooden statue of Mary with the infant Jesus, surrounded by flowers",
   "cap": "Mary, carved in wood"
  }
 },
 "szentkereszt-pad": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Faragott fapad: „Szűz Mária égi fénye gyógyít e ligetben”",
   "cap": "„Szűz Mária égi fénye gyógyít e ligetben.” A kabát nem a legenda része."
  },
  "pl": {
   "alt": "Rzeźbiona drewniana ławka z węgierskim napisem i wizerunkiem Maryi",
   "cap": "„Niebiański blask Maryi uzdrawia w tym gaju”. Kurtka nie należy do legendy."
  },
  "en": {
   "alt": "Carved wooden bench with a Hungarian inscription and a portrait of Mary",
   "cap": "“The heavenly light of the Virgin Mary heals in this grove.” The jacket is not part of the legend."
  }
 },
 "szentkereszt-bukk": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Erdős hegyek hosszú sora felhős ég alatt",
   "cap": "Erdő, erdő, és mögötte még egy kis erdő"
  },
  "pl": {
   "alt": "Długi szereg zalesionych gór pod zachmurzonym niebem",
   "cap": "Las, las, a za nim jeszcze trochę lasu"
  },
  "en": {
   "alt": "A long line of wooded hills under a cloudy sky",
   "cap": "Forest, forest, and behind it a little more forest"
  }
 },
 "szentkereszt-kilato": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Fából épült kilátótorony egy réten, nagy fehér felhők előtt",
   "cap": "A Kis-Dél kilátó"
  },
  "pl": {
   "alt": "Drewniana wieża widokowa na łące na tle białych chmur",
   "cap": "Wieża widokowa Kis-Dél"
  },
  "en": {
   "alt": "Wooden lookout tower in a meadow against big white clouds",
   "cap": "The Kis-Dél lookout tower"
  }
 },
 "szentkereszt-osveny": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Kitaposott földút visz fel a füves domboldalon",
   "cap": "Ennyi választ el a kilátástól"
  },
  "pl": {
   "alt": "Wydeptana ścieżka prowadzi w górę trawiastego zbocza",
   "cap": "Tyle was dzieli od widoku"
  },
  "en": {
   "alt": "Worn dirt track leading up a grassy hillside",
   "cap": "This is all that stands between you and the view"
  }
 },
 "az-ut": {
  "svg": true,
  "w": 800,
  "h": 560,
  "hu": {
   "alt": "Rajz: kilátás egy autó panorámatetején át, a fák lombja körbefogja a kék eget",
   "cap": "Rajz: ezt látják a hátsó ülésről"
  },
  "pl": {
   "alt": "Rysunek: widok przez panoramiczny dach auta, korony drzew otaczają błękitne niebo",
   "cap": "Rysunek: tak to wygląda z tylnego siedzenia"
  },
  "en": {
   "alt": "Drawing: view through a car’s panoramic roof, treetops around a patch of blue sky",
   "cap": "Drawing: the view from the back seat"
  }
 },
 "lombok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Zöld lombok alulról fényképezve, középen egy darab ég",
   "cap": "Ez a kép nem az úton készült, hanem Bükkszentkereszten. De fölötte is pont ilyen."
  },
  "pl": {
   "alt": "Zielone korony drzew sfotografowane z dołu, w środku kawałek nieba",
   "cap": "To zdjęcie jest z Bükkszentkereszt, a nie z drogi. Ale nad drogą jest dokładnie tak samo."
  },
  "en": {
   "alt": "Green treetops photographed from below, a patch of sky in the middle",
   "cap": "This photo was taken in Bükkszentkereszt, not on the road. But it looks just like this above the road, too."
  }
 },
 "repashuta": {
  "svg": true,
  "w": 800,
  "h": 560,
  "hu": {
   "alt": "Rajz: csillagos ég egy barlang szájából nézve, lent kis falu és egy csillagvizsgáló kupolája",
   "cap": "Rajz: így maradt meg bennem, egy kis ráadással"
  },
  "pl": {
   "alt": "Rysunek: gwiaździste niebo widziane z jaskini, w dole mała wieś i kopuła obserwatorium",
   "cap": "Rysunek: tak to zapamiętałem, z małym dodatkiem"
  },
  "en": {
   "alt": "Drawing: starry sky seen from a cave mouth, a small village and an observatory dome below",
   "cap": "Drawing: how I remember it, with a little extra"
  }
 },
 "tarkany-csonak": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kék csónak egy zöld vizű tó partján",
   "cap": "Kék csónak, zöld víz, semmi dolgunk"
  },
  "pl": {
   "alt": "Niebieska łódka przy brzegu zielonego jeziora",
   "cap": "Niebieska łódka, zielona woda i nic do roboty"
  },
  "en": {
   "alt": "Blue boat at the edge of a green lake",
   "cap": "Blue boat, green water, nothing to do"
  }
 },
 "tarkany-to": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Zöld tó erdős domb alatt, a fák közül egy szikla emelkedik ki",
   "cap": "A tó, háttérben a sziklával"
  },
  "pl": {
   "alt": "Zielone jezioro pod zalesionym wzgórzem, spomiędzy drzew wystaje skała",
   "cap": "Jezioro, a w tle skała"
  },
  "en": {
   "alt": "Green lake below a wooded hill, a rock rising from the trees",
   "cap": "The lake with the rock in the background"
  }
 },
 "tarkany-kigyo": {
  "w": 960,
  "h": 540,
  "small": 800,
  "hu": {
   "alt": "Fekete kígyó kúszik a kavicsos sétányon",
   "cap": "Az üdvözlőbizottság"
  },
  "pl": {
   "alt": "Czarny wąż pełznie po żwirowej ścieżce",
   "cap": "Komitet powitalny"
  },
  "en": {
   "alt": "Black snake crossing the gravel path",
   "cap": "The welcoming committee"
  }
 },
 "tarkany-felhok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Felhők és sötét fák tükröződnek a tó vizében",
   "cap": "Az ég a tóban is megvan"
  },
  "pl": {
   "alt": "Chmury i ciemne drzewa odbijają się w jeziorze",
   "cap": "Niebo jest też w jeziorze"
  },
  "en": {
   "alt": "Clouds and dark trees reflected in the lake",
   "cap": "There’s sky in the lake, too"
  }
 },
 "tarkany-kopark": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Nagy kövek táblácskákkal a tóparti sétány mellett",
   "cap": "A kőpark: minden kőnek neve van"
  },
  "pl": {
   "alt": "Duże kamienie z tabliczkami przy ścieżce nad jeziorem",
   "cap": "Park skał: każdy kamień ma tu nazwę"
  },
  "en": {
   "alt": "Large rocks with little plaques beside the lakeside path",
   "cap": "The rock park: every stone has a name"
  }
 },
 "szarvasko-falu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Piros tetős falu egy zöld völgyben, mögötte erdős domb, a tetején kilátótorony",
   "cap": "A falu a várhegyről. A szemközti dombon még áll a kilátó."
  },
  "pl": {
   "alt": "Wieś o czerwonych dachach w zielonej dolinie, za nią zalesione wzgórze z wieżą na szczycie",
   "cap": "Wieś widziana ze wzgórza zamkowego. Naprzeciwko jeszcze stoi wieża."
  },
  "en": {
   "alt": "Red-roofed village in a green valley, a wooded hill with a tower on top behind it",
   "cap": "The village from the castle hill. On the hill opposite the tower is still standing."
  }
 },
 "szarvasko-szikla": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Meredek, barna sziklatömb emelkedik ki az erdőből",
   "cap": "A várszikla. Innen ugrott a szarvas."
  },
  "pl": {
   "alt": "Stroma brązowa skała wyrastająca z lasu",
   "cap": "Skała zamkowa. To stąd skoczył jeleń."
  },
  "en": {
   "alt": "Steep brown rock rising out of the forest",
   "cap": "The castle rock. This is where the stag leapt."
  }
 },
 "szarvasko-kozpont": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Falusi tér faházzal és útjelző táblával, egy nő háttal sétál",
   "cap": "Minden irányba van egy ok, hogy elinduljatok"
  },
  "pl": {
   "alt": "Wiejski plac z drewnianym domem i drogowskazem, kobieta idzie tyłem do nas",
   "cap": "W każdą stronę jest powód, żeby ruszyć"
  },
  "en": {
   "alt": "Village square with a timber house and a signpost, a woman walking away from the camera",
   "cap": "A reason to set off in every direction"
  }
 },
 "szarvasko-osveny": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Köves erdei ösvény mélyút aljában, a fán zöld turistajelzés",
   "cap": "Az út felfelé. Lefelé gyorsabb."
  },
  "pl": {
   "alt": "Kamienista leśna ścieżka w wąwozie, na drzewie zielony znak szlaku",
   "cap": "Droga w górę. W dół idzie szybciej."
  },
  "en": {
   "alt": "Stony forest path in a hollow, a green trail mark on a tree",
   "cap": "The way up. Down is quicker."
  }
 },
 "szarvasko-kilato": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Magas, fából épült kilátótorony, a tetején mobilantennákkal",
   "cap": "A Vodafone kilátó. 2026 nyarán lebontották."
  },
  "pl": {
   "alt": "Wysoka drewniana wieża widokowa z antenami na szczycie",
   "cap": "Wieża Vodafone. Latem 2026 roku ją rozebrano."
  },
  "en": {
   "alt": "Tall timber lookout tower with phone antennas on top",
   "cap": "The Vodafone lookout. It was taken down in the summer of 2026."
  }
 },
 "szarvasko-tabla": {
  "w": 1125,
  "h": 1800,
  "small": 600,
  "hu": {
   "alt": "Kis tábla egy oszlopon a füves sziklán: 5. Szarvaskői vár",
   "cap": "A szarvaskői vár. Teljes egészében."
  },
  "pl": {
   "alt": "Mała tabliczka na słupku na trawiastej skale: 5. Zamek w Szarvaskő",
   "cap": "Zamek w Szarvaskő. W całej okazałości."
  },
  "en": {
   "alt": "Small sign on a post on a grassy rock: 5. Szarvaskő Castle",
   "cap": "Szarvaskő Castle. All of it."
  }
 },
 "szarvasko-fal": {
  "w": 1125,
  "h": 1335,
  "small": 600,
  "hu": {
   "alt": "Kőfallal kirakott üreg a benőtt szikla peremén, lent a völgyben vasút",
   "cap": "Na jó, egy kis fal is maradt"
  },
  "pl": {
   "alt": "Wnęka z kamiennym murem na skraju zarośniętej skały, w dolinie tory kolejowe",
   "cap": "No dobrze, został też kawałek muru"
  },
  "en": {
   "alt": "Hollow lined with masonry on the edge of an overgrown cliff, a railway in the valley below",
   "cap": "All right, a bit of wall is left, too"
  }
 },
 "szarvasko-sarkany": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Sárkányfejű sárgaréz kerti csap egy kőoszlopon",
   "cap": "A falu sárkánya. Tüzet nem okád, csak vizet."
  },
  "pl": {
   "alt": "Mosiężny kran w kształcie głowy smoka na kamiennym słupku",
   "cap": "Smok z tej wsi. Nie zieje ogniem, tylko wodą."
  },
  "en": {
   "alt": "Brass tap shaped like a dragon’s head on a stone post",
   "cap": "The village dragon. It breathes no fire, only water."
  }
 },
 "szarvasko-posta": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Rózsaszín, díszes homlokzatú régi ház kovácsoltvas kerítés mögött",
   "cap": "A régi posta. Levelet már ne dobjatok be."
  },
  "pl": {
   "alt": "Stary różowy dom ze zdobioną fasadą za kutym ogrodzeniem",
   "cap": "Stara poczta. Listów już nie wrzucajcie."
  },
  "en": {
   "alt": "Old pink house with a decorated front behind a wrought-iron fence",
   "cap": "The old post office. No more letters, please."
  }
 },
 "szarvasko-postatabla": {
  "w": 1600,
  "h": 1573,
  "small": 800,
  "hu": {
   "alt": "Zöldes emléktábla: Magyar Királyi Posta, postamester Papp Endre, épült 1928",
   "cap": "A postamesterre ma is emlékeznek"
  },
  "pl": {
   "alt": "Zielonkawa tablica: Królewska Poczta Węgierska, poczmistrz Endre Papp, zbudowano w 1928",
   "cap": "Ktoś o nim pamięta"
  },
  "en": {
   "alt": "Pale green plaque: Royal Hungarian Post, postmaster Endre Papp, built 1928",
   "cap": "Somebody remembers him"
  }
 },
 "szarvasko-panorama": {
  "big": 2000,
  "w": 1600,
  "h": 550,
  "small": 800,
  "hu": {
   "alt": "Széles panoráma: erdős dombok között megbújó piros tetős falu",
   "cap": "Kilátás a toronyból, amit azóta lebontottak. Ezt a képet már nem lehet megismételni."
  },
  "pl": {
   "alt": "Szeroka panorama: wieś o czerwonych dachach ukryta między zalesionymi wzgórzami",
   "cap": "Widok z wieży, której już nie ma. Tego zdjęcia nie da się powtórzyć."
  },
  "en": {
   "alt": "Wide panorama: a red-roofed village tucked between wooded hills",
   "cap": "The view from the tower that is no longer there. This picture can’t be taken again."
  }
 },
 "monosbel-rakodo": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Magas, fekete, fából ácsolt ipari épület lábakon egy zöld réten, ellenfényben, szögesdrót mögött",
   "cap": "Az Egercsehi Szénbánya szénrakodója"
  },
  "pl": {
   "alt": "Wysoki, czarny drewniany budynek przemysłowy na palach pośród zielonej łąki, pod słońce, za drutem kolczastym",
   "cap": "Ładownia węgla kopalni Egercsehi"
  },
  "en": {
   "alt": "Tall black timber industrial building on stilts in a green meadow, against the light, behind barbed wire",
   "cap": "The coal loader of the Egercsehi mine"
  }
 },
 "apatsag-oldal": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Román stílusú kőtemplom oldalról, kék ég alatt, előtte feltúrt föld",
   "cap": "2025 tavasza: még javában csinálták"
  },
  "pl": {
   "alt": "Romański kamienny kościół z boku, pod błękitnym niebem, przed nim rozkopana ziemia",
   "cap": "Wiosna 2025: prace w pełnym toku"
  },
  "en": {
   "alt": "Romanesque stone church from the side under a blue sky, with dug-up ground in front",
   "cap": "Spring 2025: work still in full swing"
  }
 },
 "belko": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fehér mészkőhegy lépcsőzetesen lefejtett oldala, alatta zöld erdő",
   "cap": "A Bél-kő. Lépcső óriásoknak."
  },
  "pl": {
   "alt": "Biała wapienna góra ze zboczem wyrobionym w stopnie, poniżej zielony las",
   "cap": "Bél-kő. Schody dla olbrzymów."
  },
  "en": {
   "alt": "White limestone mountain quarried into steps, green forest below",
   "cap": "Bél-kő. A staircase for giants."
  }
 },
 "belapatfalva-utca": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Csendes falusi utca, a házak fölött a fehér Bél-kő",
   "cap": "Itt ez látszik az utca végén. Mindennap."
  },
  "pl": {
   "alt": "Cicha ulica, a nad domami biała góra Bél-kő",
   "cap": "Tu taki widok jest na końcu ulicy. Codziennie."
  },
  "en": {
   "alt": "Quiet street with the white cliffs of Bél-kő above the houses",
   "cap": "This is what’s at the end of the street here. Every day."
  }
 },
 "apatsag-allvany": {
  "w": 1125,
  "h": 1455,
  "small": 600,
  "hu": {
   "alt": "A templom homlokzata állványok mögött, a kerítésen tábla: Felújítás alatt",
   "cap": "2025 tavasza. A táblát 1241-ben is kitehették volna."
  },
  "pl": {
   "alt": "Fasada kościoła za rusztowaniem, na ogrodzeniu tabliczka: w remoncie",
   "cap": "Wiosna 2025. Tabliczka „W remoncie” pasowałaby i w 1241 roku."
  },
  "en": {
   "alt": "The church front behind scaffolding, a sign on the fence reads: under renovation",
   "cap": "Spring 2025. The “under renovation” sign would have suited 1241, too."
  }
 },
 "apatsag-rozsa": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Kőfal kerek rózsaablakkal és két keskeny, íves ablakkal",
   "cap": "A rózsaablak, kerítésen át"
  },
  "pl": {
   "alt": "Kamienna ściana z okrągłą rozetą i dwoma wąskimi łukowatymi oknami",
   "cap": "Rozeta, zza ogrodzenia"
  },
  "en": {
   "alt": "Stone wall with a round rose window and two narrow arched windows",
   "cap": "The rose window, over the fence"
  }
 },
 "apatsag-forras": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Kőfal tövéből kibukkanó forrás, fölötte ivást tiltó tábla",
   "cap": "A forrás. 2025-ben csak nézni volt szabad."
  },
  "pl": {
   "alt": "Źródło wypływające spod kamiennego muru, nad nim zakaz picia",
   "cap": "Źródło. W 2025 roku wolno było tylko patrzeć."
  },
  "en": {
   "alt": "Spring flowing from under a stone wall, a no-drinking sign above it",
   "cap": "The spring. In 2025 you could look but not drink."
  }
 },
 "apatsag-erdo": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Napfoltos, sűrű zöld erdő egy kis völgyben",
   "cap": "Az erdő az apátság mellett. A szerzetesek tudták, hova kell építkezni."
  },
  "pl": {
   "alt": "Gęsty zielony las w małej dolinie, plamy słońca",
   "cap": "Las przy opactwie. Mnisi wiedzieli, gdzie budować."
  },
  "en": {
   "alt": "Dense green forest in a small valley, dappled with sunlight",
   "cap": "The forest by the abbey. The monks knew where to build."
  }
 },
 "fatyol-vizeses": {
  "w": 1125,
  "h": 1500,
  "small": 600,
  "hu": {
   "alt": "Lépcsőzetes vízesés az erdőben, mellette ösvény",
   "cap": "A Fátyol-vízesés. Ráér."
  },
  "pl": {
   "alt": "Kaskadowy wodospad w lesie, obok ścieżka",
   "cap": "Wodospad Fátyol. Ma czas."
  },
  "en": {
   "alt": "Stepped waterfall in the forest with a path beside it",
   "cap": "The Veil Waterfall. In no hurry."
  }
 },
 "szalajka-damok": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Két pettyes dámszarvas a napos réten, az egyik fekszik",
   "cap": "Az egyik dolgozik, a másik felügyel"
  },
  "pl": {
   "alt": "Dwa cętkowane daniele na słonecznej łące, jeden leży",
   "cap": "Jeden pracuje, drugi nadzoruje"
  },
  "en": {
   "alt": "Two spotted fallow deer on a sunny meadow, one lying down",
   "cap": "One works, the other supervises"
  }
 },
 "szalajka-pisztrang": {
  "w": 1600,
  "h": 958,
  "small": 800,
  "hu": {
   "alt": "Sekély, átlátszó víz tele pisztrángokkal, három kacsával",
   "cap": "Pisztrángok, felettük három kacsa. Csúcsforgalom."
  },
  "pl": {
   "alt": "Płytka, przejrzysta woda pełna pstrągów i trzy kaczki",
   "cap": "Pstrągi, a nad nimi trzy kaczki. Godziny szczytu."
  },
  "en": {
   "alt": "Shallow clear water full of trout, with three ducks",
   "cap": "Trout below, three ducks above. Rush hour."
  }
 },
 "szalajka-to": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Nyugodt tó erdős dombok között, a vízben felhők tükröződnek",
   "cap": "A pisztrángos tó, amikor a halak hagyják tükröződni"
  },
  "pl": {
   "alt": "Spokojne jezioro między zalesionymi wzgórzami, w wodzie odbijają się chmury",
   "cap": "Jezioro z pstrągami, kiedy ryby pozwalają mu odbijać niebo"
  },
  "en": {
   "alt": "Calm lake between wooded hills, clouds reflected in the water",
   "cap": "The trout lake, when the fish let it reflect the sky"
  }
 },
 "szalajka-sziklavizeses": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Vízesés zúdul egy sötét sziklahasadékból a tóba",
   "cap": "A hegy megnyitotta a csapot"
  },
  "pl": {
   "alt": "Wodospad tryska z ciemnej szczeliny skalnej do stawu",
   "cap": "Góra odkręciła kran"
  },
  "en": {
   "alt": "Waterfall pouring from a dark cleft in the rock into a pool",
   "cap": "The mountain left the tap on"
  }
 },
 "istallosko-barlang": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Sötét barlang belülről, a világos bejáratnál emberek sziluettjei",
   "cap": "Az Istállós-kői-barlang. Jégkorszaki panorámaablak."
  },
  "pl": {
   "alt": "Ciemna jaskinia od środka, w jasnym wejściu sylwetki ludzi",
   "cap": "Jaskinia Istállós-kő. Okno z widokiem z epoki lodowcowej."
  },
  "en": {
   "alt": "Dark cave from the inside, silhouettes of people at the bright entrance",
   "cap": "Istállós-kő cave. A picture window from the Ice Age."
  }
 },
 "szilvas-eso": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Erdős hegygerincek, mögöttük esőfüggöny",
   "cap": "2016 májusa: az eső odaát már esik"
  },
  "pl": {
   "alt": "Zalesione grzbiety gór, za nimi kurtyna deszczu",
   "cap": "Maj 2016: tam już pada"
  },
  "en": {
   "alt": "Wooded ridges with a curtain of rain behind them",
   "cap": "May 2016: over there it’s already raining"
  }
 },
 "szilvas-kilato": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Fa kilátótorony kék ég alatt, a fűből fotózva",
   "cap": "A Millenniumi kilátó, hangyaszemmel"
  },
  "pl": {
   "alt": "Drewniana wieża widokowa na tle błękitnego nieba, zdjęcie z trawy",
   "cap": "Wieża Milenijna okiem mrówki"
  },
  "en": {
   "alt": "Timber lookout tower under a blue sky, photographed from the grass",
   "cap": "The Millennium lookout, as an ant sees it"
  }
 },
 "karpatok-ore": {
  "w": 1125,
  "h": 1879,
  "small": 600,
  "hu": {
   "alt": "Fából faragott katonaszobor faragott tető alatt",
   "cap": "A Kárpátok őre"
  },
  "pl": {
   "alt": "Drewniana rzeźba żołnierza pod rzeźbionym daszkiem",
   "cap": "Strażnik Karpat"
  },
  "en": {
   "alt": "Wooden statue of a soldier under a carved canopy",
   "cap": "The Guardian of the Carpathians"
  }
 },
 "szilvas-panorama": {
  "big": 2400,
  "w": 1600,
  "h": 490,
  "small": 800,
  "hu": {
   "alt": "Széles panoráma a zöld hegyek fölött, jobbra lent a falu",
   "cap": "Kilátás a Millenniumi kilátóból. Jobbra lent Szilvásvárad."
  },
  "pl": {
   "alt": "Szeroka panorama zielonych gór, na dole po prawej wieś",
   "cap": "Widok z Wieży Milenijnej. Na dole po prawej Szilvásvárad."
  },
  "en": {
   "alt": "Wide panorama over green hills, the village at the bottom right",
   "cap": "The view from the Millennium lookout. Szilvásvárad is at the bottom right."
  }
 },
 "lazberc-to": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kékeszöld tó erdős dombok között, tiszta kék ég alatt",
   "cap": "A tó 2025 májusában, tele vízzel"
  },
  "pl": {
   "alt": "Niebieskozielone jezioro między zalesionymi wzgórzami pod czystym niebem",
   "cap": "Jezioro w maju 2025 roku, pełne wody"
  },
  "en": {
   "alt": "Blue-green lake between wooded hills under a clear sky",
   "cap": "The lake in May 2025, full of water"
  }
 },
 "lazberc-tabla": {
  "w": 1350,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Tábla kék kereten: Lázbérci víztározó, belső védőterület, alatta tiltó piktogramok",
   "cap": "Kilenc tiltás egy táblán"
  },
  "pl": {
   "alt": "Tablica w niebieskiej ramie: zbiornik Lázbérc, wewnętrzna strefa ochronna, pod spodem znaki zakazu",
   "cap": "Dziewięć zakazów na jednej tablicy"
  },
  "en": {
   "alt": "Sign in a blue frame: Lázbérc Reservoir, inner protection zone, with rows of prohibition symbols",
   "cap": "Nine bans on a single sign"
  }
 },
 "lazberc-torony": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kerek betontorony a vízben, kék korlátos híd vezet hozzá a gátról",
   "cap": "Itt indul a víz a csapokhoz"
  },
  "pl": {
   "alt": "Okrągła betonowa wieża w wodzie, prowadzi do niej z zapory mostek z niebieską barierką",
   "cap": "Stąd woda rusza do kranów"
  },
  "en": {
   "alt": "Round concrete tower in the water, reached from the dam by a bridge with blue railings",
   "cap": "This is where the water sets off for the taps"
  }
 },
 "lazberc-haz": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fehér ház kőlábazattal és erkélyekkel, a homlokzatán fából készült hajókormány",
   "cap": "Kormány van. Hajó nincs."
  },
  "pl": {
   "alt": "Biały dom z kamiennym parterem i balkonami, na fasadzie koło sterowe",
   "cap": "Ster jest. Statku brak."
  },
  "en": {
   "alt": "White house with a stone ground floor and balconies, a ship’s wheel on the front",
   "cap": "There’s a wheel. There’s no ship."
  }
 },
 "lazberc-csillogas": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Napfény csillog a tó vizén, kétoldalt erdős dombok",
   "cap": "A tó, amikor megmutatja magát"
  },
  "pl": {
   "alt": "Słońce skrzy się na wodzie, po obu stronach zalesione wzgórza",
   "cap": "Jezioro w swojej najlepszej formie"
  },
  "en": {
   "alt": "Sunlight glittering on the lake between wooded hills",
   "cap": "The lake showing off"
  }
 },
 "lazberc-panorama": {
  "big": 2400,
  "w": 1600,
  "h": 502,
  "small": 800,
  "hu": {
   "alt": "Széles panoráma a gátról: balra betoncsatorna kék korlátokkal, mögötte a tó és az erdős dombok",
   "cap": "Kilátás a gátról"
  },
  "pl": {
   "alt": "Szeroka panorama z zapory: po lewej betonowy kanał z niebieskimi barierkami, za nim jezioro i zalesione wzgórza",
   "cap": "Widok z zapory"
  },
  "en": {
   "alt": "Wide panorama from the dam: a concrete channel with blue railings on the left, the lake and wooded hills beyond",
   "cap": "The view from the dam"
  }
 },
 "lillafured-kert": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Park játszótérrel, sétányokkal és sziklafallal, fölötte a palota tornyos épülete",
   "cap": "A kert alja. Fent a palota, lent a csúszda."
  },
  "pl": {
   "alt": "Park z placem zabaw, alejkami i skalną ścianą, nad nim budynek pałacu",
   "cap": "Dolna część ogrodu. Na górze pałac, na dole zjeżdżalnia."
  },
  "en": {
   "alt": "Park with a playground, paths and a rock face, the palace rising above it",
   "cap": "The bottom of the garden. Palace above, slide below."
  }
 },
 "szerencs-kapu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Két magas kőtorony az út két oldalán, tetejükön égnek álló fagerendákkal",
   "cap": "Tokaj-Hegyalja kapuja 2018-ban, négy évvel a vihar előtt. Még nem sejtett semmit."
  },
  "pl": {
   "alt": "Dwie wysokie kamienne wieże po obu stronach drogi, na szczycie sterczące drewniane belki",
   "cap": "Brama Tokaj-Hegyalji w 2018 roku, cztery lata przed burzą. Jeszcze niczego się nie spodziewała."
  },
  "en": {
   "alt": "Two tall stone towers on either side of the road, topped with upright wooden beams",
   "cap": "The gate of Tokaj-Hegyalja in 2018, four years before the storm. It suspected nothing."
  }
 },
 "szerencs-korforgalom": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Körforgalom füves dombokkal, rajtuk kettős kereszt, jobbra két téglakémény",
   "cap": "Három domb, egy korona, egy kettős kereszt. Jobbra a cukorgyár két kéménye. 2018"
  },
  "pl": {
   "alt": "Rondo z trawiastymi wzgórkami i podwójnym krzyżem, po prawej dwa ceglane kominy",
   "cap": "Trzy wzgórza, korona i podwójny krzyż. Po prawej dwa kominy cukrowni. 2018"
  },
  "en": {
   "alt": "A roundabout with grassy mounds and a double cross, two brick chimneys on the right",
   "cap": "Three hills, a crown and a double cross. On the right, the sugar factory’s two chimneys. 2018"
  }
 },
 "szerencs-cukorgyar": {
  "w": 997,
  "h": 748,
  "small": 800,
  "credit": {
   "by": "Rákász Mihály",
   "url": "https://commons.wikimedia.org/wiki/File:Cukorgy%C3%A1r_Szerencs.jpg",
   "lic": "public domain",
   "mod": "blur"
  },
  "hu": {
   "alt": "Íves vaskapu Szerencsi Cukorgyár felirattal, mögötte két téglakémény",
   "cap": "A cukorgyár már nem dolgozik. A kapuja még szépen köszön."
  },
  "pl": {
   "alt": "Łukowa żelazna brama z napisem Szerencsi Cukorgyár, za nią dwa ceglane kominy",
   "cap": "Cukrownia już nie pracuje. Jej brama wciąż ładnie się wita."
  },
  "en": {
   "alt": "An arched iron gate reading Szerencsi Cukorgyár, two brick chimneys behind it",
   "cap": "The sugar factory no longer works. Its gate still says a nice hello."
  }
 },
 "szerencs-varkapu": {
  "w": 1280,
  "h": 719,
  "small": 800,
  "credit": {
   "by": "Gg. Any",
   "lic": "CC BY-SA 4.0",
   "lu": "https://creativecommons.org/licenses/by-sa/4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Castle_of_Szerencs,_Hungary_1.jpg",
   "mod": "blur"
  },
  "hu": {
   "alt": "Kőfal boltíves kapuval, fölötte magyar zászló",
   "cap": "A vár kapuja. Félig mindig nyitva, a másik fele a biztonság kedvéért."
  },
  "pl": {
   "alt": "Kamienny mur z łukową bramą, nad nią węgierska flaga",
   "cap": "Brama zamku. Połowa otwarta, druga połowa na wszelki wypadek."
  },
  "en": {
   "alt": "A stone wall with an arched gate and a Hungarian flag above it",
   "cap": "The castle gate. Half of it open, the other half just in case."
  }
 },
 "szerencs-muzeum": {
  "w": 1280,
  "h": 719,
  "small": 800,
  "credit": {
   "by": "Gg. Any",
   "lic": "CC BY-SA 4.0",
   "lu": "https://creativecommons.org/licenses/by-sa/4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Castle_of_Szerencs,_Hungary_5.jpg",
   "mod": "small"
  },
  "hu": {
   "alt": "Várudvar Múzeum felirattal, festett lovag és pár, a bejárat mellett motor",
   "cap": "Lovagok, hercegnő, motor. A várban minden korszak parkolhat."
  },
  "pl": {
   "alt": "Dziedziniec zamku z napisem Múzeum, malowany rycerz i para, przy wejściu motocykl",
   "cap": "Rycerz, księżniczka, motocykl. Na zamku może zaparkować każda epoka."
  },
  "en": {
   "alt": "A castle courtyard with a Múzeum sign, a painted knight and couple, and a motorbike by the door",
   "cap": "Knight, princess, motorbike. Every era may park at the castle."
  }
 },
 "szerencs-agyu": {
  "w": 922,
  "h": 692,
  "small": 800,
  "credit": {
   "by": "Gulyastorm",
   "lic": "CC BY-SA 4.0",
   "lu": "https://creativecommons.org/licenses/by-sa/4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Castle_of_Szerencs_%2804%29.jpg",
   "mod": "small"
  },
  "hu": {
   "alt": "Fekete ágyú a várkertben, kőfal előtt",
   "cap": "A kertet ágyú őrzi. A fűre lépni mindenki saját felelősségére."
  },
  "pl": {
   "alt": "Czarna armata w ogrodzie zamkowym przed kamiennym murem",
   "cap": "Ogrodu pilnuje armata. Na trawę wchodzicie na własną odpowiedzialność."
  },
  "en": {
   "alt": "A black cannon in the castle garden in front of a stone wall",
   "cap": "A cannon guards the garden. Step on the grass at your own risk."
  }
 },
 "tarcal-banyato": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Kék bányató sziklafalak között, a távolban egy hegy tévétoronnyal",
   "cap": "A tarcali bányató fentről. Nézni szabad."
  },
  "pl": {
   "alt": "Niebieskie jezioro między skalnymi ścianami, w oddali góra z wieżą telewizyjną",
   "cap": "Jezioro w Tarcalu z góry. Patrzeć wolno."
  },
  "en": {
   "alt": "A blue quarry lake between rock faces, a hill with a TV tower in the distance",
   "cap": "The quarry lake at Tarcal from above. Looking is allowed."
  }
 },
 "tarcal-szobor": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Óriási gránit Krisztus-szobor alulról, a talapzatánál egy nő néz fel rá",
   "cap": "8,5 méter, 50 tonna. A méretarány bal oldalt áll."
  },
  "pl": {
   "alt": "Ogromna granitowa figura Chrystusa widziana z dołu, przy cokole patrzy na nią kobieta",
   "cap": "8,5 metra, 50 ton. Skala porównawcza stoi po lewej."
  },
  "en": {
   "alt": "A giant granite statue of Christ from below, a woman looking up at it from the plinth",
   "cap": "8.5 metres, 50 tonnes. The scale is standing on the left."
  }
 },
 "tarcal-lepcso": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Hosszú lépcsősor, a tetején kicsinek látszó fehér szobor",
   "cap": "Innen még kicsi. Ne higgyetek neki."
  },
  "pl": {
   "alt": "Długie schody, na ich szczycie biała figura, która wydaje się mała",
   "cap": "Stąd jeszcze mała. Nie dajcie się nabrać."
  },
  "en": {
   "alt": "A long flight of steps with a white statue that looks small at the top",
   "cap": "He looks small from here. Don’t believe it."
  }
 },
 "tarcal-kilatas": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Lefelé vezető lépcső, alatta szőlők és egy piros tetős falu",
   "cap": "Tarcal fentről. Az a sok lépcső még hátravan."
  },
  "pl": {
   "alt": "Schody w dół, pod nimi winnice i wieś o czerwonych dachach",
   "cap": "Tarcal z góry. Te wszystkie schody jeszcze przed nami."
  },
  "en": {
   "alt": "Steps leading down to vineyards and a village with red roofs",
   "cap": "Tarcal from above. All those steps are still to come."
  }
 },
 "tarcal-tilos": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Nagy kövek fehérrel festett tiltó feliratokkal",
   "cap": "Fürdeni tilos, fürödni tilos, a többi omlik"
  },
  "pl": {
   "alt": "Wielkie głazy z zakazami wymalowanymi na biało",
   "cap": "Dwa zakazy kąpieli i jedno ostrzeżenie. Reszta to kamienie."
  },
  "en": {
   "alt": "Large boulders with bans painted on them in white",
   "cap": "Two bathing bans and a warning. The rest is just rocks."
  }
 },
 "tarcal-goldyka": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mopsz kék hámban, csukott szemmel, felemelt orral a kék vízparton",
   "cap": "Goldyka, fűminőségi felelős, vízparti szemlén. Fürödni neki sem szabad."
  },
  "pl": {
   "alt": "Mops w niebieskich szelkach, z zamkniętymi oczami i uniesionym nosem nad błękitną wodą",
   "cap": "Goldyka, odpowiedzialna za jakość trawy, na inspekcji brzegu. Ona też nie może się kąpać."
  },
  "en": {
   "alt": "A pug in a blue harness by the blue water, eyes closed and nose in the air",
   "cap": "Goldyka, head of grass quality, inspecting the shore. She isn’t allowed to bathe, either."
  }
 },
 "tarcal-sziklan": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Nő áll egy nagy szikla mellett, a sziklán mopsz ül, mögöttük a tó",
   "cap": "Szerkesztőségi szünet"
  },
  "pl": {
   "alt": "Kobieta stoi przy dużej skale, na skale siedzi mops, za nimi jezioro",
   "cap": "Przerwa w pracy redakcji"
  },
  "en": {
   "alt": "A woman standing by a large rock with a pug sitting on it, the lake behind them",
   "cap": "The editorial staff on a break"
  }
 },
 "tarcal-to": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Türkizkék tó kövek és sziklafalak között",
   "cap": "Ennyire kék. Nem mi színeztük."
  },
  "pl": {
   "alt": "Turkusowe jezioro wśród kamieni i skalnych ścian",
   "cap": "Aż tak niebieskie. To nie my je pokolorowaliśmy."
  },
  "en": {
   "alt": "A turquoise lake among stones and rock faces",
   "cap": "It really is that blue. We didn’t colour it in."
  }
 },
 "tallya-templom": {
  "w": 1280,
  "h": 602,
  "small": 800,
  "credit": {
   "by": "Pasztilla (Terbócs Attila)",
   "lic": "CC BY-SA 4.0",
   "lu": "https://creativecommons.org/licenses/by-sa/4.0",
   "url": "https://commons.wikimedia.org/wiki/File:T%C3%A1llya,_r%C3%B3mai_katolikus_templom_bels%C5%91_tere_2022_03.jpg",
   "mod": "small"
  },
  "hu": {
   "alt": "Barokk templombelső faragott, aranyozott oltárokkal",
   "cap": "A tállyai katolikus templom. Valamelyik oltáron épp szüretelnek."
  },
  "pl": {
   "alt": "Barokowe wnętrze kościoła z rzeźbionymi, złoconymi ołtarzami",
   "cap": "Kościół katolicki w Tállyi. Na którymś ołtarzu właśnie trwa winobranie."
  },
  "en": {
   "alt": "A baroque church interior with carved, gilded altars",
   "cap": "The Catholic church in Tállya. On one of these altars they’re busy picking grapes."
  }
 },
 "tallya-haz": {
  "w": 1280,
  "h": 960,
  "small": 800,
  "credit": {
   "by": "Kaboldy",
   "lic": "CC BY-SA 3.0",
   "lu": "https://creativecommons.org/licenses/by-sa/3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Skanzen_II-Tallya_2.JPG",
   "mod": "small"
  },
  "hu": {
   "alt": "Fehér, emeletes parasztház lépcsővel, a földszintjén cipészműhely cégére",
   "cap": "Tállyai ház, Szentendrén. Néha a látnivaló is kirándul."
  },
  "pl": {
   "alt": "Biały piętrowy dom ze schodami, na parterze szyld szewca",
   "cap": "Dom z Tállyi, w Szentendre. Czasem i zabytek jedzie na wycieczkę."
  },
  "en": {
   "alt": "A white two-storey house with outside steps and a cobbler’s sign on the ground floor",
   "cap": "A house from Tállya, in Szentendre. Sometimes the sights go on a trip, too."
  }
 },
 "boldogko-var": {
  "w": 1600,
  "h": 899,
  "small": 800,
  "hu": {
   "alt": "Középkori vár sziklán, kék ég alatt, jobbra fahíd vezet ki egy kiugró sziklára",
   "cap": "Boldogkő vára. Jobbra a szikla, ahova ki kell menni."
  },
  "pl": {
   "alt": "Średniowieczny zamek na skale pod błękitnym niebem, po prawej drewniany most na wysuniętą skałę",
   "cap": "Zamek Boldogkő. Po prawej skała, na którą trzeba wyjść."
  },
  "en": {
   "alt": "A medieval castle on a rock under a blue sky, a wooden bridge leading to a jutting crag on the right",
   "cap": "Boldogkő Castle. On the right, the rock you have to walk out on."
  }
 },
 "boldogko-2013": {
  "w": 1600,
  "h": 958,
  "small": 800,
  "hu": {
   "alt": "Fahíd vezet egy keskeny szikla végén álló kis kilátóhoz, lent falu és szántók",
   "cap": "2013, régi telefon. A kilátó késő délután, aranyban."
  },
  "pl": {
   "alt": "Drewniany most prowadzi do małego punktu widokowego na końcu wąskiej skały, w dole wieś i pola",
   "cap": "2013, stary telefon. Punkt widokowy późnym popołudniem, cały w złocie."
  },
  "en": {
   "alt": "A wooden bridge leading to a small lookout at the end of a narrow rock, village and fields below",
   "cap": "2013, old phone. The lookout late in the afternoon, all gold."
  }
 },
 "boldogko-2025": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Ugyanaz a kilátó egy kőből rakott boltíven át nézve, a hídon látogatók",
   "cap": "2025, új telefon. A kilátó ugyanaz, csak a telefon lett okosabb."
  },
  "pl": {
   "alt": "Ten sam punkt widokowy widziany przez kamienny łuk, na moście turyści",
   "cap": "2025, nowy telefon. Punkt widokowy ten sam, tylko telefon zmądrzał."
  },
  "en": {
   "alt": "The same lookout seen through a stone arch, visitors on the bridge",
   "cap": "2025, new phone. Same lookout; only the phone got smarter."
  }
 },
 "boldogko-hid": {
  "w": 1600,
  "h": 958,
  "small": 800,
  "hu": {
   "alt": "A vár a kilátóból nézve, a fahíd végén, esti fényben",
   "cap": "Visszafelé. 2013"
  },
  "pl": {
   "alt": "Zamek widziany z punktu widokowego, na końcu drewnianego mostu, w wieczornym świetle",
   "cap": "W drodze powrotnej. 2013"
  },
  "en": {
   "alt": "The castle seen from the lookout at the end of the wooden bridge, in evening light",
   "cap": "On the way back. 2013"
  }
 },
 "boldogko-gyilokjaro": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fából épült folyosó a várfal belső oldalán, háttérben síkság",
   "cap": "A várfal belülről. A kapaszkodó nem dísz."
  },
  "pl": {
   "alt": "Drewniany ganek po wewnętrznej stronie muru, w tle równina",
   "cap": "Mur od środka. Poręcz nie jest dla ozdoby."
  },
  "en": {
   "alt": "A wooden walkway along the inside of the castle wall, plains in the background",
   "cap": "The wall from the inside. The handrail isn’t for show."
  }
 },
 "boldogko-olomkatona": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Terepasztal fehér templommal, őszi fákkal és apró katonákkal az ablak előtt",
   "cap": "Ostrom ólomból. Az ablak mögött az igazi Zemplén."
  },
  "pl": {
   "alt": "Makieta z białym kościołem, jesiennymi drzewami i maleńkimi żołnierzami przed oknem",
   "cap": "Oblężenie z ołowiu. Za oknem prawdziwe góry Zemplén."
  },
  "en": {
   "alt": "A diorama with a white church, autumn trees and tiny soldiers in front of a window",
   "cap": "A siege in tin. The real Zemplén is behind the window."
  }
 },
 "boldogko-lovag": {
  "w": 1125,
  "h": 1878,
  "small": 600,
  "hu": {
   "alt": "Páncélos lovag, bal kezén csak világos bőrkesztyű",
   "cap": "Keressétek a hiányzó páncélkesztyűt! 2013"
  },
  "pl": {
   "alt": "Rycerz w zbroi, na lewej dłoni tylko jasna skórzana rękawiczka",
   "cap": "Szukajcie brakującej rękawicy pancernej! 2013"
  },
  "en": {
   "alt": "A knight in armour with only a pale leather glove on his left hand",
   "cap": "Find the missing armoured glove! 2013"
  }
 },
 "boldogko-kacsa": {
  "w": 1600,
  "h": 958,
  "small": 800,
  "hu": {
   "alt": "Egész sült kacsa fatálon, lila káposztával és puliszkával, a húsba szúrt késsel",
   "cap": "Egész kacsa, lila káposzta, puliszka. A villát még nem találták fel. 2013"
  },
  "pl": {
   "alt": "Cała pieczona kaczka na drewnianym półmisku z czerwoną kapustą i mamałygą, w mięso wbity nóż",
   "cap": "Cała kaczka, czerwona kapusta, mamałyga. Widelca jeszcze nie wynaleziono. 2013"
  },
  "en": {
   "alt": "A whole roast duck on a wooden platter with red cabbage and polenta, a knife stuck in the meat",
   "cap": "A whole duck, red cabbage, polenta. The fork hadn’t been invented yet. 2013"
  }
 },
 "boldogko-ketrec": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Alacsony, rácsos faketrec egy sötét teremben, mellette ismertető tábla",
   "cap": "Szégyenketrec. Lábtér nincs, kézipoggyász felár ellenében."
  },
  "pl": {
   "alt": "Niska drewniana klatka z kratami w ciemnej sali, obok tablica informacyjna",
   "cap": "Klatka hańby. Brak miejsca na nogi, bagaż podręczny za dopłatą."
  },
  "en": {
   "alt": "A low barred wooden cage in a dark room with an information board beside it",
   "cap": "The cage of shame. No legroom, hand luggage extra."
  }
 },
 "boldogko-falu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Piros tetős falu dombok között, jobbra a várfal köve",
   "cap": "Boldogkőváralja, ahogy a vár látja"
  },
  "pl": {
   "alt": "Wieś o czerwonych dachach między wzgórzami, po prawej kamienie muru",
   "cap": "Boldogkőváralja oczami zamku"
  },
  "en": {
   "alt": "A village with red roofs among the hills, stones of the castle wall on the right",
   "cap": "Boldogkőváralja as the castle sees it"
  }
 },
 "szegilong-emu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Két emu a drótkerítés mögött, az egyik balra néz, a másik jobbra",
   "cap": "Útbaigazítás, helyi módra"
  },
  "pl": {
   "alt": "Dwa emu za siatką, jedno patrzy w lewo, drugie w prawo",
   "cap": "Wskazywanie drogi po miejscowemu"
  },
  "en": {
   "alt": "Two emus behind a wire fence, one looking left, the other right",
   "cap": "Asking for directions, local style"
  }
 },
 "patak-torony": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Zömök kőtorony két kis őrtoronnyal a várfal mögött, balra fehér palotaszárny",
   "cap": "A Vörös-torony. A színéről ne nyissunk vitát."
  },
  "pl": {
   "alt": "Masywna kamienna wieża z dwiema wieżyczkami za murem, po lewej białe skrzydło pałacu",
   "cap": "Czerwona Wieża. O kolorze lepiej nie dyskutujmy."
  },
  "en": {
   "alt": "A stout stone tower with two turrets behind the castle wall, a white palace wing on the left",
   "cap": "The Red Tower. Let’s not argue about the colour."
  }
 },
 "patak-agyu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Ágyú a várkastély kerek sarokerkélye előtt",
   "cap": "Indokolatlan ágyú, 1. számú"
  },
  "pl": {
   "alt": "Armata przed okrągłym wykuszem zamku",
   "cap": "Armata bez powodu, numer 1"
  },
  "en": {
   "alt": "A cannon in front of the castle’s round corner bay",
   "cap": "Cannon for no good reason, no. 1"
  }
 },
 "patak-szobor": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Bronz lovas szobor: nő ül a lovon, mellette férfi fogja a kantárt",
   "cap": "Szent Erzsébet és a férje indulásra készen"
  },
  "pl": {
   "alt": "Pomnik z brązu: kobieta na koniu, obok mężczyzna trzyma uzdę",
   "cap": "Święta Elżbieta i jej mąż gotowi do drogi"
  },
  "en": {
   "alt": "A bronze statue of a woman on horseback, a man holding the bridle beside her",
   "cap": "Saint Elizabeth and her husband, ready to go"
  }
 },
 "patak-templom": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Gótikus templom fehér toronnyal, előtte virágágyás",
   "cap": "A vártemplom. Előtte, a bokor mögött Erzsébet lova."
  },
  "pl": {
   "alt": "Gotycki kościół z białą wieżą, przed nim klomb",
   "cap": "Kościół zamkowy. Przed nim, za krzewem, koń Elżbiety."
  },
  "en": {
   "alt": "A Gothic church with a white tower and a flower bed in front",
   "cap": "The castle church. In front, behind the bush, Elizabeth’s horse."
  }
 },
 "patak-kapu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Boltíves kőkapu, fölötte latin feliratos tábla",
   "cap": "1541 óta latinul köszön"
  },
  "pl": {
   "alt": "Kamienna brama z łukiem, nad nią tablica z łacińskim napisem",
   "cap": "Od 1541 roku wita po łacinie"
  },
  "en": {
   "alt": "An arched stone gate with a Latin inscription above it",
   "cap": "It has been greeting people in Latin since 1541"
  }
 },
 "patak-tabla": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Kőtábla magyar és angol felirattal a falon",
   "cap": "Keressétek a boszorkányt! Segítség: angolul van."
  },
  "pl": {
   "alt": "Kamienna tablica z węgierskim i angielskim napisem na murze",
   "cap": "Znajdźcie czarownicę! Podpowiedź: jest po angielsku."
  },
  "en": {
   "alt": "A stone plaque on the wall in Hungarian and English",
   "cap": "Find the witch! Hint: she’s in the English part."
  }
 },
 "patak-pad": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Faragott fapad rózsával és felirattal",
   "cap": "„II. Endre édes leánya, Szent Erzsébet hazaérkezett”. És itt le is ülhet."
  },
  "pl": {
   "alt": "Rzeźbiona drewniana ławka z różą i napisem",
   "cap": "Święta Elżbieta wróciła do domu. I może tu usiąść."
  },
  "en": {
   "alt": "A carved wooden bench with a rose and an inscription",
   "cap": "Saint Elizabeth has come home. And here she can sit down."
  }
 },
 "patak-jatszoter": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Fából épült játszóvár hintákkal a várfal tövében",
   "cap": "Vár a vár alatt"
  },
  "pl": {
   "alt": "Drewniany zamek do zabawy z huśtawkami pod murem zamkowym",
   "cap": "Zamek pod zamkiem"
  },
  "en": {
   "alt": "A wooden play fort with swings at the foot of the castle wall",
   "cap": "A castle below the castle"
  }
 },
 "tengerszem-kapu": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Sziklakapun át látszó tó, a vízben tükröződő fák és sziklák",
   "cap": "Bejárat a fordított világba"
  },
  "pl": {
   "alt": "Jezioro widoczne między skałami, w wodzie odbijają się drzewa i skały",
   "cap": "Wejście do świata na opak"
  },
  "en": {
   "alt": "A lake seen between two walls of rock, trees and cliffs mirrored in the water",
   "cap": "The entrance to the upside-down world"
  }
 },
 "tengerszem-hasadek": {
  "w": 1125,
  "h": 2000,
  "small": 600,
  "hu": {
   "alt": "Keskeny sziklahasadék, a végén tó és kék ég",
   "cap": "Ezt mind kézzel fejtették"
  },
  "pl": {
   "alt": "Wąska szczelina skalna, na jej końcu jezioro i błękitne niebo",
   "cap": "To wszystko wykuto ręcznie"
  },
  "en": {
   "alt": "A narrow cleft in the rock with the lake and blue sky at the end",
   "cap": "All of this was cut by hand"
  }
 },
 "tengerszem-tukor": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mozdulatlan vízben tükröződő ég és fák a sziklák között",
   "cap": "Lent van az ég. Nem fordítottuk meg a képet."
  },
  "pl": {
   "alt": "Niebo i drzewa odbite w nieruchomej wodzie między skałami",
   "cap": "Niebo jest na dole. Nie odwróciliśmy zdjęcia."
  },
  "en": {
   "alt": "Sky and trees mirrored in still water between the rocks",
   "cap": "The sky is at the bottom. We didn’t flip the photo."
  }
 },
 "tengerszem-felulrol": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Sötét vizű tó fentről, körülötte sziklafal és őszi bokrok",
   "cap": "Fentről fekete, közelről tükör"
  },
  "pl": {
   "alt": "Ciemne jezioro z góry, wokół skalna ściana i jesienne krzewy",
   "cap": "Z góry czarne, z bliska lustro"
  },
  "en": {
   "alt": "The dark lake from above, with a rock face and autumn bushes around it",
   "cap": "Black from above, a mirror up close"
  }
 },
 "tengerszem-fal": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Magas, világos sziklafal, a tetején korlát mögött kirándulók",
   "cap": "Fent a korlát, lent a csalán. Középen ne legyen senki."
  },
  "pl": {
   "alt": "Wysoka jasna ściana skalna, na szczycie turyści za barierką",
   "cap": "Na górze barierka, na dole pokrzywy. Pośrodku lepiej nikogo."
  },
  "en": {
   "alt": "A tall, pale rock face with hikers behind a railing at the top",
   "cap": "Railing above, nettles below. Nobody should be in between."
  }
 },
 "tengerszem-ut": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Hosszú földút kukorica és szőlő között egy távoli hegy felé",
   "cap": "Oda kell feljutni"
  },
  "pl": {
   "alt": "Długa polna droga między kukurydzą a winnicą w stronę odległej góry",
   "cap": "Tam trzeba dojść"
  },
  "en": {
   "alt": "A long dirt road between maize and vines towards a distant hill",
   "cap": "That’s where we’re going"
  }
 },
 "tengerszem-vissza": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Ugyanaz az út fentről visszanézve, szőlősorok között a síkság felé",
   "cap": "És onnan jöttünk"
  },
  "pl": {
   "alt": "Ta sama droga widziana z góry, między rzędami winorośli w stronę równiny",
   "cap": "A stamtąd przyszliśmy"
  },
  "en": {
   "alt": "The same road looking back from above, between rows of vines towards the plain",
   "cap": "And that’s where we came from"
  }
 },
 "tengerszem-goldyka": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mopszkölyök piros pórázon egy sziklán, mögötte szőlők",
   "cap": "Goldyka, 2017. Az első terepszemlék egyike."
  },
  "pl": {
   "alt": "Szczeniak mopsa na czerwonej smyczy na skale, za nim winnice",
   "cap": "Goldyka, 2017. Jedna z pierwszych inspekcji terenu."
  },
  "en": {
   "alt": "A pug puppy on a red lead on a rock, vineyards behind",
   "cap": "Goldyka, 2017. One of her first field inspections."
  }
 },
 "tengerszem-alvas": {
  "w": 1600,
  "h": 900,
  "small": 800,
  "hu": {
   "alt": "Mopszkölyök alszik egy kabátos ember karjában",
   "cap": "Terepszemle vége"
  },
  "pl": {
   "alt": "Szczeniak mopsa śpi na rękach człowieka w kurtce",
   "cap": "Koniec inspekcji"
  },
  "en": {
   "alt": "A pug puppy asleep in the arms of someone in a jacket",
   "cap": "End of inspection"
  }
 }
};

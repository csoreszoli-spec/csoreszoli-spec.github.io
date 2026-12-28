/* ============ KÁRTYÁK ============
   Új kártya: másolj le egy { ... }, blokkot, és adj neki új, egyedi id-t.
   category: "hu-to-pl" (magyarból lengyelbe), "common" (közös gyökér),
             "false-friend" (hamis barát), "different-origin" (külön út)
   noQuiz: true – a kártya látszik, de a kvíz nem kérdezi (vitatott eredetnél)
   FONTOS: a szövegen belül sima " jel nem lehet, mert ott véget ér a szöveg, és az egész oldal leáll.
   Magyarul és lengyelül „ilyen”, angolul “ilyen” idézőjelet használj. */
const CARDS = [
  {
    id: "bekecs",
    category: "hu-to-pl",
    noQuiz: true,
    isNew: true,
    words: {
      hu: "Bekecs",
      pl: "Bekiesza",
      en: "Fur-lined coat"
    },
    tag: {
      hu: "Öltözködés",
      pl: "Ubiór",
      en: "Clothing"
    },
    story: {
      hu: "Báthory István hadvezére, Bekes Gáspár olyan menő prémes bundában járt, hogy a lengyel urak lemásolták, és valószínűleg róla nevezték el bekieszának. Mi meg vagy kétszáz évvel később bekecsként kaptuk vissza. Szóval kiment egy magyar vezetéknév, és hazajött egy télikabát. A régebbi szótárak szerint fordítva történt, de ez a változat jobban is melegít.",
      pl: "Dowódca Stefana Batorego, Kasper Bekiesz (po węgiersku Gáspár Bekes), chodził w tak eleganckim futrze, że polscy panowie je skopiowali i prawdopodobnie od jego nazwiska nazwali bekieszą. A do nas jakieś dwieście lat później wróciła jako „bekecs”. Czyli wyjechało węgierskie nazwisko, a wrócił zimowy płaszcz. Starsze słowniki twierdzą, że było odwrotnie, ale ta wersja lepiej grzeje.",
      en: "Gáspár Bekes, a commander of Stephen Báthory, wore such a stylish fur-lined coat that Polish nobles copied it and probably named it “bekiesza” after him. Some two hundred years later, Hungarians got the word back as “bekecs”. So a Hungarian surname went out, and a winter coat came home. Older dictionaries say it happened the other way round, but this version is warmer."
    }
  },
  {
    id: "dolmany",
    category: "hu-to-pl",
    isNew: true,
    words: {
      hu: "Dolmány",
      pl: "Dolman",
      en: "Dolman"
    },
    tag: {
      hu: "Katonaság",
      pl: "Wojskowość",
      en: "Military"
    },
    story: {
      hu: "Az igazi klasszikus huszárruha, a zsinóros rövid zubbony. A szót mi az oszmán-törököktől kaptuk, és tőlünk került át a lengyelbe (sőt, onnan és tőlünk tovább a fél világba, az angolba és franciába is). Szép példája annak, hogy a katonai divatban évszázadokig mi diktáltuk a trendet Közép-Európában.",
      pl: "Klasyczny strój huzarski, krótka kurtka zdobiona sznurami. Samo słowo dostaliśmy od Turków osmańskich, a od nas trafiło do polskiego (a stamtąd i od nas dalej w świat, nawet do angielskiego i francuskiego). Dobry przykład na to, że w modzie wojskowej przez wieki to właśnie nasz region dyktował trendy.",
      en: "The classic hussar jacket, heavily braided with cords. Hungarians got the word from the Ottoman Turks, and it traveled on into Polish (and from there across half the world, even into English and French). A solid reminder that for centuries, Central Europe was the one setting military fashion trends."
    }
  },
  {
    id: "pisztrang",
    category: "common",
    isNew: true,
    words: {
      hu: "Pisztráng",
      pl: "Pstrąg",
      en: "Trout"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "A Kárpátok patakjaiban élő hal neve ugyanabból a régi szláv gyökérből jött át mindkét nyelvbe (a „foltos, tarka” jelentésű szóból). Szóval ezúttal nem egymástól vettük át, hanem a hegyi patakok szomszédságában szinte ugyanazt a nevet kaptuk rá.",
      pl: "Nazwa ryby z karpackich potoków trafiła do obu języków z tego samego starego słowiańskiego rdzenia (oznaczającego coś pstrego, nakrapianego). Tym razem nie pożyczyliśmy jej od siebie nawzajem, tylko w sąsiedztwie górskich strumieni dostaliśmy prawie to samo słowo.",
      en: "The name of this Carpathian stream fish entered both languages from the same old Slavic root (meaning “speckled” or “spotted”). This time we didn't borrow it from each other - we just picked up almost the same word living next to the same mountain streams."
    }
  },
  {
    id: "kovacs",
    category: "common",
    isNew: true,
    words: {
      hu: "Kovács",
      pl: "Kowal",
      en: "Blacksmith"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "Első ránézésre tök ugyanaz, de valójában két különböző ág. A magyar kovács déli szláv (kovač) átvétel a „kovácsolni” igéből, a lengyel kowal pedig ugyanabból az ősi szláv tőből alakult ki, csak északi, lengyel úton. Tehát rokonok, de nem egymástól kölcsönöztük őket.",
      pl: "Na pierwszy rzut oka brzmi niemal tak samo, ale to dwie różne gałęzie. Węgierski „kovács” to zapożyczenie południowosłowiańskie (od „kovač”), a polski „kowal” wyrósł z tego samego starego słowiańskiego rdzenia, tyle że północną, polską drogą. Są więc spokrewnione, ale nie pożyczaliśmy ich od siebie.",
      en: "At first glance they look identical, yet they took different paths. Hungarian “kovács” is a South Slavic loanword (from “kovač”), while Polish “kowal” grew out of the same old Slavic root along a northern, Polish branch. Related, yes - just not borrowed directly from one another."
    }
  },
  {
    id: "szalonna",
    category: "common",
    isNew: true,
    words: {
      hu: "Szalonna",
      pl: "Słonina",
      en: "Cured pork fat"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "Egyikünk sem létezik nélküle, és a két szó is egyértelműen összefügg: a magyar szalonna szláv eredetű (a „sózott” jelentésű sol- gyökérből), a lengyel słonina pedig pontosan ugyanabból a sózási hagyományból nőtt ki. Magyarul és lengyelül is egy a lényeg: legyen jól besózva, aztán mehet a kenyérre.",
      pl: "Żadne z nas bez niej nie istnieje, a i same słowa są wyraźnie spokrewnione: węgierska „szalonna” ma słowiańskie pochodzenie (od rdzenia oznaczającego sól), a polska „słonina” wyrosła dokładnie z tej samej tradycji solenia. Po węgiersku i po polsku liczy się jedno: ma być dobrze posolona i lądować na chlebie.",
      en: "Neither nation could survive without it, and the two words are clearly tied together: Hungarian “szalonna” has a Slavic origin (from the root meaning “salted”), while Polish “słonina” grew out of the exact same curing tradition. In both languages, only one rule matters: salt it well and put it on bread."
    }
  },
  {
    id: "huszar",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Huszár",
      pl: "Husarz",
      en: "Hussar"
    },
    tag: {
      hu: "Katonaság",
      pl: "Wojskowość",
      en: "Military"
    },
    story: {
      hu: "Ugyanaz a gyökér, mégis két teljesen eltérő legenda. Mi könnyű, fürge lovast csináltunk belőle, a lengyelek meg Báthory István óta megalkották a világ egyik legfélelmetesebb nehézlovasságát - a híres tollszárnyakkal a hátukon. Ha egy csatában felbukkantak, onnantól az ellenségnek már csak annyi dolga maradt, hogy gyorsan elgondolkodjon a menekülésen.",
      pl: "Ten sam korzeń, a jednak dwie zupełnie różne legendy. My zrobiliśmy z nich lekką, zwinną jazdę, a Polacy od czasów Stefana Batorego stworzyli jedną z najgroźniejszych ciężkich kawalerii na świecie - ze słynnymi skrzydłami na plecach. Gdy pojawiali się na polu bitwy, wrogowi pozostawało już tylko szybko pomyśleć o ucieczce.",
      en: "Same root, yet two completely different legends. Hungarians turned them into light, agile cavalry, while Poles - starting under Stephen Báthory - built one of the most fearsome heavy cavalries in history with those iconic wings on their backs. Once they showed up on the battlefield, the enemy's only remaining job was figuring out the fastest way to run."
    }
  },
  {
    id: "kocsi",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Kocsi",
      pl: "Kocz",
      en: "Coach"
    },
    tag: {
      hu: "Utazás",
      pl: "Podróże",
      en: "Travel"
    },
    story: {
      hu: "Ezen nincs mit szépíteni: egy apró magyar falu (Kocs) feltalálta a rugózott szekeret, a világ meg ellopta a nevét. Még az angolok is a mi falunk nevében ülnek, amikor „coach”-nak hívják a buszt... csak szólunk.",
      pl: "Nie ma co owijać w bawełnę: mała węgierska wieś (Kocs) wynalazła wygodny wóz na resorach, a świat ukradł jej nazwę. Nawet Anglicy do dziś siedzą w nazwie naszej wsi, mówiąc na autokar „coach”... tak tylko przypominamy.",
      en: "No point sugarcoating it: a tiny Hungarian village (Kocs) invented the sprung carriage, and the whole world borrowed its name. Even English speakers still ride around in our village whenever they say “coach”... just saying."
    }
  },
  {
    id: "hajnal",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Hajnal",
      pl: "Hejnał",
      en: "Hejnał (Dawn bugle call)"
    },
    tag: {
      hu: "Hagyomány",
      pl: "Tradycja",
      en: "Tradition"
    },
    story: {
      hu: "A krakkóiak büszkesége, a világhírű trombitaszó a Mária-templom tornyából... és fogalmuk sincs sokan, hogy a neve magyarul szó szerint azt jelenti: reggel van, ébresztő, katonák! Magának a krakkói őrjelzésnek már 1392-ből van nyoma, szóval bőven Báthory István előtt fújták, és elég jó az akusztika.",
      pl: "Duma Krakowa, słynna na cały świat melodia trąbki z wieży Mariackiej... a mało kto wie, że jej nazwa po węgiersku znaczy dosłownie: świt, pobudka, żołnierze! Sam sygnał straży w Krakowie jest odnotowany już w 1392 roku, długo przed Stefanem Batorym, i akustyka wciąż daje radę.",
      en: "Kraków's pride and joy, the world-famous trumpet call from St. Mary's Basilica... and plenty of people have no idea the word literally means “dawn” in Hungarian - basically the morning wake-up call for soldiers! Records of the Kraków watch signal go back to 1392, well before Stephen Báthory, and the acoustics still hold up."
    }
  },
  {
    id: "gulyas",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Gulyás",
      pl: "Gulasz",
      en: "Goulash"
    },
    tag: {
      hu: "Gasztronómia",
      pl: "Kuchnia",
      en: "Food"
    },
    story: {
      hu: "Na, itt kezdődnek a diplomáciai feszültségek. Nálunk ez egy tisztes, leveses bográcsos cucc. A lengyelek viszont fogták, besűrítették pörköltté, és rácsapták egy adag krumplipalacsintára. Nem rossz, tényleg, csak egy magyar nagyi szívrohamot kapna tőle.",
      pl: "No i tu zaczynają się napięcia dyplomatyczne. U nas to uczciwa, zupowa potrawa z kociołka. Polacy jednak ją zagęścili, zrobili z niej gęsty sos i rzucili na placek ziemniaczany. Nie mówimy, że jest złe, ale węgierska babcia dostałaby przy tym zawału.",
      en: "Right here is where the diplomatic tensions begin. In Hungary, it's a proper soup cooked in a cauldron. Poles thickened it up into a heavy stew and slapped it on top of a potato pancake. Honestly, it's tasty - it would just give a Hungarian grandma a mild heart attack."
    }
  },
  {
    id: "lecso",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Lecsó",
      pl: "Leczo",
      en: "Lecso"
    },
    tag: {
      hu: "Gasztronómia",
      pl: "Kuchnia",
      en: "Food"
    },
    story: {
      hu: "A másik gasztronómiai bűntett. Nálunk paprika, paradicsom, hagyma, csókolom. A lengyelek? Belepakolnak cukkinit, néha sárgarépát is, meg ami épp a hűtőben maradt. Úgy látszik, náluk a „leczo” inkább egy kollektív konyhai hűtőürítés.",
      pl: "Drugie przestępstwo kulinarne. U nas papryka, pomidor, cebula i koniec tematu. A Polacy? Wrzucają cukinię, czasem marchewkę i wszystko, co akurat zostało w lodówce. Wygląda na to, że „leczo” to w Polsce bardziej akcja czyszczenia lodówki.",
      en: "Culinary crime number two. For Hungarians, it's peppers, tomatoes, onions - end of story. In Poland? Toss in zucchini, sometimes carrots, and whatever else survived in the fridge. Apparently “leczo” is a national fridge-cleaning ritual."
    }
  },
  {
    id: "betyar",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Betyár",
      pl: "Baciar",
      en: "Outlaw / Rascal"
    },
    tag: {
      hu: "Társadalom",
      pl: "Społeczeństwo",
      en: "Society"
    },
    story: {
      hu: "Nálunk a betyár a puszta királya, pisztollyal, subában, a törvény felett. Galíciában, meg Lembergben ebből lett a „baciar” - egy szemtelen, csibész, életvidám városi vagány. Egy kis történelmi downgrade, de legalább a stílus megmaradt.",
      pl: "U nas „betyár” to król puszty, z pistoletem, w kożuchu i ponad prawem. W Galicji i we Lwowie zrobił się z tego „baciar” - bezczelny, wesoły miejski cwaniaczek. Mały historyczny downgrade, ale styl został.",
      en: "In Hungary, a “betyár” was king of the plains - pistol in hand, sheepskin coat on, above the law. In Galicia and Lviv, it morphed into “baciar” - a cheeky, cheerful street rascal. A slight historical downgrade, though the attitude definitely survived."
    }
  },
  {
    id: "tokaji",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Tokaji",
      pl: "Tokaj",
      en: "Tokaj wine"
    },
    tag: {
      hu: "Borkultúra",
      pl: "Wino",
      en: "Wine"
    },
    story: {
      hu: "„Magyarországon született, Lengyelországban nevelkedett.” Így mondják a lengyelek, mert nálunk megtermeltük a bort, ők meg a pincéikben vigyáztak rá... na persze, biztos csak „érlelték”, egy csepp se fogyott el belőle útközben.",
      pl: "„Urodzony na Węgrzech, wychowany w Polsce.” Tak mówią Polacy, bo my robiliśmy wino, a oni trzymali je w swoich piwnicach... no jasne, na pewno tylko „dojrzewało” i ani kropla nie zniknęła po drodze.",
      en: "“Born in Hungary, raised in Poland.” That's the Polish saying, because Hungarians made the wine and Poles guarded it in their cellars... sure, they were definitely just “aging” it, not a single drop disappeared along the way."
    }
  },
  {
    id: "szablya",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Szablya",
      pl: "Szabla",
      en: "Sabre"
    },
    tag: {
      hu: "Fegyverzet",
      pl: "Uzbrojenie",
      en: "Weapons"
    },
    story: {
      hu: "Görbe kard, amivel könnyebb volt levágni a másik fülét lóhátról. Ezt olyan gyorsan átvették tőlünk, hogy a lengyel nemesek nélküle már ki se léptek az utcára - kb. mint ma a telefon töltője nélkül.",
      pl: "Zakrzywiona broń, którą łatwiej było uciąć przeciwnikowi ucho z końskiego grzbietu. Polacy przejęli go tak szybko, że szlachcic bez szabli nie wychodził z domu - mniej więcej tak, jak dziś bez ładowarki do telefonu.",
      en: "A curved sword that made slicing off your opponent's ear from horseback much more efficient. Poles adopted it so quickly that nobles wouldn't step outside without one - roughly like leaving the house without your phone charger today."
    }
  },
  {
    id: "komornyik",
    category: "false-friend",
    isNew: true,
    words: {
      hu: "Komornyik",
      pl: "Komornik",
      en: "Butler vs. Bailiff"
    },
    tag: {
      hu: "Hamis barát",
      pl: "Fałszywy przyjaciel",
      en: "False friend"
    },
    story: {
      hu: "A legjobb „hamis barát” az összes közül! Magyarul a komornyik egy elegáns, frakkos inas, aki hozza a teát a kastélyban. Lengyelül viszont a komornik a... végrehajtó! Szóval ha egy lengyelnek azt mondod, hogy otthon komornyikot fogadtál, nagyon furán fog rád nézni.",
      pl: "Najlepszy „fałszywy przyjaciel” ze wszystkich! Po węgiersku „komornyik” to elegancki lokaj we fraku, który podaje herbatę w zamku. Po polsku komornik to... komornik sądowy! Więc jak powiesz Polakowi, że masz w domu komornika, dziwnie się na ciebie popatrzy.",
      en: "The absolute king of false friends! In Hungarian, a “komornyik” is a classy butler in tails serving tea in a mansion. In Polish, a “komornik” is a debt collector / bailiff! Tell a Polish friend you invited a “komornik” into your home and watch their face."
    }
  },
  {
    id: "kiraly",
    category: "common",
    isNew: false,
    words: {
      hu: "Király",
      pl: "Król",
      en: "King"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "Kivételesen nem mi adtuk nekik, és nem is ők nekünk. Mindketten egy német császár (Nagy Károly) nevéből loptuk el szláv közvetítéssel. Kicsit ciki, de legalább egyszerre voltunk kreatívak.",
      pl: "Wyjątkowo nie my daliśmy im to słowo, ani oni nam. Oba języki podebrały je z imienia cesarza Karola Wielkiego za pośrednictwem Słowian. Trochę wstyd, ale przynajmniej kreatywność była wspólna.",
      en: "For once, neither of us handed this word to the other. Both languages borrowed it via Slavic from the name of Emperor Charlemagne (Charles). Slightly awkward, yet pleasantly coordinated."
    }
  },
  {
    id: "paprika",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Paprika",
      pl: "Papryka",
      en: "Paprika / Pepper"
    },
    tag: {
      hu: "Gasztronómia",
      pl: "Kuchnia",
      en: "Food"
    },
    story: {
      hu: "Bár Amerikából jött, mi csináltunk belőle identitást. Szóval a lengyelek is a mi szavunkkal szórják meg a kaját - még jó, hogy nem raktak rá valami saját szcsprczsz-s nevet.",
      pl: "Choć przyszła z Ameryki, to my zrobiliśmy z niej część narodowej tożsamości. Więc Polacy też posypują jedzenie naszym słowem - dobrze, że nie wymyślili na to jakiegoś swojego szcsprczsz.",
      en: "Even though it came from the Americas, Hungarians turned it into a national identity. So Poles sprinkle their food using our word too - thankfully they didn't invent some unpronounceable Polish tongue-twister for it."
    }
  },
  {
    id: "magyar",
    category: "different-origin",
    isNew: false,
    words: {
      hu: "Magyar",
      pl: "Węgier",
      en: "Hungarian"
    },
    tag: {
      hu: "Külön út",
      pl: "Inna droga",
      en: "Different roots"
    },
    story: {
      hu: "Ezt próbáld megmagyarázni egy külföldinek. Mi hívjuk magunkat magyarnak. Erre a lengyelek meg a fél világ ezer éve valami középkori törzsszövetség (onogur) nevét hajtogatja. Kicsit olyan, mintha a barátodat egész életedben a nagypapája becenevén szólítanád.",
      pl: "Spróbuj wytłumaczyć to obcokrajowcowi. My mówimy o sobie „Magyar”. A Polacy i pół świata od tysiąca lat powtarzają nazwę średniowiecznego związku plemion (Onogur). To trochę tak, jakbyś całe życie mówił do przyjaciela przezwiskiem jego dziadka.",
      en: "Try explaining this one to a foreigner. We call ourselves “Magyar.” Meanwhile, Poles and half the world have spent a thousand years repeating the name of a medieval tribal alliance (Onogur). It's like calling your best friend by their grandpa's nickname your entire life."
    }
  },
  {
    id: "gazda",
    category: "hu-to-pl",
    isNew: false,
    words: {
      hu: "Gazda",
      pl: "Gazda",
      en: "Host / Farmer"
    },
    tag: {
      hu: "Hagyomány",
      pl: "Tradycja",
      en: "Tradition"
    },
    story: {
      hu: "A lengyelben ez a szó a hegyekben (főleg a Tátrában, a góráloknál) maradt meg, és a mai napig a tekintélyes, módosabb hegyi parasztembert, fogadóst jelenti. Szóval ha Zakopanéban egy „gazdához” mész szállásra, ne lepődj meg, hogy magyar szót örököltek hozzá.",
      pl: "W polskim to słowo przetrwało w górach (szczególnie w Tatrach, u górali) i do dziś oznacza szanowanego gospodarza lub właściciela kwatery. Więc jak jedziesz na nocleg do „gazdy” w Zakopanem, nie dziw się, że odziedziczyli węgierskie słowo.",
      en: "In Polish, this word survived in the mountains (especially in the Tatras among the highlanders) and still refers to a respected local farmer or innkeeper. So if you book a room with a “gazda” in Zakopane, don't be surprised they inherited a Hungarian word for it."
    }
  },
  {
    id: "kaposzta",
    category: "common",
    isNew: false,
    words: {
      hu: "Káposzta",
      pl: "Kapusta",
      en: "Cabbage"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "Nincs közös közép-európai konyha enélkül, csak az örök vita marad, hogy ki találta fel előbb a savanyú káposztát meg a töltött káposztát. A szó egyébként közös latin gyökérből jött, de a lengyeleknél a bigos (ami kb. egy sok húsos, káposztás bomba) miatt már szinte nemzeti vallás lett belőle.",
      pl: "Bez tego nie ma wspólnej kuchni środkowoeuropejskiej, zostaje tylko wieczny spór, kto pierwszy wymyślił kiszoną i gołąbki. Słowo ma wspólny łaciński korzeń, ale w Polsce przez bigos (czyli mięsno-kapuścianą bombę) to już prawie religia narodowa.",
      en: "There is no Central European cuisine without this, only the eternal debate over who invented sauerkraut and stuffed cabbage first. The word shares a Latin root, though in Poland bigos (basically a meat-and-cabbage flavor bomb) turned it into a national religion."
    }
  },
  {
    id: "pasztor",
    category: "common",
    isNew: false,
    words: {
      hu: "Pásztor",
      pl: "Pasterz",
      en: "Shepherd"
    },
    tag: {
      hu: "Közös gyökér",
      pl: "Wspólny korzeń",
      en: "Shared root"
    },
    story: {
      hu: "A két szó annyira hasonlít, hogy az ember azt hinné, mindkettő a latin „pastor”-ból jött. Pedig a lengyel pasterz ősi szláv szó a „legeltetni” igéből, a magyar pásztor meg valamelyik szláv nyelvből került hozzánk. Szóval ezt most kivételesen mi kaptuk... a pásztorkultúra pedig tényleg összekötött minket a hegyekben.",
      pl: "Oba słowa są tak podobne, że można by pomyśleć, że oba pochodzą od łacińskiego „pastor”. A jednak polski „pasterz” to stare słowiańskie słowo od „paść”, a węgierski „pásztor” przyszedł do nas z któregoś z języków słowiańskich. Więc tym razem wyjątkowo to my dostaliśmy... a kultura pasterska faktycznie nas w górach połączyła.",
      en: "These two words look so alike you'd assume both came from the Latin “pastor.” In fact, the Polish “pasterz” is an old Slavic word tied to “grazing,” and the Hungarian “pásztor” was borrowed from one of the Slavic languages. So for once, Hungarians were on the receiving end... and shepherd culture really did connect us in the mountains."
    }
  },
  {
    id: "pogacsa",
    category: "different-origin",
    isNew: false,
    words: {
      hu: "Pogácsa",
      pl: "Podpłomyk",
      en: "Savory scone / Flatbread"
    },
    tag: {
      hu: "Külön út",
      pl: "Inna droga",
      en: "Different roots"
    },
    story: {
      hu: "Nálunk a pogácsa egy sós, tepertős vagy sajtos kincs, ami nélkül nincs családi összejövetel. A lengyeleknél nincs meg ugyanez a szó, náluk a podpłomyk vagy a különböző kelt tészták mennek helyette... szóval ha egyszer pogácsát viszel nekik, garantáltan azonnal el fogják kérni a receptet.",
      pl: "U nas „pogácsa” to słony skarb ze skwarkami albo serem, bez którego nie ma spotkania rodzinnego. W Polsce nie ma tego samego słowa, zamiast tego są podpłomyki albo drożdżówki... więc jak kiedyś przywieziesz Polakom pogácsę, od razu poproszą o przepis.",
      en: "In Hungary, “pogácsa” is a savory, cracklings- or cheese-loaded treasure without which no family gathering counts. Polish doesn't share the same word - flatbreads like podpłomyk or yeast bakes take its place... so if you ever bring them a batch of pogácsa, they'll instantly ask for the recipe."
    }
  },
  {
    id: "csakany",
    category: "hu-to-pl",
    noQuiz: true,
    isNew: false,
    words: {
      hu: "Csákány",
      pl: "Czekan",
      en: "Battle axe / Ice axe"
    },
    tag: {
      hu: "Fegyverzet",
      pl: "Uzbrojenie",
      en: "Weapons"
    },
    story: {
      hu: "A középkori harci fejsze, amit a magyar és lengyel katonák is előszeretettel használtak közelharcban. Mára a lengyelben inkább a hegymászók jégcsákányaként él tovább... kicsit békésebb karrier, mint régen a csatatéren. Hogy a szó tőlünk ment-e át, az vitatott: van, aki szerint igen, a PWN lengyel szótára szerint viszont román eredetű, és ukrán kerülővel ért oda. Ezen azóta is csákányoznak.",
      pl: "Średniowieczny topór bojowy, którego węgierscy i polscy żołnierze chętnie używali w walce wręcz. Dziś w polskim żyje głównie jako czekan wspinaczkowy... trochę spokojniejsza kariera niż kiedyś na polu bitwy. Czy to słowo przyszło od nas, to sprawa sporna: jedni mówią, że tak, a słownik PWN wywodzi je z rumuńskiego, przez ukraiński. O to też można kruszyć czekany.",
      en: "A medieval war axe favored by both Hungarian and Polish soldiers in close combat. Today in Polish it mostly lives on as a mountaineer's ice axe... a slightly more peaceful career than back on the battlefield. Whether the word came from Hungarian is disputed: some say yes, while the Polish PWN dictionary traces it to Romanian, by way of Ukrainian. They are still at it, axes in hand."
    }
  },
  {
    id: "palacsinta",
    category: "different-origin",
    isNew: false,
    words: {
      hu: "Palacsinta",
      pl: "Naleśnik",
      en: "Crepe / Pancake"
    },
    tag: {
      hu: "Külön út",
      pl: "Inna droga",
      en: "Different roots"
    },
    story: {
      hu: "Na, itt nincs szóegyezés, de jó kis poénforrás: a magyar palacsinta latin eredetű, a lengyel naleśnik viszont a források szerint főleg egy rácsot jelentő régi szláv szóból ered. Egyébként ugyanazt a dolgot csináljuk mindketten, csak mi néha Hortobágyi módra telepakoljuk hússal, ők meg inkább túróval meg lekvárral tolják.",
      pl: "Tu akurat słowa nie są podobne, ale historia jest fajna: węgierska „palacsinta” pochodzi z łaciny, a polski naleśnik według źródeł wywodzi się głównie ze starego słowiańskiego słowa oznaczającego kratę lub ruszt. W sumie robimy to samo, tylko my czasem pakujemy w niego mięso po hortobágysku, a wy wolicie twaróg i dżem.",
      en: "No matching word here, just a fun contrast: the Hungarian “palacsinta” comes from Latin, while the Polish “naleśnik” is mainly traced back to an old Slavic word meaning a grate or grill. Either way, we're making the exact same thing - Hungarians just sometimes stuff it with meat, while Poles stick to sweet cottage cheese and jam."
    }
  },
  {
    id: "szatyor",
    category: "different-origin",
    isNew: false,
    words: {
      hu: "Szatyor / Táska",
      pl: "Siatka / Torba",
      en: "Bag / Tote"
    },
    tag: {
      hu: "Külön út",
      pl: "Inna droga",
      en: "Different roots"
    },
    story: {
      hu: "Ez tipikusan a hétköznapi piacozós kategória: a magyar szatyor a szótár szerint ismeretlen eredetű szó, a lengyel siatka (háló) pedig ugyanazt a szatyrot jelenti. Plusz ott van a torba szó, amit mi is simán értünk, csak ők nemcsak a válltáskára, hanem néha a sima zacskóra is használják.",
      pl: "Typowo bazarowa kategoria: węgierskie słowo „szatyor” według słowników jest nieznanego pochodzenia, a polska siatka oznacza dokładnie to samo. Do tego dochodzi „torba”, którą u nas też łatwo zrozumieć, choć w Polsce czasem mówi się tak nawet na zwykłą foliówkę.",
      en: "Pure everyday market vocabulary: according to dictionaries, the Hungarian “szatyor” is of unknown origin, while the Polish “siatka” (net bag) serves the exact same role. Add “torba” to the mix - Hungarians understand it easily too, though in Poland it covers everything from a shoulder bag to a plain plastic sack."
    }
  }
];

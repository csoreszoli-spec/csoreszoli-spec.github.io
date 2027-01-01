/* ============ ESEMÉNYEK ============
   Új megálló: másolj le egy { ... }, blokkot, tedd az időrendben jó helyre, és adj neki egyedi id-t.
   dot:     ez látszik a csúszkán (évszám)
   era:     "kozep", "torok", "szabad", "szazad" vagy "ma"
   map:     a Bratanki-térkép kapcsolódó történetének id-ja, vagy "" ha nincs ilyen
   sources: [nyelv, cím] párok
   FONTOS: a szövegen belül sima " jel nem lehet. Magyarul és lengyelül „ilyen”, angolul “ilyen” idézőjelet használj. */
const EVENTS = [
  {
    id: "nulladik", dot: "986", era: "kozep", map: "legenda-imre",
    hu: {
      year: "986 körül",
      title: "A nulladik sztori: egy válás",
      story: "Az első közös sztorink rögtön családi dráma. A leendő lengyel király, Vitéz Boleszláv magyar feleséget választ. Megszületik a fiuk, Bezprym, aztán Boleszláv hazaküldi az asszonyt, és mást vesz el. Thietmar püspök feljegyezte, csak az asszony nevét felejtette ki. Közel ötszáz évvel később Jan Długosz kisegítette: legyen Judit, Géza lánya. Ma többen inkább az erdélyi Gyula lányára gyanakszanak. Azóta jobban kijövünk.",
      today: "Egyes történészek szerint Veszprém városa Bezprymről kapta a nevét. Mások szerint csak dimbes-dombos."
    },
    pl: {
      year: "Około 986",
      title: "Historia zerowa: rozwód",
      story: "Nasza pierwsza wspólna historia to od razu dramat rodzinny. Przyszły król Polski, Bolesław Chrobry, bierze sobie żonę z Węgier. Rodzi się im syn Bezprym, po czym Bolesław odsyła żonę i żeni się z inną. Biskup Thietmar to zapisał, zapomniał tylko o imieniu kobiety. Prawie pięćset lat później wyręczył go Jan Długosz: niech będzie Judyta, córka Gejzy. Dziś wielu stawia raczej na córkę Gyuli z Siedmiogrodu. Od tamtej pory dogadujemy się lepiej.",
      today: "Zdaniem części historyków węgierskie miasto Veszprém wzięło nazwę od Bezpryma. Inni mówią, że jest po prostu pagórkowate."
    },
    en: {
      year: "Around 986",
      title: "Story Zero: A Divorce",
      story: "Our very first shared story is a family drama. The future king of Poland, Bolesław the Brave, takes a wife from Hungary. Their son Bezprym is born, then Bolesław sends her away and marries someone else. Bishop Thietmar wrote it down, but left out her name. Almost five hundred years later, Jan Długosz helped him out: let’s say Judith, daughter of Géza. Today many would rather bet on a daughter of Gyula of Transylvania. We’ve got along better since.",
      today: "Some historians say the Hungarian city of Veszprém was named after Bezprym. Others say it’s just hilly."
    },
    sources: [
      ["HU", "http://ujkor.hu/content/vajk-nevenek-lejegyzoje-thietmar-az-ezredfordulo-kronikasa-es-magyarok"],
      ["HU", "https://hu.wikipedia.org/wiki/Veszpr%C3%A9m_t%C3%B6rt%C3%A9nete"],
      ["PL", "https://bazhum.muzhp.pl/media/files/Historia_Slavorum_Occidentis/Historia_Slavorum_Occidentis-r2015-t2(9)/Historia_Slavorum_Occidentis-r2015-t2(9)-s250-268/Historia_Slavorum_Occidentis-r2015-t2(9)-s250-268.pdf"],
      ["PL", "https://historia.rp.pl/historia-polski/art41010771-bezprym-syn-boleslawa-chrobrego-zapomniany-wladca-polski"],
      ["PL", "https://przezwieki.pl/bezprym-biografia"]
    ]
  },
  {
    id: "parbaj", dot: "1034", era: "kozep", map: "laszlo",
    hu: {
      year: "1034 körül",
      title: "Párbaj egy feleségért",
      story: "Béla herceg menekült Lengyelországban, miután itthon megvakították az apját, Vazult. A pomeránok épp nem akarnak adót fizetni, legyen hát párbaj! A lengyel fejedelem és fiai nem kapkodnak, Béla viszont jelentkezik. Lándzsával kiemeli a nyeregből a pomerán vezért, és viszi a lengyel hercegnő kezét. Legalábbis a magyar krónika így meséli. A lengyel történészek szerint kicsit nagyon jól sikerült mese.",
      today: "A fiukból lett Szent László, a magyarországi lengyelek védőszentje."
    },
    pl: {
      year: "Około 1034",
      title: "Pojedynek o żonę",
      story: "Książę Béla ukrywa się w Polsce, bo na Węgrzech oślepiono jego ojca, Vazula. Pomorzanie akurat nie chcą płacić daniny, niech więc rozstrzygnie pojedynek! Polski książę i jego synowie jakoś się nie spieszą, za to zgłasza się Béla. Kopią wysadza pomorskiego wodza z siodła i zdobywa rękę polskiej księżniczki. Tak przynajmniej opowiada węgierska kronika. Zdaniem polskich historyków to trochę zbyt udana bajka.",
      today: "Ich synem był święty Władysław, patron Polaków na Węgrzech."
    },
    en: {
      year: "Around 1034",
      title: "A Duel for a Wife",
      story: "Prince Béla is a refugee in Poland, because back in Hungary his father Vazul has been blinded. The Pomeranians don’t feel like paying their tribute, so let a duel decide! The Polish ruler and his sons are in no hurry, but Béla volunteers. He knocks the Pomeranian leader out of the saddle with his lance and wins the hand of the Polish princess. At least that’s how the Hungarian chronicle tells it. Polish historians find the tale a little too good.",
      today: "Their son became Saint Ladislaus, patron of the Poles in Hungary."
    },
    sources: [
      ["HU", "https://mki.gov.hu/hu/hirek-hu/evfordulok-hu/tronomlas-domoson-halal-a-patak-partjan-960-eve-hunyt-el-i-bela-kiraly"],
      ["PL", "https://histmag.org/Bela-I-na-wygnaniu-w-Polsce-Pojedynki-intrygi-tajemnice-14921"],
      ["PL", "https://journals.us.edu.pl/index.php/SPP/article/download/15107/12848/70993"]
    ]
  },
  {
    id: "1079", dot: "1079", era: "kozep", map: "laszlo",
    hu: {
      year: "1079",
      title: "A vendég, aki nem szállt le a lóról",
      story: "Merész Boleszláv lengyel király kivégezteti a krakkói püspököt, és menekülnie kell. Kihez? Szent Lászlóhoz, aki Lengyelországban nevelkedett. László leszáll a lováról, és gyalog várja a vendéget. Boleszláv fent marad: ezt a fiút én neveltem fel, én ültettem trónra, majd nyeregből adok neki puszit. A magyarok megjegyezték. László viszont testvérként fogadta.",
      today: "Lászlóból szent lett, a kivégzett püspökből is. Aki a lovon maradt, az kimaradt."
    },
    pl: {
      year: "1079",
      title: "Gość, który nie zsiadł z konia",
      story: "Bolesław Śmiały skazuje na śmierć biskupa krakowskiego i musi uciekać. Do kogo? Do świętego Władysława, króla Węgier, który wychował się w Polsce. Władysław zsiada z konia i czeka na gościa pieszo. Bolesław zostaje w siodle: tego chłopca ja wychowałem, ja go posadziłem na tronie, więc całusa dostanie z konia. Węgrzy to zapamiętali. Władysław i tak przyjął go jak brata.",
      today: "Władysław został świętym, stracony biskup także. Ten, który został na koniu, jakoś nie."
    },
    en: {
      year: "1079",
      title: "The Guest Who Wouldn’t Get Off His Horse",
      story: "The Polish king Bolesław the Bold has the bishop of Kraków executed and has to flee. To whom? To Saint Ladislaus, King of Hungary, who was brought up in Poland. Ladislaus gets off his horse and waits for his guest on foot. Bolesław stays up there: I raised this boy, I put him on the throne, so he can have his kiss from the saddle. The Hungarians remembered. Ladislaus still received him like a brother.",
      today: "Ladislaus became a saint, and so did the executed bishop. The one who stayed on his horse did not."
    },
    sources: [
      ["HU", "https://ujkor.hu/content/ismertek-e-kozepkori-lengyel-kronikasok-szent-laszlot-es-magyar-kiralysagat"],
      ["PL", "https://wolnelektury.pl/katalog/lektura/gall-anonim-kronika-polska.html"]
    ]
  },
  {
    id: "1241", dot: "1241", era: "kozep", map: "kinga",
    hu: {
      year: "1241",
      title: "Nászút helyett menekülés",
      story: "Jönnek a tatárok, Boleszláv lengyel herceg pedig fogja a feleségét, Kingát, és magyar földre menekül. Jó ötletnek tűnt: Kinga apja volt a magyar király. Csakhogy a tatárok is arra tartottak. Áprilisban a Sajónál a magyar sereget is szétverték, úgyhogy a herceg mehetett tovább Morvaországba.",
      today: "Kinga ma szent, és a budapesti lengyel templom kórusa az ő nevét viseli."
    },
    pl: {
      year: "1241",
      title: "Zamiast podróży poślubnej: ucieczka",
      story: "Nadciągają Tatarzy, a książę Bolesław zabiera żonę Kingę i ucieka na ziemie węgierskie. Pomysł wydawał się dobry: ojcem Kingi był król Węgier. Tyle że Tatarzy szli w tę samą stronę. W kwietniu nad rzeką Sajó rozbili także wojsko węgierskie, więc książę musiał ruszać dalej, na Morawy.",
      today: "Kinga jest świętą, a jej imię nosi chór polskiego kościoła w Budapeszcie."
    },
    en: {
      year: "1241",
      title: "Not Quite a Honeymoon",
      story: "The Mongols are coming, so the Polish duke Bolesław grabs his wife Kinga and flees to Hungarian lands. It seemed a good idea: Kinga’s father was the King of Hungary. Unfortunately, the Mongols were heading the same way. In April they crushed the Hungarian army at the Sajó river too, and the duke had to move on to Moravia.",
      today: "Kinga is a saint, and the choir of the Polish church in Budapest bears her name."
    },
    sources: [
      ["HU", "https://hu.wikipedia.org/wiki/%C3%81rp%C3%A1d-h%C3%A1zi_Szent_Kinga"],
      ["PL", "https://pl.wikipedia.org/wiki/Boles%C5%82aw_V_Wstydliwy"]
    ]
  },
  {
    id: "1364", dot: "1364", era: "kozep", map: "visegrad",
    hu: {
      year: "1364",
      title: "Csúcstalálkozó, degeszre etetve",
      story: "Nagy Kázmér Krakkóba hívja a fél kontinenst: ott van a mi Nagy Lajosunk, a császár, sőt még a ciprusi király is. Napirenden a lengyel trón öröklése és Kelet-Európa békéje, mellette lovagi torna és vadászat. A krónikás szerint a lakomán mindenki többet kapott, mint amennyit kívánt. A hagyomány úgy tartja, hogy egy krakkói polgár, Wierzynek volt a házigazda.",
      today: "Krakkó főterén ma is működik Wierzynek nevű étterem."
    },
    pl: {
      year: "1364",
      title: "Szczyt z pełnym brzuchem",
      story: "Kazimierz Wielki zaprasza do Krakowa pół kontynentu: jest Ludwik Węgierski, cesarz, a nawet król Cypru. W programie następstwo tronu polskiego i pokój w Europie Wschodniej, a do tego turniej rycerski i polowanie. Kronikarz pisze, że na uczcie każdy dostał więcej, niż sam sobie życzył. Tradycja głosi, że gospodarzem był krakowski mieszczanin Wierzynek.",
      today: "Przy krakowskim Rynku nadal działa restauracja „Wierzynek”."
    },
    en: {
      year: "1364",
      title: "A Summit on a Full Stomach",
      story: "Casimir the Great invites half the continent to Kraków: Louis of Hungary, the Emperor, even the King of Cyprus. On the agenda: the Polish succession and peace in Eastern Europe, plus jousting and hunting. According to the chronicler, everyone at the feast got more than they wished for. Tradition says the host was a Kraków burgher named Wierzynek.",
      today: "A restaurant called Wierzynek still stands on Kraków’s main square."
    },
    sources: [
      ["HU", "https://real.mtak.hu/178826/1/VT2023_2Skorka.pdf"],
      ["PL", "https://zpe.gov.pl/a/polityka-zagraniczna-kazimierza-wielkiego/DTjDpPDKB"]
    ]
  },
  {
    id: "1467", dot: "1467", era: "kozep", map: "izabella",
    hu: {
      year: "1467",
      title: "Ötödik fiú, szinte nulla esély",
      story: "Újév napján megszületik Zsigmond, Kázmér lengyel király ötödik fia. Négy bátyja van, trónra tehát nem nagyon számíthat. Fiatalon jobb híján a bátyja, Ulászló udvarában él, aki közben cseh és magyar király lett. Aztán 1506-ban mégis Zsigmondé a lengyel korona. 1512-ben pedig megnősül: magyar lányt vesz el, Szapolyai Borbálát.",
      today: "Ő öntette a Wawel híres harangját, a Zsigmondot. Ma is megszólal a nagy napokon."
    },
    pl: {
      year: "1467",
      title: "Piąty syn, szanse prawie żadne",
      story: "W Nowy Rok rodzi się Zygmunt, piąty syn króla Kazimierza Jagiellończyka. Ma czterech starszych braci, więc na tron raczej nie ma co liczyć. W młodości z braku lepszych zajęć mieszka na dworze brata Władysława, który zdążył zostać królem Czech i Węgier. A jednak w 1506 roku korona Polski trafia do Zygmunta. W 1512 roku król się żeni: z Węgierką, Barbarą Zápolyą.",
      today: "To on ufundował słynny dzwon na Wawelu, Zygmunta. Do dziś bije w najważniejsze dni."
    },
    en: {
      year: "1467",
      title: "Fifth Son, Next to No Chance",
      story: "On New Year’s Day, Sigismund is born, the fifth son of King Casimir IV of Poland. He has four older brothers, so the throne is hardly worth dreaming about. As a young man with nothing better to do, he lives at the court of his brother Vladislaus, who has become King of Bohemia and Hungary. Yet in 1506 the Polish crown is his. In 1512 he marries, and the bride is Hungarian: Barbara Zápolya.",
      today: "He commissioned the famous bell at Wawel, the Sigismund. It still rings on the biggest days."
    },
    sources: [
      ["PL", "https://dzieje.pl/postacie/zygmunt-i-stary"],
      ["PL", "https://www.national-geographic.pl/ludzie/zygmunt-stary-wiodl-zycie-bogatego-kawalera-nie-spodziewal-sie-objecia-tronu/"],
      ["PL", "https://www.termedia.pl/Zycie-malzenskie-krola-Zygmunta-I-Starego-1467-8211-1548-,5,9123,0,1.html"],
      ["PL", "https://dzieje.pl/node/64540"]
    ]
  },
  {
    id: "1490", dot: "1490", era: "kozep", map: "ulaszlo",
    hu: {
      year: "1490",
      title: "A király, aki nem tudott nemet mondani",
      story: "Mátyás után lengyel királyfi ül a magyar trónra: Jagelló Ulászló. Bármit kértek tőle, állítólag csak annyit felelt: „dobzse”, vagyis jól van. Rajta is maradt a Dobzse László név. Pedig nem volt buta ember: több nyelven beszélt, és ügyes diplomatának tartották.",
      today: "A „dobrze” ma is az egyik első szó, amit egy magyar megtanul lengyelül. Vigyázat, trónnal járhat!"
    },
    pl: {
      year: "1490",
      title: "Król, który nie umiał odmawiać",
      story: "Po Macieju Korwinie na węgierskim tronie zasiada polski królewicz Władysław Jagiellończyk. O cokolwiek go proszono, podobno odpowiadał tylko: „dobrze”. I tak już zostało: Węgrzy do dziś nazywają go Dobzse László. A przecież nie był głupi: znał kilka języków i uchodził za sprawnego dyplomatę.",
      today: "„Dobrze” to jedno z pierwszych polskich słów, jakich uczy się Węgier. Ostrożnie, można od tego dostać tron!"
    },
    en: {
      year: "1490",
      title: "The King Who Couldn’t Say No",
      story: "After Matthias Corvinus, a Polish prince takes the Hungarian throne: Vladislaus Jagiellon. Whatever people asked, he supposedly just said “dobrze”, meaning “all right”. The nickname stuck, and Hungarians still call him Dobzse László. He was no fool, though: he spoke several languages and was seen as a skilled diplomat.",
      today: "“Dobrze” is one of the first Polish words a Hungarian learns. Careful, it may come with a throne!"
    },
    sources: [
      ["HU", "https://mek.oszk.hu/00800/00840/html/jokai90.htm"],
      ["PL", "https://www.national-geographic.pl/podcasty/krol-wladyslaw-zgadzal-sie-na-wszystko-w-jego-czasach-jagiellonowie-zasiadali-na-4-europejskich-tronach/"]
    ]
  },
  {
    id: "1526", dot: "1526", era: "torok", map: "",
    hu: {
      year: "1526",
      title: "Mohácsnál lengyelek is álltak",
      story: "Lenart Gnoiński nagyjából 1500 lengyel harcossal érkezik a magyar táborba. Tapasztalt katona, és azt tanácsolja: maradjunk a tábornál, és védekezzünk. A magyar nemesek viszont támadni akartak, és ők győztek. Mármint a vitában.",
      today: "A csatában harcoló lengyelek emlékét ma emlékmű őrzi."
    },
    pl: {
      year: "1526",
      title: "Pod Mohaczem stali też Polacy",
      story: "Lenart Gnoiński przybywa do węgierskiego obozu z około 1500 polskimi żołnierzami. Jest doświadczony i radzi: zostańmy przy obozie i brońmy się. Węgierska szlachta woli jednak atakować i wygrywa. To znaczy: wygrywa dyskusję.",
      today: "O Polakach walczących w tej bitwie przypomina pomnik."
    },
    en: {
      year: "1526",
      title: "There Were Poles at Mohács Too",
      story: "Lenart Gnoiński arrives in the Hungarian camp with about 1,500 Polish soldiers. He is experienced, and his advice is to stay by the camp and defend. The Hungarian nobles want to attack, and they win. The argument, that is.",
      today: "A monument remembers the Poles who fought in the battle."
    },
    sources: [
      ["HU", "https://real.mtak.hu/246186/1/Nagy-L.Istvan-Amagyarhadseregamohacsicsataban.pdf"],
      ["PL", "https://pl.wikipedia.org/wiki/Bitwa_pod_Mohaczem"]
    ]
  },
  {
    id: "1528", dot: "1528", era: "torok", map: "izabella",
    hu: {
      year: "1528",
      title: "A király, aki fél évre beköltözött",
      story: "Szapolyai János elveszíti a csatát Ferdinánddal szemben, és Lengyelországba menekül. Jan Tarnowski átadja neki a tarnówi várát, ő maga pedig valószínűleg elköltözik otthonról. Ezt nevezem vendégszeretetnek! János a hagyomány szerint arany pajzzsal és buzogánnyal hálálta meg.",
      today: "2013-ban a lengyel és a magyar elnök Tarnówban megkapta a buzogány másolatát."
    },
    pl: {
      year: "1528",
      title: "Król, który wprowadził się na pół roku",
      story: "Jan Zápolya przegrywa bitwę z Ferdynandem i ucieka do Polski. Jan Tarnowski oddaje mu swój zamek w Tarnowie, a sam prawdopodobnie wyprowadza się z domu. To się nazywa gościnność! Według tradycji król odwdzięczył się złotą tarczą i buławą.",
      today: "W 2013 roku prezydenci Polski i Węgier dostali w Tarnowie kopie tej buławy."
    },
    en: {
      year: "1528",
      title: "The King Who Moved In for Six Months",
      story: "John Zápolya loses a battle against Ferdinand and flees to Poland. Jan Tarnowski gives him his own castle in Tarnów and probably moves out himself. Now that’s hospitality! By tradition, John thanked him with a golden shield and a mace.",
      today: "In 2013 the presidents of Poland and Hungary were given copies of that mace in Tarnów."
    },
    sources: [
      ["HU", "https://epa.oszk.hu/01500/01500/00018/pdf/EPA01500_lymbus_2021_01_149-198.pdf"],
      ["PL", "https://www.national-geographic.pl/traveler/artykul/tarnow-byl-kiedys-stolica-wegier-to-tu-zamieszkal-w-zamku-wegierski-krol-jan-zapolya-jaki-los-go-spotkal"],
      ["PL", "https://dzieje.pl/node/12461"]
    ]
  },
  {
    id: "1533", dot: "1533", era: "torok", map: "",
    hu: {
      year: "1533",
      title: "Az első magyar könyv, Krakkóból",
      story: "Mohács után hét évvel végre megjelenik az első könyv, amely elejétől a végéig magyarul szól: Szent Pál levelei, Komjáti Benedek fordításában. Csak éppen nem Budán, hanem Krakkóban, Hieronymus Vietor műhelyében. Akkoriban onnan jött a magyar könyvek java. Mi írtuk, ők nyomták.",
      today: "Az Akadémia könyvtárának oldaláról ma is letöltheted. 360 megabájt, úgyhogy Szent Pál wifit ajánl."
    },
    pl: {
      year: "1533",
      title: "Pierwsza węgierska książka? Z Krakowa!",
      story: "Siedem lat po Mohaczu ukazuje się wreszcie pierwsza książka w całości po węgiersku: listy świętego Pawła w przekładzie Benedeka Komjátiego. Tyle że nie w Budzie, lecz w Krakowie, w drukarni Hieronima Wietora. To stamtąd pochodziła wtedy większość węgierskich książek. My pisaliśmy, Polacy drukowali.",
      today: "Można ją dziś pobrać ze strony biblioteki Węgierskiej Akademii Nauk. Ma 360 megabajtów, więc święty Paweł poleca wi-fi."
    },
    en: {
      year: "1533",
      title: "The First Hungarian Book, Made in Kraków",
      story: "Seven years after Mohács, the first book entirely in Hungarian finally appears: the letters of Saint Paul, translated by Benedek Komjáti. Only it comes not from Buda but from Kraków, from the workshop of Hieronymus Vietor. Most Hungarian books came from there at the time. We wrote them, the Poles printed them.",
      today: "You can still download it from the library of the Hungarian Academy of Sciences. It’s 360 megabytes, so Saint Paul recommends Wi-Fi."
    },
    sources: [
      ["HU", "https://mnl.gov.hu/print/1855"],
      ["HU", "https://real-r.mtak.hu/660"],
      ["PL", "https://iti.abtk.hu/lendulet-humanista/bartok-honlap/bartok2013a.pdf"]
    ]
  },
  {
    id: "1683", dot: "1683", era: "torok", map: "parkany",
    hu: {
      year: "1683",
      title: "Barátok a front két oldalán",
      story: "Thököly Imre a török szövetségese, Sobieski lengyel király Bécset menti. Papíron ellenfelek, közben követek járnak köztük, és Sobieski felajánlja, hogy közbenjár érte a császárnál. Augusztusban a lengyelek csúnyán megverik a kurucokat. Másnap Thököly megtagadja a nagyvezír parancsát, hogy vonuljon Bécs alá.",
      today: "Jó emlékeztető, hogy a barátság nem mindig jelent azonos oldalt."
    },
    pl: {
      year: "1683",
      title: "Przyjaciele po dwóch stronach frontu",
      story: "Imre Thököly jest sojusznikiem Turków, król Jan Sobieski ratuje Wiedeń. Na papierze przeciwnicy, a jednak krążą między nimi posłowie i Sobieski oferuje, że wstawi się za nim u cesarza. W sierpniu Polacy dotkliwie biją kuruców. Następnego dnia Thököly odmawia wykonania rozkazu wielkiego wezyra, by ruszyć pod Wiedeń.",
      today: "Dobre przypomnienie, że przyjaźń nie zawsze oznacza tę samą stronę."
    },
    en: {
      year: "1683",
      title: "Friends on Opposite Sides",
      story: "Imre Thököly is allied with the Turks, while King John Sobieski saves Vienna. On paper they are enemies, yet envoys travel between them, and Sobieski offers to put in a word for him with the Emperor. In August the Poles beat Thököly’s men badly. The next day he refuses the Grand Vizier’s order to march on Vienna.",
      today: "A good reminder that friends don’t always stand on the same side."
    },
    sources: [
      ["HU", "https://hu.wikipedia.org/wiki/Th%C3%B6k%C3%B6ly_Imre"],
      ["HU", "https://mek.oszk.hu/05600/05641/html/2kotet/01.htm"],
      ["PL", "https://zpe.gov.pl/watek/LP59ZRXQZ2/3/a/odsiecz-wiedenska/D1VCFHD77"]
    ]
  },
  {
    id: "1769", dot: "1769", era: "torok", map: "",
    hu: {
      year: "1769",
      title: "Lengyel főhadiszállás Eperjesen",
      story: "Az oroszok ellen lázadó lengyel nemeseknek otthon forró a talaj, ezért a vezetőségük a Magyar Királyságba, Eperjesre költözik. Királyt akarnak letaszítani a trónról, és egy másik jelöltet is győzködnek, hogy fogadja el a koronát. Mellesleg szabadkőműves páholyt is alapítanak, Erényes Utazó néven. Unatkozni biztosan nem unatkoztak.",
      today: "Eperjes ma Prešov, Szlovákia: egy város, három nemzet történelmében."
    },
    pl: {
      year: "1769",
      title: "Polska kwatera główna w Preszowie",
      story: "Konfederatom barskim, walczącym z Rosjanami, w kraju pali się grunt pod nogami, więc ich władze przenoszą się do Preszowa w Królestwie Węgier. Chcą zdetronizować króla i namawiają innego kandydata do przyjęcia korony. Przy okazji zakładają lożę masońską „Cnotliwy Podróżny”. Nudno na pewno nie było.",
      today: "Preszów leży na Słowacji: jedno miasto w historii trzech narodów."
    },
    en: {
      year: "1769",
      title: "Polish Headquarters in Eperjes",
      story: "Things are getting too hot at home for the Polish nobles rebelling against Russia, so their leaders move to Eperjes in the Kingdom of Hungary. They want to dethrone their king, and they urge another candidate to accept the crown. They also find time to found a Masonic lodge called the Virtuous Traveller. Boring it was not.",
      today: "Eperjes is now Prešov in Slovakia: one town in the history of three nations."
    },
    sources: [
      ["HU", "https://tti.abtk.hu/images/kiadvanyok/folyoiratok/Vilagtortenet_2016_tol/2024/2024_1/VT_2024-1_Ring.pdf"],
      ["PL", "https://zpe.gov.pl/a/konfederacja-barska/DISUCqt1W"]
    ]
  },
  {
    id: "1771", dot: "1771", era: "torok", map: "",
    hu: {
      year: "1771",
      title: "A rab, aki hajóval lépett le",
      story: "Benyovszky Móric a Magyar Királyságban született, és a lengyelek oldalán harcolt a bari konföderációban. Az oroszok elfogták, és Kamcsatkáig száműzték. Ott fellázította a többi rabot, és 1771 májusában vagy hetvenen elhajóztak. Öt évvel később, legalábbis a saját emlékiratai szerint, Madagaszkáron uralkodónak kiáltották ki. Szerényebb önéletrajzot is láttunk már.",
      today: "Lengyelül a sakkban a fojtott mattot Beniowski-mattnak is hívják. Magyar, lengyel és szlovák is a magáénak vallja."
    },
    pl: {
      year: "1771",
      title: "Zesłaniec, który odpłynął",
      story: "Maurycy Beniowski urodził się w Królestwie Węgier, a walczył po stronie polskiej, w konfederacji barskiej. Rosjanie schwytali go i zesłali aż na Kamczatkę. Tam podburzył współwięźniów i w maju 1771 roku około siedemdziesięciu ludzi odpłynęło statkiem. Pięć lat później, przynajmniej według jego własnych pamiętników, obwołano go władcą na Madagaskarze. Widywaliśmy skromniejsze życiorysy.",
      today: "Mata zduszonego nazywa się po polsku także matem Beniowskiego. Za swojego uważają go Węgrzy, Polacy i Słowacy."
    },
    en: {
      year: "1771",
      title: "The Prisoner Who Sailed Away",
      story: "Maurice Benyovszky was born in the Kingdom of Hungary and fought on the Polish side in the Bar Confederation. The Russians captured him and exiled him all the way to Kamchatka. There he stirred up the other prisoners, and in May 1771 some seventy of them sailed away. Five years later, at least according to his own memoirs, he was proclaimed ruler in Madagascar. We’ve seen humbler CVs.",
      today: "In Polish chess, the smothered mate is also called the Beniowski mate. Hungarians, Poles and Slovaks all claim him."
    },
    sources: [
      ["HU", "https://mek.oszk.hu/02600/02665/02665.htm"],
      ["PL", "https://www.national-geographic.pl/historia/maurycy-beniowski-polski-cesarz-madagaskaru/"],
      ["EN", "https://culture.pl/en/article/maurycy-august-beniowski-king-of-madagascar"]
    ]
  },
  {
    id: "1831", dot: "1831", era: "szabad", map: "legio",
    hu: {
      year: "1831",
      title: "Levél a királynak: segítsünk a lengyeleken!",
      story: "A lengyelek az orosz cár ellen harcolnak, a magyar vármegyék pedig tollat ragadnak. Bars megye kezdi, aztán sorra írják a királynak: tegyen valamit értük! A király nem tett. A menekült lengyelek mégsem felejtették el: azt írták, nem volt nép, amely nyíltabban és bátrabban állt volna melléjük.",
      today: "17 évvel később lengyelek jöttek harcolni a magyar szabadságért."
    },
    pl: {
      year: "1831",
      title: "List do króla: pomóżmy Polakom!",
      story: "Polacy walczą z carem, a węgierskie komitaty chwytają za pióro. Zaczyna komitat Bars, potem kolejne piszą do króla: zróbmy coś dla nich! Król nie zrobił nic. Polscy emigranci jednak nie zapomnieli. Napisali, że nie było ludu, który by „jawniej i śmielej” okazał im przyjaźń.",
      today: "17 lat później Polacy przyszli walczyć o wolność Węgier."
    },
    en: {
      year: "1831",
      title: "Dear King, Let’s Help the Poles!",
      story: "The Poles are fighting the Tsar, and the counties of Hungary reach for their pens. Bars county starts, then one after another they write to the king: do something for them! He didn’t. The Polish exiles never forgot it, though. They wrote that no other people had shown them friendship more openly or more boldly.",
      today: "17 years later, Poles came to fight for Hungary’s freedom."
    },
    sources: [
      ["HU", "https://tti.btk.mta.hu/images/kiadvanyok/folyoiratok/tsz/tsz_2021_4/TSZ_2021-4_Nagy.pdf"],
      ["PL", "https://bazhum.muzhp.pl/media/texts/przeglad-historyczny/1969-tom-60-numer-1/przeglad_historyczny-r1969-t60-n1-s114-129.pdf"]
    ]
  },
  {
    id: "1849", dot: "1849", era: "szabad", map: "bem",
    hu: {
      year: "1849",
      title: "Woroniecki, aki a magyarokért halt meg",
      story: "Mieczysław Woroniecki 1848-ban áll be a magyar seregbe, és vadászalakulatot szervez. Harcol Perlasznál, vitézségéért kitüntetik. Szőregnél egyedül indul felderíteni, és osztrák fogságba esik. Októberben Pesten kivégzik, alig múlt húszéves.",
      today: "Emléktáblája ma is áll Budapesten."
    },
    pl: {
      year: "1849",
      title: "Woroniecki, który zginął za Węgrów",
      story: "Mieczysław Woroniecki wstępuje w 1848 roku do węgierskiego wojska i tworzy oddział strzelców. Walczy pod Perlezem, za męstwo dostaje odznaczenie. Pod Szőregiem rusza samotnie na zwiad i trafia do austriackiej niewoli. W październiku zostaje stracony w Peszcie. Miał niewiele ponad dwadzieścia lat.",
      today: "Jego tablica pamiątkowa znajduje się w Budapeszcie."
    },
    en: {
      year: "1849",
      title: "Woroniecki, Who Died for Hungary",
      story: "Mieczysław Woroniecki joins the Hungarian army in 1848 and organises a rifle unit. He fights at Perlasz and is decorated for bravery. At Szőreg he rides out alone to scout and is captured by the Austrians. In October he is executed in Pest, only in his early twenties.",
      today: "His memorial plaque can be seen in Budapest."
    },
    sources: [
      ["HU", "https://library.hungaricana.hu/hu/view/VaroshazaKiado_0077/?pg=24"],
      ["HU · PL · EN", "https://plbp.omeka.net/items/show/143"]
    ]
  },
  {
    id: "1897", dot: "1897", era: "szabad", map: "tarnow",
    hu: {
      year: "1897",
      title: "A kép, amit darabokra vágtak",
      story: "A magyarok óriásfestményt rendelnek a szabadságharc 50. évfordulójára: Bem beveszi Nagyszebent. Lengyel, magyar és német festők készítik Lembergben, 120 méter hosszan. Petőfi is rákerül, pedig abban a csatában ott se volt. A közönség imádja, a megrendelők viszont nem fizetik ki. A festő, Jan Styka hazaviszi a képet, a végén pedig darabokra vágják, és apránként eladják.",
      today: "Tarnów múzeuma máig vadássza a darabokat. Már több mint húsz megvan, a város pályaudvarán láthatod őket."
    },
    pl: {
      year: "1897",
      title: "Obraz pocięty na kawałki",
      story: "Węgrzy zamawiają gigantyczny obraz na 50. rocznicę swojej walki o wolność: Bem zdobywa Sybin. Malują go we Lwowie Polacy, Węgrzy i Niemiec, ma 120 metrów długości. Jest na nim nawet Petőfi, choć w tej bitwie nie brał udziału. Publiczność jest zachwycona, ale zamawiający nie płacą. Jan Styka zabiera obraz do domu, a w końcu płótno zostaje pocięte i sprzedane po kawałku.",
      today: "Muzeum w Tarnowie do dziś poluje na fragmenty. Ma ich już ponad dwadzieścia, można je zobaczyć na tarnowskim dworcu."
    },
    en: {
      year: "1897",
      title: "The Painting That Got Cut to Pieces",
      story: "The Hungarians order a gigantic painting for the 50th anniversary of their war of independence: Bem captures Nagyszeben. Polish, Hungarian and German painters create it in Lwów, 120 metres long. Even Petőfi is on it, although he wasn’t at that battle. The public loves it, but the clients don’t pay. The painter, Jan Styka, takes it home, and in the end it is cut up and sold piece by piece.",
      today: "The museum in Tarnów is still hunting for the pieces. It has more than twenty, on display at the city’s railway station."
    },
    sources: [
      ["HU", "https://kiskoros.hu/erdelyi-korkep"],
      ["HU", "https://archiwum.kurier.plus/hu/node/584"],
      ["PL", "https://dzieje.pl/node/26690"],
      ["PL", "https://www.radiokrakow.pl/aktualnosci/tarnow/szkic-do-panoramy-to-kolejny-nabytek-tarnowskiego-muzeum-okregowego-zwiazany-z-panorama-siedmiogrodzka"]
    ]
  },
  {
    id: "1921", dot: "1921", era: "szazad", map: "",
    hu: {
      year: "1921",
      title: "36 óra vonaton egy vereségért",
      story: "A lengyel focisták első válogatott meccsükre Budapestre utaznak, harmadosztályon, 36 órán át. Jön 13 játékos és a lengyel asztalitenisz-bajnok, az edző viszont otthon marad, mert katonai szolgálata van. 1:0-ra kikapnak, de otthon egész elégedettek.",
      today: "A lengyel válogatott története egy budapesti meccsel kezdődik."
    },
    pl: {
      year: "1921",
      title: "36 godzin w pociągu po porażkę",
      story: "Polscy piłkarze jadą na swój pierwszy mecz reprezentacji do Budapesztu: trzecią klasą, 36 godzin. Jedzie 13 zawodników i mistrz Polski w tenisie stołowym, za to trener zostaje w domu, bo wzywa go wojsko. Przegrywają 0:1, ale w kraju są całkiem zadowoleni.",
      today: "Historia reprezentacji Polski zaczyna się od meczu w Budapeszcie."
    },
    en: {
      year: "1921",
      title: "36 Hours on a Train for a Defeat",
      story: "Poland’s footballers travel to Budapest for their first ever international: third class, 36 hours. The party includes 13 players and the Polish table tennis champion, but not the coach, who is kept home by army duty. They lose 1–0, and people at home are fairly pleased.",
      today: "The story of Poland’s national team begins with a match in Budapest."
    },
    sources: [
      ["HU", "https://www.mla.hu/valogatott/80.19211218.magyarorszag.lengyelorszag"],
      ["PL", "https://ipn.gov.pl/pl/historia-z-ipn/232849,36-godzin-w-pociagu-i-porazka-ktora-ujmy-nie-przynosi.html"]
    ]
  },
  {
    id: "1939", dot: "1939", era: "szazad", map: "teleki",
    hu: {
      year: "1939",
      title: "Az utolsó békebeli vasárnap",
      story: "Augusztus 27-én Varsóban a világbajnoki ezüstérmes magyarok fél óra után 2:0-ra vezetnek. Aztán a lengyelek belelendülnek, Wilimowski hármat rúg, a vége 4:2. A lelátó tele egyenruhásokkal, a nézők vállukon viszik le a hőseiket. Öt nappal később kitör a háború.",
      today: "A lengyelek ma is a legszebb meccseik közt emlegetik."
    },
    pl: {
      year: "1939",
      title: "Ostatnia niedziela pokoju",
      story: "27 sierpnia w Warszawie Węgrzy, wicemistrzowie świata, po pół godzinie prowadzą 2:0. Potem Polacy wpadają w trans, Wilimowski strzela trzy gole i kończy się 4:2. Na trybunach pełno mundurów, kibice znoszą swoich bohaterów na ramionach. Pięć dni później wybucha wojna.",
      today: "Polacy wciąż wspominają go jako jeden ze swoich najpiękniejszych meczów."
    },
    en: {
      year: "1939",
      title: "The Last Sunday of Peace",
      story: "On 27 August in Warsaw, World Cup runners-up Hungary lead 2–0 after half an hour. Then the Poles catch fire, Wilimowski scores three, and it ends 4–2. The stands are full of uniforms, and fans carry their heroes off on their shoulders. Five days later, war breaks out.",
      today: "Poles still remember it as one of their finest matches."
    },
    sources: [
      ["HU", "https://www.mla.hu/valogatott/222.19390827.lengyelorszag.magyarorszag"],
      ["PL", "https://dzieje.pl/node/159544"],
      ["PL", "https://ipn.gov.pl/pl/historia-z-ipn/189610,To-ostatnia-niedziela-najlepszy-mecz-przedwojennej-reprezentacji-Polski.html"]
    ]
  },
  {
    id: "kezisek", dot: "1956", era: "szazad", map: "bem-ter",
    hu: {
      year: "1956",
      title: "Meccsre jöttek, forradalom lett belőle",
      story: "Október 23-án éjjel húsz kézilabdás lány indul Katowicéből magyarországi meccsekre. Két nap múlva a kihalt Nyugatinál szállnak le, a városban lőnek. A vasutasok adnak nekik szobát, két ágyra hárman jutnak. A közeli péknél négyszázan állnak sorban, de öt kenyeret ők is kapnak. Végül egy dunai hajó viszi el őket lengyel zászló alatt, a partról pedig megéljenzik őket.",
      today: "November 1-jén hajnalban mindannyian épségben hazaértek. Az edzőjük naplóját még abban a hónapban kinyomtatta egy katowicei hetilap."
    },
    pl: {
      year: "1956",
      title: "Jechały na mecz, trafiły na rewolucję",
      story: "W nocy 23 października dwadzieścia szczypiornistek wyrusza z Katowic na mecze na Węgrzech. Dwa dni później wysiadają na opustoszałym dworcu Nyugati, a w mieście strzelają. Kolejarze dają im pokoje, na dwa łóżka przypadają trzy osoby. W pobliskiej piekarni w kolejce stoi czterysta osób, ale pięć chlebów trafia też do nich. W końcu zabiera je statek na Dunaju, pod polską flagą, a ludzie na brzegu wiwatują.",
      today: "1 listopada nad ranem wszystkie wróciły do domu całe i zdrowe. Zapiski ich trenera jeszcze w tym samym miesiącu wydrukował katowicki tygodnik."
    },
    en: {
      year: "1956",
      title: "They Came for a Match and Got a Revolution",
      story: "On the night of 23 October, twenty handball girls set off from Katowice to play matches in Hungary. Two days later they get off at a deserted Nyugati station, with shooting in the city. Railwaymen give them rooms, three people to two beds. Four hundred people are queuing at the nearby bakery, yet five loaves go to them too. In the end a Danube boat takes them away under a Polish flag, cheered from the banks.",
      today: "In the early hours of 1 November they all got home safe and sound. A Katowice weekly printed their coach’s diary that same month."
    },
    sources: [
      ["PL", "https://przystanekhistoria.pl/pa2/tematy/wegry/75575,Katowicki-Zryw-w-walczacym-Budapeszcie.html"]
    ]
  },
  {
    id: "omega", dot: "1970", era: "szazad", map: "",
    hu: {
      year: "1970",
      title: "A lány, akit Lengyelország is hazavitt",
      story: "Az Omega kislemezén a Gyöngyhajú lány csak a B oldalra fér fel, mert a kiadó a Petróleumlámpától vár nagyobb sikert. Hoppá! A lengyelek annyira megszeretik, hogy a Kult és a Zakopower is feldolgozza.",
      today: "2019-ben a lengyel Sztárban sztárban egy énekes Kóbor Jánosként adta elő. Magyarul!"
    },
    pl: {
      year: "1970",
      title: "Dziewczyna, którą Polska zabrała do domu",
      story: "Na singlu Omegi „Gyöngyhajú lány” trafia na stronę B, bo wytwórnia liczy na większy sukces „Petróleumlámpa”. Ups! Polacy pokochali „Dziewczynę o perłowych włosach” tak bardzo, że nagrali ją też Kult i Zakopower.",
      today: "W 2019 roku w polskim show „Twoja twarz brzmi znajomo” wokalista wystąpił jako János Kóbor. Po węgiersku!"
    },
    en: {
      year: "1970",
      title: "The Girl Poland Took Home",
      story: "On Omega’s single, “Gyöngyhajú lány” (The Girl with Pearly Hair) only makes the B-side, because the label expects more from “Petróleumlámpa”. Oops! The Poles loved it so much that Kult and Zakopower both recorded their own versions.",
      today: "In 2019 a singer performed it as János Kóbor on Poland’s version of Your Face Sounds Familiar. In Hungarian!"
    },
    sources: [
      ["HU", "https://hvg.hu/kultura/20190405_Talalkozni_akar_Kobor_Janossal_a_lengyel_imitatora"],
      ["PL", "https://pl.wikipedia.org/wiki/Gy%C3%B6ngyhaj%C3%BA_l%C3%A1ny"]
    ]
  },
  {
    id: "lengyel-piac", dot: "1970–80", era: "szazad", map: "",
    hu: {
      year: "1970–80-as évek",
      title: "A lengyel piac",
      story: "Ágynemű, cigaretta, alkatrész, és a pult alól sikerfilmek lengyel hangalámondással. Budán, a mai Mammut helyén ment az alku: az árus bemondta a legkisebb és a legnagyobb árat, onnan indult a csata. A lengyelek a forintért jöttek, amit „Kádár dollárjának” hívtak.",
      today: "Ahol ma pláza áll, ott a nagyi még a paplanra alkudott."
    },
    pl: {
      year: "Lata 70. i 80.",
      title: "Polski targ",
      story: "Pościel, papierosy, części, a spod lady filmowe hity z polskim lektorem. W Budzie, w miejscu dzisiejszego centrum handlowego Mammut, trwało targowanie: sprzedawca podawał cenę najniższą i najwyższą, i zaczynała się bitwa. Polacy przyjeżdżali po forinty, które nazywali „dolarami Kádára”.",
      today: "Gdzie teraz stoi galeria, babcia targowała się o kołdrę."
    },
    en: {
      year: "1970s–80s",
      title: "The Polish Market",
      story: "Bedding, cigarettes, spare parts and, from under the counter, hit films with a Polish voice-over. In Buda, where the Mammut mall stands today, haggling was an art: the seller named a lowest and a highest price, and the battle began. The Poles came for forints, which they called “Kádár’s dollars”.",
      today: "Where there’s now a mall, Grandma once haggled over a duvet."
    },
    sources: [
      ["HU", "https://www.melano.hu/printpdf/274"],
      ["PL", "https://superbiz.se.pl/wiadomosci/turystyka-handlowa-prl-spoleczno-gospodarczy-fenomen-epoki-gierka-aa-7non-dEcd-dEFE.html"]
    ]
  },
  {
    id: "kispolszki", dot: "1973", era: "szazad", map: "",
    hu: {
      year: "1973-tól",
      title: "Kispolszki: kicsi, de a miénk is",
      story: "Olasz terv, lengyel gyár, magyar becenév. 1973-ban gurul ki az első Polski Fiat 126p, a lengyeleknek Maluch, vagyis kicsi, nekünk Kispolszki. 24 lóerő, százra 47 másodperc alatt, ha lejt az út. Vitték vele a családot nyaralni, a hátsó ülésen meg a cementet a házhoz. Remélhetőleg nem egyszerre.",
      today: "2000-ben állt le a gyártás. Az utolsó sorozat neve: Happy End."
    },
    pl: {
      year: "Od 1973",
      title: "Kispolszki, czyli węgierski Maluch",
      story: "Włoski projekt, polska fabryka, węgierskie przezwisko. W 1973 roku wyjeżdża pierwszy Polski Fiat 126p: dla Polaków Maluch, dla Węgrów „Kispolszki”, czyli mały Polski. 24 konie, setka w 47 sekund, o ile jest z górki. Na Węgrzech woził rodziny na wakacje, a na tylnym siedzeniu cement na budowę domu. Miejmy nadzieję, że nie naraz.",
      today: "Produkcja skończyła się w 2000 roku. Ostatnia seria nazywała się Happy End."
    },
    en: {
      year: "From 1973",
      title: "The Kispolszki: Small, but Ours Too",
      story: "Italian design, Polish factory, Hungarian nickname. In 1973 the first Polski Fiat 126p rolls out: the Poles call it Maluch, the little one, the Hungarians Kispolszki, the little Polski. 24 horsepower, 0 to 100 in 47 seconds, provided it’s downhill. It took families on holiday, and carried cement for the new house on the back seat. Hopefully not at the same time.",
      today: "Production ended in 2000. The last series was called Happy End."
    },
    sources: [
      ["HU", "https://telex.hu/techtud/2024/05/10/fiat-kispolszki-auto-lengyelorszag-veteranauto-fiat-126p"],
      ["PL", "https://www.auto-swiat.pl/klasyki/youngtimer/polski-fiat-126p/37zgmp2"],
      ["PL", "https://www.auto-swiat.pl/klasyki/youngtimer/lezka-sie-w-oku-kreci-10-lat-bez-malucha/bk16mqg"]
    ]
  },
  {
    id: "1991", dot: "1991", era: "ma", map: "visegrad",
    hu: {
      year: "1991",
      title: "Visegrád, második felvonás",
      story: "Február 15-én Antall József, Lech Wałęsa és Václav Havel aláírja a visegrádi nyilatkozatot. A helyszín nem véletlen: 1335-ben már itt tárgyaltak a magyar, a lengyel és a cseh királyok. A folytatásra csak 656 évet kellett várni.",
      today: "Ebből lett a V4."
    },
    pl: {
      year: "1991",
      title: "Wyszehrad, akt drugi",
      story: "15 lutego József Antall, Lech Wałęsa i Václav Havel podpisują deklarację wyszehradzką. Miejsce nie jest przypadkowe: już w 1335 roku rozmawiali tu królowie Węgier, Polski i Czech. Na ciąg dalszy trzeba było poczekać tylko 656 lat.",
      today: "Tak powstała V4."
    },
    en: {
      year: "1991",
      title: "Visegrád, Act Two",
      story: "On 15 February József Antall, Lech Wałęsa and Václav Havel sign the Visegrád Declaration. The place is no accident: the kings of Hungary, Poland and Bohemia had already met here in 1335. The sequel took a mere 656 years.",
      today: "This is how the V4 was born."
    },
    sources: [
      ["HU", "https://www.gov.pl/web/magyarorszag/30-ves-a-visegrdi-egyttmkds"],
      ["PL", "https://dzieje.pl/node/123895"]
    ]
  },
  {
    id: "1999", dot: "1999", era: "ma", map: "",
    hu: {
      year: "1999 és 2004",
      title: "Kéz a kézben, kétszer is",
      story: "1999. március 12-én egy amerikai városkában Magyarország, Lengyelország és Csehország egyszerre lép be a NATO-ba. A város neve Independence, vagyis Függetlenség. Ezt egy forgatókönyvíró se merte volna beleírni. 2004. május 1-jén az EU-ba is együtt érkezünk.",
      today: "Ha ma átugrasz Krakkóba, útlevél se kell hozzá."
    },
    pl: {
      year: "1999 i 2004",
      title: "Ręka w rękę, i to dwa razy",
      story: "12 marca 1999 roku w amerykańskim miasteczku Polska, Węgry i Czechy razem wchodzą do NATO. Miasto nazywa się Independence, czyli Niepodległość. Żaden scenarzysta by się nie odważył. 1 maja 2004 roku razem wchodzimy też do Unii.",
      today: "Na weekend do Budapesztu nie trzeba nawet paszportu."
    },
    en: {
      year: "1999 and 2004",
      title: "Hand in Hand, Twice",
      story: "On 12 March 1999, in a small American city, Hungary, Poland and the Czech Republic join NATO together. The city is called Independence. No screenwriter would have dared. On 1 May 2004 they enter the EU together as well.",
      today: "You can hop from Budapest to Kraków without a passport."
    },
    sources: [
      ["HU", "https://444.hu/2024/03/12/25-eve-vagyunk-nato-tagok-de-nagyon-maskent-unneplunk-mint-akikkel-egyutt-csatlakoztunk"],
      ["PL", "https://dzieje.pl/aktualnosci/20-lat-temu-polska-przystapila-do-nato"],
      ["PL", "https://dzieje.pl/node/157084"]
    ]
  }
];

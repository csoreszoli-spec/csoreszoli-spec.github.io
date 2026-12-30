// Az „Itt fordulj le!” térképének tájegységei. Új terület: egy új elem ide, egy új mappa az index.html másolatával
// (a body data-region értéke az id), a megállók pedig a places.js-be, ugyanezzel a region értékkel.
// at: [hosszúság, szélesség], ide mutat a tábla; side: a tábla a pont fölött (up), alatt (down) vagy tőle balra (left); shape: a kiszínezett folt, nagyjából;
// short: rövidebb név a térképes táblára, ha a teljes túl hosszú.
// more: true, ha a területhez még jönnek új megállók.
const REGIONS = [
 {id:"bukkalja",at:[20.52,47.9],side:"down",more:true,photo:"kaptarko",
  shape:[[20.3,47.93],[20.42,47.985],[20.55,48.0],[20.7,48.05],[20.83,48.02],[20.8,47.93],[20.68,47.85],[20.56,47.78],[20.42,47.82],[20.32,47.86]],
  hu:{name:"Bükkalja",text:"Barlanglakások, kaptárkövek, békametró, borospincék és egy fürdő, amit olajfúrás közben találtak."},
  pl:{name:"Bükkalja",text:"Domy w skale, kamienie ulowe, metro dla żab, piwniczki z winem i kąpielisko, które odkryto podczas szukania ropy."},
  en:{name:"Bükkalja",text:"Cave houses, beehive stones, a metro for frogs, wine cellars and a spa they found while drilling for oil."}},
 {id:"bukk",at:[20.45,48.08],side:"left",more:false,photo:"hamori-csonakok",
  shape:[[20.42,48.0],[20.33,47.975],[20.28,48.03],[20.34,48.12],[20.45,48.22],[20.62,48.155],[20.74,48.12],[20.72,48.075],[20.55,48.03],[20.46,48.0]],
  hu:{name:"Bükk",text:"Egy kohó az erdőben, egy palota, egy gyógyító kő, egy vízesés, amelyik ráér, és az út, amit nem fogsz elfelejteni."},
  pl:{name:"Bükk",text:"Góry Bukowe: piec hutniczy w lesie, pałac, uzdrawiający kamień, wodospad, który ma czas, i droga, której nie zapomnisz."},
  en:{name:"Bükk",text:"A furnace in the forest, a palace, a healing stone, a waterfall in no hurry, and the road you won’t forget."}},
 {id:"derenk",at:[20.64,48.54],side:"up",more:false,photo:"derenk",
  shape:[[20.55,48.53],[20.6,48.575],[20.7,48.57],[20.73,48.52],[20.66,48.485],[20.57,48.49]],
  hu:{name:"Derenk",text:"Lengyel falu a magyar erdő mélyén. A házak eltűntek, a nevek megmaradtak."},
  pl:{name:"Derenk",text:"Polska wieś w głębi węgierskiego lasu. Domy zniknęły, nazwiska zostały."},
  en:{name:"Derenk",text:"A Polish village deep in a Hungarian forest. The houses are gone, the names remain."}},
 {id:"zemplen",at:[21.55,48.25],side:"down",more:false,photo:"tengerszem-kapu",short:"Zemplén",
  shape:[[21.15,48.13],[21.12,48.25],[21.17,48.38],[21.3,48.43],[21.5,48.42],[21.66,48.38],[21.66,48.29],[21.5,48.18],[21.4,48.08],[21.25,48.09]],
  hu:{name:"Zemplén és Tokaj-Hegyalja",text:"Csokoládé, egy óriási Krisztus, várak, szétszórt ágyúk, két emu és egy tó, amiben lent van az ég."},
  pl:{name:"Zemplén i Tokaj-Hegyalja",text:"Czekolada, ogromny Chrystus, zamki, rozrzucone armaty, dwa emu i jezioro, w którym niebo jest na dole."},
  en:{name:"Zemplén and Tokaj-Hegyalja",text:"Chocolate, a giant Christ, castles, scattered cannons, two emus and a lake with the sky at the bottom."}}
];

// Buksi étlapja a nyitóoldalon. Szabály: csak olyan hely kerülhet be, ahol tényleg ettünk vagy ittunk.
// id: a megálló azonosítója (places.js), oda visz a link; what: az étel, where: a hely neve; a szövegben *dőlt* használható.
const FOOD = [
 {id:"suba-lyuk",icon:"🍖",
  hu:{what:"Csülök",where:"Hórvölgyi Remete, Suba-lyuk",text:"Remete csülök burgonyapürével. *Csak így szerényen.*"},
  pl:{what:"Golonka",where:"Hórvölgyi Remete, Suba-lyuk",text:"Golonka pustelnika z purée ziemniaczanym. *Ot tak, skromnie.*"},
  en:{what:"Pork knuckle",where:"Hórvölgyi Remete, Suba-lyuk",text:"The hermit’s pork knuckle with mashed potatoes. *Just something modest.*"}},
 {id:"boldogkovaralja",icon:"🦆",
  hu:{what:"Egész kacsa, kézzel",where:"Castrum Boldua, Boldogkőváralja",text:"2013-ban ettünk itt. *A citromos víz nem leves.*"},
  pl:{what:"Cała kaczka, rękami",where:"Castrum Boldua, Boldogkőváralja",text:"Jedliśmy tu w 2013 roku. *Woda z cytryną to nie zupa.*"},
  en:{what:"A whole duck, by hand",where:"Castrum Boldua, Boldogkőváralja",text:"We ate here in 2013. *The water with lemon is not soup.*"}},
 {id:"bogacs",icon:"🍽️",
  hu:{what:"Resztelt borjúmáj",where:"Vadvirág étterem, Bogács",text:"De volt az asztalon csirkeszárny és baconös csirkemell is."},
  pl:{what:"Smażona wątróbka cielęca",where:"Restauracja Vadvirág, Bogács",text:"Na stole były też skrzydełka i pierś kurczaka z bekonem."},
  en:{what:"Sautéed calf’s liver",where:"Vadvirág restaurant, Bogács",text:"There were chicken wings and chicken breast with bacon on the table, too."}},
 {id:"tibolddaroc",icon:"🍕",
  hu:{what:"Pizza",where:"Royal Büfé & Bár, Tibolddaróc",text:"Ide külön a pizzáért járunk. Utána jöhet a domb. *Vagy a kanapé.*"},
  pl:{what:"Pizza",where:"Royal Büfé & Bár, Tibolddaróc",text:"Jeździmy tu specjalnie na pizzę. Potem można wejść na wzgórze. *Albo na kanapę.*"},
  en:{what:"Pizza",where:"Royal Büfé & Bár, Tibolddaróc",text:"We come here just for the pizza. After that there’s the hill. *Or the sofa.*"}},
 {id:"szilvasvarad",icon:"🐟",
  hu:{what:"Pisztráng",where:"Szilvásvárad",text:"Én utálom a halat, úgyhogy rám ne hallgassatok. A család másik két tagja viszont az ujját is megnyalta utána. *Csülökpárti vagyok, kisebbségben.*"},
  pl:{what:"Pstrąg",where:"Szilvásvárad",text:"Ja nie znoszę ryb, więc mnie nie słuchajcie. Ale pozostała dwójka z rodziny aż palce lizała. *Jestem z partii golonki, w mniejszości.*"},
  en:{what:"Trout",where:"Szilvásvárad",text:"I can’t stand fish, so don’t listen to me. But the other two in the family were licking their fingers. *I’m in the pork knuckle party, and in the minority.*"}},
 {id:"lillafured",icon:"🍴",
  hu:{what:"Amelyik a legjobb illatú",where:"Kajáldasor, Lillafüred",text:"[Itt](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) egy csomó kajálda van egymás mellett, és jót lehet enni. *Nevet ne kérdezzetek, az orrotok majd eligazít.*"},
  pl:{what:"Tam, gdzie najładniej pachnie",where:"Rząd barów, Lillafüred",text:"[Tutaj](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) bary stoją jeden obok drugiego i można dobrze zjeść. *O nazwę nie pytajcie, nos was zaprowadzi.*"},
  en:{what:"Whatever smells best",where:"A row of eateries, Lillafüred",text:"[Here](https://www.google.com/maps/search/?api=1&query=48.10091,20.62233) you’ll find a whole lot of eateries side by side, and the food is good. *Don’t ask me for a name; follow your nose.*"}},
 {id:"bogacs",icon:"🍷",
  hu:{what:"Bor",where:"Cserépi úti pincesor, Bogács",text:"Fiatalkoromban majdnem minden hétvégén itt voltunk, tudom, hogy jók a borok. Ma már többnyire én vezetek. *A sofőr nem kóstol, ő mesél.*"},
  pl:{what:"Wino",where:"Piwniczki przy Cserépi út, Bogács",text:"W młodości byliśmy tu prawie w każdy weekend, więc wiem, że wina są dobre. Dziś zwykle to ja prowadzę. *Kierowca nie degustuje, kierowca opowiada.*"},
  en:{what:"Wine",where:"The cellars on Cserépi út, Bogács",text:"When I was young we were here almost every weekend, so I know the wines are good. These days I’m usually the one driving. *The driver doesn’t taste; the driver tells the stories.*"}}
];

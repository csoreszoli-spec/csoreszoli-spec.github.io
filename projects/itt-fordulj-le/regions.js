// Az „Itt fordulj le!” térképének tájegységei. Új terület: egy új elem ide, egy új mappa az index.html másolatával
// (a body data-region értéke az id), a megállók pedig a places.js-be, ugyanezzel a region értékkel.
// at: [hosszúság, szélesség], ide mutat a tábla; side: a tábla a pont fölött (up), alatt (down) vagy tőle balra (left); shape: a kiszínezett folt, nagyjából;
// more: true, ha a területhez még jönnek új megállók.
const REGIONS = [
 {id:"bukkalja",at:[20.52,47.9],side:"down",more:true,photo:"kaptarko",
  shape:[[20.3,47.93],[20.42,47.985],[20.55,48.0],[20.7,48.05],[20.83,48.02],[20.8,47.93],[20.68,47.85],[20.56,47.78],[20.42,47.82],[20.32,47.86]],
  hu:{name:"Bükkalja",text:"Barlanglakások, kaptárkövek, békametró, borospincék és egy fürdő, amit olajfúrás közben találtak."},
  pl:{name:"Bükkalja",text:"Domy w skale, kamienie ulowe, metro dla żab, piwniczki z winem i kąpielisko, które odkryto podczas szukania ropy."},
  en:{name:"Bükkalja",text:"Cave houses, beehive stones, a metro for frogs, wine cellars and a spa they found while drilling for oil."}},
 {id:"bukk",at:[20.45,48.08],side:"left",more:false,photo:"hamori-csonakok",
  shape:[[20.42,48.0],[20.33,47.975],[20.28,48.03],[20.34,48.12],[20.45,48.145],[20.62,48.155],[20.74,48.12],[20.72,48.075],[20.55,48.03],[20.46,48.0]],
  hu:{name:"Bükk",text:"Egy kohó az erdőben, egy palota, egy gyógyító kő, egy vízesés, amelyik ráér, és az út, amit nem fogsz elfelejteni."},
  pl:{name:"Bükk",text:"Góry Bukowe: piec hutniczy w lesie, pałac, uzdrawiający kamień, wodospad, który ma czas, i droga, której nie zapomnisz."},
  en:{name:"Bükk",text:"A furnace in the forest, a palace, a healing stone, a waterfall in no hurry, and the road you won’t forget."}},
 {id:"derenk",at:[20.64,48.54],side:"up",more:false,photo:"derenk",
  shape:[[20.55,48.53],[20.6,48.575],[20.7,48.57],[20.73,48.52],[20.66,48.485],[20.57,48.49]],
  hu:{name:"Derenk",text:"Lengyel falu a magyar erdő mélyén. A házak eltűntek, a nevek megmaradtak."},
  pl:{name:"Derenk",text:"Polska wieś w głębi węgierskiego lasu. Domy zniknęły, nazwiska zostały."},
  en:{name:"Derenk",text:"A Polish village deep in a Hungarian forest. The houses are gone, the names remain."}}
];

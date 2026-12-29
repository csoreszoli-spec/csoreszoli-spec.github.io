// Az „Itt fordulj le!” térképének tájegységei. Új terület: egy új elem ide, egy új mappa az index.html másolatával
// (a body data-region értéke az id), a megállók pedig a places.js-be, ugyanezzel a region értékkel.
// at: [hosszúság, szélesség], ide mutat a tábla; side: a tábla a pont fölött (up) vagy alatt (down); shape: a kiszínezett folt, nagyjából;
// more: true, ha a területhez még jönnek új megállók.
const REGIONS = [
 {id:"bukkalja",at:[20.52,47.9],side:"down",more:true,photo:"kaptarko",
  shape:[[20.3,47.93],[20.42,47.985],[20.55,48.0],[20.7,48.05],[20.83,48.02],[20.8,47.93],[20.68,47.85],[20.56,47.78],[20.42,47.82],[20.32,47.86]],
  hu:{name:"Bükkalja",text:"Barlanglakások, kaptárkövek, békametró, borospincék és egy fürdő, amit olajfúrás közben találtak."},
  pl:{name:"Bükkalja",text:"Domy w skale, kamienie ulowe, metro dla żab, piwniczki z winem i kąpielisko, które odkryto podczas szukania ropy."},
  en:{name:"Bükkalja",text:"Cave houses, beehive stones, a metro for frogs, wine cellars and a spa they found while drilling for oil."}},
 {id:"derenk",at:[20.64,48.54],side:"up",more:false,photo:"derenk",
  shape:[[20.55,48.53],[20.6,48.575],[20.7,48.57],[20.73,48.52],[20.66,48.485],[20.57,48.49]],
  hu:{name:"Derenk",text:"Lengyel falu a magyar erdő mélyén. A házak eltűntek, a nevek megmaradtak."},
  pl:{name:"Derenk",text:"Polska wieś w głębi węgierskiego lasu. Domy zniknęły, nazwiska zostały."},
  en:{name:"Derenk",text:"A Polish village deep in a Hungarian forest. The houses are gone, the names remain."}}
];

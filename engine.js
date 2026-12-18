(function(root){
'use strict';
const drawingPatterns={
  "sun": {
    "name": "Odwrócone Słońce",
    "description": "Narysuj romb. Od dolnego wierzchołka poprowadź krótką kreskę w dół.",
    "paths": [
      [
        2,
        14,
        22,
        10,
        2
      ],
      [
        22,
        27
      ]
    ],
    "nodes": [
      [
        2,
        0
      ],
      [
        4,
        2
      ],
      [
        2,
        4
      ],
      [
        0,
        2
      ],
      [
        2,
        5
      ]
    ]
  },
  "seal": {
    "name": "Znak zamknięcia",
    "description": "Narysuj dwie pionowe kreski. Połącz ich końce na krzyż.",
    "paths": [
      [
        0,
        20
      ],
      [
        4,
        24
      ],
      [
        0,
        24
      ],
      [
        4,
        20
      ]
    ],
    "nodes": [
      [
        0,
        0
      ],
      [
        4,
        0
      ],
      [
        0,
        4
      ],
      [
        4,
        4
      ]
    ]
  }
};
const itemNames={goldseed:"Złotolist w szkatułce",
  "water": "Czysta rosa",
  "herbs": "Księżycowe ziele",
  "antidote": "Nalewka świtu",
  "crystal": "Pryzmat światła",
  "empty": "Odłamek szkła",
  "book": "Księga",
  "gold": "Złoto",
  "key": "Klucz",
  "essence": "Esencja echa",
  "elixir": "Atrament prawdy"
};
const physicalItems=[
  "water",
  "herbs",
  "antidote",
  "crystal",
  "empty",
  "elixir"
];
const recipes={
  "antidote": {
    "name": "Nalewka świtu",
    "known": "recipe",
    "physical": [
      "water",
      "herbs"
    ],
    "virtual": [
      "essence"
    ],
    "temp": "low",
    "stir": "right",
    "power": 2,
    "card": "A01",
    "consume": [
      "water",
      "herbs",
      "essence"
    ]
  },
  "elixir": {
    "name": "Atrament prawdy",
    "known": "bonusRecipe",
    "physical": [
      "water",
      "crystal"
    ],
    "virtual": [],
    "temp": "high",
    "stir": "left",
    "power": 1,
    "card": "A02",
    "consume": [
      "water"
    ]
  }
};
const runeSpells={
  "seal": {
    "name": "Pieczęć zmierzchu",
    "symbol": "ᚾ",
    "sequence": [
      "ᚾ",
      "ᛟ",
      "ᛞ"
    ],
    "known": "runes",
    "card": "R01"
  }
};
const edge=(a,b)=>[a,b].sort((x,y)=>x-y).join('-');
function patternEdges(pattern){return pattern.paths.flatMap(path=>path.slice(1).map((b,i)=>edge(path[i],b))).sort();}
function validDrawing(id,edges){const p=drawingPatterns[id];return !!p&&Array.isArray(edges)&&edges.length===patternEdges(p).length&&[...edges].sort().join(',')===patternEdges(p).join(',');}
const initial=()=>({version:21,mission:'01',tutorial:{stage:0},mana:8,testMana:false,turn:0,rests:0,seen:{},evidence:[],items:[],history:[],runes:[],timeline:[],flags:{},report:null,ending:null});
root.Game={drawingPatterns,patternEdges,validDrawing,itemNames,physicalItems,recipes,runeSpells,initial};
if(typeof module!=='undefined')module.exports=root.Game;
})(globalThis);
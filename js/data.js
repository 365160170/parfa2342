// Colección personal. Para agregar un perfume: un objeto en PERFUMES, su entrada en DETAILS y su id en las ocasiones que apliquen.
// weather: [frío, templado, calor] 0–5 · time: [día, noche] 0–5 · months: 0 = enero.
export const PERFUMES = [
 {
  "id": "verano",
  "name": "Verano Infinito",
  "brand": "Aromante",
  "ref": "Giorgio Armani Acqua di Giò",
  "ml": "",
  "family": "Acuático · cítrico",
  "notes": "Bergamota, limón, jazmín, romero y cedro",
  "profile": "Marino, fresco y clásico",
  "season": "Calor",
  "weather": [
   1,
   4,
   5
  ],
  "time": [
   5,
   3
  ],
  "sweet": 1,
  "fresh": 5,
  "accent": "#6a9fb8",
  "use": "Días calurosos, oficina, vacaciones y actividades diurnas.",
  "spray": "2–3",
  "months": [
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9
  ],
  "mtype": "hot",
  "url": "https://aromante.mx/products/verano-infinito-inspirado-en-acqua-di-gio",
  "art": "./art/verano.webp"
 },
 {
  "id": "abundancia",
  "name": "Abundancia Infinita",
  "brand": "Aromante",
  "ref": "Louis Vuitton L’Immensité",
  "ml": "",
  "family": "Cítrico · ambarado",
  "notes": "Toronja, jengibre, bergamota, salvia, ambroxan y ámbar",
  "profile": "Fresco, masculino y sofisticado",
  "season": "Calor y templado",
  "weather": [
   3,
   5,
   5
  ],
  "time": [
   5,
   5
  ],
  "sweet": 2,
  "fresh": 5,
  "accent": "#b99b75",
  "use": "Reuniones, oficina, cenas de verano, citas y eventos diurnos.",
  "spray": "2–3",
  "months": [
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9
  ],
  "mtype": "hot",
  "url": "https://aromante.mx/products/abundancia-infinita-inspirado-en-limmensite-de-louis-vuitton",
  "art": "./art/abundancia.webp"
 },
 {
  "id": "porte",
  "name": "Porte Exuberante",
  "brand": "Aromante",
  "ref": "JPG Le Male Elixir",
  "ml": "100 ml",
  "family": "Dulce · ambarado",
  "notes": "Miel, vainilla, tabaco dulce y lavanda",
  "profile": "Dulce, envolvente y seductor",
  "season": "Frío",
  "weather": [
   5,
   3,
   0
  ],
  "time": [
   1,
   5
  ],
  "sweet": 5,
  "fresh": 1,
  "accent": "#bc8e49",
  "use": "Citas románticas, fiestas y noches frías.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   10,
   11
  ],
  "mtype": "cold",
  "url": "https://aromante.mx/products/porte-exuberante-inspirado-en-le-male-elixir-de-jean-paul-gaultier",
  "art": "./art/porte.webp"
 },
 {
  "id": "layton",
  "name": "Glorioso Layton",
  "brand": "Aromante",
  "ref": "Parfums de Marly Layton",
  "ml": "100 ml",
  "family": "Especiado · oriental",
  "notes": "Manzana, cardamomo, vainilla y lavanda",
  "profile": "Elegante, especiado y sofisticado",
  "season": "Frío y templado",
  "weather": [
   5,
   5,
   1
  ],
  "time": [
   3,
   5
  ],
  "sweet": 4,
  "fresh": 3,
  "accent": "#546887",
  "use": "Cenas elegantes, reuniones, bodas y citas.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   8,
   9,
   10,
   11
  ],
  "mtype": "cold",
  "url": "https://aromante.mx/products/glorioso-layton-inspirado-en-layton-de-parfums-de-marly",
  "art": "./art/layton.webp"
 },
 {
  "id": "noble",
  "name": "Elegancia Noble",
  "brand": "Aromante",
  "ref": "Valentino Uomo Born in Roma Coral Fantasy",
  "ml": "100 ml",
  "family": "Frutal · aromático",
  "notes": "Manzana roja, cardamomo, lavanda y tabaco",
  "profile": "Juvenil, jugoso y atractivo",
  "season": "Frío y templado",
  "weather": [
   4,
   5,
   2
  ],
  "time": [
   4,
   5
  ],
  "sweet": 4,
  "fresh": 3,
  "accent": "#c26a59",
  "use": "Cine, salidas casuales, amigos y citas.",
  "spray": "2–4",
  "months": [
   0,
   1,
   2,
   3,
   8,
   9,
   10,
   11
  ],
  "mtype": "all",
  "url": "https://aromante.mx/products/elegancia-noble-inspirado-en-valentino-born-in-roma-coral-fantasy",
  "art": "./art/noble.webp"
 },
 {
  "id": "sueno",
  "name": "Sueño Lúcido",
  "brand": "Aromante",
  "ref": "Louis Vuitton Imagination",
  "ml": "100 ml",
  "family": "Cítrico · almizclado",
  "notes": "Cítricos, té negro, neroli y jengibre",
  "profile": "Limpio, luminoso y refinado",
  "season": "Todo el año · calor",
  "weather": [
   3,
   5,
   5
  ],
  "time": [
   5,
   4
  ],
  "sweet": 1,
  "fresh": 5,
  "accent": "#6e9aa7",
  "use": "Oficina, uso diario, reuniones y días calurosos.",
  "spray": "2–4",
  "months": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11
  ],
  "mtype": "all",
  "url": "https://aromante.mx/products/sueno-lucido-inspirado-en-imagination-de-louis-vuitton",
  "art": "./art/sueno.webp"
 },
 {
  "id": "jardin",
  "name": "Jardín Celestial",
  "brand": "Aromante",
  "ref": "JPG Le Beau Paradise Garden",
  "ml": "100 ml",
  "family": "Tropical · verde",
  "notes": "Coco, higo, menta, sal y haba tonka",
  "profile": "Tropical, fresco y ligeramente dulce",
  "season": "Calor",
  "weather": [
   1,
   4,
   5
  ],
  "time": [
   5,
   4
  ],
  "sweet": 3,
  "fresh": 4,
  "accent": "#679372",
  "use": "Vacaciones, terrazas y citas de verano.",
  "spray": "2–4",
  "months": [
   2,
   3,
   4,
   5,
   6,
   7,
   8
  ],
  "mtype": "hot",
  "url": "https://aromante.mx/products/jardin-celestial",
  "art": "./art/jardin.webp"
 },
 {
  "id": "eclipse",
  "name": "Eclipse Certero",
  "brand": "Aromante",
  "ref": "Exclusivo de Aromante",
  "ml": "30 ml",
  "family": "Amaderado · especiado",
  "notes": "Piña, cítricos, cuero, abedul y maderas",
  "profile": "Masculino, distintivo y amaderado",
  "season": "Todo el año",
  "weather": [
   4,
   5,
   3
  ],
  "time": [
   3,
   5
  ],
  "sweet": 2,
  "fresh": 3,
  "accent": "#797360",
  "use": "Citas, reuniones, bodas y salidas nocturnas.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11
  ],
  "mtype": "all",
  "url": "https://aromante.mx/products/eclipse-certero",
  "art": "./art/eclipse.webp"
 },
 {
  "id": "destino",
  "name": "Destino Especiado",
  "brand": "Aromante",
  "ref": "Viktor & Rolf Spicebomb",
  "ml": "30 ml",
  "family": "Especiado · tabaco",
  "notes": "Canela, pimienta, tabaco, azafrán y cuero",
  "profile": "Cálido, audaz e intenso",
  "season": "Frío",
  "weather": [
   5,
   3,
   0
  ],
  "time": [
   1,
   5
  ],
  "sweet": 3,
  "fresh": 1,
  "accent": "#a66e45",
  "use": "Cenas, posadas, fiestas y noches frías.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   10,
   11
  ],
  "mtype": "cold",
  "url": "https://aromante.mx/products/destino-especiado-inspirado-en-spicebomb-de-viktor-rolf",
  "art": "./art/destino.webp"
 },
 {
  "id": "eros",
  "name": "Versace Eros",
  "brand": "Versace",
  "ref": "Eros EDT (variante por confirmar)",
  "ml": "",
  "family": "Aromático · vainilla",
  "notes": "Menta, manzana verde, limón y vainilla",
  "profile": "Vibrante, dulce y nocturno",
  "season": "Frío y templado",
  "weather": [
   4,
   5,
   2
  ],
  "time": [
   2,
   5
  ],
  "sweet": 4,
  "fresh": 3,
  "accent": "#357d83",
  "use": "Fiestas, antro, citas y salidas con amigos.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   3,
   8,
   9,
   10,
   11
  ],
  "mtype": "all",
  "url": "https://www.versace.com/mx/es/eros-edt-100-ml/R740010-R100MLS.html",
  "art": "./art/eros.webp"
 },
 {
  "id": "mandarin",
  "name": "Mandarin Sky",
  "brand": "Armaf",
  "ref": "Odyssey Mandarin Sky EDP",
  "ml": "",
  "family": "Cítrico · gourmand",
  "notes": "Mandarina, naranja, caramelo y haba tonka",
  "profile": "Caramelo cítrico, dulce y divertido",
  "season": "Frío y templado",
  "weather": [
   5,
   4,
   1
  ],
  "time": [
   2,
   5
  ],
  "sweet": 5,
  "fresh": 3,
  "accent": "#dd8c41",
  "use": "Citas, fiestas, salidas con amigos y tardes frescas.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   9,
   10,
   11
  ],
  "mtype": "cold",
  "url": "https://armaf.com/products/odyssey-mega-for-men",
  "art": "./art/mandarin.webp"
 },
 {
  "id": "nautica",
  "name": "Nautica",
  "brand": "Nautica",
  "ref": "Voyage EDT (variante por confirmar)",
  "ml": "",
  "family": "Acuático · verde",
  "notes": "Manzana verde, hojas verdes, mimosa y loto acuático",
  "profile": "Acuático, ligero y muy fresco",
  "season": "Calor",
  "weather": [
   1,
   4,
   5
  ],
  "time": [
   5,
   2
  ],
  "sweet": 1,
  "fresh": 5,
  "accent": "#6fa5cb",
  "use": "Días de calor, actividades casuales y uso diario.",
  "spray": "2–4",
  "months": [
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9
  ],
  "mtype": "hot",
  "url": "https://www.nautica.com/nautica-voyage-3.4-oz.-eau-de-toilette/99350241601.html",
  "art": "./art/nautica.webp"
 },
 {
  "id": "club",
  "name": "Club de Nuit",
  "brand": "Armaf",
  "ref": "Intense Man (variante por confirmar)",
  "ml": "",
  "family": "Cítrico · amaderado",
  "notes": "Limón, piña, abedul, almizcle y pachulí",
  "profile": "Cítrico, ahumado y masculino",
  "season": "Todo el año · templado",
  "weather": [
   4,
   5,
   3
  ],
  "time": [
   4,
   5
  ],
  "sweet": 2,
  "fresh": 4,
  "accent": "#63666a",
  "use": "Reuniones, salidas, eventos y noches templadas.",
  "spray": "2–3",
  "months": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11
  ],
  "mtype": "all",
  "url": "https://armaf.com/products/club-de-nuit-intense-man-4",
  "art": "./art/club.webp"
 }
];

export const DETAILS = {
 "verano": {
  "impact": [
   "clean",
   "casual"
  ],
  "style": [
   "fresh",
   "tropical"
  ],
  "strength": 2,
  "depth": "Fresco marino, con un toque herbal y limpio.",
  "avoid": "No es la primera opción para noches muy frías; el perfil ligero puede sentirse menos envolvente."
 },
 "abundancia": {
  "impact": [
   "clean",
   "elegant",
   "seductive"
  ],
  "style": [
   "fresh",
   "spicy"
  ],
  "strength": 3,
  "depth": "Toronja brillante y jengibre; fondo ambarado y aromático.",
  "avoid": "En espacios pequeños, evita reaplicar sin comprobar primero su intensidad."
 },
 "porte": {
  "impact": [
   "seductive",
   "bold"
  ],
  "style": [
   "sweet",
   "spicy"
  ],
  "strength": 5,
  "depth": "Miel y vainilla densas; tabaco dulce en el fondo.",
  "avoid": "Calor fuerte, oficina cerrada y gimnasio."
 },
 "layton": {
  "impact": [
   "elegant",
   "seductive"
  ],
  "style": [
   "sweet",
   "spicy"
  ],
  "strength": 4,
  "depth": "Manzana especiada con vainilla y maderas elegantes.",
  "avoid": "Calor sofocante y espacios muy pequeños con varias aplicaciones."
 },
 "noble": {
  "impact": [
   "seductive",
   "casual"
  ],
  "style": [
   "sweet",
   "spicy"
  ],
  "strength": 4,
  "depth": "Fruta roja jugosa con especias y tabaco suave.",
  "avoid": "Calor extremo o lugares con poca ventilación."
 },
 "sueno": {
  "impact": [
   "clean",
   "elegant",
   "casual"
  ],
  "style": [
   "fresh"
  ],
  "strength": 3,
  "depth": "Cítrico pulido con té negro y jengibre; sensación de limpieza.",
  "avoid": "Si buscas un aroma muy dulce y envolvente en pleno invierno."
 },
 "jardin": {
  "impact": [
   "seductive",
   "casual",
   "clean"
  ],
  "style": [
   "tropical",
   "fresh",
   "sweet"
  ],
  "strength": 3,
  "depth": "Coco verde y salado, higo y menta, con toque dulce.",
  "avoid": "Noches muy frías o situaciones que piden un perfil muy formal."
 },
 "eclipse": {
  "impact": [
   "elegant",
   "bold",
   "seductive"
  ],
  "style": [
   "spicy",
   "fresh"
  ],
  "strength": 4,
  "depth": "Fruta cítrica sobre cuero, abedul y maderas.",
  "avoid": "Gimnasio y espacios reducidos con muchas aplicaciones."
 },
 "destino": {
  "impact": [
   "bold",
   "elegant",
   "seductive"
  ],
  "style": [
   "spicy"
  ],
  "strength": 5,
  "depth": "Canela, tabaco y cuero; especias intensas.",
  "avoid": "Días calurosos y espacios cerrados."
 },
 "eros": {
  "impact": [
   "bold",
   "seductive",
   "casual"
  ],
  "style": [
   "sweet",
   "fresh"
  ],
  "strength": 4,
  "depth": "Menta fresca sobre manzana y vainilla dulce.",
  "avoid": "Oficina muy cerrada y tardes de calor extremo."
 },
 "mandarin": {
  "impact": [
   "bold",
   "seductive",
   "casual"
  ],
  "style": [
   "sweet"
  ],
  "strength": 4,
  "depth": "Mandarina acaramelada sobre tonka; gourmand.",
  "avoid": "Días de mucho calor y lugares pequeños."
 },
 "nautica": {
  "impact": [
   "clean",
   "casual"
  ],
  "style": [
   "fresh",
   "tropical"
  ],
  "strength": 2,
  "depth": "Manzana verde y agua, ligero y despreocupado.",
  "avoid": "Si quieres un perfume denso o muy llamativo para una noche fría."
 },
 "club": {
  "impact": [
   "elegant",
   "bold",
   "casual"
  ],
  "style": [
   "fresh",
   "spicy"
  ],
  "strength": 4,
  "depth": "Cítricos y piña con maderas ahumadas.",
  "avoid": "En espacios cerrados, controla la intensidad especialmente al inicio."
 }
};

export const OCCASIONS = [
 {
  "id": "daily",
  "label": "Uso diario",
  "ids": [
   "sueno",
   "abundancia",
   "verano",
   "nautica",
   "noble",
   "club",
   "jardin",
   "layton"
  ]
 },
 {
  "id": "work",
  "label": "Trabajo u oficina",
  "ids": [
   "sueno",
   "abundancia",
   "verano",
   "nautica",
   "layton",
   "club",
   "noble",
   "eclipse"
  ]
 },
 {
  "id": "date",
  "label": "Cita romántica",
  "ids": [
   "porte",
   "noble",
   "jardin",
   "layton",
   "abundancia",
   "mandarin",
   "eros",
   "eclipse",
   "destino"
  ]
 },
 {
  "id": "dinner",
  "label": "Cena elegante",
  "ids": [
   "layton",
   "eclipse",
   "abundancia",
   "club",
   "destino",
   "porte",
   "sueno"
  ]
 },
 {
  "id": "party",
  "label": "Antro o fiesta",
  "ids": [
   "eros",
   "porte",
   "mandarin",
   "destino",
   "noble",
   "club",
   "jardin"
  ]
 },
 {
  "id": "friends",
  "label": "Salida con amigos",
  "ids": [
   "noble",
   "eros",
   "club",
   "mandarin",
   "jardin",
   "eclipse",
   "nautica"
  ]
 },
 {
  "id": "cinema",
  "label": "Ir al cine",
  "ids": [
   "noble",
   "layton",
   "sueno",
   "jardin",
   "nautica"
  ]
 },
 {
  "id": "business",
  "label": "Reunión de negocios",
  "ids": [
   "layton",
   "abundancia",
   "sueno",
   "club",
   "eclipse",
   "noble"
  ]
 },
 {
  "id": "wedding",
  "label": "Boda o evento formal",
  "ids": [
   "layton",
   "eclipse",
   "club",
   "sueno",
   "porte",
   "destino"
  ]
 },
 {
  "id": "christmas",
  "label": "Navidad o posada",
  "ids": [
   "destino",
   "porte",
   "mandarin",
   "layton",
   "eros"
  ]
 },
 {
  "id": "newyear",
  "label": "Año Nuevo",
  "ids": [
   "porte",
   "layton",
   "eros",
   "mandarin",
   "destino"
  ]
 },
 {
  "id": "gym",
  "label": "Gimnasio / actividad ligera",
  "ids": [
   "nautica",
   "verano",
   "sueno"
  ]
 },
 {
  "id": "vacation",
  "label": "Vacaciones / playa",
  "ids": [
   "jardin",
   "verano",
   "nautica",
   "abundancia",
   "sueno",
   "club"
  ]
 },
 {
  "id": "summerdate",
  "label": "Cita de verano",
  "ids": [
   "jardin",
   "abundancia",
   "sueno",
   "verano",
   "noble",
   "club",
   "nautica"
  ]
 }
];

export const MONTHS = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

export const byId = id => PERFUMES.find(p => p.id === id);

export const img = (id) =>
  `https://cdn.sanity.io/images/535lnz3g/production/${id}`;

export const collections = [
  {
    id: "Urban",
    index: "01",
    count: 51,
    tone: "#e4894a",
    ink: "#241f21",
    title: "Signage, furniture, and equipment for welcoming urban spaces",
    image: img("477a3c25c1ea90ea1552d90a928550a434c2d7c7-3400x2120.jpg"),
    thumb: img("2a0a9bc12bb5a939015e0bff85b86ddaaa34c223-775x698.png"),
    frames: [
      "def7bf5c4f063d1eccb3409ae9d931a49f97c448-500x288.jpg",
      "b2b1ef98e6bc9b855b7cd51b136482babca08afa-500x288.jpg",
      "f53ee6c134b43dd7d1c3c16ab66d5e3a3f7561bf-500x288.jpg",
      "73712da4104affdfb864a174575fe0d1213c8083-500x288.jpg",
      "7984dfa4aa28e513dd4dfae0248cabd2ac32402f-500x288.jpg",
      "a9967dfbac88e53f7454ca4660bf7eb56ad9c909-500x288.jpg",
    ].map(img),
    catalogue: {
      name: "Urban Catalogue",
      cover: img("9f7c7123c96f98a48fa964094ca882b67ca97b1e-775x698.png"),
      pdf: "https://cdn.sanity.io/files/535lnz3g/production/7f11e576362f770fe37c3cf50cec45d88d08944d.pdf",
    },
  },
  {
    id: "Nature",
    index: "02",
    count: 41,
    tone: "#c6b48a",
    ink: "#241f21",
    title: "Signage and equipment for all facets of the great outdoors",
    image: img("c1c668b1eb6e6648bcd52b9202a3ea0f91f7bc64-3400x2120.jpg"),
    thumb: img("46ea035d2eebcd2c895d168904c91c2830073812-500x288.png"),
    frames: [
      "46ea035d2eebcd2c895d168904c91c2830073812-500x288.png",
      "53ba1e98b043604ceb2a252fcaa3b9dbfff0297a-500x288.png",
      "c163a093ea732ddc666c358b70c3173aa83c0c88-500x288.png",
      "6ad0a530a6258dd734ae38ecdf7abf9725210041-500x288.png",
      "73a792ef53d6bea526cb3657232d70a1e862aee9-500x288.png",
      "4ae48e3619c8f664d42ac0c3649a1eb4939ee551-500x288.png",
    ].map(img),
  },
  {
    id: "RePlastic",
    index: "03",
    count: 73,
    tone: "#a9bdd4",
    ink: "#241f21",
    title: "Custom projects and furniture crafted out of 100% recyclable plastic",
    image: img("25df657b91976f95bd5e0c6e2f0f3445175e09fc-3400x2120.png"),
    thumb: img("c90c5d7042a0261fb4ae679cc6227772e30bac3a-500x288.jpg"),
    frames: [
      "c90c5d7042a0261fb4ae679cc6227772e30bac3a-500x288.jpg",
      "f07de4d84a78ffa99d920739be13876b691e76b7-500x288.jpg",
      "6e3c440daf2ff4cd60ea6b7a89914a7ca66cd032-500x288.jpg",
      "5bfd6508dc65f64e1d14c90290b4c48bd4ecdced-500x288.jpg",
      "2a7348fba882c9c4e924ecb332295a560fa502b2-500x288.jpg",
      "a8580eebfea971aa1e4ef400bb5c02c0b8a5053e-500x288.jpg",
    ].map(img),
  },
  {
    id: "Golf",
    index: "04",
    count: 62,
    tone: "#c5d3b4",
    ink: "#241f21",
    title: "Revamp your course with best practices golf equipment and signage",
    image: img("70e411b4618e84a57d0f87b713eb64bc25988f84-7084x4417.png"),
    thumb: img("fed1070c0877e26c7d95dac8a6dbc4c64a35fc36-500x288.png"),
    frames: [
      "fed1070c0877e26c7d95dac8a6dbc4c64a35fc36-500x288.png",
      "0d42aa6cb1f3a3898dee71529f14f3b02c885bbc-500x288.png",
      "54f93370ace69268b44cfbccdf28ae590db7dc7a-500x288.png",
      "f8dbdee6f09063cb6a454021c76d5e2822c860f2-500x288.png",
      "47366e1a65835b9a2c9bb62c2dacefeff5200228-500x288.png",
      "ad6c6c70257889ecb7696911d86f0fdac55b58fb-500x288.png",
    ].map(img),
    catalogue: {
      name: "Golf Catalogue",
      cover: img("c03aa78cbf1cac7e730fd1a5c6854466cf0bfe17-462x681.png"),
      pdf: "https://cdn.sanity.io/files/535lnz3g/production/5c01b83caab46e65186889ec82ca7cb3f5869530.pdf",
    },
  },
  {
    id: "Details",
    index: "05",
    count: 0,
    tone: "#ddd4c6",
    ink: "#241f21",
    title: "People and environment-friendly custom signage",
    image: img("5d7a10dea3ce01853711d82742b7921140d35884-14167x8833.jpg"),
    thumb: img("ed435e18d662e1b74c8a75bec50013194309fa49-500x288.jpg"),
    frames: [
      "ed435e18d662e1b74c8a75bec50013194309fa49-500x288.jpg",
      "f9ba3440e3625bcaba30f2149d44d261d9c919b3-500x288.jpg",
      "fa2e623e6f315329b7e560c667bfd8eb5392c364-500x288.jpg",
      "9174537af72978a3a824071feb71728bead46823-500x288.jpg",
      "d383ecd49618ea4cd227885670077143b9d23f92-500x288.jpg",
      "80478e0d6f3548a5147176c3e21554a91e30dc79-500x288.jpg",
    ].map(img),
    catalogue: {
      name: "Details Catalogue",
      cover: img("651231bae0010fe7d76ea6083009139cddfa1069-312x464.png"),
      pdf: "https://cdn.sanity.io/files/535lnz3g/production/b2eca10740fa09aa6e801769e13f9b82352c5ce1.pdf",
    },
  },
];

export const kinds = [
  { id: "Signage", image: img("73712da4104affdfb864a174575fe0d1213c8083-500x288.jpg") },
  { id: "Construction", image: img("5bfd6508dc65f64e1d14c90290b4c48bd4ecdced-500x288.jpg") },
  { id: "Furniture", image: img("f07de4d84a78ffa99d920739be13876b691e76b7-500x288.jpg") },
  { id: "Equipment", image: img("f53ee6c134b43dd7d1c3c16ab66d5e3a3f7561bf-500x288.jpg") },
];

const swatches = ["#d7d2cb", "#2c2a2b", "#1d3c4e", "#d08a2c", "#c4552d"];

export const products = [
  {
    slug: "byside-bench-plaza",
    name: "Byside bench Plaza",
    collection: "Urban",
    kind: "Furniture",
    image: img("2a0a9bc12bb5a939015e0bff85b86ddaaa34c223-775x698.png"),
    colors: swatches,
    blurb:
      "A plaza bench with recycled-plastic slats and a powder-coated steel frame, drawn for long stays in civic space.",
  },
  {
    slug: "palmer-tee-sign",
    name: "Palmer tee sign",
    collection: "Golf",
    kind: "Signage",
    image: img("e1030ddaed7a5673f0b7d0dd8ba097b30f6b8e56-775x698.png"),
    blurb:
      "A tee marker that carries hole, par, and yardage with the quiet graphic language of the Palmer line.",
  },
  {
    slug: "trailhead-kiosk-panel",
    name: "Trailhead kiosk panel",
    collection: "Nature",
    kind: "Signage",
    image: img("0c6ea57d3b4c953e896bad6a6c14268acfde4409-1550x1396.png"),
    sizes: ["S", "M"],
    blurb:
      "A sheltered trailhead panel for maps, rules, and stories, built to stay legible through weather and seasons.",
  },
  {
    slug: "information-totem",
    name: "Information totem",
    collection: "Nature",
    kind: "Signage",
    image: img("645de341e213a65c6e0fdb62b3966945fb00249a-1550x3300.png"),
    sizes: ["S", "M"],
    blurb:
      "A tall orientation totem for parks and reserves, with room for a map, a welcome, and a wayfinding band.",
  },
  {
    slug: "lux-bench-with-backrest",
    name: "Lux bench with backrest",
    collection: "RePlastic",
    kind: "Furniture",
    image: img("03cdefdac5fdc3ef634cf5c02835bcb9f94a8092-1550x1396.png"),
    blurb:
      "A backrest bench milled entirely from recycled plastic profiles, made for promenades and coastal towns.",
  },
  {
    slug: "smart-table-frame",
    name: "SMART table Frame",
    collection: "Urban",
    kind: "Furniture",
    image: img("f6590585d2fdefd02d35f61cda610ad198d7b3cf-1551x1396.png"),
    colors: swatches,
    blurb:
      "A connected plaza table with integrated power and a frame that can take timber or recycled-plastic tops.",
  },
  {
    slug: "palmer-directional-sign",
    name: "Palmer directional sign",
    collection: "Golf",
    kind: "Signage",
    image: img("11cd72b1f7c5cd33fbbf33983f35e7ee36cc399b-1550x1396.png"),
    blurb:
      "A low directional for cart paths and walkers, with replaceable blades and a finish that recedes into the course.",
  },
  {
    slug: "information-panel",
    name: "Information panel",
    collection: "Nature",
    kind: "Signage",
    image: img("070ab7bd4ed3d2eaa0b410e83aaccff9b044e361-1550x3300.png"),
    sizes: ["S", "M"],
    blurb:
      "An interpretive panel for flora, fauna, and local history, angled for reading without leaving the path.",
  },
  {
    slug: "halux-recycling-bin",
    name: "Halux recycling bin",
    collection: "RePlastic",
    kind: "Equipment",
    image: img("efa7585ccd2939c4ee72e0ca806d1c2345657e8f-1550x1396.png"),
    sizes: ["3", "4"],
    blurb:
      "A sorting bin in recycled plastic, with clear streams and a body that does not rust, peel, or ask for paint.",
  },
  {
    slug: "water-fountain-frame",
    name: "Water fountain Frame",
    collection: "Urban",
    kind: "Equipment",
    image: img("f696de63ebefd975e673721a5a59479ca7871e4d-1551x1396.png"),
    colors: swatches,
    sizes: ["All", "Bottle"],
    blurb:
      "A drinking fountain frame for squares and cycle routes, with a bottle filler and a low-maintenance shell.",
  },
  {
    slug: "terra-nostra-picnic-table",
    name: "Terra Nostra picnic table",
    collection: "RePlastic",
    kind: "Furniture",
    image: img("698ad42a9d9308ecd803e748771c8df274120e51-3200x1396.png"),
    sizes: ["1500", "2000"],
    blurb:
      "A picnic table for parks and trailheads, heavy enough to stay put and light enough on the landscape.",
  },
  {
    slug: "entrance-totem",
    name: "Entrance totem",
    collection: "Nature",
    kind: "Signage",
    image: img("681495355101e98f87797ec83d4e1f74d49e20de-1550x3300.png"),
    sizes: ["S", "M"],
    blurb:
      "The first sign of a protected place: a name, a mark, and a welcome that belongs to the terrain.",
  },
  {
    slug: "concealment-fence",
    name: "Concealment fence",
    collection: "RePlastic",
    kind: "Construction",
    image: img("f28179931d068b6c10efb2e54b1f76a3cd072591-1550x1396.png"),
    blurb:
      "A screen of recycled profiles that hides services without reading as a barrier.",
  },
  {
    slug: "bicycle-rack-plaza",
    name: "Bicycle rack Plaza",
    collection: "Urban",
    kind: "Equipment",
    image: img("faf235d650bdd673af5fa6041e74688e2a42a8ed-1551x1396.png"),
    colors: swatches,
    blurb:
      "A plaza hoop for everyday bikes, shaped to sit beside benches rather than against a wall.",
  },
  {
    slug: "ecogrid-ground-grid",
    name: "EcoGrid ground grid",
    collection: "RePlastic",
    kind: "Construction",
    image: img("0d97e1e615f8ac42925d847d9d096626457e1e06-1550x1396.png"),
    blurb:
      "A permeable grid for paths and overflow parking, made from plastic that has already lived once.",
  },
  {
    slug: "community-table-plaza",
    name: "Community table Plaza",
    collection: "Urban",
    kind: "Furniture",
    image: img("b2b1ef98e6bc9b855b7cd51b136482babca08afa-500x288.jpg"),
    colors: swatches,
    blurb:
      "A long shared table for markets, schoolyards, and neighbourhood squares.",
  },
  {
    slug: "liatris-planter",
    name: "Liatris planter",
    collection: "RePlastic",
    kind: "Equipment",
    image: img("c90c5d7042a0261fb4ae679cc6227772e30bac3a-500x288.jpg"),
    blurb:
      "A deep planter in recycled plastic, scaled for streets that need green without a maintenance crew.",
  },
  {
    slug: "belleville-bench",
    name: "Belleville bench",
    collection: "RePlastic",
    kind: "Furniture",
    image: img("f07de4d84a78ffa99d920739be13876b691e76b7-500x288.jpg"),
    blurb:
      "A classic slatted bench reinterpreted in profiles that will not splinter, rot, or need oil.",
  },
  {
    slug: "clock-on-spot-palmer",
    name: "Clock-on-spot Palmer",
    collection: "Golf",
    kind: "Equipment",
    image: img("fed1070c0877e26c7d95dac8a6dbc4c64a35fc36-500x288.png"),
    blurb:
      "A tee-side clock and pace marker, part of the Palmer family of course furniture.",
  },
  {
    slug: "bike-rack-frame",
    name: "Bike rack Frame",
    collection: "Urban",
    kind: "Equipment",
    image: img("def7bf5c4f063d1eccb3409ae9d931a49f97c448-500x288.jpg"),
    colors: swatches,
    blurb:
      "A steel frame for cycle parking that accepts timber or recycled-plastic infill.",
  },
  {
    slug: "directional-sign-frame",
    name: "Directional sign Frame",
    collection: "Urban",
    kind: "Signage",
    image: img("73712da4104affdfb864a174575fe0d1213c8083-500x288.jpg"),
    blurb:
      "A modular fingerpost for streets and campuses, with blades that can be updated without replacing the post.",
  },
  {
    slug: "elevated-walkway",
    name: "Elevated walkway",
    collection: "RePlastic",
    kind: "Construction",
    image: img("5bfd6508dc65f64e1d14c90290b4c48bd4ecdced-500x288.jpg"),
    blurb:
      "A boardwalk system that lifts the path off wet ground and keeps the habitat underneath intact.",
  },
  {
    slug: "custom-totem",
    name: "Custom totem",
    collection: "Details",
    kind: "Signage",
    image: img("ed435e18d662e1b74c8a75bec50013194309fa49-500x288.jpg"),
    blurb:
      "Bespoke signage for hotels, clubs, and estates, drawn around a place rather than a catalogue page.",
  },
  {
    slug: "medal-tee-marker",
    name: "Medal tee marker",
    collection: "Golf",
    kind: "Signage",
    image: img("d6cad81414067e43f3ae30f48031f3164e8a9456-775x698.png"),
    blurb:
      "A compact tee marker with a medal finish, meant to be seen from the tee and forgotten from the fairway.",
  },
];

export const floaters = [
  { id: "0c6ea57d3b4c953e896bad6a6c14268acfde4409-1550x1396.png", x: 4, y: 13, w: 78, h: 70, d: 18, r: -6, o: 0.9 },
  { id: "ed435e18d662e1b74c8a75bec50013194309fa49-500x288.jpg", x: 16, y: 14, w: 78, h: 108, d: 14, r: 0, o: 1, tile: true, plate: "#e7b089" },
  { id: "4c1a919b5e7601c1bf188b28c2cdf4aef3d228f2-1054x600.jpg", x: 36, y: 14, w: 86, h: 58, d: 10, r: 0, o: 0.32, tile: true },
  { id: "f53ee6c134b43dd7d1c3c16ab66d5e3a3f7561bf-500x288.jpg", x: 50, y: 15, w: 42, h: 72, d: 8, r: 0, o: 0.38, tile: true, plate: "#d7dfd0" },
  { id: "efa7585ccd2939c4ee72e0ca806d1c2345657e8f-1550x1396.png", x: 66, y: 13, w: 54, h: 118, d: 16, r: 1, o: 1 },
  { id: "fb095c31eb4ea6ce292e009ff8fd64ca958c8856-1054x600.jpg", x: 93, y: 16, w: 120, h: 150, d: 22, r: 0, o: 0.95, tile: true },
  { id: "b0b035e38fdba791021c56bb46ef95bd1b9468ae-364x504.jpg", x: -1, y: 24, w: 108, h: 130, d: 20, r: 0, o: 1, tile: true },
  { id: "73712da4104affdfb864a174575fe0d1213c8083-500x288.jpg", x: 24, y: 28, w: 44, h: 64, d: 12, r: 0, o: 0.28, tile: true },
  { id: "def7bf5c4f063d1eccb3409ae9d931a49f97c448-500x288.jpg", x: 30, y: 32, w: 70, h: 44, d: 18, r: 0, o: 0.22, tile: true },
  { id: "6c9ebc51108f425c4888cf320e2698cf7a713f38-1054x600.jpg", x: 8, y: 44, w: 92, h: 72, d: 16, r: 0, o: 1, tile: true },
  { id: "f696de63ebefd975e673721a5a59479ca7871e4d-1551x1396.png", x: 20, y: 56, w: 34, h: 72, d: 10, r: -2, o: 0.9 },
  { id: "46ea035d2eebcd2c895d168904c91c2830073812-500x288.png", x: 82, y: 40, w: 34, h: 86, d: 20, r: 0, o: 0.55, plate: "#d5decc" },
  { id: "c90c5d7042a0261fb4ae679cc6227772e30bac3a-500x288.jpg", x: 72, y: 34, w: 64, h: 42, d: 12, r: 0, o: 0.24, tile: true },
  { id: "5bfd6508dc65f64e1d14c90290b4c48bd4ecdced-500x288.jpg", x: 88, y: 52, w: 58, h: 40, d: 14, r: 0, o: 0.3, tile: true },
  { id: "2a0a9bc12bb5a939015e0bff85b86ddaaa34c223-775x698.png", x: 76, y: 60, w: 150, h: 86, d: 18, r: -3, o: 1 },
  { id: "a9967dfbac88e53f7454ca4660bf7eb56ad9c909-500x288.jpg", x: 16, y: 70, w: 78, h: 54, d: 8, r: 0, o: 0.34, tile: true, plate: "#f0c7ae" },
  { id: "03cdefdac5fdc3ef634cf5c02835bcb9f94a8092-1550x1396.png", x: -2, y: 78, w: 210, h: 120, d: 24, r: -4, o: 1 },
  { id: "645de341e213a65c6e0fdb62b3966945fb00249a-1550x3300.png", x: 44, y: 72, w: 40, h: 130, d: 12, r: 0, o: 1 },
  { id: "e1030ddaed7a5673f0b7d0dd8ba097b30f6b8e56-775x698.png", x: 88, y: 74, w: 36, h: 90, d: 16, r: 2, o: 0.85 },
  { id: "fed1070c0877e26c7d95dac8a6dbc4c64a35fc36-500x288.png", x: 58, y: 22, w: 30, h: 54, d: 10, r: 0, o: 0.26 },
  { id: "11cd72b1f7c5cd33fbbf33983f35e7ee36cc399b-1550x1396.png", x: 52, y: 66, w: 70, h: 40, d: 14, r: 0, o: 0.2 },
];

export const articles = [
  {
    slug: "ecotourism-improves-communities",
    title: "How does ecotourism improve communities, traditions, spaces and territories?",
    date: "June 3, 2025",
    category: "Case study",
    image: img("2633650c014c3153de936bdeb0b13cc4e13ac02c-1552x1200.jpg"),
    excerpt:
      "A look at how careful trails, signage, and gathering places let visitors in without wearing the place out.",
    body: [
      "Ecotourism only works when the visit gives something back. A path that stays on the ground it was given, a panel that tells the local story in the local voice, a bench that does not have to be replaced every winter.",
      "Across parks, coastal reserves, and walking networks, the same pattern shows up. Communities keep their trails open because the infrastructure is quiet, repairable, and made from materials that belong outdoors.",
      "Signage is the part people notice last and miss first. When it is clear, people stay on the route, read the place, and leave it as they found it. When it fails, the landscape absorbs the cost.",
      "The work is to design for that long middle: equipment that looks considered on day one and still looks considered a decade later.",
    ],
  },
  {
    slug: "bussaco-national-forest",
    title: "Bussaco National Forest",
    date: "Case study",
    category: "Nature",
    image: img("6bf054454e973a0af6f6fa9ce8f00a095a90ff9a-2000x1333.jpg"),
    excerpt:
      "Wayfinding for one of Portugal’s most storied forests, where the signs have to disappear into the trees.",
    body: [
      "Bussaco is a forest with a long memory. Any new object in it has to earn its place: readable for a visitor, nearly invisible to someone who already knows the paths.",
      "The signage programme uses recycled-plastic markers and interpretive panels set low against the undergrowth, so the trees remain the architecture.",
      "Durability here is not a slogan. Moisture, shade, and footfall are constant. Materials that do not rot or ask for paint keep the forest crew on the trails instead of on maintenance.",
    ],
  },
  {
    slug: "real-club-pineda",
    title: "Real Club Pineda de Sevilla structures made from recycled plastic",
    date: "Case study",
    category: "RePlastic",
    image: img("25df657b91976f95bd5e0c6e2f0f3445175e09fc-3400x2120.png"),
    excerpt:
      "Boardwalks, furniture, and small structures for a club that wanted the coast without the upkeep of timber.",
    body: [
      "At the edge of a golfing landscape, timber weathers fast and steel needs a repaint. Recycled plastic holds its line: no splinters, no treatment, colour that is the material rather than a coat.",
      "The structures at Real Club Pineda use the same profiles as benches, decks, and screens, so a club can extend the language without starting a new specification each time.",
    ],
  },
  {
    slug: "onis-walking-trails",
    title: "Signage for walking trails: the case of Onís",
    date: "Case study",
    category: "Nature",
    image: img("c1c668b1eb6e6648bcd52b9202a3ea0f91f7bc64-3400x2120.jpg"),
    excerpt:
      "A mountain municipality, a network of paths, and a sign family that can grow one trail at a time.",
    body: [
      "Onís needed a system, not a set of one-off boards. Trail markers, entrance totems, and interpretive panels share a proportion and a fixing detail, so a new route can join the family later.",
      "The result is a walk that feels guided without feeling branded. The landscape stays louder than the sign.",
    ],
  },
];

export const timeline = [
  {
    year: "2007",
    text: "Go Outdoor is born, founded by two nature enthusiasts who saw nature tourism as a way to energise and preserve Portugal’s territory and cultural heritage.",
  },
  {
    year: "2010",
    text: "In response to poor signage on trails and in natural areas, the company begins producing and installing its own signs.",
  },
  {
    year: "2012",
    text: "Signage becomes the core of the work, with proprietary solutions built around quality, durability, and a lighter footprint.",
  },
  {
    year: "2013",
    text: "Growing demand moves the workshop to Alcabideque, in Condeixa-a-Velha, with room for a larger team and a clearer production line.",
  },
  {
    year: "2014",
    text: "Miguel Pessoa joins as a partner, bringing a new strategic horizon and a push toward a broader brand.",
  },
  {
    year: "2016",
    text: "A partnership with Stratimage® brings HPL panels and stratified digital printing into the signage work.",
  },
  {
    year: "2017",
    text: "A partnership with Hahn Plastics, a major European maker of recycled plastic profiles, anchors the material story.",
  },
  {
    year: "2018",
    text: "The offer is organised into five collections: Urban, Nature, RePlastic, Golf, and Details.",
  },
  {
    year: "2019",
    text: "The company takes the name Floema®, a mark for signage, equipment, and furniture made for outdoor life.",
  },
  {
    year: "2021",
    text: "Floema SL opens the Spanish market, from Asturias, and the work starts to travel.",
  },
];

export const team = [
  {
    name: "Fernando Pinto",
    role: "Managing Partner",
    image: img("b03cb1f60340ee5686e8e5e52acaa7388abafc13-1334x2000.jpg"),
  },
  {
    name: "Ana Quinta",
    role: "Managing Partner",
    image: img("e39f429fe023f926b838d4b7854e1fe4732aaaff-1334x2000.jpg"),
  },
  {
    name: "Miguel Pessoa",
    role: "Managing Partner",
    image: img("d36996db80ef49446ca8d030a75a7375ca95ff74-1334x2000.jpg"),
  },
];

export const jobs = [
  { title: "Técnico de Contabilidade", place: "Condeixa-a-Velha, Portugal", type: "Tempo integral" },
  { title: "Técnico de Instalação", place: "Coimbra, Portugal", type: "Tempo integral" },
  { title: "Chefe de Serralharia", place: "Condeixa-a-Nova, Portugal", type: "Tempo integral" },
  { title: "Candidatura Espontânea", place: "Condeixa-a-Nova, Portugal", type: "Tempo integral" },
];

export const legalPages = {
  "privacy-policy": {
    title: "Privacy Policy",
    body: [
      "This demonstration site does not run analytics, advertising, or a mailing list. An email entered in the newsletter field stays in your browser and is not sent anywhere.",
      "The photography and product imagery are loaded from Floema’s public media library so the replica can be judged against the original. They remain the property of their owners.",
    ],
  },
  "terms-and-conditions": {
    title: "Terms and Conditions",
    body: [
      "This is an independent visual study of the Floema website, built for design reference. It is not the official Floema store, catalogue, or company site.",
      "Product names, collection names, and project titles are used to mirror the public information architecture of floema.com.",
    ],
  },
  "general-terms-of-sale": {
    title: "General Terms of Sale",
    body: [
      "Nothing on this replica can be purchased. For real orders, specifications, and lead times, Floema’s own team is the source: info@floema.pt.",
    ],
  },
  "whistleblowing-channel": {
    title: "Whistleblowing Channel",
    body: [
      "The original Floema site publishes a whistleblowing channel as part of its management system. This page exists so the footer matches that map. It does not receive reports.",
    ],
  },
  "management-system-policy": {
    title: "Management System Policy",
    body: [
      "Floema’s public materials describe a practice built on durable outdoor products, recycled plastic, and low maintenance. This replica summarises that stance and does not reproduce internal policy documents.",
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    body: [
      "This local site does not set tracking cookies. Your browser may still store ordinary session data required to run the page.",
    ],
  },
};

export function productPath(product) {
  return `/products/${product.collection.toLowerCase()}/${product.slug}`;
}

export function findProduct(collection, slug) {
  return products.find(
    (p) => p.slug === slug && p.collection.toLowerCase() === collection?.toLowerCase()
  );
}

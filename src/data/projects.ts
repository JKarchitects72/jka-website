// =====================================================
// jka master inventory — single source of truth
// the first 6 flagship lines = the homepage stage.
// published: true + a slug = the project gets its own page.
// =====================================================

export type Typology = "residential" | "workplace" | "retail" | "conceptual" | "archive";

export interface MediaItem {
  kind: "plate" | "diptych";
  labels: string[];          // 1 label for a plate, 2 for a diptych — also the fallback caption + alt text
  srcs?: string[];           // image path(s) — 1 for a plate, 2 for a diptych. omit/empty = placeholder
}

export interface Project {
  name: string;
  slug: string;
  year: string;
  typology: Typology;
  group: "flagship" | "competition" | "archive";
  published?: boolean;       // the gate — only true generates a page
  location?: string;
  place?: string;             // where the project stands, for the facts line, page titles and search (not shown in the title line)
  status?: string;            // "proposal", "competition entry" ... omit for built work
  photography?: string;       // photographer credit, shown under the gallery when set
  photosInRows?: boolean;     // gallery reads left to right in rows; use when the order matters and all photos share one proportion
  area?: string;
  heroNote?: string;
  heroImage?: string;        // full-bleed hero photo, as "<slug>/hero.jpg" under src/assets/projects. omit = placeholder
  heroFocus?: string;        // css object-position for the hero, for when a narrow screen crops the wrong part
  narrative?: string;
  discipline?: string[];     // "architecture" and/or "interior architecture" — drives the projects filter
  materials?: string[];      // up to 3 — feeds the material strip + json-ld
  media?: MediaItem[];       // (legacy) the flexible plate sequence — no longer rendered
  photos?: { src?: string; caption?: string; wide?: boolean }[];  // the gallery grid — one entry per photo, count drives the grid. src omitted = placeholder cell
  closingPlate?: string;     // optional final plate after the object
  objectName?: string;
  objectLink?: string;
  objectPlate?: string;
  credits?: { role: string; names: string[] }[];   // the "team" column — design / visualisation / models. roles with no names are skipped
}

export const projects: Project[] = [
  // ---- flagship: villa hariss leads, then the built body of work ----
  {
    name: "villa in hariss", slug: "villa-hariss", year: "2019", place: "hariss, lebanon",
    discipline: ["architecture", "interior architecture"],
    typology: "residential", group: "flagship", published: true,
    location: "",
    heroNote: "[ video hero — light crossing sandstone & timber ]",
    heroImage: "villa-hariss/hero.jpg",
    narrative: "villa hariss steps down a lebanese ridge, reading the land rather than resisting it. a sandstone mass, a timber upper volume, and a perforated stone screen layer against the mountain light. through punctured walls and slatted timber, the sun is filtered, not admitted, drawn across the floors as a shifting mural. the house breathes with the breeze, porous between inside and landscape.",
    materials: ["stacked sandstone", "dark timber screen", "perforated stone lattice"],
    media: [
      { kind: "plate",   labels: ["[ establishing plate — front elevation, three material layers ]"] },
      { kind: "diptych", labels: ["[ brise-soleil fins — timber against stone ]", "[ cantilevered volume over the pool terrace ]"] },
      { kind: "plate",   labels: ["[ threshold plate — entry hall, floating stair, lattice window ]"] },
      { kind: "diptych", labels: ["[ double-height dining, filtered light ]", "[ living volume toward terrace & stair ]"] },
      { kind: "plate",   labels: ["[ the light mural — striped shadow across the upper lounge ]"] },
    ],
    photos: [
      { src: "villa-hariss/01.jpg", caption: "front elevation, stone, timber, and the slotted apertures" },
      { src: "villa-hariss/02.jpg", caption: "the perforated stone screen against the mountain light" },
      { src: "villa-hariss/03.jpg", caption: "entry hall, the floating stair and lattice window" },
      { src: "villa-hariss/04.jpg", caption: "double-height dining, drawn toward the valley" },
      { src: "villa-hariss/05.jpg", caption: "living volume toward the terrace and stair" },
      { src: "villa-hariss/06.jpg", caption: "the faceted cabinet in the living volume" },
      { src: "villa-hariss/07.jpg", caption: "the light mural, striped shadow across the upper level" },
      { src: "villa-hariss/08.jpg", caption: "upper lounge, the filtered northern light" },
      { src: "villa-hariss/09.jpg", caption: "the family room beneath board-marked concrete" },
      { src: "villa-hariss/10.jpg", caption: "the house held in its ridge" },
    ],
    closingPlate: "[ landscape terminus — the house held in its ridge ]",
    objectName: "the faceted cabinet",
    objectLink: "bespoke lacquered joinery, authored for this volume →",
    objectPlate: "[ cabinet in the living volume ]",
    credits: [
      { role: "design", names: ["jihad khairallah architects"] },
      { role: "visualisation", names: ["add cg artist"] },
      { role: "models", names: ["add model maker"] },
    ],
  },

  {
    name: "villa in koura", slug: "villa-koura", year: "2019", place: "koura, lebanon",
    discipline: ["architecture", "interior architecture"],
    narrative: `a villa set on a koura hillside, turned toward the northern coast, built from a simple division of earth and sky. below, the bedrooms settle into the ground, low and private, a place for rest. above, the living spaces rise into high, bright volumes, open to the light, where the structure reaches and the rooms breathe. white walls and floors are held not as colour but as a ground for light and shadow to work across, so each piece set in the rooms reads clearly against them. the plan feels at once defined and without limit. minimalism here is treated as an art of arrangement, every space and interval composed, quiet, and exact.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "villa-koura/hero.jpg",
    photos: [
      { src: "villa-koura/01.jpg" },
      { src: "villa-koura/02.jpg" },
      { src: "villa-koura/03.jpg" },
      { src: "villa-koura/04.jpg" },
      { src: "villa-koura/05.jpg" },
      { src: "villa-koura/06.jpg" },
      { src: "villa-koura/07.jpg" },
      { src: "villa-koura/08.jpg" },
      { src: "villa-koura/09.jpg" },
      { src: "villa-koura/10.jpg" },
      { src: "villa-koura/11.jpg" },
      { src: "villa-koura/12.jpg" },
      { src: "villa-koura/13.jpg" },
      { src: "villa-koura/14.jpg" },
      { src: "villa-koura/15.jpg" },
      { src: "villa-koura/16.jpg" },
      { src: "villa-koura/17.jpg" },
      { src: "villa-koura/18.jpg" },
      { src: "villa-koura/19.jpg" },
      { src: "villa-koura/20.jpg" },
      { src: "villa-koura/21.jpg" },
    ],
  },
  {
    name: "residence on the corniche", slug: "residence-corniche", year: "2022", place: "corniche, beirut",
    discipline: ["interior architecture"],
    narrative: `a large apartment set against beirut's coastline, arranged so the sea is always within reach. travertine lines the walls, its grain a quiet record of time, grounding the interior in something older than its furniture. daylight enters wide and soft, and the plan is left open so it can travel from the living spaces to the edge of the view without interruption. the dining room gathers under low, diffuse light. the bedrooms withdraw into a calmer register, soft fabrics, a muted palette, windows held to the city and the water. the house is composed less around its objects than around the movement of light and the horizon it frames.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "residence-corniche/hero.jpg",
    photos: [
      { src: "residence-corniche/01.jpg" },
      { src: "residence-corniche/02.jpg" },
      { src: "residence-corniche/03.jpg" },
      { src: "residence-corniche/04.jpg" },
      { src: "residence-corniche/05.jpg" },
      { src: "residence-corniche/06.jpg" },
      { src: "residence-corniche/07.jpg" },
      { src: "residence-corniche/08.jpg" },
      { src: "residence-corniche/09.jpg" },
      { src: "residence-corniche/10.jpg" },
      { src: "residence-corniche/11.jpg" },
      { src: "residence-corniche/12.jpg" },
      { src: "residence-corniche/13.jpg" },
      { src: "residence-corniche/14.jpg" },
      { src: "residence-corniche/15.jpg" },
      { src: "residence-corniche/16.jpg" },
      { src: "residence-corniche/17.jpg" },
      { src: "residence-corniche/18.jpg" },
      { src: "residence-corniche/19.jpg" },
      { src: "residence-corniche/20.jpg" },
      { src: "residence-corniche/21.jpg" },
      { src: "residence-corniche/22.jpg" },
      { src: "residence-corniche/23.jpg" },
      { src: "residence-corniche/24.jpg" },
      { src: "residence-corniche/25.jpg" },
      { src: "residence-corniche/26.jpg" },
      { src: "residence-corniche/27.jpg" },
      { src: "residence-corniche/28.jpg" },
      { src: "residence-corniche/29.jpg" },
      { src: "residence-corniche/30.jpg" },
      { src: "residence-corniche/31.jpg" },
      { src: "residence-corniche/32.jpg" },
      { src: "residence-corniche/33.jpg" },
      { src: "residence-corniche/34.jpg" },
    ],
  },
  {
    name: "artist house", slug: "artist-house", year: "2020", place: "rabieh, lebanon",
    location: "rabieh",
    discipline: ["interior architecture"],
    narrative: `a house in rabieh built on a single idea, that the plan should change with the day. movable partitions let the interior open wide or draw close, so the space is set rather than fixed. the palette is restrained, american walnut against pale ceramic and neutral tone, wood and stone reduced to their quiet essentials. ambient light moves across these surfaces, throwing soft shadow, giving depth without ornament. at the centre a hearth holds the walnut clad rooms together, a fixed warmth around which the shifting walls turn. minimalism here is not absence but order. what remains has been chosen, and the landscape outside is let in through the open flow of the rooms.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "artist-house/hero.jpg",
    photos: [
      { src: "artist-house/01.jpg" },
      { src: "artist-house/02.jpg" },
      { src: "artist-house/03.jpg" },
      { src: "artist-house/04.jpg" },
      { src: "artist-house/05.jpg" },
      { src: "artist-house/06.jpg" },
      { src: "artist-house/07.jpg" },
      { src: "artist-house/08.jpg" },
      { src: "artist-house/09.jpg" },
      { src: "artist-house/10.jpg" },
    ],
  },
  {
    name: "chalet in zaarour", slug: "mountain-escape", year: "2020", place: "zaarour, lebanon",
    discipline: ["interior architecture"],
    narrative: `a chalet at zaarour, set among the mountains and built to converse with them rather than stand apart. light oak lines the walls and ceilings, wrapping the interior in the pale warmth of the forest it sits within. storage is concealed into the surfaces, panels and pulls felt rather than seen, so the rooms stay uncluttered and whole. the material holds a quiet tension, the coolness of concrete against the warmth of oak, lit low and even, and at the centre a chimney rises as the gathering point of the plan. the living spaces open wide to the slopes, the windows pressed toward disappearing, until the mountain itself becomes the view the architecture is built to frame.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "mountain-escape/hero.jpg",
    photos: [
      { src: "mountain-escape/01.jpg" },
      { src: "mountain-escape/02.jpg" },
      { src: "mountain-escape/03.jpg" },
      { src: "mountain-escape/04.jpg" },
      { src: "mountain-escape/05.jpg" },
      { src: "mountain-escape/06.jpg" },
      { src: "mountain-escape/07.jpg" },
      { src: "mountain-escape/08.jpg" },
      { src: "mountain-escape/09.jpg" },
      { src: "mountain-escape/10.jpg" },
    ],
  },
  {
    name: "zuhair murad", slug: "zuhair-murad", year: "2006", place: "bab idriss, downtown beirut",
    discipline: ["interior architecture"],
    narrative: `the zuhair murad boutique sits inside a historic vault in downtown beirut, and the design treats that inheritance as a partner rather than a backdrop. the new work is held deliberately distinct from the old, contemporary forms inserted so the aged stone walls are left to breathe, their texture and warmth never covered, only framed. across three floors the insertions keep a single language, and open sightlines bind the levels into one continuous reading, carrying the vault's original verticality upward. the design speaks through space, light, transparency and reflection rather than ornament. the heritage becomes the surface against which the work is shown, old and new in measured exchange, the architecture standing quietly between them.`,
    typology: "retail", group: "flagship", published: true,
    heroImage: "zuhair-murad/hero.jpg",
    photos: [
      { src: "zuhair-murad/01.jpg" },
      { src: "zuhair-murad/02.jpg" },
      { src: "zuhair-murad/03.jpg" },
      { src: "zuhair-murad/04.jpg" },
      { src: "zuhair-murad/05.jpg" },
      { src: "zuhair-murad/06.jpg" },
    ],
  },
  {
    name: "ramlet el bayda residence ii", slug: "ramlet-el-bayda-residence-ii", year: "2015", place: "ramlet el bayda, beirut",
    discipline: ["interior architecture"],
    narrative: `an apartment in ramlet el bayda, held between two weights. pentelico marble runs underfoot, pale and continuous, while a wall of black palissandro stands opposite, dark and reflective, a surface for shadow to gather on. between them the rooms are kept calm. a single floor to ceiling pane opens the living space to the terrace and the light, and on the far wall bronze channel lighting grazes the dark stone, low and precise. linen and macrame filter the day as it crosses, so the brightness arrives softened, and walnut warms the edges. nothing competes. the materials are left to speak in their own register, and the light measures the distance between the pale floor and the dark wall.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "ramlet-el-bayda-residence-ii/hero.jpg",
    photos: [
      { src: "ramlet-el-bayda-residence-ii/01.jpg" },
      { src: "ramlet-el-bayda-residence-ii/02.jpg" },
      { src: "ramlet-el-bayda-residence-ii/03.jpg" },
      { src: "ramlet-el-bayda-residence-ii/04.jpg" },
      { src: "ramlet-el-bayda-residence-ii/05.jpg" },
      { src: "ramlet-el-bayda-residence-ii/06.jpg" },
      { src: "ramlet-el-bayda-residence-ii/07.jpg" },
      { src: "ramlet-el-bayda-residence-ii/08.jpg" },
      { src: "ramlet-el-bayda-residence-ii/09.jpg" },
      { src: "ramlet-el-bayda-residence-ii/10.jpg" },
      { src: "ramlet-el-bayda-residence-ii/11.jpg" },
    ],
  },
  {
    name: "residence in verdun", slug: "residence-verdun", year: "2011", place: "verdun, beirut",
    discipline: ["interior architecture"],
    narrative: `a city apartment composed as one continuous, pared back volume, where light falls from concealed fixtures and settles evenly across the rooms. a white fireplace anchors the living space, less a source of heat than a still, bright mass the eye returns to, set against walls carrying bold, abstract art. green accents and clear surfaces mark the passage from one room to the next, each opening onto a glimpse of the one beyond. above, the roof gives the city back to the apartment, white modular seating laid against the skyline, a metal sculpture standing in silhouette, an outdoor hearth holding the edge of the terrace. the design keeps to essentials and lets the city supply the rest.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "residence-verdun/hero.jpg",
    photos: [
      { src: "residence-verdun/01.jpg" },
      { src: "residence-verdun/02.jpg" },
      { src: "residence-verdun/03.jpg" },
      { src: "residence-verdun/04.jpg" },
      { src: "residence-verdun/05.jpg" },
    ],
  },
  {
    name: "asmar wood headquarters", slug: "asmar-wood-hq", year: "2016", place: "mkalles, lebanon",
    discipline: ["interior architecture"],
    narrative: `for the asmar wood headquarters the studio redesigned the main facade and the whole of the interior, within an existing industrial building whose nature is kept in plain sight rather than dressed over. on the street, timber is laid in fine horizontal lines above a tall glazed entrance, so the material the company works with becomes its face. inside, board marked concrete is left to read as structure, set against dark afrormosia wood and white plaster, the raw and the refined held in deliberate tension. the corridor gives the interior its character, a long timber floor running between vertical screens that divide the workspaces without closing them. light is kept even and the materials are left honest. it is a workplace held together by a single clear gesture, weight, line, and the long perspective of a corridor.`,
    typology: "workplace", group: "flagship", published: true,
    heroImage: "asmar-wood-hq/hero.jpg",
    photosInRows: true,   // numbered sequence: read left to right, row by row
    photos: [
      { src: "asmar-wood-hq/01.jpg" },
      { src: "asmar-wood-hq/03.jpg" },
      { src: "asmar-wood-hq/04.jpg" },
      { src: "asmar-wood-hq/05.jpg" },
      { src: "asmar-wood-hq/08.jpg" },
      { src: "asmar-wood-hq/09.jpg" },
      { src: "asmar-wood-hq/11.jpg" },
      { src: "asmar-wood-hq/23.jpg" },
      { src: "asmar-wood-hq/14.jpg" },
      { src: "asmar-wood-hq/20.jpg" },
      { src: "asmar-wood-hq/13.jpg" },
      { src: "asmar-wood-hq/15.jpg" },
      { src: "asmar-wood-hq/17.jpg" },
      { src: "asmar-wood-hq/19.jpg" },
      { src: "asmar-wood-hq/18.jpg" },
    ],
  },
  {
    name: "atos lombardini", slug: "atos-lombardini", year: "2012", place: "dubai",
    discipline: ["interior architecture"],
    narrative: `a small boutique in dubai worked from two colours, a deep forest green drawn across the backdrop and a clean white that cuts the space open. linear light runs the length of the ceiling, both illumination and direction, drawing the visitor through the room toward the garments held along its edges. vertical mirrors extend the walls, doubling the space until it reads larger and quieter than its hundred square metres. at the centre a bronzed sculptural seat sits as the single soft mass among the straight lines. the brand's wall stands deep hued and lightly lit. everything is reduced so the clothes carry the colour, and the architecture simply frames them.`,
    typology: "retail", group: "flagship", published: true,
    heroImage: "atos-lombardini/hero.jpg",
    photos: [
      { src: "atos-lombardini/01.jpg" },
      { src: "atos-lombardini/02.jpg" },
      { src: "atos-lombardini/03.jpg" },
      { src: "atos-lombardini/04.jpg" },
      { src: "atos-lombardini/05.jpg" },
    ],
  },
  {
    name: "villa in riyadh", slug: "villa-riyadh-2022", year: "2022", place: "riyadh, saudi arabia", status: "under construction",
    discipline: ["architecture"],
    narrative: `a large residence rising in riyadh, built on spatial continuity, every plane and junction carried into the next so the rooms transition without a seam. the facade is long and horizontal, its linear cladding pulling the eye sideways, and a measured balance of wood, concrete and glass gives the surface something to be felt as well as read. green is built into the section, tiered planted terraces stepping down the mass, so the architecture and the planting are composed together rather than added one to the other. wide glass dissolves the line between inside and out, drawing the landscape into the quietest corners of the plan. it is a house held in sustained dialogue with nature, sheltered and open at once.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "villa-riyadh-2022/hero.jpg",
    photos: [
      { src: "villa-riyadh-2022/01.jpg" },
      { src: "villa-riyadh-2022/02.jpg" },
      { src: "villa-riyadh-2022/03.jpg" },
    ],
  },
  {
    name: "berytus park", slug: "berytus-park", year: "2014", place: "solidere, beirut",
    discipline: ["interior architecture"],
    narrative: `an office reduced to its essentials, where what has been left out carries as much weight as what remains. a single monolithic reception desk in ebony anchors the entrance, dark and heavy, enough on its own to set the register of the place. indirect light is laid into the edges so the whole floor seems to glow from within rather than from any fixture you can name. clear glass partitions keep the plan transparent and continuous, dividing without interrupting, so the eye carries through. the result is quiet and exact, a workplace that states its seriousness through restraint, a dark mass, an even light, and clear space held between them.`,
    typology: "workplace", group: "flagship", published: true,
    heroImage: "berytus-park/hero.jpg",
    photos: [
      { src: "berytus-park/01.jpg" },
      { src: "berytus-park/02.jpg" },
      { src: "berytus-park/03.jpg" },
    ],
  },
  {
    name: "ramlet el bayda residence i", slug: "ramlet-el-bayda-residence-i", year: "2015", place: "ramlet el bayda, beirut",
    discipline: ["interior architecture"],
    narrative: `an apartment in ramlet el bayda arranged so its boundaries soften, one living space giving way to the next without hard division. at its centre stands a carved wooden monolith, sculpted and standing free, the single charged object in an otherwise quiet plan, where an organic material meets a spare, modern geometry. the surfaces are clean and continuous, the detailing kept low so the eye is never caught on what it does not need to see. it reads less as a sequence of rooms than as one volume moving through itself, and the monolith holds the centre of that movement. what remains has been pared to the essential, and given room to be felt.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "ramlet-el-bayda-residence-i/hero.jpg",
    photos: [
      { src: "ramlet-el-bayda-residence-i/01.jpg" },
      { src: "ramlet-el-bayda-residence-i/02.jpg" },
      { src: "ramlet-el-bayda-residence-i/03.jpg" },
      { src: "ramlet-el-bayda-residence-i/04.jpg" },
    ],
  },
  {
    name: "el khoury & partners", slug: "ekp", year: "2018", place: "badaro, beirut",
    discipline: ["interior architecture"],
    narrative: `the offices of el khoury and partners hold two registers at once, the precision a law firm asks for and the ease of a lounge. at the entrance a relief wall of faces shifts as you pass, an animated threshold, a quiet figure for the range of cases the practice carries. a monumental stair bridges the two floors as a sculptural centre rather than a mere connection. inside, the material palette stays muted, wood against plaster, warm and even, closer to a room for thinking than a corporate floor. the furniture is restrained and contemporary, every tone chosen for its haptic quiet, so the professional and the personal are let to blur, and ideas have somewhere calm to settle.`,
    typology: "workplace", group: "flagship", published: true,
    heroImage: "ekp/hero.jpg",
    photos: [
      { src: "ekp/01.jpg" },
      { src: "ekp/02.jpg" },
      { src: "ekp/03.jpg" },
      { src: "ekp/04.jpg" },
      { src: "ekp/05.jpg" },
      { src: "ekp/06.jpg" },
      { src: "ekp/07.jpg" },
      { src: "ekp/08.jpg" },
      { src: "ekp/09.jpg" },
      { src: "ekp/10.jpg" },
      { src: "ekp/11.jpg" },
      { src: "ekp/12.jpg" },
      { src: "ekp/13.jpg" },
      { src: "ekp/14.jpg" },
      { src: "ekp/15.jpg" },
      { src: "ekp/16.jpg" },
      { src: "ekp/17.jpg" },
      { src: "ekp/18.jpg" },
      { src: "ekp/19.jpg" },
    ],
  },
  {
    name: "loft in beitmisk", slug: "loft-09", year: "2022", place: "beitmisk, lebanon",
    discipline: ["interior architecture"],
    narrative: `a loft in beitmisk built to dissolve the line between inside and out, conceived as one continuous form rather than a set of rooms. walls and openings are treated as parts of a single surface, so the space flows uninterrupted, like a vessel meeting the sea. its palette is a journey in itself, beginning in the warmth of light brown wood, passing through deep reds, and resting on the honesty of black steel and concrete, a gradient you move through as much as look at. daylight enters from skylights cut into the insulated roof, shifting hour by hour and bringing the surfaces to life. the result is small, exact, and entirely open, architecture reduced to flow and light.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "loft-09/hero.jpg",
    photos: [
      { src: "loft-09/01.jpg" },
      { src: "loft-09/02.jpg" },
      { src: "loft-09/03.jpg" },
      { src: "loft-09/04.jpg" },
      { src: "loft-09/05.jpg" },
      { src: "loft-09/06.jpg" },
      { src: "loft-09/07.jpg" },
      { src: "loft-09/08.jpg" },
      { src: "loft-09/09.jpg" },
      { src: "loft-09/10.jpg" },
      { src: "loft-09/11.jpg" },
      { src: "loft-09/12.jpg" },
    ],
  },
  {
    name: "residence in bsalim", slug: "residence-bsalim", year: "2021", place: "bsalim, lebanon", status: "proposal",
    discipline: ["interior architecture"],
    narrative: `a beirut apartment proposed in the register the studio calls lush minimalism, warm rather than austere. the palette is held in subdued, meditative tone, each surface a deliberate stroke, then broken by a deep green seating mass that carries the green of the world outside into the room, a single mustard chair struck against it. at the centre a fireplace sits in cool grey marble, and above it fluted panelling rises to a white ceiling where the light comes to rest. the dining table is a slab of dark slate, ringed by the soft curve of wooden chairs, with a quiet composition of black metal and glass beside it. light enters through generous windows, veiled by gossamer curtains, kept ever gentle. minimalism here is not absence but a fuller, warmer calm.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "residence-bsalim/hero.png",
    photos: [
      { src: "residence-bsalim/01.jpg" },
      { src: "residence-bsalim/02.jpg" },
      { src: "residence-bsalim/03.jpg" },
      { src: "residence-bsalim/04.jpg" },
    ],
  },
  {
    name: "residence in qornet chahwan", slug: "residence-qornet-chahwan", year: "2025", place: "qornet chahwan, lebanon",
    discipline: ["interior architecture"],
    narrative: `a residence in qornet chahwan, organised around a single still object. at its centre a black steel hearth stands open on every side on a pale stone plinth, the one dark mass in a white, light-filled plan, the point the rooms turn around. above, a timber ceiling is threaded with continuous light, lowering and warming the space before it lifts again into white. the long glazed walls are veiled in sheer screens, so the daylight enters not as a view but as a soft, even plane, shadowless and quiet. against that calm ground the owner's art and sculpture carry all the colour, the architecture held back so the collection can speak. stone, white, and timber gathered around a still centre, a house composed to be lived in slowly.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "residence-qornet-chahwan/hero.jpg",
    photos: [
      { src: "residence-qornet-chahwan/01.jpg" },
      { src: "residence-qornet-chahwan/02.jpg" },
      { src: "residence-qornet-chahwan/03.jpg" },
      { src: "residence-qornet-chahwan/04.jpg" },
      { src: "residence-qornet-chahwan/05.jpg" },
      { src: "residence-qornet-chahwan/06.jpg" },
      { src: "residence-qornet-chahwan/07.jpg" },
      { src: "residence-qornet-chahwan/08.jpg" },
      { src: "residence-qornet-chahwan/09.jpg" },
      { src: "residence-qornet-chahwan/10.jpg" },
    ],
  },
  {
    name: "residential development, riyadh", slug: "riyadh-development", year: "2024", place: "riyadh, saudi arabia", status: "proposal",
    discipline: ["architecture"],
    narrative: `a residential development for riyadh, conceived as a single monolith into which life is carved, dwellings that can stand alone or read as one ensemble. each unfolds along a linear plan toward the city, anchored by staircases that rise like a spine. the upper floor opens into a panoramic living space and spills onto a sheltered porch crowned by an oculus, drawing the sky down into the rooms. above, the roof becomes an open chamber, its parapets thickened into long tables that command the horizon, like the bridge of a ship over the city. the private quarters settle below in counterpoint. the windows are pressed to vanish into the facade, and jasmine and bougainvillea are left to cloak the mass until built and grown become one.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "riyadh-development/hero.jpg",
    photos: [
      { src: "riyadh-development/01.jpg" },
      { src: "riyadh-development/02.jpg" },
    ],
  },
  {
    name: "private villa in riyadh", slug: "villa-riyadh", year: "2024", place: "riyadh, saudi arabia", status: "proposal",
    discipline: ["architecture"],
    narrative: `a private villa in riyadh, conceived as a single pale volume resting on a base of stone. the street face stays closed and quiet, opened only where a deep recess is cut into the mass, its inner faces lined in ochre so that the sun, as it turns, gives the wall its only colour. the plan runs linear, with twin staircases binding the levels together. at its height the living space opens behind panoramic glass and extends to a sheltered porch, crowned by an oculus that draws the light down as a material. the bedrooms withdraw below, into shade, and the roof is kept as an open retreat under the sky. windows and porches are set deep within the facade, and planting softens the line between wall and ground, so the house offers privacy to the street and light to those who live in it.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "villa-riyadh/hero.jpg",
    photos: [
      { src: "villa-riyadh/01.jpg" },
      { src: "villa-riyadh/02.jpg" },
      { src: "villa-riyadh/03.jpg" },
      { src: "villa-riyadh/04.jpg" },
      { src: "villa-riyadh/05.jpg" },
    ],
  },
  {
    name: "residence in sodeco", slug: "residence-sodeco", year: "2015", place: "sodeco, beirut",
    discipline: ["interior architecture"],
    narrative: `a residence in sodeco worked almost entirely through the play of light against dark. natural light is drawn deep into the plan and set to work on a sequence of charged surfaces, marble floors, parquetry inlaid with marble and onyx, walls of ebony and black tinted oak, mirror polished steel and gold leaf glass that catch and return it. the materials are rich but held in discipline, each given its place so the contrasts read as composition rather than display. the rooms move between brightness and shadow, the dark surfaces deepening the light that falls beside them. it is an interior built on a single tension, the bright and the dark set against each other, and resolved in balance.`,
    typology: "residential", group: "flagship", published: true,
    heroImage: "residence-sodeco/hero.jpg",
    photos: [
      { src: "residence-sodeco/01.jpg" },
      { src: "residence-sodeco/02.jpg" },
      { src: "residence-sodeco/03.jpg" },
      { src: "residence-sodeco/04.jpg" },
      { src: "residence-sodeco/05.jpg" },
      { src: "residence-sodeco/06.jpg" },
    ],
  },

  // ---- competition ----
  {
    name: "arborizon", slug: "arborizon", year: "2023", place: "beitmisk, lebanon", status: "competition entry",
    location: "beitmisk",
    discipline: ["architecture"],
    typology: "conceptual", group: "competition", published: true,
    narrative: `a row of villas along a curving street in beitmisk, conceived from the tree, rooted at the ground and open to the sky. closed cubes of stone hold the street, set apart so that planting runs between them, and behind them white volumes step back and rise. corten draws the ground together, one dark line carried through the planters, the carports, the gates and the lamp posts. the gardens are built into the houses rather than laid around them. a covered terrace opens to the garden floor, an inner courtyard brings light and air to the centre of the living level, and the roofs are planted, or opened as terraces with a pool facing the view. from the street the houses stay quiet, a rhythm of solid and void behind the trees. their life turns inward, to the courtyard, and upward, to the horizon.`,
    materials: ["stone", "corten steel", "white render"],
    photosInRows: true,
    heroImage: "arborizon/hero.jpg", heroFocus: "30% 50%",
    photos: [
      { src: "arborizon/01.jpg", caption: "the street elevation", wide: true },
      { src: "arborizon/02.jpg", caption: "the stone cube above its planted carport" },
      { src: "arborizon/03.jpg", caption: "planted roofs over the carport and garage" },
      { src: "arborizon/04.jpg", caption: "two stone volumes and the entrance between them" },
      { src: "arborizon/05.jpg", caption: "the white volume at the end of the street" },
    ],
  },

  // ---- historical archive ----
  { name: "ide showroom",            slug: "", year: "2015", typology: "archive", group: "archive" },
  { name: "bristole smile clinic",   slug: "", year: "2008", typology: "archive", group: "archive" },
  { name: "daher residence",         slug: "", year: "2006", typology: "archive", group: "archive" },
  { name: "jeans couture lounge abc",slug: "", year: "2005", typology: "archive", group: "archive" },
  { name: "jeans couture",           slug: "", year: "2004", typology: "archive", group: "archive" },
  { name: "ys shop, youssef salameh", slug: "", year: "2003", typology: "archive", group: "archive" },
  { name: "jeans couture shops",     slug: "", year: "2002", typology: "archive", group: "archive" },
];

// ---- exports ----
const sortedProjects = [...projects].sort(
  (a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0)
);

export const featured = projects.filter(p => p.group === "flagship").slice(0, 6);
export const allForGrid = sortedProjects.filter(p => p.group !== "archive");
export const archiveOnlyGrid = sortedProjects.filter(p => p.group === "archive");
export const publishedProjects = projects.filter(p => p.published && p.slug);
export const projectHref = (p: Project) =>
  p.slug && p.published ? `/projects/${p.slug}` : `/projects`;
// FieldGuide Offline: fire without matches. Diagrams are inline SVG.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};

var FG = {
  bowdrill: '<svg viewBox="0 0 420 266" role="img" aria-label="Bow drill parts diagram"><rect x="60" y="200" width="300" height="24" rx="3" fill="#b98a52" stroke="#5a3d1c"/><text x="205" y="240" font-size="13" text-anchor="middle" fill="currentColor">Fireboard (baseboard)</text><circle cx="210" cy="204" r="10" fill="#3b2410"/><path d="M210 204 L236 212 L210 212 Z" fill="#f4f1e8" stroke="#5a3d1c"/><text x="262" y="196" font-size="12" fill="currentColor">V notch to edge</text><rect x="200" y="70" width="20" height="132" rx="6" fill="#d9b27a" stroke="#5a3d1c"/><text x="228" y="120" font-size="13" fill="currentColor">Spindle</text><path d="M176 52 Q210 30 244 52 L238 70 L182 70 Z" fill="#8c8c8c" stroke="#333"/><text x="252" y="52" font-size="13" fill="currentColor">Handhold (socket)</text><path d="M40 40 Q30 150 60 230" stroke="#6b4a24" stroke-width="7" fill="none"/><path d="M44 44 L214 120 L58 226" stroke="#222" stroke-width="2" fill="none"/><text x="18" y="30" font-size="13" fill="currentColor">Bow with cord</text><path d="M170 214 L250 214 L250 232 L170 232 Z" fill="#ccc" stroke="#666" opacity=".7"/><text x="210" y="256" font-size="12" text-anchor="middle" fill="currentColor">Bark or leaf under the notch catches the dust</text></svg>',
  vnotch: '<svg viewBox="0 0 420 220" role="img" aria-label="V notch on the fireboard, top view"><rect x="40" y="40" width="340" height="140" rx="4" fill="#c89a60" stroke="#5a3d1c"/><circle cx="190" cy="110" r="44" fill="#3b2410"/><circle cx="190" cy="110" r="30" fill="#5a3a1a"/><path d="M190 110 L300 78 L300 142 Z" fill="#f4f1e8" stroke="#5a3d1c" stroke-width="2"/><line x1="300" y1="40" x2="300" y2="180" stroke="#d33" stroke-dasharray="6 4" stroke-width="2"/><text x="306" y="60" font-size="12" fill="currentColor">Board edge</text><text x="190" y="205" font-size="13" text-anchor="middle" fill="currentColor">Notch tip meets the CENTER of the spindle hole. Cut it about 1/8 of the circle wide.</text></svg>',
  ember: '<svg viewBox="0 0 420 200" role="img" aria-label="Moving the ember into a tinder bundle"><ellipse cx="110" cy="140" rx="50" ry="22" fill="#4a2a12"/><circle cx="110" cy="134" r="12" fill="#ff6a1a"/><circle cx="110" cy="134" r="6" fill="#ffd36b"/><text x="110" y="185" font-size="13" text-anchor="middle" fill="currentColor">Glowing coal (ember)</text><path d="M170 120 L230 120" stroke="currentColor" stroke-width="3"/><path d="M222 112 L236 120 L222 128 Z" fill="currentColor"/><g fill="#c9a86a" stroke="#7a5a2a"><path d="M260 70 Q340 40 400 90 Q360 160 290 150 Q250 120 260 70 Z"/></g><circle cx="325" cy="105" r="9" fill="#ff6a1a"/><text x="330" y="185" font-size="13" text-anchor="middle" fill="currentColor">Tinder bundle (bird nest)</text></svg>',
  ferrorod: '<svg viewBox="0 0 420 200" role="img" aria-label="Ferro rod technique"><rect x="60" y="150" width="300" height="26" fill="#b98a52" stroke="#5a3d1c"/><ellipse cx="250" cy="146" rx="60" ry="12" fill="#d9c38a" stroke="#7a5a2a"/><rect x="150" y="90" width="150" height="14" rx="6" transform="rotate(-25 150 90)" fill="#444"/><rect x="80" y="60" width="80" height="10" rx="3" transform="rotate(40 80 60)" fill="#bbb" stroke="#555"/><g fill="#ffb02e"><path d="M240 120 l4 10 l-8 0 z"/><path d="M252 112 l4 10 l-8 0 z"/><path d="M262 124 l4 10 l-8 0 z"/></g><text x="40" y="40" font-size="13" fill="currentColor">Scraper</text><text x="300" y="50" font-size="13" fill="currentColor">Ferro rod</text><text x="210" y="196" font-size="13" text-anchor="middle" fill="currentColor">Keep the rod tip touching the tinder. Pull the rod BACK, keep the scraper still.</text></svg>',
  battery: '<svg viewBox="0 0 420 200" role="img" aria-label="Battery and steel wool"><rect x="50" y="60" width="70" height="110" rx="6" fill="#2b5fa8" stroke="#123"/><rect x="72" y="48" width="26" height="12" fill="#bbb"/><text x="85" y="120" font-size="14" text-anchor="middle" fill="#fff">9V</text><path d="M150 120 Q190 80 230 120 Q260 150 300 110 Q330 80 370 120" stroke="#999" stroke-width="8" fill="none"/><path d="M150 130 Q200 160 250 130 Q300 100 370 135" stroke="#aaa" stroke-width="6" fill="none"/><g fill="#ff8a1a"><circle cx="250" cy="118" r="7"/><circle cx="270" cy="112" r="5"/></g><text x="260" y="185" font-size="13" text-anchor="middle" fill="currentColor">Touch steel wool across BOTH battery terminals at once</text></svg>',
  gumwrapper: '<svg viewBox="0 0 420 200" role="img" aria-label="Foil gum wrapper shaped into a bow tie"><path d="M40 70 L180 70 L140 100 L180 130 L40 130 L80 100 Z" fill="#cfd6dc" stroke="#666"/><path d="M240 70 L380 70 L340 100 L380 130 L240 130 L280 100 Z" fill="#d9c6a0" stroke="#666"/><text x="110" y="160" font-size="13" text-anchor="middle" fill="currentColor">Foil side</text><text x="310" y="160" font-size="13" text-anchor="middle" fill="currentColor">Paper side</text><text x="210" y="190" font-size="13" text-anchor="middle" fill="currentColor">Cut a thin strip in the middle, the narrowest point heats up and burns</text></svg>',
  solar: '<svg viewBox="0 0 420 200" role="img" aria-label="Magnifying glass focusing sunlight on tinder"><circle cx="120" cy="70" r="34" fill="#ffe066" stroke="#c9a000"/><g stroke="#ffe066" stroke-width="4"><path d="M120 20 V6 M120 134 V120 M70 70 H56 M184 70 H170 M85 35 L75 25 M155 105 L165 115 M155 35 L165 25 M85 105 L75 115"/></g><ellipse cx="230" cy="90" rx="50" ry="18" transform="rotate(20 230 90)" fill="#bfe3f5" stroke="#4a7f9c" stroke-width="3"/><path d="M270 112 L330 150" stroke="#555" stroke-width="8"/><path d="M250 100 L330 160 L310 170 Z" fill="#fff3b0" opacity=".8"/><ellipse cx="330" cy="168" rx="50" ry="12" fill="#c9a86a" stroke="#7a5a2a"/><circle cx="322" cy="164" r="5" fill="#fff"/><text x="210" y="196" font-size="13" text-anchor="middle" fill="currentColor">Focus sunlight to the smallest, brightest dot on dark, fine tinder</text></svg>',
  handdrill: '<svg viewBox="0 0 420 240" role="img" aria-label="Hand drill"><rect x="120" y="190" width="220" height="22" fill="#b98a52" stroke="#5a3d1c"/><rect x="224" y="40" width="12" height="152" fill="#d9b27a" stroke="#5a3d1c"/><path d="M200 50 q30 -16 60 0 l-6 30 h-48 z" fill="#f1c9a5" stroke="#8a5a3a"/><path d="M200 80 q30 16 60 0" fill="none" stroke="#8a5a3a" stroke-width="3"/><path d="M186 30 q-20 20 0 40" fill="none" stroke="currentColor" stroke-width="2"/><path d="M274 30 q20 20 0 40" fill="none" stroke="currentColor" stroke-width="2"/><text x="250" y="30" font-size="13" fill="currentColor">Roll hands back and forth, pressing down</text><text x="230" y="232" font-size="13" text-anchor="middle" fill="currentColor">Fireboard with V notch</text></svg>',
  fireplow: '<svg viewBox="0 0 420 200" role="img" aria-label="Fire plow"><rect x="40" y="110" width="340" height="40" rx="6" fill="#b98a52" stroke="#5a3d1c"/><rect x="150" y="118" width="180" height="10" rx="4" fill="#6b4a24"/><rect x="250" y="30" width="14" height="120" transform="rotate(35 250 30)" fill="#d9b27a" stroke="#5a3d1c"/><ellipse cx="200" cy="124" rx="26" ry="7" fill="#3b2410"/><text x="210" y="180" font-size="13" text-anchor="middle" fill="currentColor">Rub a stick back and forth in a groove. Dust piles up at the far end and can form an ember.</text></svg>',
  pyramid: '<svg viewBox="0 0 420 240" role="img" aria-label="Fire building pyramid"><polygon points="210,20 380,210 40,210" fill="#efe3c8" stroke="#7a5a2a"/><polygon points="210,130 290,210 130,210" fill="#e2c48a" stroke="#7a5a2a"/><polygon points="210,170 240,210 180,210" fill="#c99a52" stroke="#7a5a2a"/><text x="210" y="200" font-size="12" text-anchor="middle" fill="#2a1a08">Tinder</text><text x="210" y="150" font-size="12" text-anchor="middle" fill="#2a1a08">Kindling</text><text x="210" y="90" font-size="13" text-anchor="middle" fill="#2a1a08">Fuel wood</text><text x="70" y="200" font-size="12" fill="currentColor">pencil to wrist thick</text><text x="66" y="120" font-size="12" fill="currentColor">wrist to arm thick</text></svg>',
  teepee: '<svg viewBox="0 0 420 200" role="img" aria-label="Teepee fire lay"><ellipse cx="210" cy="170" rx="150" ry="16" fill="#d9c9a8"/><g stroke="#7a5a2a" stroke-width="8" stroke-linecap="round"><path d="M210 40 L130 170"/><path d="M210 40 L290 170"/><path d="M210 40 L180 172"/><path d="M210 40 L240 172"/><path d="M210 40 L210 172"/></g><path d="M200 160 q10 -30 20 0 q-10 14 -20 0" fill="#ff7a1a"/><text x="210" y="196" font-size="13" text-anchor="middle" fill="currentColor">Teepee lay: tinder in the middle, kindling leaned around it</text></svg>'
};

window.SURVIVAL_DATA.fire = [
{
  id: "fire-basics", title: "Before You Start: Safety, Site, and the Fire Triangle",
  aliases: ["fire safety", "fire triangle", "fire pit", "where to build fire", "fire basics"],
  summary: "Fire needs heat, fuel, and oxygen. Prepare everything before you make a spark or ember.",
  diagram: FG.pyramid,
  materials: ["Tinder: catches a spark or ember (pencil lead thin or finer)", "Kindling: pencil lead to pencil thickness, then up to thumb thickness", "Fuel wood: wrist thickness and larger", "A cleared area down to bare soil, 10 feet from anything that can burn"],
  steps: [
    "Check for fire bans and local rules. In dry or windy conditions, do not build a fire unless you must.",
    "Pick a site sheltered from wind, away from overhanging branches, dry grass, tents, and roots.",
    "Clear a circle about 10 feet wide down to bare dirt or rock. Ring it with stones if available.",
    "If the ground is wet or snowy, build a platform of green logs or flat rocks.",
    "Gather ALL materials first: a big pile of tinder, twice as much kindling as you think you need, and fuel wood in several sizes.",
    "Prepare your tinder bundle (a loose bird nest of dry grass, bark fibers, or shavings) and set it within reach.",
    "Have water or dirt nearby to put the fire out.",
    "Make the ember or flame, move it into the tinder bundle, and build up slowly."
  ],
  tips: ["Dry tinder is the hardest part. Look for dead, dry material that snaps instead of bending.", "Keep tinder dry inside clothing or a bag.", "Never leave a fire unattended. Drown it with water, stir, and feel for heat before leaving."]
},
{
  id: "bow-drill", title: "Bow Drill",
  aliases: ["bow drill", "bowdrill", "friction fire", "primitive fire", "fire by friction", "ember"],
  summary: "Spin a wooden spindle on a wooden board with a bow until friction makes a glowing coal. Reliable once learned, but takes practice.",
  diagram: FG.bowdrill,
  diagram2: FG.vnotch,
  materials: ["Fireboard: dry, soft wood such as basswood, cedar, cottonwood, willow, or poplar, about 1/2 to 3/4 inch thick", "Spindle: straight, dry, thumb-thick stick of the same or similar soft wood, 8 to 10 inches long", "Handhold (socket): hardwood, stone, bone, or a hard knot with a small hollow", "Bow: stiff, slightly curved stick about arm length", "Cord: paracord, shoelace, or strong cord", "Thin bark, leaf, or chip to catch the dust", "Tinder bundle"],
  steps: [
    "Carve the bottom of the spindle to a dull point and the top to a rounded point. The top should be smoother so it slips in the handhold.",
    "Make a small starter hole in the fireboard near one edge by spinning the spindle briefly.",
    "Tie the cord to the bow so it is tight enough to grip the spindle without slipping.",
    "Put one loop of cord around the spindle. Twist the spindle into the cord so the cord wraps once around it.",
    "Put your left foot (if right-handed) on the fireboard next to the hole, and kneel on your right knee.",
    "Place the spindle in the hole and press down on top with the handhold held in your left hand. Brace your left wrist against your left shin for stability.",
    "Saw the bow back and forth in long, smooth strokes, using the full length of the bow. Keep the spindle upright.",
    "Start slowly to build heat, then speed up with firm downward pressure.",
    "When smoke appears, stop and cut a V-shaped notch from the edge of the board to the center of the hole, about the width of 1/8 of the circle.",
    "Place bark or a leaf under the notch to catch the dust.",
    "Drill again, faster and with more pressure, until thick smoke pours out and a pile of dark brown or black dust collects in the notch.",
    "Keep drilling for 10 to 20 more strokes after heavy smoke starts.",
    "Carefully lift the board. Gently fan the dust pile. If it glows and keeps smoking on its own, you have a coal.",
    "Tip the coal onto a tinder bundle, fold the bundle around it, and blow gently and steadily until it flames.",
    "Place the flaming bundle under your prepared kindling teepee."
  ],
  diagram3: FG.ember,
  tips: ["Light brown dust means not enough heat or speed. Dark, fine dust means you are close.", "If the cord slips, add tension, wrap it around the spindle twice, or rub pine resin on the cord.", "Lubricate the top of the spindle with a green leaf or earwax so it does not squeak and burn.", "Good wood pairings: basswood on basswood, cedar on cedar, cottonwood on cottonwood, willow spindle on cedar board, yucca spindle on cottonwood board."]
},
{
  id: "ferro-rod", title: "Ferro Rod, Flint, and Steel",
  aliases: ["ferro rod", "ferrocerium", "fire steel", "flint and steel", "spark", "striker", "lighter"],
  summary: "A ferrocerium rod throws very hot sparks (about 5,000 F) when scraped. The easiest backup fire starter to carry.",
  diagram: FG.ferrorod,
  materials: ["Ferro rod and a steel scraper (the spine of a knife works)", "OR traditional flint (or quartz, chert) and high-carbon steel", "Very fine tinder: cotton balls with petroleum jelly, char cloth, dry birch bark shavings, fine grass, or commercial tinder"],
  steps: [
    "Prepare a tinder bundle and kindling first, and place fine tinder on a stable, dry surface.",
    "Hold the ferro rod with its tip touching or just above the tinder, at about a 30 to 45 degree angle.",
    "Place the scraper near the top of the rod, holding it firmly.",
    "Keep the scraper still and pull the ROD backward toward you. This keeps the sparks on the tinder and avoids knocking the tinder away.",
    "Scrape firmly and quickly. Direct the shower of sparks into the tinder.",
    "When the tinder catches, nurture it into flame and move it to the fire lay.",
    "Flint and steel: hold char cloth on top of the flint with your thumb.",
    "Strike the steel down against the sharp edge of the flint so sparks fall onto the char cloth.",
    "When the char cloth catches a spark and glows, place it in a tinder bundle and blow into flame."
  ],
  tips: ["New ferro rods have a black coating. Scrape it off first to get sparks.", "Petroleum jelly soaked cotton balls catch sparks easily and burn for minutes.", "Char cloth is cotton fabric heated without oxygen in a tin with a small hole. It catches even weak sparks."]
},
{
  id: "battery-steel-wool", title: "Battery and Steel Wool (or Foil Gum Wrapper)",
  aliases: ["battery", "steel wool", "9 volt", "9v", "gum wrapper", "foil", "batteries", "aa battery"],
  summary: "Electricity from a battery heats fine steel wool or a thin foil strip until it glows and burns.",
  diagram: FG.battery,
  diagram2: FG.gumwrapper,
  materials: ["Any battery: 9V, AA, AAA, or a phone battery (carefully)", "Fine steel wool (grade 0000 is best), OR a foil-lined gum wrapper", "Tinder bundle"],
  steps: [
    "Pull a piece of steel wool into a loose strip about the size of a finger. Fluff it so it is airy.",
    "Place it on or next to your tinder.",
    "Touch the steel wool to both terminals of the battery at the same time. For a 9V battery, both terminals are on the same end.",
    "The steel wool will glow and burn quickly. Immediately touch it to fine tinder.",
    "Blow gently and add tinder until you have a flame.",
    "AA batteries: hold two AA batteries end to end with the positive of one touching the negative of the other, and touch steel wool across the two free ends. Or wrap foil around the battery so it connects both ends through the steel wool.",
    "Gum wrapper: cut the wrapper into an hourglass or bow tie shape with a thin strip in the middle, about 1/16 inch wide.",
    "Touch one end of the wrapper to one battery terminal and the other end to the other terminal.",
    "The thin middle heats up and burns. Touch it to tinder right away."
  ],
  tips: ["Steel wool burns out in seconds, so have tinder touching it.", "Keep batteries away from metal objects in your pocket so they do not short and drain.", "Do not short-circuit lithium phone batteries. They can overheat, vent, or catch fire."]
},
{
  id: "solar-ignition", title: "Solar Ignition (Magnifying Glass, Water Bottle, Glasses)",
  aliases: ["magnifying glass", "solar fire", "sun fire", "water bottle lens", "reading glasses", "flashlight reflector"],
  summary: "Focus sunlight into a tiny bright point on dark, fine tinder. Needs direct, strong sun.",
  diagram: FG.solar,
  materials: ["Magnifying glass, reading glasses, binocular or camera lens, OR a clear plastic bottle or bag filled with clear water", "OR the curved reflector from a flashlight with the bulb removed", "Dark, fine tinder: char cloth, dark fungus, charred punk wood, or very fine dark fibers"],
  steps: [
    "Choose tinder that is very dry and preferably dark, because dark material absorbs heat.",
    "Hold the lens between the sun and the tinder.",
    "Move the lens closer or farther until the light shrinks to the smallest, brightest dot possible.",
    "Hold steady. Rest your arms on your knees or a support.",
    "Watch for a thin wisp of smoke, then a glowing spot.",
    "Move the glowing tinder into a tinder bundle and blow gently into flame.",
    "Water lens: fill a clear bottle or a clear plastic bag with clear water to form a rounded lens, and focus the light the same way.",
    "Flashlight reflector: remove the bulb, put tinder where the bulb was, and aim the reflector at the sun."
  ],
  tips: ["Works best at midday with a clear sky.", "Reading glasses for farsightedness (magnifying) work. Glasses for nearsightedness spread light out and do not work.", "Ice can be shaped into a lens if clear."]
},
{
  id: "hand-drill-fire-plow", title: "Hand Drill and Fire Plow",
  aliases: ["hand drill", "fire plow", "fire plough", "friction fire", "pump drill"],
  summary: "Friction methods that need no cord. Harder than a bow drill and need the right dry, soft woods.",
  diagram: FG.handdrill,
  diagram2: FG.fireplow,
  materials: ["Hand drill spindle: straight, dry, lightweight stalk such as mullein, yucca, sotol, cattail, or dry goldenrod, about 18 to 24 inches long and pencil to finger thick", "Fireboard: soft dry wood such as basswood, cedar, or cottonwood", "Fire plow: soft wood base with a straight groove, and a harder blunt-tipped stick"],
  steps: [
    "Hand drill: make a starter hole near the edge of the fireboard and cut a V notch to the edge, as with the bow drill.",
    "Place the spindle in the hole. Put your palms together near the top of the spindle.",
    "Press down and roll your hands back and forth, letting them travel down the spindle.",
    "When your hands reach the bottom, quickly move them back to the top and continue. Keep the spindle turning as much as possible.",
    "Continue until smoke thickens and a dark dust pile forms in the notch.",
    "Transfer the coal to a tinder bundle and blow into flame.",
    "Fire plow: cut a straight groove along the fireboard.",
    "Hold the plow stick at about a 45 degree angle with the tip in the groove.",
    "Push and pull the stick back and forth along the groove, pressing down, using long strokes.",
    "Increase speed and pressure until dust gathers at the end of the groove, smokes heavily, and forms a coal.",
    "Move the coal into a tinder bundle and blow into flame."
  ],
  tips: ["The hand drill is easier with two people taking turns to avoid tiring.", "A pump drill is a hand drill improved with a crossbar and flywheel on a cord. It spins more easily.", "Soft, dry, non-resinous woods work best. Avoid green wood."]
},
{
  id: "tinder-kindling", title: "Tinder, Kindling, Fuel, and Wet-Weather Fires",
  aliases: ["tinder", "kindling", "fuel wood", "feather stick", "birch bark", "fatwood", "wet weather fire", "fire lay", "teepee", "log cabin", "rain fire", "fire starter"],
  summary: "Most fire failures come from poor tinder or building up too fast. Prepare materials in stages.",
  diagram: FG.teepee,
  diagram2: FG.pyramid,
  materials: ["Natural tinder: dry grass, shredded bark, cattail fluff, thistle down, bird nests (if legal and abandoned), dry pine needles, birch bark, fatwood shavings", "Man-made tinder: cotton balls with petroleum jelly, dryer lint, tissues, char cloth, jute twine fibers", "Kindling: dead twigs from pencil lead to thumb thickness", "Fuel: dead branches wrist thickness and larger"],
  steps: [
    "Collect dead wood that is off the ground. Wood lying on wet ground absorbs moisture.",
    "Test dryness: dry twigs snap with a crack. Damp wood bends.",
    "Make feather sticks: with a knife, shave thin curls down a dry stick, leaving them attached. The curls catch flame easily.",
    "Find fatwood: resin-soaked pine stumps and knots. Shave it into thin slivers. It lights even when damp and burns hot.",
    "Use birch bark: it contains oils and burns when wet. Shred it into thin strips.",
    "Split larger wet logs. The inside is often dry.",
    "Build a tinder bundle shaped like a bird nest, loose enough to let air in.",
    "Teepee fire lay: place tinder in the center and lean kindling around it like a cone, leaving an opening on the windward side to add the flame.",
    "Log cabin fire lay: stack sticks in alternating square layers around the tinder. It burns longer and is stable.",
    "Lean-to fire lay: push a thick stick into the ground at an angle, lean kindling against it over the tinder. Good in wind.",
    "Light the tinder, then add the smallest kindling first. Add larger pieces only as the fire grows.",
    "Keep air flowing. Do not smother the fire with too much wood.",
    "Wet weather: build a platform, keep a supply of dry fuel under cover, and keep the fire small and hot."
  ],
  tips: ["Collect three sizes of material, and gather more than you think you need.", "Pine resin and fatwood are excellent natural fire starters.", "Never use gasoline or other accelerants. They can explode.", "Put the fire dead out: drown with water, stir, drown again, and check that it is cool."]
}
];

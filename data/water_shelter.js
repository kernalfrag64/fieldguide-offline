// FieldGuide Offline: water, shelter, signaling, and survival priorities.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.waterShelter = [
{
  id: "water-purification", title: "Water Purification", group: "Water",
  aliases: ["purify water", "boil water", "bleach", "disinfect water", "sodis", "solar disinfection", "water filter", "safe water", "clean water"],
  summary: "Clear the water first, then kill germs by boiling, chemical treatment, or sunlight.",
  sections: [
    { heading: "Step 1: Make water clear", items: ["Let muddy water settle in a container for several hours, then pour off the clearer water.", "Strain through a clean cloth, shirt, or coffee filter.", "Build an improvised pre-filter: cut the bottom off a plastic bottle (or use it upside down), put a cloth or grass plug in the neck, then layers of crushed charcoal from a fire, fine sand, and small gravel. Pour water through slowly. This removes dirt and improves taste but does NOT reliably kill germs. Disinfect afterward."] },
    { heading: "Boiling", items: ["Bring water to a rolling boil for 1 minute.", "At altitudes above 6,500 feet (2,000 meters), boil for 3 minutes.", "Let it cool. Cover to keep it clean.", "Boiling kills bacteria, viruses, and parasites. It is the most reliable method."] },
    { heading: "Unscented household bleach", items: ["Use only regular, unscented bleach that lists 5% to 9% sodium hypochlorite as the active ingredient.", "Do NOT use scented, color-safe, or splash-less bleach, or bleach with added cleaners.", "Clear water: 2 drops per liter or quart, or 8 drops per gallon.", "Cloudy, colored, or very cold water: double the dose.", "Stir and wait at least 30 minutes. The water should smell slightly of chlorine. If not, repeat the dose and wait 15 more minutes.", "Use the Bleach Calculator in Tools for exact amounts.", "1/8 teaspoon is about 8 drops. 1/4 teaspoon is about 16 drops."] },
    { heading: "SODIS solar disinfection", items: ["Fill clear PET plastic bottles (soda or water bottles) with clear water. If water is cloudy, filter it first.", "Remove labels so light passes through.", "Lay the bottles on their side in full sunlight, ideally on a reflective surface such as corrugated metal or a roof.", "Leave in direct sun for at least 6 hours, or 2 days if the sky is cloudy.", "SODIS works best in strong sun and does not work well in very cold or heavily overcast conditions."] },
    { heading: "Commercial products", items: ["Chlorine dioxide tablets or iodine tablets: follow the package directions.", "Water filters: follow directions. Many filters do not remove viruses, so chemical treatment or boiling may still be needed for viruses."] }
  ],
  warnings: ["Boiling or chemicals do not remove chemical pollutants, fuel, salt, or heavy metals.", "Avoid water with oil slicks, strong chemical smell, or nearby industrial or mining runoff.", "Store treated water in clean, covered containers."]
},
{
  id: "finding-water", title: "Finding and Collecting Water", group: "Water",
  aliases: ["find water", "rain water", "dew", "transpiration bag", "solar still", "collect water", "snow", "stream"],
  summary: "Collect water from rain, dew, plants, and the ground. Always purify it before drinking.",
  sections: [
    { heading: "Where to look", items: ["Follow animal trails downhill. They often lead to water.", "Listen for running water and look for green vegetation in valleys.", "Birds flying low and straight in the morning or evening may be heading to water.", "Look in rock hollows and shaded areas after rain.", "Dig in the outside bend of dry stream beds. Damp sand may seep water."] },
    { heading: "Rain", items: ["Spread a tarp, poncho, or plastic sheet with a low point in the middle and a container underneath.", "Tie cloth strips around tree trunks so rain running down the bark drips into a container.", "Rainwater collected from clean surfaces is usually safer than ground water, but purify it if you are unsure."] },
    { heading: "Morning dew", items: ["Tie absorbent cloth around your ankles and walk through wet grass at dawn.", "Wring the cloth into a container.", "Repeat and purify."] },
    { heading: "Transpiration bag", items: ["Tie a clear plastic bag around a leafy, healthy, non-toxic tree branch in sunlight.", "Put a small stone in the lowest corner of the bag to collect the water.", "Seal the opening tightly around the branch.", "Sunlight makes the leaves release moisture, which condenses in the bag.", "Collect the water in the evening."] },
    { heading: "Solar still (ground)", items: ["Dig a pit about 3 feet wide and 2 feet deep in moist ground or a sunny low spot.", "Place a container in the center.", "Add green non-toxic plants around the container to increase moisture.", "Cover the pit with a plastic sheet, seal the edges with soil, and place a stone in the center above the container.", "Moisture evaporates, condenses under the plastic, and drips into the container.", "Solar stills produce small amounts of water. Use them along with other methods."] },
    { heading: "Snow and ice", items: ["Melt snow or ice before drinking. Eating snow lowers body temperature and uses energy.", "Melt ice if available. It gives more water for the same effort.", "Add a little liquid water to the pot first to prevent scorching."] }
  ],
  warnings: ["Do not drink urine, seawater, or alcohol. They increase dehydration.", "Clear mountain streams can still carry parasites such as Giardia. Purify all natural water."]
},
{
  id: "emergency-shelters", title: "Emergency Shelters", group: "Shelter",
  aliases: ["shelter", "debris hut", "tarp", "lean-to", "a-frame", "insulation", "keep warm", "sleeping", "hypothermia prevention"],
  summary: "Shelter protects you from cold, heat, wind, and rain. Build small, insulate from the ground, and stay dry.",
  sections: [
    { heading: "Choosing a site", items: ["Pick high, dry ground away from dead trees and branches that could fall.", "Avoid valleys and low spots where cold air and water collect, and dry streambeds that can flash flood.", "Look for natural windbreaks and morning sun.", "Stay near signaling spots and materials, but away from hazards."] },
    { heading: "Ground insulation rule", items: ["The ground pulls heat from your body faster than cold air.", "Put at least 4 to 6 inches of dry insulation under you: leaves, pine needles, grass, boughs, or dry debris.", "Test by lying down. If you feel the cold ground, add more."] },
    { heading: "Debris hut", items: ["Find or make a ridgepole: a sturdy pole about 1 to 2 feet longer than your height.", "Prop one end about waist high on a stump, rock, or tripod of sticks, and rest the other end on the ground.", "Lean ribs (sticks) along both sides of the ridgepole, close together.", "Lay smaller sticks and branches across the ribs to hold debris.", "Pile leaves, pine needles, and debris over the frame at least 2 to 3 feet thick.", "Fill the inside with dry leaves for insulation.", "Make the entrance small and plug it with a bundle of debris after crawling in.", "The shelter should be just big enough for your body, so it holds heat."] },
    { heading: "Tarp A-frame", items: ["Tie a ridgeline between two trees at about waist to chest height.", "Drape the tarp over the line with equal sides.", "Stake or tie the corners to the ground.", "Close one end against the wind.", "Insulate the ground underneath."] },
    { heading: "Tarp lean-to", items: ["Tie one edge of the tarp to a line or pole between two trees, about 3 to 4 feet high.", "Stake the opposite edge to the ground on the side away from the wind.", "Angle it so rain runs off.", "Build a fire reflector wall or fire in front if it is safe."] },
    { heading: "Hot weather shelter", items: ["Create shade and airflow.", "Raise the sleeping area off hot ground if possible.", "Rest during the hottest part of the day and work in the cooler morning and evening."] }
  ],
  warnings: ["Never run a grill, camp stove, generator, or charcoal indoors or in a closed shelter. Carbon monoxide can kill.", "Keep fires a safe distance from shelters and never leave them unattended."]
},
{
  id: "signaling-priorities", title: "Emergency Signaling and Survival Priorities", group: "Signaling",
  aliases: ["signal", "signaling", "sos", "whistle", "mirror", "ground to air", "rule of threes", "lost", "rescue", "priorities", "stop"],
  summary: "Stay put if possible, make yourself visible, and use repeated signals.",
  sections: [
    { heading: "Rule of Threes (rough guide)", items: ["About 3 minutes without air.", "About 3 hours without shelter in harsh conditions.", "About 3 days without water.", "About 3 weeks without food.", "Use it to set priorities: protect breathing first, then shelter and warmth, then water, then food."] },
    { heading: "S.T.O.P.", items: ["S: Stop. Sit down and stay calm.", "T: Think. Recall how you got there and what you have.", "O: Observe. Look at your surroundings, weather, daylight, and supplies.", "P: Plan. Decide your priorities and next steps.", "If people know your route, staying put usually makes rescue easier."] },
    { heading: "Whistle signals", items: ["Three blasts, pauses, then repeat: international distress signal.", "Three of anything (fires, shouts, flashes) signals distress.", "A whistle carries farther than shouting and takes less energy."] },
    { heading: "Visual signals", items: ["Signal mirror: reflect sunlight toward aircraft or searchers. Flash in threes.", "Bright clothing, tarps, or flags hung in open areas.", "Smoke by day: add green vegetation to a fire for white smoke, or rubber or plastic for dark smoke (only if safe).", "Fire at night: three fires in a triangle is a distress signal.", "Write large SOS or HELP on the ground with rocks, logs, or trampled snow. Letters should be at least 10 feet tall if possible."] },
    { heading: "Ground-to-air signals", items: ["V: Require assistance.", "X: Require medical assistance.", "Y: Yes.", "N: No.", "Arrow: traveling this direction."] },
    { heading: "Phone and devices", items: ["Call 911. If there is no signal, try texting, which may go through.", "Use battery saver mode.", "Turn on location sharing if possible."] }
  ],
  warnings: ["Do not light signal fires in dry, windy conditions where they could spread out of control."]
}
];

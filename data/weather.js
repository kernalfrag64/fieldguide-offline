// FieldGuide Offline: Midwest severe weather playbooks.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.weather = [
{
  id: "tornado", title: "Tornado Playbook", group: "Storms",
  aliases: ["tornado", "tornado watch", "tornado warning", "twister", "storm shelter", "siren", "severe thunderstorm"],
  summary: "Tornadoes are common in the Midwest and can form quickly. Know the difference between a watch and a warning, and know your safe spot before storm season.",
  sections: [
    { heading: "Watch vs. Warning", items: [
      "Tornado WATCH: conditions are favorable for tornadoes. Stay alert, review your plan, and keep listening for updates.",
      "Tornado WARNING: a tornado has been sighted or indicated by radar. Take shelter NOW.",
      "Outdoor warning sirens are meant to warn people who are outside. They may not be heard indoors, so have a weather radio or phone alerts.",
      "Signs of a possible tornado: dark or greenish sky, large hail, a loud roar like a freight train, and a rotating cloud or debris cloud."
    ] },
    { heading: "Where to shelter", items: [
      "Best: a basement, storm cellar, or safe room.",
      "If there is no basement: an interior room on the lowest floor, such as a bathroom, closet, or hallway, away from windows.",
      "Get under a sturdy table or workbench if you can, and cover your head and neck with your arms.",
      "Protect yourself with a helmet (bike, sports, or hard hat), sturdy shoes, and thick blankets or mattresses.",
      "Keep a whistle in your shelter kit to signal for help if trapped.",
      "Do not open windows. It wastes time and does not protect the house."
    ] },
    { heading: "Steps when a warning is issued", steps: [
      "Go to your safe spot right away.",
      "Bring your phone, weather radio, flashlight, shoes, and emergency kit.",
      "Bring pets and help children, older adults, and anyone who needs assistance.",
      "Crouch low, face down, and cover your head and neck.",
      "Stay there until the warning has ended and officials say it is safe."
    ] },
    { heading: "If you are in a vehicle", items: [
      "Do not try to outrun a tornado in a city or in heavy traffic.",
      "If you can safely reach a sturdy building, go inside and shelter there.",
      "If no building is available and the tornado is visible and far away, you may be able to drive away from it at right angles to its path, only if roads are clear.",
      "As a last resort, park, keep your seat belt on, put your head below the windows, and cover it with your arms or a blanket. Or lie flat in a low ditch away from the vehicle if you can get there safely, watching for flooding.",
      "Never shelter under a highway overpass. Wind speeds can be higher there."
    ] },
    { heading: "If you are in a mobile home", items: [
      "Mobile homes are not safe in a tornado, even if tied down.",
      "Leave and go to a nearby sturdy building or storm shelter. Plan ahead and know where you will go.",
      "If no shelter is available, follow local emergency plans and get low in a low area away from the home as a last resort."
    ] },
    { heading: "After a tornado", items: [
      "Watch for downed power lines. Stay at least 35 feet away and treat every line as live.",
      "If you smell gas or hear hissing, leave, and call the gas company or 911 from outside.",
      "Wear sturdy shoes, long pants, gloves, and a dust mask. Watch for nails, broken glass, and sharp debris.",
      "Do not enter damaged buildings until authorities say it is safe.",
      "Use flashlights, not candles, because of possible gas leaks.",
      "Check on neighbors, especially older adults.",
      "Take photos of damage for insurance once it is safe."
    ] }
  ],
  warnings: ["Never shelter under an overpass.", "Stay away from windows during a tornado."],
  related: [["#/comms/noaa-weather-radio", "NOAA Weather Radio"], ["#/utilities/shutoffs", "Utility Shutoffs"]]
},
{
  id: "winter-blackout", title: "Multi-Day Winter Ice Storm and Blackout Playbook", group: "Winter",
  aliases: ["ice storm", "winter storm", "blizzard", "blackout", "power outage", "power out", "winter blackout", "fridge food outage", "freezer"],
  summary: "Ice storms in the Midwest can knock out power for days in freezing weather. Prepare before the storm, keep food cold safely, and stay warm without carbon monoxide risks.",
  sections: [
    { heading: "Before the storm", items: [
      "Watch forecasts and NOAA Weather Radio.",
      "Charge phones, power banks, and battery packs.",
      "Fill clean containers and bathtubs with water in case pipes freeze or pumps fail.",
      "Gather blankets, sleeping bags, warm clothes, flashlights, and batteries.",
      "Stock food that needs no cooking, a manual can opener, and any needed medicines for at least 3 days, ideally more.",
      "Fill the vehicle gas tank.",
      "Set the refrigerator and freezer to their coldest settings so food stays cold longer if power goes out.",
      "Know how to shut off water and where pipes are vulnerable."
    ] },
    { heading: "Keeping fridge and freezer food safe", items: [
      "A closed refrigerator keeps food cold for about 4 hours.",
      "A full, closed freezer keeps food frozen for about 48 hours. A half-full freezer keeps food frozen for about 24 hours.",
      "Keep doors closed as much as possible.",
      "Food that has been above 40 F for more than 2 hours should usually be thrown out, especially meat, dairy, and leftovers. When in doubt, throw it out.",
      "Outside cold: if outdoor temperatures are below 40 F, you can store food outside in a shaded, secure container away from animals. Keep it from freezing if you do not want it frozen, or use the cold to keep frozen foods frozen.",
      "Use a thermometer in the fridge or a cooler to check temperatures when power returns."
    ] },
    { heading: "Staying warm", items: [
      "Create a warm room: one small room, sealed off, with everyone together. See Safe Indoor Heating.",
      "Dress in layers, wear hats and dry socks, and use sleeping bags.",
      "Eat and drink regularly. Food gives your body fuel to make heat. Drink warm fluids.",
      "Never use grills, generators, camp stoves, or ovens for heat indoors.",
      "Use only heaters rated for indoor use, with ventilation and a battery CO detector."
    ] },
    { heading: "Prevent hypothermia and frozen pipes", items: [
      "Watch for shivering, confusion, slurred speech, drowsiness, and clumsiness. These can be signs of hypothermia.",
      "Keep infants, older adults, and sick people especially warm, and check on them often.",
      "Open cabinet doors, let faucets drip, and drain pipes if the house will freeze. See Preventing Burst Pipes."
    ] },
    { heading: "During and after", items: [
      "Stay off icy roads unless travel is necessary.",
      "Stay away from downed power lines and ice-laden tree branches.",
      "Check on neighbors, especially older adults.",
      "When power returns, throw out unsafe food and check for burst pipes before turning water back on fully."
    ] }
  ],
  related: [["#/utilities/safe-heating-co", "Safe Indoor Heating vs. Carbon Monoxide"], ["#/utilities/burst-pipes", "Preventing Burst Pipes"], ["#/food", "Food Storage and Recipes"]]
},
{
  id: "flooding", title: "Flooding and Contaminated Water", group: "Floods",
  aliases: ["flood", "flooding", "flash flood", "turn around don't drown", "turn around dont drown", "flood water", "boil water advisory", "boil order", "contaminated water"],
  summary: "Floods and flash floods are a leading cause of storm deaths. Most happen when people drive or walk into floodwater. Floodwater is also often contaminated.",
  sections: [
    { heading: "Turn Around, Don't Drown", items: [
      "Just 6 inches of fast-moving water can knock an adult off their feet.",
      "12 inches of moving water can float many cars.",
      "18 to 24 inches of moving water can carry away trucks, SUVs, and vans.",
      "Never drive around barricades. The road under the water may be washed out.",
      "If your vehicle stalls in rising water, get out and move to higher ground if you can do so safely.",
      "At night it is harder to see flooded roads. Avoid travel during flash flood warnings."
    ] },
    { heading: "Floodwater hazards", items: [
      "Floodwater may hide downed power lines, open manholes, debris, and chemicals.",
      "Stay out of floodwater. It may contain sewage, fuel, or farm runoff.",
      "Do not touch electrical equipment if you are wet or standing in water.",
      "If water is entering your home, shut off electricity at the main breaker only if you can reach it safely while dry.",
      "Move to higher ground or higher floors. Do not go into an attic unless there is a roof escape, because you can become trapped."
    ] },
    { heading: "Boil-water advisories and safe water", items: [
      "If officials issue a boil-water advisory, use bottled water, or boil tap water at a rolling boil for 1 minute (3 minutes above 6,500 feet) before drinking, cooking, brushing teeth, or making ice.",
      "If you cannot boil water, disinfect clear water with unscented bleach: 8 drops per gallon, wait 30 minutes. See the bleach calculator.",
      "Do not use water from flooded wells until it has been tested and declared safe.",
      "Throw away food that touched floodwater, including canned goods that are damaged, bulging, or leaking. Undamaged cans can be washed and sanitized."
    ] },
    { heading: "After a flood", items: [
      "Return home only when officials say it is safe.",
      "Wear gloves, boots, and protective clothing during cleanup.",
      "Wash hands often with soap and clean water.",
      "Dry out the home quickly to prevent mold. Remove wet materials within 24 to 48 hours if possible.",
      "Watch for mold, gas leaks, and electrical damage."
    ] }
  ],
  warnings: ["Never walk, swim, or drive through floodwater."],
  related: [["#/water/water-purification", "Water Purification"], ["#/tools", "Bleach Water Purification Calculator"]]
}
];

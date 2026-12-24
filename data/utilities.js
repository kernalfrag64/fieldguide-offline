// FieldGuide Offline: home utility shutoffs, winter pipe protection, safe heating, and generator safety.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.utilities = [
{
  id: "shutoffs", title: "How to Shut Off Gas, Water, and Electricity", group: "Shutoffs",
  aliases: ["gas shutoff", "shut off gas", "gas valve", "water shutoff", "main water valve", "shut off water", "breaker", "main breaker", "electrical panel", "shutoffs", "utility shutoff"],
  summary: "Know where your shutoffs are before an emergency. Walk through your home now, label each valve and the breaker panel, and keep the right wrench nearby.",
  sections: [
    { heading: "Before an emergency", items: [
      "Find the gas meter, main water valve, and electrical panel with everyone in the household.",
      "Label each one with a tag or marker.",
      "Keep an adjustable crescent wrench or gas shutoff wrench near the gas meter, and a flashlight near the breaker panel.",
      "Write the locations on your Family Emergency Info Card."
    ] },
    { heading: "Natural gas shutoff", steps: [
      "Shut off the gas only if you smell gas, hear hissing, see a damaged line, suspect a leak, or officials tell you to. Do not shut it off just because the power is out.",
      "If you smell gas: do not use switches, flames, phones, or anything that can spark inside. Get everyone outside first.",
      "Find the shutoff valve on the pipe coming into the gas meter. It is usually a rectangular tab on the pipe.",
      "Use an adjustable crescent wrench or gas wrench to turn the valve a quarter turn (90 degrees).",
      "The gas is OFF when the valve tab is crosswise (perpendicular) to the pipe. It is ON when the tab runs in line with (parallel to) the pipe.",
      "Call the gas utility or 911 from outside the building."
    ], after: "NEVER turn the gas back on yourself. The utility company must inspect, turn it on, and relight pilot lights safely." },
    { heading: "Main water valve shutoff", steps: [
      "Shut off the main water if a pipe bursts, water is flooding the home, or officials issue a warning that tap water may be contaminated by backflow or flooding.",
      "Find the main valve where the water line enters the house, often in the basement, crawlspace, garage, or near the water heater. Some homes have it outside near the meter.",
      "For a round wheel-handle valve, turn it clockwise (to the right) until it stops.",
      "For a lever valve, turn the lever a quarter turn so it is crosswise to the pipe.",
      "Open a faucet at a low point to drain remaining water and confirm it is off.",
      "If you cannot find or turn the inside valve, the utility can shut off water at the street meter."
    ] },
    { heading: "Main electrical breaker", steps: [
      "Shut off power if there is flooding near electrical equipment, sparking, a burning smell, damaged wiring, or if you must work on wiring. Stand on a dry surface and use a flashlight, not a candle.",
      "Open the electrical panel door.",
      "Turn off the small individual (branch) breakers first.",
      "Then turn off the large main breaker, usually at the top or bottom of the panel.",
      "When restoring power, turn the main breaker on first, then turn the branch breakers on one at a time.",
      "If the panel is wet, damaged, or you are unsure, stay away and call an electrician or the utility."
    ] }
  ],
  warnings: [
    "Never touch electrical equipment while standing in water.",
    "If you smell gas, leave first and call from outside. Do not turn the gas back on yourself.",
    "Downed power lines: stay at least 35 feet away and call the utility or 911."
  ],
  related: [["#/family", "Family Emergency Info Card (record shutoff locations)"], ["#/utilities/burst-pipes", "Preventing Burst Pipes in a Winter Blackout"]]
},
{
  id: "burst-pipes", title: "Preventing Burst Pipes in a Winter Blackout", group: "Winter",
  aliases: ["burst pipes", "frozen pipes", "pipe burst", "freeze", "drain pipes", "water heater drain", "winter blackout pipes"],
  summary: "When heat is off in freezing weather, water in pipes can freeze, expand, and burst, causing major flooding when it thaws. Draining the system protects your home.",
  sections: [
    { heading: "Reduce the risk", items: [
      "Keep cabinet doors under sinks open so warm air can reach pipes, especially on outside walls.",
      "Let faucets drip slightly. Moving water freezes more slowly.",
      "Keep the house as warm as you safely can, ideally above 55 F.",
      "Disconnect garden hoses and shut off outside faucets.",
      "Insulate exposed pipes with foam sleeves, towels, or newspaper."
    ] },
    { heading: "If the house will be without heat and may freeze: drain the lines", steps: [
      "Turn off the main water valve.",
      "Turn off power or gas to the water heater, following the maker's instructions, so it does not heat an empty tank.",
      "Open the highest faucet in the house first, then work down to the lowest faucets, including basement and outside faucets.",
      "Flush all toilets to empty the tanks.",
      "Open sink cabinet doors.",
      "To drain the water heater: only do this if the water is no longer very hot, or let it cool first. Attach a garden hose to the drain valve near the bottom, run it to a floor drain or outside, and open the valve. Opening a hot water faucet helps air enter so it drains.",
      "Pour RV or plumbing antifreeze (not automotive antifreeze) into drain traps and toilet bowls if the house will be unheated for a long time."
    ] },
    { heading: "If a pipe already burst", steps: [
      "Shut off the main water valve right away.",
      "If water is near outlets, appliances, or the electrical panel, shut off electricity at the main breaker only if you can reach it safely without standing in water.",
      "Open faucets to drain remaining water and reduce flow.",
      "Move valuables and start drying the area to prevent mold."
    ] },
    { heading: "Thawing a frozen pipe", items: [
      "Open the faucet so melting water and steam can escape.",
      "Warm the pipe with a hair dryer, heating pad, or towels soaked in hot water, starting near the faucet and working toward the coldest part.",
      "Never use an open flame, torch, or propane heater to thaw pipes."
    ] }
  ],
  warnings: ["Water heater water can scald. Let it cool before draining.", "Never use open flames to thaw pipes."],
  related: [["#/weather/winter-blackout", "Multi-Day Winter Ice Storm and Blackout Playbook"]]
},
{
  id: "safe-heating-co", title: "Safe Indoor Heating vs. Carbon Monoxide (CO) Hazards", group: "Heating",
  aliases: ["carbon monoxide", "co poisoning", "co detector", "heater", "indoor heater", "buddy heater", "propane heater", "kerosene heater", "warm room", "safe heating", "charcoal indoors"],
  summary: "In a winter blackout, the wrong heater can kill through carbon monoxide, a colorless, odorless gas. Know what is safe indoors and how to keep one room warm.",
  sections: [
    { heading: "Never use these indoors", items: [
      "Charcoal grills or charcoal briquettes",
      "Gas or propane camp stoves and outdoor propane burners (unless the maker clearly rates them for indoor use)",
      "Generators, even in a garage with the door open",
      "Gas ovens or stovetops used to heat a room",
      "Outdoor propane heaters, patio heaters, and turkey fryers",
      "Cars running in an attached garage"
    ] },
    { heading: "Heaters that may be used indoors", items: [
      "Only use a heater that the manufacturer clearly labels as safe for indoor use.",
      "Indoor-safe catalytic propane heaters, such as Buddy-style heaters, have an oxygen depletion sensor and tip-over shutoff.",
      "Follow the instructions exactly. Crack a window for fresh air as the maker directs.",
      "Use a battery-powered carbon monoxide detector on every level and near sleeping areas. Test it before winter.",
      "Keep heaters at least 3 feet from anything that can burn, and never leave them unattended or running while everyone sleeps unless the maker says it is allowed.",
      "Use only the fuel type the heater is designed for, and store extra fuel outside."
    ] },
    { heading: "Carbon monoxide poisoning symptoms", items: [
      "Headache, dizziness, weakness, nausea or vomiting",
      "Confusion, sleepiness, shortness of breath",
      "Several people or pets in the home feeling sick at the same time",
      "Symptoms that improve when you leave the building",
      "CO can make people sleepy before they realize something is wrong."
    ] },
    { heading: "If you suspect CO poisoning", steps: [
      "Get everyone, including pets, into fresh air right away.",
      "Call 911 or your local emergency number from outside.",
      "Do not go back inside until responders say it is safe.",
      "Turn off the source if you can do it quickly and safely on the way out."
    ] },
    { heading: "Make a warm room", steps: [
      "Pick one small room, ideally with few windows and on a lower floor or interior of the home. A room with a fireplace that is safe to use is a good choice.",
      "Close off other rooms by shutting doors.",
      "Cover windows with blankets, plastic sheeting, or bubble wrap, and block drafts under doors with towels.",
      "Hang blankets over doorways.",
      "Gather everyone and pets in the warm room, especially at night. Body heat helps warm a small space.",
      "Wear layers, hats, and dry socks. Use sleeping bags and extra blankets.",
      "Set up a tent indoors and sleep inside it for extra warmth, but never use a stove, grill, or open flame inside a tent."
    ] }
  ],
  warnings: [
    "Install and test battery-powered CO detectors. Smoke and CO detectors save lives.",
    "Never use a generator, charcoal grill, or camp stove indoors or in a garage."
  ],
  related: [["#/utilities/generator-safety", "Generator Safety"], ["#/firstaid/hypothermia-frostbite", "First Aid: Hypothermia"]]
},
{
  id: "generator-safety", title: "Generator Safety", group: "Heating",
  aliases: ["generator", "portable generator", "backfeed", "backfeeding", "transfer switch", "extension cord", "generator fuel", "fuel stabilizer"],
  summary: "Portable generators are useful in an outage, but they produce deadly carbon monoxide and can electrocute people if connected wrong.",
  sections: [
    { heading: "Placement", items: [
      "Run the generator outdoors only, at least 20 feet from the house, doors, windows, and vents.",
      "Point the exhaust away from the house and neighbors.",
      "NEVER run a generator in a house, basement, garage, shed, or crawlspace, even with doors and windows open.",
      "Keep it dry. Use a canopy designed for generators or a generator tent, never a fully enclosed cover while running.",
      "Keep a battery CO detector inside the home."
    ] },
    { heading: "Electrical safety", items: [
      "Plug appliances directly into the generator, or use heavy-duty outdoor-rated extension cords in good condition, sized for the load.",
      "The safest way to power house circuits is a transfer switch installed by a licensed electrician.",
      "NEVER backfeed: do not plug a generator into a wall outlet. It can send power back into utility lines and kill neighbors or utility workers, and it can cause fires.",
      "Do not overload the generator. Check wattage ratings.",
      "Keep cords out of water and walkways."
    ] },
    { heading: "Fuel", items: [
      "Turn the generator off and let it cool before refueling. Spilled gasoline on a hot engine can ignite.",
      "Store gasoline in approved containers, outside, away from living areas and ignition sources.",
      "Add fuel stabilizer if storing gasoline for more than a month, and rotate stored fuel.",
      "Keep a fire extinguisher nearby."
    ] }
  ],
  warnings: ["Carbon monoxide from generators can build up quickly and kill without warning.", "Never backfeed a wall outlet."],
  related: [["#/utilities/safe-heating-co", "Safe Indoor Heating vs. Carbon Monoxide"]]
}
];

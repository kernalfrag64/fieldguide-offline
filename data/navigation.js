// FieldGuide Offline: navigation without GPS.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.navigation = [
{
  id: "compass-basics", title: "Compass Basics", group: "Compass",
  aliases: ["compass", "bearing", "declination", "magnetic north", "orienteering", "baseplate compass"],
  summary: "A simple baseplate compass and a paper map can guide you when GPS and phones fail. Practice at home before you need it.",
  diagram: '<svg viewBox="0 0 420 230" role="img" aria-label="Baseplate compass with red north end of needle, orienting arrow, and direction of travel arrow"><rect x="20" y="15" width="380" height="200" rx="10" fill="#e8ece8" stroke="#555"/><circle cx="150" cy="115" r="78" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="150" cy="115" r="62" fill="none" stroke="#999"/><text x="150" y="50" font-size="16" text-anchor="middle" fill="currentColor" font-weight="bold">N</text><text x="150" y="190" font-size="14" text-anchor="middle" fill="currentColor">S</text><text x="222" y="120" font-size="14" text-anchor="middle" fill="currentColor">E</text><text x="78" y="120" font-size="14" text-anchor="middle" fill="currentColor">W</text><polygon points="150,60 160,115 140,115" fill="#d22"/><polygon points="150,170 160,115 140,115" fill="#ddd" stroke="#666"/><path d="M150 25 L150 12 L140 22 M150 12 L160 22" stroke="#d22" stroke-width="3" fill="none"/><text x="168" y="24" font-size="12" fill="currentColor">Direction of travel</text><path d="M128 150 L128 80 M128 80 L120 92 M128 80 L136 92" stroke="#c22" stroke-width="3" fill="none"/><text x="250" y="120" font-size="13" fill="currentColor">Orienting arrow</text><text x="250" y="138" font-size="13" fill="currentColor">inside the housing</text><text x="250" y="165" font-size="13" fill="currentColor">Red end of needle</text><text x="250" y="183" font-size="13" fill="currentColor">points to magnetic north</text></svg>',
  sections: [
    { heading: "Parts of a baseplate compass", items: [
      "Magnetic needle: the red (or marked) end points to magnetic north.",
      "Rotating housing (dial): marked with degrees from 0 to 360 and N, E, S, W.",
      "Orienting arrow: drawn inside the housing. You turn the housing to line it up with the needle.",
      "Direction of travel arrow: on the baseplate, points the way you should walk.",
      "Baseplate: clear plastic with straight edges and rulers for map work."
    ] },
    { heading: "Find which way is north", steps: [
      "Hold the compass flat in your hand, away from metal, phones, magnets, and vehicles, which can pull the needle off.",
      "Let the needle settle.",
      "Turn your whole body until the red end of the needle sits over N on the dial, or inside the orienting arrow.",
      "The direction of travel arrow now points north."
    ] },
    { heading: "Take a bearing to a landmark", steps: [
      "Point the direction of travel arrow at the landmark.",
      "Turn the housing until the orienting arrow lines up with the red end of the needle (put red in the shed).",
      "Read the number at the direction of travel line. That is your bearing in degrees."
    ] },
    { heading: "Follow a bearing", steps: [
      "Set the housing to the bearing you want.",
      "Hold the compass flat with the direction of travel arrow pointing straight ahead.",
      "Turn your body until the red end of the needle is inside the orienting arrow.",
      "Pick a landmark in line with the arrow, such as a tree, and walk to it. Repeat.",
      "Keep the compass flat so the needle can move freely."
    ] },
    { heading: "Magnetic declination", items: [
      "A compass points to magnetic north, but maps are drawn to true north. The difference is called magnetic declination.",
      "Declination varies by location and changes slowly over years. In much of the Midwest it is small, often only a few degrees, but check a current map for your area.",
      "For short trips with a small declination, the error is minor. For long trips or map-and-compass travel, adjust as your map explains.",
      "Some compasses let you set declination so you do not have to do the math."
    ] }
  ],
  warnings: ["Keep compasses away from magnets, speakers, phones, and steel objects, which can cause wrong readings."],
  related: [["#/navigation/without-compass", "Finding Direction Without a Compass"], ["#/navigation/staying-found", "Staying Found: The STOP Rule"]]
},
{
  id: "without-compass", title: "Finding Direction Without a Compass", group: "Natural signs",
  aliases: ["shadow stick", "shadow-stick", "watch method", "north star", "polaris", "big dipper", "orion", "find north", "direction without compass", "navigate by sun"],
  summary: "The sun, an analog watch, and the night sky can show direction. These methods give rough direction, so check with more than one when you can.",
  diagrams: [
    '<svg viewBox="0 0 460 230" role="img" aria-label="Shadow stick method: stick shadow tip marked at two times, line from first mark to second mark runs west to east"><rect x="0" y="0" width="460" height="230" fill="none"/><line x1="30" y1="190" x2="430" y2="190" stroke="#8a6d3b" stroke-width="3"/><rect x="225" y="60" width="8" height="130" fill="#6b4a22"/><line x1="229" y1="190" x2="120" y2="120" stroke="#555" stroke-width="3" stroke-dasharray="6 4"/><line x1="229" y1="190" x2="340" y2="110" stroke="#555" stroke-width="3" stroke-dasharray="6 4"/><circle cx="120" cy="120" r="7" fill="#d22"/><circle cx="340" cy="110" r="7" fill="#1f6b3a"/><line x1="100" y1="121" x2="365" y2="110" stroke="#155a8a" stroke-width="3"/><text x="92" y="105" font-size="14" fill="currentColor">1st mark (West)</text><text x="300" y="95" font-size="14" fill="currentColor">2nd mark (East)</text><text x="150" y="215" font-size="13" fill="currentColor">Line from first mark to second mark runs West to East</text><text x="238" y="70" font-size="13" fill="currentColor">Stick</text></svg>',
    '<svg viewBox="0 0 470 260" role="img" aria-label="Big Dipper pointer stars pointing to Polaris, the North Star"><rect x="0" y="0" width="470" height="260" fill="#0b1020"/><g fill="#fff"><circle cx="70" cy="200" r="4"/><circle cx="110" cy="180" r="4"/><circle cx="150" cy="190" r="4"/><circle cx="160" cy="225" r="4"/><circle cx="215" cy="215" r="4"/><circle cx="235" cy="170" r="4"/><circle cx="180" cy="160" r="4"/></g><polyline points="70,200 110,180 150,190 160,225 215,215 235,170 180,160 150,190" fill="none" stroke="#9ab" stroke-width="1.5"/><line x1="235" y1="170" x2="215" y2="215" stroke="#ffd" stroke-width="2"/><line x1="250" y1="140" x2="300" y2="45" stroke="#fd5" stroke-width="2" stroke-dasharray="5 5"/><circle cx="305" cy="35" r="7" fill="#ffe680"/><text x="315" y="30" font-size="14" fill="#ffe680">Polaris (North Star)</text><text x="60" y="250" font-size="13" fill="#cdd">Big Dipper: the two outer stars of the cup point to Polaris</text><text x="245" y="130" font-size="12" fill="#fd5">about 5 times</text><text x="245" y="144" font-size="12" fill="#fd5">the gap</text></svg>'
  ],
  sections: [
    { heading: "Shadow-stick method (works anywhere the sun shines)", steps: [
      "Push a straight stick into level ground.",
      "Mark the tip of the stick's shadow with a small stone. This is the first mark.",
      "Wait 15 to 30 minutes. The shadow tip will move.",
      "Mark the new position of the shadow tip. This is the second mark.",
      "Draw a straight line from the first mark to the second mark. This line runs roughly west to east: the first mark is west, the second mark is east.",
      "Stand with the first mark (west) on your left and the second mark (east) on your right. You are facing north."
    ] },
    { heading: "Analog watch method (Northern Hemisphere)", steps: [
      "Use a watch with hour and minute hands. Set it to local standard time if you can. Daylight saving time makes it less accurate.",
      "Hold the watch flat and point the hour hand at the sun.",
      "Find the point halfway between the hour hand and 12 o'clock on the dial.",
      "That halfway point points roughly south. The opposite direction is north.",
      "In the Southern Hemisphere the method is different: point 12 at the sun, and north is halfway between 12 and the hour hand."
    ] },
    { heading: "Night sky: Big Dipper and Polaris", items: [
      "Find the Big Dipper, a group of seven bright stars shaped like a ladle.",
      "Look at the two stars on the outer edge of the cup, away from the handle. These are the pointer stars.",
      "Follow a line through them about 5 times the distance between them. It leads to Polaris, the North Star, which is fairly bright.",
      "Polaris sits almost exactly above true north. Face it and you face north.",
      "The Big Dipper rotates around Polaris during the night and across the seasons, but the pointer stars always point to it."
    ] },
    { heading: "Night sky: Orion", items: [
      "Orion is easy to spot by the three bright stars in a straight row that form his belt.",
      "Orion's belt rises in the east and sets in the west, in every part of the world.",
      "Watch which way the belt moves over 15 to 30 minutes: if it is climbing, that side is east; if it is sinking, that side is west."
    ] },
    { heading: "Other clues (rough only)", items: [
      "The sun rises roughly in the east and sets roughly in the west, but the exact spot shifts with the seasons.",
      "Moss does NOT reliably grow only on the north side. Do not depend on it.",
      "Use landmarks, streams, roads, and the lay of the land together with direction."
    ] }
  ],
  related: [["#/navigation/daylight", "Estimating Remaining Daylight"], ["#/navigation/compass-basics", "Compass Basics"]]
},
{
  id: "daylight", title: "Estimating Remaining Daylight", group: "Natural signs",
  aliases: ["remaining daylight", "daylight left", "hand width", "sunset time", "how long until dark", "finger width"],
  summary: "Before dark, estimate how much daylight is left so you can stop and make camp or shelter in time.",
  diagram: '<svg viewBox="0 0 420 220" role="img" aria-label="Arm outstretched with hand held flat between the sun and the horizon; each finger width is about 15 minutes"><line x1="20" y1="180" x2="400" y2="180" stroke="#8a6d3b" stroke-width="3"/><text x="330" y="200" font-size="13" fill="currentColor">Horizon</text><circle cx="250" cy="40" r="22" fill="#f5b400"/><g fill="#e0b080" stroke="#8a5a30"><rect x="150" y="80" width="200" height="22" rx="8"/><rect x="150" y="104" width="200" height="22" rx="8"/><rect x="150" y="128" width="200" height="22" rx="8"/><rect x="150" y="152" width="200" height="22" rx="8"/></g><text x="30" y="120" font-size="13" fill="currentColor">Each finger</text><text x="30" y="138" font-size="13" fill="currentColor">about 15 min</text><text x="120" y="20" font-size="13" fill="currentColor">Count finger widths from the bottom of the sun to the horizon</text></svg>',
  sections: [
    { heading: "Hand-width method", steps: [
      "Stretch your arm straight out in front of you.",
      "Hold your hand flat, palm facing you, with fingers together.",
      "Place the top edge of your top finger just under the bottom of the sun.",
      "Count how many finger widths fit between the sun and the horizon. You can stack your other hand below the first if needed.",
      "Each finger width is about 15 minutes of daylight. A full hand of 4 fingers is about 1 hour."
    ] },
    { heading: "Tips", items: [
      "This is an estimate. Hills, trees, and mountains can hide the sun early.",
      "Plan to stop and set up shelter at least 1 hour before dark.",
      "In winter, days are short, so check early in the afternoon."
    ] }
  ],
  related: [["#/water", "Water and Shelter guides"]]
},
{
  id: "staying-found", title: "Staying Found: The STOP Rule", group: "Lost",
  aliases: ["stop rule", "lost", "i am lost", "staying found", "survival stops", "disoriented"],
  summary: "If you think you are lost, stop moving before you make it worse. STOP stands for Stop, Think, Observe, Plan.",
  sections: [
    { heading: "Before you go", items: [
      "Tell someone where you are going and when you will be back.",
      "Carry a map, compass, whistle, light, water, and extra layers.",
      "Notice landmarks along the way and look back often to remember how the trail looks in reverse."
    ] },
    { heading: "STOP", items: [
      "Stop: sit down, stay calm, and do not keep walking. Moving while confused often makes you more lost.",
      "Think: when did you last know where you were? How much daylight is left? What supplies do you have?",
      "Observe: look for landmarks, listen for roads, water, or people, check the weather, and check yourself and others for injuries.",
      "Plan: decide the safest action. Often the best plan is to stay put, stay warm, and signal for help."
    ] },
    { heading: "If you stay put", items: [
      "Make yourself visible and easy to find. Stay near your last known point or an open area.",
      "Build or improve shelter and keep warm and dry.",
      "Signal with three of anything: three whistle blasts, three flashes, or three fires is a common distress signal.",
      "Save phone battery, and try calling 911 if you have any signal. A text may go through when a call does not."
    ] },
    { heading: "If you decide to move", items: [
      "Only move if you are sure of the direction to safety, or if staying is dangerous.",
      "Mark your path so searchers can follow and you can return.",
      "Follow a stream downhill only if it is safe; it may lead to people, but can also lead into canyons or swamps.",
      "Travel in daylight and stop well before dark."
    ] }
  ],
  related: [["#/navigation/daylight", "Estimating Remaining Daylight"], ["#/water", "Signaling for rescue"]]
}
];

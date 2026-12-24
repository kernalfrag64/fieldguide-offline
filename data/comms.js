// FieldGuide Offline: communications and emergency radio.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.comms = [
{
  id: "noaa-weather-radio", title: "NOAA Weather Radio", group: "Radio",
  aliases: ["noaa", "weather radio", "noaa weather radio", "162.400", "162.550", "weather alert radio", "emergency alert"],
  summary: "NOAA Weather Radio broadcasts official weather warnings and emergency information 24 hours a day. A hand crank or battery radio that receives these channels works when phones and internet do not.",
  table: { caption: "The 7 standard NOAA Weather Radio frequencies (VHF)", headers: ["Channel", "Frequency"], rows: [
    ["WX1", "162.400 MHz"], ["WX2", "162.425 MHz"], ["WX3", "162.450 MHz"], ["WX4", "162.475 MHz"],
    ["WX5", "162.500 MHz"], ["WX6", "162.525 MHz"], ["WX7", "162.550 MHz"]
  ] },
  sections: [
    { heading: "How to use it", items: [
      "Scan through the 7 frequencies and use the one that comes in clearest where you are. Most areas are covered by one main transmitter.",
      "Many weather radios have an alert feature that sounds an alarm when a warning is issued. Keep it on during storm season.",
      "Test your radio and batteries regularly, and keep spare batteries.",
      "A hand crank or solar radio is useful when power is out for days."
    ] },
    { heading: "What you will hear", items: [
      "Routine forecasts, watches, warnings, and advisories.",
      "Emergency messages such as civil emergency, evacuation, and AMBER alerts in some areas.",
      "Follow instructions from local officials during emergencies."
    ] }
  ],
  related: [["#/weather/tornado", "Tornado Playbook"], ["#/comms/family-plan", "Family Comms and Rally-Point Plan"]]
},
{
  id: "frs-gmrs", title: "FRS and GMRS Walkie-Talkie Reference", group: "Radio",
  aliases: ["frs", "gmrs", "walkie talkie", "walkie-talkie", "walkie talkies", "two way radio", "privacy codes", "ctcss", "channel 1", "wilderness protocol"],
  summary: "FRS and GMRS handheld radios let families talk over short distances without cell service. Knowing the channels and real range limits helps you plan.",
  sections: [
    { heading: "Basics", items: [
      "FRS (Family Radio Service) radios need no license. GMRS radios are usually more powerful and require an FCC license in the United States.",
      "FRS and GMRS share 22 channels. Channels 1 to 7 and 15 to 22 are available to both. Channels 8 to 14 are low-power FRS channels.",
      "Radios from different brands can talk to each other if they use the same channel and the same code setting.",
      "Agree on a main channel and a backup channel with your family before an emergency."
    ] },
    { heading: "Privacy codes are NOT private", items: [
      "Privacy codes (CTCSS or DCS tones) only filter what your radio plays. They do not encrypt anything.",
      "Anyone on the same channel can still hear your conversation, even if their code is different.",
      "If your radio is silent but the channel is busy, check that the code is set to off or 0.",
      "Never share private information such as addresses, plans, or supplies over the radio."
    ] },
    { heading: "Channel 1, Channel 20, and the Wilderness Protocol", items: [
      "There is no official emergency channel for FRS or GMRS. Channel 1 is a common default channel many radios start on.",
      "Some radio users informally monitor channel 20 in GMRS areas. Do not count on anyone listening.",
      "The Wilderness Protocol is a ham radio practice: listening on calling frequencies for 5 minutes starting at the top of each hour. Some outdoor groups apply a similar idea to handheld radios, checking an agreed channel at set times to save batteries.",
      "Set agreed check-in times, such as the top of every hour, so everyone turns radios on together."
    ] },
    { heading: "Realistic range", items: [
      "Package claims of 20 to 36 miles are for ideal open terrain and are rarely reached.",
      "In suburbs with houses and trees, expect about 1/2 mile to 2 miles.",
      "In woods or hilly terrain, expect shorter range, often under 1 mile.",
      "Over open water or flat fields with clear line of sight, range can be several miles.",
      "Height helps: move to higher ground or near a window, and hold the radio upright."
    ] },
    { heading: "Battery rules", items: [
      "Keep spare batteries or charged battery packs for every radio.",
      "Turn radios off when not in use, and use scheduled check-ins to save power.",
      "Store batteries separately in very cold weather and keep them warm in a pocket.",
      "Use rechargeable batteries with a solar charger or power bank if you have one."
    ] }
  ],
  related: [["#/comms/family-plan", "Family Comms and Rally-Point Plan"]]
},
{
  id: "listening-frequencies", title: "Emergency Listening Frequencies", group: "Radio",
  aliases: ["cb radio", "cb channel 9", "ham radio", "146.520", "2 meter calling", "am radio", "fm radio", "listening", "scanner", "emergency frequencies"],
  summary: "When phones fail, listening to radio can give you news, weather, and official instructions. Anyone can listen; transmitting has rules.",
  table: { caption: "Useful frequencies to listen to", headers: ["Service", "Where to listen", "Notes"], rows: [
    ["Local AM and FM radio", "Local news and talk stations", "Often the fastest source of local emergency news during outages."],
    ["NOAA Weather Radio", "162.400 to 162.550 MHz", "Official weather and emergency alerts."],
    ["CB radio", "Channel 9 (27.065 MHz)", "Traditionally used for emergencies and traveler assistance. Not monitored everywhere."],
    ["CB radio", "Channel 19 (27.185 MHz)", "Commonly used by highway travelers and truckers."],
    ["Ham radio 2 meter calling", "146.520 MHz", "National simplex calling frequency. Local repeaters may carry emergency nets."]
  ] },
  sections: [
    { heading: "Listening and transmitting", items: [
      "Anyone may listen to these frequencies without a license.",
      "Talking on ham radio normally requires an FCC amateur radio license. Talking on GMRS requires a GMRS license. FRS and CB do not require individual licenses.",
      "FCC rules allow anyone to transmit on any frequency if it is an immediate threat to life or property and no other means of communication is available. Use this only for true emergencies, keep it brief, and give your location and the help needed."
    ] },
    { heading: "Radio tips", items: [
      "Keep a battery, hand crank, or solar radio in your kit.",
      "Write down local station frequencies ahead of time.",
      "A car radio can be a backup if you use the car sparingly to save fuel."
    ] }
  ],
  related: [["#/comms/noaa-weather-radio", "NOAA Weather Radio"]]
},
{
  id: "family-plan", title: "Family Comms and Rally-Point Plan", group: "Planning",
  aliases: ["family plan", "rally point", "rally-point", "meeting place", "out of state contact", "communication plan", "emergency contact", "text don't call"],
  summary: "Decide ahead of time how your family will contact each other and where you will meet if you cannot get home or phones do not work.",
  sections: [
    { heading: "Text instead of calling", items: [
      "When cell towers are jammed after a disaster, text messages often get through when calls do not, because texts use less network capacity.",
      "Keep texts short: who you are, where you are, if you are safe, and where you are going.",
      "Send one message and wait. Repeated calls and texts add to congestion.",
      "Save battery: lower screen brightness, close apps, and use low power mode."
    ] },
    { heading: "Choose an out-of-state contact", items: [
      "Pick a friend or relative who lives outside your area. Local lines may be busy while long-distance lines still work.",
      "Make sure every family member knows the contact's name and phone number, and has it written on a card.",
      "If separated, each person checks in with that contact, who passes along messages."
    ] },
    { heading: "Three rally points", items: [
      "1. Right outside the home: a spot such as the mailbox, a neighbor's porch, or a tree across the street, for emergencies like a house fire.",
      "2. Neighborhood: a place such as a school, church, or park, if you cannot return home or the street is unsafe.",
      "3. Out of town: a relative's or friend's home outside the area, if you must evacuate the region.",
      "Walk or drive to each spot with your family so everyone knows the way."
    ] },
    { heading: "Prepare", items: [
      "Write the plan on the Family Emergency Info Card and keep copies in wallets, bags, and vehicles.",
      "Teach children how to call 911 and how to reach the out-of-state contact.",
      "Include pets, medications, and anyone with special needs in the plan.",
      "Practice the plan once a year."
    ] }
  ],
  related: [["#/family", "Printable Family Emergency Info Card"], ["#/gobag", "Go Bag and Bug-Out Packing"]]
}
];

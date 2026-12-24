// FieldGuide Offline: visual guide to stings vs. bites and common plant rashes (shown on the Allergic Reaction / Stings and Bites first aid page).
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.bitesRashes = {
  title: "Visual Guide: Stings vs. Bites and Common Plant Rashes",
  intro: "Pictures can help you tell what caused a welt, bump, or rash, but many bites and rashes look alike. Use these photos as a guide, not a diagnosis. Tap any picture to enlarge it. If you see signs of a severe allergic reaction, use epinephrine if prescribed and call 911.",
  stingGroups: [
    {
      id: "bee-wasp-sting", title: "Bee, Wasp, and Hornet Sting", kind: "Sting",
      aliases: ["bee sting", "wasp sting", "hornet sting", "stinger", "insect sting", "sting"],
      photos: [
        { image: "images/bites_rashes/wasp-sting.jpg", alt: "Close-up of a wasp sting: raised pale welt with a red center", caption: "Wasp sting close-up: a raised, pale welt with a small red center where the stinger went in.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
        { image: "images/bites_rashes/bee-sting.jpg", alt: "Swollen hand after a honey bee sting", caption: "Hand swollen after a honey bee sting. Swelling can spread beyond the sting site.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" }
      ],
      signs: [
        "Immediate sharp, burning, or throbbing pain.",
        "A raised red welt, often with a small white or red puncture dot in the center.",
        "Honey bees often leave the stinger behind in the skin. Scrape it out sideways with a fingernail or card edge.",
        "Wasps and hornets usually do not leave a stinger and can sting more than once.",
        "Swelling and redness can grow over the next day or two. This is usually a local reaction, not an allergy."
      ],
      care: "Scrape out any stinger, wash with soap and water, and apply a cold pack wrapped in cloth. Watch for signs of anaphylaxis."
    },
    {
      id: "tick-bite-lyme", title: "Tick Bite and the Lyme Bullseye Rash", kind: "Bite",
      aliases: ["tick", "tick bite", "lyme", "lyme disease", "bullseye", "bull's eye", "bulls eye rash", "erythema migrans", "target rash"],
      photos: [
        { image: "images/bites_rashes/tick-attached.jpg", alt: "Tick attached to human skin", caption: "A tick attached to skin. The bite itself is often a small red bump.", credit: "Photo: Wikimedia Commons, CC BY 3.0" },
        { image: "images/bites_rashes/lyme-bullseye.jpg", alt: "Bullseye rash (erythema migrans) from Lyme disease", caption: "Bullseye (target) rash of Lyme disease, which can appear days to weeks after a tick bite.", credit: "Photo: CDC / Wikimedia Commons, Public domain" }
      ],
      signs: [
        "A tick may still be attached, or you may see only a small red bump after it drops off.",
        "Tick bites usually do not hurt much at first, so they are easy to miss.",
        "A Lyme bullseye rash (erythema migrans) is an expanding red patch, sometimes with a ring pattern, that appears about 3 to 30 days after the bite.",
        "Not every Lyme rash looks like a bullseye. Some are solid red or oval.",
        "RED FLAG: an expanding rash, fever, headache, fatigue, or aches after a tick bite needs medical care. Lyme disease is treated with antibiotics."
      ],
      care: "Remove an attached tick with fine-tipped tweezers, pulling straight up. Clean the area, save or photograph the tick, and watch for 30 days."
    },
    {
      id: "spider-bites", title: "Spider Bites: Brown Recluse and Black Widow", kind: "Bite",
      aliases: ["spider bite", "brown recluse", "recluse", "black widow", "widow", "loxosceles", "latrodectus", "fang marks"],
      photos: [
        { image: "images/bites_rashes/brown-recluse-bite.jpg", alt: "Brown recluse spider bite on the chest with a dark center", caption: "Brown recluse bite with a dark center. Some recluse bites later form an open sore.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
        { image: "images/bites_rashes/black-widow-spider.jpg", alt: "Black widow spider showing the red marking on the underside of the abdomen", caption: "Black widow spider, with the red marking on the underside. A black widow bite often leaves only a small mark, but can cause severe muscle cramps and sweating.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" }
      ],
      signs: [
        "Most spider bites are harmless and look like any other small bite.",
        "Brown recluse (found in parts of the Midwest and South): may show two tiny fang marks, or a pale center with redness and a bluish or purple area (sometimes called red, white, and blue). It can blister and turn into an open sore (ulcer) over days.",
        "Black widow (shiny black with a red hourglass shape underneath): the bite mark is often small or hard to see. Warning signs are severe muscle pain and cramps (belly, back, chest), sweating, nausea, and restlessness.",
        "Many skin infections, including MRSA, are mistaken for spider bites.",
        "Seek medical care for severe pain, a spreading or darkening wound, muscle cramps, trouble breathing, or if the person is a child."
      ],
      care: "Wash with soap and water, apply a cold pack, and elevate. Take a photo of the spider only if it is safe. Get medical care for severe symptoms."
    },
    {
      id: "mosquito-chigger-flea", title: "Mosquito, Chigger, and Flea Bites", kind: "Bite",
      aliases: ["mosquito bite", "mosquito", "chigger", "chiggers", "chigger bites", "flea", "flea bites", "itchy bites"],
      photos: [
        { image: "images/bites_rashes/mosquito-bites.jpg", alt: "Mosquito bites on an arm", caption: "Mosquito bites: puffy, itchy bumps on the arm.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
        { image: "images/bites_rashes/chigger-bites.jpg", alt: "Chigger bites on an ankle and foot", caption: "Chigger bites: clusters of small, very itchy red bumps on the ankle and foot, often near sock lines.", credit: "Photo: Wikimedia Commons, Public domain" },
        { image: "images/bites_rashes/flea-bites.jpg", alt: "Flea bites on a lower leg", caption: "Flea bites: small red bumps, often in groups or lines on the lower legs and ankles.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" }
      ],
      signs: [
        "Small, intensely itchy red bumps, often in clusters or lines. No stinger.",
        "The itch is often delayed, starting minutes to hours later, rather than an immediate sharp sting.",
        "Chiggers often bite along waistbands, sock lines, and behind knees, where clothing fits tightly.",
        "Fleas often bite ankles and lower legs.",
        "Mosquito bites are usually puffy welts that itch."
      ],
      care: "Wash, avoid scratching, and use a cold pack, calamine, hydrocortisone, baking soda paste, or an oral antihistamine for itch. Wash clothing and bedding in hot water after fleas or chiggers."
    }
  ],
  compareTable: {
    caption: "How to tell a sting from a bite",
    headers: ["Clue", "Sting (bee, wasp, hornet)", "Bite (mosquito, chigger, flea, tick, spider)"],
    rows: [
      ["Feeling at first", "Immediate sharp, burning, or throbbing pain", "Often little feeling at first; itch develops later (spider bites can hurt or burn)"],
      ["Marks", "Single raised welt with a central puncture dot, or a stinger left behind", "Clustered itchy bumps, a small red bump, an attached tick, or two tiny fang marks (some spider bites)"],
      ["Swelling", "Swelling around one spot that may spread over a day or two", "Small bumps, or larger patches with itchy clusters; tick bites can later develop an expanding rash"],
      ["Where", "Anywhere exposed, often after disturbing a nest or stepping on an insect", "Chiggers near tight clothing lines; fleas on ankles; ticks in warm skin folds; spiders in dark, undisturbed places"]
    ]
  },
  plantRashes: [
    {
      id: "poison-ivy-rash", title: "Poison Ivy, Poison Oak, and Poison Sumac (Urushiol Rash)",
      aliases: ["poison ivy", "poison oak", "poison sumac", "urushiol", "leaves of three", "contact dermatitis", "poison ivy rash"],
      photos: [
        { image: "images/bites_rashes/poison-ivy-rash.jpg", alt: "Poison ivy rash with red streaks and blisters", caption: "Poison ivy rash: red streaks and patches with small blisters.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
        { image: "images/bites_rashes/poison-ivy-plant.jpg", alt: "Poison ivy plant with leaves of three", caption: "Poison ivy plant: leaves grow in groups of three. Remember: leaves of three, let it be.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" }
      ],
      signs: [
        "Intensely itchy red streaks, lines, or patches, often with blisters.",
        "Appears 12 to 72 hours after contact, not right away.",
        "Streaks often follow where the plant brushed the skin.",
        "The rash itself does not spread from person to person, but urushiol oil left on skin, clothing, tools, or pet fur can cause new patches.",
        "Plant ID cue: poison ivy and poison oak have leaves in three. Poison sumac has 7 to 13 smooth-edged leaflets and grows in wet areas."
      ],
      care: "Wash skin with soap and cool water as soon as possible, and wash clothing, shoes, and tools. Use cool compresses, calamine, hydrocortisone, or oatmeal baths for itch."
    },
    {
      id: "nettle-sting-rash", title: "Stinging Nettle (Contact Hives)",
      aliases: ["nettle sting", "stinging nettle", "nettle rash", "nettles", "contact urticaria", "hives from plant"],
      photos: [
        { image: "images/bites_rashes/nettle-sting.jpg", alt: "Stinging nettle rash on a hand with pale raised welts", caption: "Stinging nettle rash: pale, raised welts (hives) with redness around them, appearing within minutes.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" }
      ],
      signs: [
        "Immediate stinging or burning right after touching the plant.",
        "Pale, raised welts (hives) surrounded by redness.",
        "Usually fades within a few hours, unlike poison ivy, which appears later and blisters.",
        "Nettle has toothed, hairy leaves with tiny stinging hairs."
      ],
      care: "Do not rub. Wash with soap and cool water. A cold pack, jewelweed, or hydrocortisone can ease the sting. See the Stinging Nettle plant page."
    },
    {
      id: "phototoxic-rash", title: "Wild Parsnip and Giant Hogweed (Sun-Activated Sap Burns)",
      aliases: ["wild parsnip", "giant hogweed", "hogweed", "phytophotodermatitis", "parsnip burn", "sap burn", "plant burn blisters"],
      photos: [
        { image: "images/bites_rashes/wild-parsnip-rash.jpg", alt: "Wild parsnip phytophotodermatitis blisters over time", caption: "Wild parsnip sap burn (phytophotodermatitis): burn-like blisters that develop after sap meets sunlight, shown over days to weeks.", credit: "Photo: Wikimedia Commons, CC BY 3.0" },
        { image: "images/bites_rashes/giant-hogweed.jpg", alt: "Giant hogweed leaves", caption: "Giant hogweed: very large, deeply lobed leaves. Its sap can cause severe burns in sunlight. Do not touch it.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" }
      ],
      signs: [
        "Painful, burn-like red patches and large fluid-filled blisters.",
        "Caused by plant sap on skin that is then exposed to sunlight. The reaction usually appears 24 to 48 hours later.",
        "Streaks, drips, or hand-print shapes are common.",
        "Dark patches can remain on the skin for months.",
        "Wild parsnip is common along Midwest roadsides and fields. It has yellow umbrella-shaped flower clusters."
      ],
      care: "If sap gets on skin, wash right away with soap and water, and keep the area out of sunlight for at least 48 hours. Cover blisters loosely. Get medical care for large areas, face, or eye exposure."
    }
  ],
  rashCompareTable: {
    caption: "Quick comparison of common plant rashes",
    headers: ["Plant", "When it appears", "What it looks like", "Main feeling"],
    rows: [
      ["Poison ivy, oak, sumac", "12 to 72 hours after contact", "Red streaks or patches with itchy blisters", "Intense itch"],
      ["Stinging nettle", "Within minutes", "Pale raised welts with redness", "Stinging or burning, fades in hours"],
      ["Wild parsnip, giant hogweed", "24 to 48 hours, after sun exposure", "Burn-like redness and large blisters", "Pain and burning"]
    ]
  }
};

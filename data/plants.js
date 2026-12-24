// FieldGuide Offline: plant medicine and pantry staples data.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};

// Simple inline SVG silhouettes (no external images).
window.SURVIVAL_DATA.plantIcons = {
  leaf: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58 C32 40 32 26 32 10" stroke="currentColor" stroke-width="3" fill="none"/><path d="M32 44 C14 44 8 30 10 14 C28 16 34 28 32 44 Z" fill="currentColor" opacity=".75"/><path d="M32 34 C50 34 56 20 54 6 C36 8 30 20 32 34 Z" fill="currentColor"/></svg>',
  tree: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="28" y="40" width="8" height="20" fill="currentColor"/><path d="M32 4 L50 30 L42 30 L54 46 L10 46 L22 30 L14 30 Z" fill="currentColor" opacity=".85"/></svg>',
  flower: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 34 V60" stroke="currentColor" stroke-width="3"/><g fill="currentColor" opacity=".8"><ellipse cx="32" cy="12" rx="7" ry="11"/><ellipse cx="32" cy="34" rx="7" ry="11"/><ellipse cx="21" cy="23" rx="11" ry="7"/><ellipse cx="43" cy="23" rx="11" ry="7"/></g><circle cx="32" cy="23" r="6" fill="currentColor"/></svg>',
  root: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 C20 14 18 26 30 30 C44 34 44 20 34 18" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 34 h20 l-4 24 h-12 z" fill="currentColor" opacity=".85"/><path d="M26 40 l12 12 M38 40 l-12 12" stroke="#fff" stroke-width="1.5" opacity=".5"/></svg>',
  needle: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58 V8" stroke="currentColor" stroke-width="3"/><g stroke="currentColor" stroke-width="2.5"><path d="M32 14 L14 22 M32 14 L50 22 M32 24 L10 34 M32 24 L54 34 M32 34 L12 46 M32 34 L52 46 M32 44 L18 56 M32 44 L46 56"/></g></svg>',
  jar: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="6" width="24" height="8" rx="2" fill="currentColor"/><path d="M18 16 h28 v40 a4 4 0 0 1 -4 4 h-20 a4 4 0 0 1 -4 -4 z" fill="currentColor" opacity=".8"/><rect x="22" y="30" width="20" height="14" fill="#fff" opacity=".5"/></svg>',
  fern: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 60 C32 40 32 20 32 4" stroke="currentColor" stroke-width="3" fill="none"/><g fill="currentColor" opacity=".8"><ellipse cx="22" cy="16" rx="10" ry="3" transform="rotate(-25 22 16)"/><ellipse cx="42" cy="16" rx="10" ry="3" transform="rotate(25 42 16)"/><ellipse cx="20" cy="28" rx="12" ry="3" transform="rotate(-25 20 28)"/><ellipse cx="44" cy="28" rx="12" ry="3" transform="rotate(25 44 28)"/><ellipse cx="22" cy="40" rx="11" ry="3" transform="rotate(-25 22 40)"/><ellipse cx="42" cy="40" rx="11" ry="3" transform="rotate(25 42 40)"/></g></svg>',
  spike: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 60 V30" stroke="currentColor" stroke-width="3"/><ellipse cx="32" cy="20" rx="7" ry="18" fill="currentColor"/><ellipse cx="18" cy="44" rx="12" ry="5" transform="rotate(-30 18 44)" fill="currentColor" opacity=".7"/><ellipse cx="46" cy="44" rx="12" ry="5" transform="rotate(30 46 44)" fill="currentColor" opacity=".7"/></svg>'
};

window.SURVIVAL_DATA.plants = [
{
  id: "white-willow", common: "White Willow", scientific: "Salix alba", icon: "tree",
  aliases: ["willow", "willow bark", "salicin", "natural aspirin", "fever", "pain", "headache"],
  habitat: "Riverbanks, lake shores, wet ditches, and floodplains across the Midwest and most of North America. Often planted.",
  season: "Bark is traditionally collected in spring when sap is rising. Twigs usable year round.",
  identification: ["Narrow, lance-shaped leaves with finely toothed edges, often whitish and silky underneath (white willow).", "Long, drooping yellow-green branches on mature trees.", "Grows near water. Bark is gray-brown and furrowed on older trunks.", "Twigs are flexible and do not snap cleanly."],
  parts: ["Inner bark of young branches", "Young twigs"],
  uses: ["Mild pain such as headache, backache, and joint aches", "Fever in adults", "Traditional anti-inflammatory"],
  preparations: [
    { method: "Decoction (bark tea)", steps: ["Collect thin strips of bark from small branches, not by girdling a trunk.", "Scrape or peel off the outer rough bark and use the inner bark.", "Break or chop 1 to 2 teaspoons of dried inner bark (about 1 tablespoon fresh) into small pieces.", "Add to 1 cup (250 mL) of cold water, bring to a simmer, and simmer gently for 10 to 15 minutes.", "Strain and drink warm. Up to 3 cups a day for adults.", "Expect mild, slow relief over 1 to 2 hours. It is weaker than ibuprofen or aspirin."] }
  ],
  safety: ["Contains salicylates. Do not use if allergic to aspirin.", "Never give to children or teenagers with fever or viral illness (Reye's syndrome risk).", "Avoid during pregnancy and breastfeeding.", "Avoid with bleeding disorders, stomach ulcers, or blood thinners.", "Stop if stomach pain or ringing in the ears occurs."],
  lookalikes: [
    { name: "Other willows", danger: "low", note: "Most willow species contain salicin and are used similarly. Positive ID of the genus is usually enough, but avoid trees growing in polluted water or sprayed areas." },
    { name: "Oleander (Nerium oleander)", danger: "high", note: "Oleander has willow-like narrow leaves but is extremely poisonous. It is an ornamental shrub in warm southern regions, with showy pink, white, or red flowers and milky sap. Never use any plant with milky sap as willow." }
  ]
},
{
  id: "plantain", common: "Broadleaf and Narrowleaf Plantain", scientific: "Plantago major / Plantago lanceolata", icon: "spike",
  aliases: ["plantago", "broadleaf plantain", "narrowleaf plantain", "ribwort", "bug bite", "sting", "splinter", "poultice", "itch"],
  habitat: "Lawns, paths, driveways, compacted soil, and disturbed ground. One of the most common yard weeds in the Midwest.",
  season: "Spring through fall. Leaves are best before flowering.",
  identification: ["Broadleaf plantain: wide oval leaves in a flat rosette, with 5 to 7 strong veins running from base to tip in parallel curves.", "Narrowleaf plantain: long, narrow lance-shaped leaves with parallel veins.", "Flower stalks carry a dense spike of tiny flowers or seeds.", "Tear a leaf and look for stretchy, string-like fibers in the veins.", "No milky sap."],
  parts: ["Fresh leaves"],
  uses: ["Soothes insect bites, stings, and itchy skin", "Traditional poultice for minor scrapes", "Drawing out splinters (traditional use)", "Mild sore throat (tea)"],
  preparations: [
    { method: "Fresh poultice (spit poultice)", steps: ["Pick clean leaves away from roadsides, dog areas, and sprayed lawns.", "Rinse if clean water is available.", "Crush, chew, or bruise the leaf until juicy.", "Press onto the bite, sting, or scrape.", "Cover with a cloth or larger leaf and replace every 30 to 60 minutes."] },
    { method: "Leaf infusion (tea)", steps: ["Steep 1 to 2 teaspoons dried leaf (or 1 tablespoon fresh) in 1 cup hot water for 10 minutes.", "Strain and drink for a sore throat, or cool and use as a skin wash."] }
  ],
  safety: ["External use is generally safe.", "If a bite or sting causes trouble breathing or swelling of the face, it is an emergency. A poultice is not enough.", "Watch for signs of wound infection."],
  lookalikes: [
    { name: "Hosta, lily of the valley, and other garden plants", danger: "medium", note: "Young hosta or lily leaves can look similar but lack the strong parallel veins running the full length and the stringy fibers. Lily of the valley is toxic if eaten." },
    { name: "Water plantain (Alisma)", danger: "medium", note: "Grows in water and wet mud. Fresh leaves and sap can irritate skin. Stick with plantains in lawns and paths." }
  ]
},
{
  id: "yarrow", common: "Yarrow", scientific: "Achillea millefolium", icon: "fern",
  aliases: ["achillea", "milfoil", "nosebleed", "bleeding", "wound herb", "fever", "cut"],
  habitat: "Fields, meadows, roadsides, prairies, and dry open ground across North America.",
  season: "Leaves spring through fall. Flowers late spring to early fall.",
  identification: ["Feathery, fern-like leaves that are finely divided many times, soft and slightly fuzzy.", "Strong, spicy, herbal smell when crushed.", "Flat-topped clusters of many small white (sometimes pink) flowers.", "Stems are solid, ridged, and hairy, usually 1 to 3 feet tall.", "Grows in dry, open places, not usually in deep shade."],
  parts: ["Fresh or dried leaves and flowers"],
  uses: ["Traditional first aid to slow minor bleeding (crushed leaf pressed on a small cut)", "Traditional tea for colds and feverish chills (to promote sweating)", "Skin wash"],
  preparations: [
    { method: "Fresh leaf poultice (minor cuts)", steps: ["First apply firm direct pressure with a clean cloth. This is the main way to stop bleeding.", "If bleeding is minor, crush clean yarrow leaves and press onto the cut.", "Hold in place with a bandage.", "Never use on deep or heavily bleeding wounds instead of proper first aid."] },
    { method: "Infusion (tea)", steps: ["Steep 1 to 2 teaspoons dried herb in 1 cup boiling water, covered, for 10 to 15 minutes.", "Strain and drink warm, up to 3 cups a day for adults."] },
    { method: "Wound wash", steps: ["Make a strong infusion, let it cool completely, and strain through clean cloth.", "Use to rinse minor scrapes after washing with clean water."] }
  ],
  safety: ["Avoid during pregnancy.", "Avoid if allergic to ragweed, daisies, or chamomile (same plant family).", "Can cause skin rash in sensitive people.", "Not for serious bleeding. Use pressure and emergency care."],
  lookalikes: [
    { name: "Poison hemlock (Conium maculatum)", danger: "deadly", note: "DEADLY. Poison hemlock has fern-like leaves but its stems are SMOOTH, HAIRLESS, HOLLOW, and marked with PURPLE BLOTCHES or streaks. It smells musty or like mouse urine, not spicy. Its flowers are in loose umbrella-shaped clusters (umbels), not flat-topped. Yarrow stems are solid and hairy, and yarrow smells spicy." },
    { name: "Water hemlock (Cicuta)", danger: "deadly", note: "DEADLY. Grows in wet areas. Small white flowers in umbrella clusters, smooth stems. Never eat any white-flowered umbel plant unless you are an expert." },
    { name: "Queen Anne's lace / wild carrot (Daucus carota)", danger: "medium", note: "Edible, but easily confused with poison hemlock. Has a hairy stem and carrot smell. Not yarrow: its flowers form an umbrella shape." }
  ]
},
{
  id: "dandelion", common: "Dandelion", scientific: "Taraxacum officinale", icon: "flower",
  aliases: ["taraxacum", "dandy lion", "diuretic", "digestion", "liver", "bitter", "edema", "water retention"],
  habitat: "Lawns, fields, roadsides, and gardens everywhere in the Midwest.",
  season: "Spring through fall. Roots are strongest in fall.",
  identification: ["Leaves grow in a basal rosette and have jagged teeth pointing backward, like lion's teeth.", "Single hollow, smooth flower stalk with one bright yellow flower head.", "Seed head is the familiar white puff ball.", "All parts ooze a milky white sap when broken.", "Only ONE flower per stalk."],
  parts: ["Leaves", "Roots", "Flowers"],
  uses: ["Mild diuretic (increases urine)", "Bitter digestive support", "Nutritious wild green (leaves)", "Roasted root as a coffee substitute"],
  preparations: [
    { method: "Leaf infusion", steps: ["Rinse fresh leaves.", "Pour 1 cup boiling water over 1 to 2 teaspoons dried leaf or a small handful of fresh leaves.", "Steep 10 minutes, strain, and drink."] },
    { method: "Root decoction", steps: ["Scrub and chop roots.", "Simmer 1 tablespoon fresh or 1 teaspoon dried root in 1 cup water for 15 minutes.", "Strain and drink."] },
    { method: "Roasted root coffee substitute", steps: ["Scrub, chop, and dry roots.", "Roast in a pan or oven until dark brown.", "Grind and simmer 1 tablespoon in water for 10 minutes."] }
  ],
  safety: ["Avoid if allergic to ragweed or daisies.", "Avoid with blocked bile ducts, gallstones, or kidney problems unless a clinician approves.", "Can interact with diuretic medicines and lithium.", "Do not harvest from sprayed lawns or roadsides."],
  lookalikes: [
    { name: "Cat's ear / false dandelion (Hypochaeris)", danger: "low", note: "Has hairy leaves and branched stems with several flowers. Not toxic, but not the same plant." },
    { name: "Wild lettuce (Lactuca)", danger: "low", note: "Taller, with leaves along the stem and many small flowers. Milky sap. Not toxic in small amounts." },
    { name: "Young leaves of other rosette plants", danger: "medium", note: "Confirm the single hollow stalk, one flower, milky sap, and backward-pointing teeth together." }
  ]
},
{
  id: "elderberry", common: "American Elderberry", scientific: "Sambucus canadensis (Sambucus nigra ssp. canadensis)", icon: "tree",
  aliases: ["elder", "elder flower", "sambucus", "cold", "flu", "fever", "immune", "berries"],
  habitat: "Wet edges of woods, ditches, fencerows, streams, and roadsides throughout the Midwest.",
  season: "Flowers in early summer (June to July). Berries ripen August to September.",
  identification: ["Large shrub, 5 to 12 feet tall, with many stems from the base.", "Opposite leaves, each with 5 to 11 (usually 7) serrated leaflets.", "Flat-topped, umbrella-shaped clusters of tiny white flowers, 6 to 10 inches wide.", "Clusters of small purple-black berries that droop when ripe.", "Stems have a soft white pith inside.", "Woody shrub. Red elderberry has red berries and cone-shaped flower clusters."],
  parts: ["Flowers", "Ripe berries (cooked)"],
  uses: ["Flower tea for colds, flu, and fever (traditional sweating remedy)", "Cooked berry syrup traditionally used for colds and flu"],
  preparations: [
    { method: "Elder flower infusion", steps: ["Shake flowers to remove insects. Pick off thick stems.", "Steep 1 to 2 teaspoons dried flowers in 1 cup boiling water, covered, for 10 to 15 minutes.", "Strain and drink warm, up to 3 times a day."] },
    { method: "Cooked elderberry syrup", steps: ["Strip RIPE, dark purple-black berries from stems. Discard all stems, leaves, and unripe or red berries.", "Simmer 1 cup berries in 2 cups water for 30 to 45 minutes.", "Mash and strain through cloth, pressing out juice.", "Add about 1/2 to 1 cup honey after cooling slightly.", "Store cold. Adults: 1 tablespoon a day; children over 1 year: 1 teaspoon. Never give honey to babies under 1."] }
  ],
  safety: ["RAW berries, seeds, stems, leaves, bark, and roots contain cyanide-producing compounds. They cause nausea, vomiting, and diarrhea. Always cook berries.", "Remove all stems before cooking.", "Avoid during pregnancy unless approved by a clinician.", "Evidence for shortening flu is modest. It does not replace medical care for severe illness."],
  lookalikes: [
    { name: "Pokeweed (Phytolacca americana)", danger: "deadly", note: "DEADLY if eaten in quantity. Pokeweed berries hang in long DROOPING STRANDS (like grapes), not flat or umbrella-shaped clusters. Its stems are smooth, often magenta or red, and it has simple leaves, not divided leaflets. Elderberry berries are in broad, flat to drooping umbrella-shaped clusters, and leaves are compound." },
    { name: "Red elderberry (Sambucus racemosa)", danger: "high", note: "Red berries in cone-shaped clusters. Raw berries, seeds, and other parts are toxic. Do not use." },
    { name: "Water hemlock and poison hemlock", danger: "deadly", note: "DEADLY. Both have small white flowers in umbrella clusters, but they are HERBACEOUS plants with hollow stems and finely divided, carrot-like leaves. Elderberry is a woody shrub with corky bark and leaves with 5 to 11 broad, toothed leaflets." },
    { name: "Devil's walking stick (Aralia spinosa)", danger: "medium", note: "Has very large compound leaves, spiny stems, and dark berries. Spines are the giveaway." }
  ]
},
{
  id: "mullein", common: "Common Mullein", scientific: "Verbascum thapsus", icon: "spike",
  aliases: ["verbascum", "mullein leaf", "cough", "bronchitis", "lung", "chest congestion", "toilet paper plant"],
  habitat: "Dry fields, pastures, roadsides, gravel lots, and disturbed soil across North America.",
  season: "First-year rosettes spring to fall. Second-year flower spikes in summer.",
  identification: ["First year: a large rosette of big, soft, fuzzy, gray-green leaves that feel like flannel.", "Second year: a tall, thick flower stalk 3 to 7 feet high with a dense spike of yellow flowers.", "Leaves are densely covered in tiny hairs.", "Grows in dry, open, sunny places."],
  parts: ["Leaves", "Flowers"],
  uses: ["Traditional soothing remedy for coughs, dry throat, and chest congestion"],
  preparations: [
    { method: "Strained leaf infusion", steps: ["Use 1 to 2 teaspoons dried leaf or 1 tablespoon fresh leaf per cup.", "Pour boiling water over the leaf and steep, covered, 10 to 15 minutes.", "Strain through a coffee filter, tightly woven cloth, or several layers of cloth. The tiny hairs irritate the throat if swallowed.", "Drink warm, up to 3 cups a day."] },
    { method: "Flower-infused oil (ear discomfort, traditional)", steps: ["Fill a jar loosely with mullein flowers, cover with olive oil.", "Warm gently (not hot) for several hours, then strain.", "Traditional use is a few drops in the outer ear for minor discomfort. Never put oil in an ear if there is drainage, severe pain, fever, or a suspected eardrum rupture. See a clinician."] }
  ],
  safety: ["Always strain well.", "Avoid during pregnancy due to limited safety data.", "A cough with breathing trouble, chest pain, or coughing blood needs medical care."],
  lookalikes: [
    { name: "Foxglove (Digitalis purpurea)", danger: "deadly", note: "DEADLY heart poison. First-year foxglove rosettes can look fuzzy, but leaves are more oval with a network of veins and a wrinkled surface, and lack mullein's thick felt. Foxglove flowers are tubular bells hanging along one side of the stalk, pink, purple, or white. Mullein flowers are small, yellow, and packed in a dense spike." },
    { name: "Comfrey (Symphytum)", danger: "medium", note: "Large hairy leaves but coarser and bristly, with bell-shaped purple, pink, or cream flowers." },
    { name: "Lamb's ear (Stachys byzantina)", danger: "low", note: "Garden plant with similar fuzzy leaves, but smaller and grows in mats." }
  ]
},
{
  id: "jewelweed", common: "Jewelweed (Spotted Touch-Me-Not)", scientific: "Impatiens capensis", icon: "flower",
  aliases: ["touch me not", "impatiens", "poison ivy", "poison ivy relief", "itch", "nettle sting", "orange flower"],
  habitat: "Shady, moist places: stream banks, wet woods, ditches, and low ground. Very common in the Midwest, and often grows near poison ivy and nettles.",
  season: "Summer to early fall.",
  identification: ["Succulent, watery, smooth stems, pale green to reddish, 2 to 5 feet tall.", "Oval leaves with rounded teeth. Water beads on leaves like jewels.", "Orange flowers with reddish-orange spots, shaped like a dangling horn or cornucopia with a curved spur.", "Ripe seed pods burst open when touched.", "Stem juice is slippery and clear to slightly orange."],
  parts: ["Fresh stems and leaves"],
  uses: ["Traditional relief for poison ivy rash, insect bites, and nettle stings"],
  preparations: [
    { method: "Crushed stem rub", steps: ["Pull up or cut a fresh stem.", "Crush or mash the stem and leaves to release the slippery juice.", "Rub the juice directly on the itchy skin.", "Reapply several times a day as needed.", "Washing with soap and water soon after poison ivy exposure is still the most important step."] },
    { method: "Jewelweed wash", steps: ["Chop a large handful of stems and leaves.", "Simmer in water for 20 minutes.", "Cool, strain, and apply with a cloth as a compress."] }
  ],
  safety: ["For external use.", "Evidence is mixed, but it is generally harmless on intact skin.", "If the rash is widespread, on the face or genitals, or blisters badly, seek medical care."],
  lookalikes: [
    { name: "Pale jewelweed (Impatiens pallida)", danger: "low", note: "Yellow flowers instead of orange. Same traditional use." },
    { name: "Young poison ivy or other plants nearby", danger: "medium", note: "Jewelweed often grows next to poison ivy. Make sure you pick the plant with watery, translucent stems and orange spotted flowers, not poison ivy's three leaflets." }
  ]
},
{
  id: "peppermint", common: "Peppermint", scientific: "Mentha piperita", icon: "leaf",
  aliases: ["mint", "mentha", "spearmint", "nausea", "upset stomach", "gas", "headache", "congestion", "indigestion"],
  habitat: "Moist ground, stream edges, ditches, and gardens. Widely naturalized and easy to grow.",
  season: "Late spring through fall. Best before flowering.",
  identification: ["Square stems (roll the stem between your fingers to feel four edges).", "Opposite pairs of leaves with toothed edges.", "Strong, sharp menthol smell when crushed.", "Small purple or pink flowers in spikes at the top.", "Spearmint smells sweeter and milder."],
  parts: ["Leaves"],
  uses: ["Upset stomach, gas, and indigestion", "Nausea", "Tension headache (diluted oil on temples)", "Stuffy nose (steam or tea)", "Cooling comfort for fever"],
  preparations: [
    { method: "Leaf infusion", steps: ["Place 1 tablespoon fresh leaves or 1 to 2 teaspoons dried leaves in a cup.", "Pour boiling water over, cover, and steep 5 to 10 minutes.", "Strain and drink warm."] },
    { method: "Steam inhalation", steps: ["Put a handful of leaves in a bowl and pour boiling water over them.", "Drape a towel over your head and the bowl, keeping your face a safe distance away.", "Breathe the steam for 5 to 10 minutes. Keep hot water away from children."] },
    { method: "Headache compress", steps: ["Steep strong mint tea and let it cool.", "Soak a cloth and lay it across the forehead."] }
  ],
  safety: ["Can worsen acid reflux and hiatal hernia.", "Do not put peppermint oil on or near the faces of infants and small children. It can cause breathing problems.", "Peppermint oil is concentrated. Dilute it before putting it on skin, and do not swallow essential oil."],
  lookalikes: [
    { name: "Other mints and lemon balm", danger: "low", note: "Most true mints are safe and have square stems and minty smell." },
    { name: "Plants without square stems", danger: "medium", note: "If the stem is round and the smell is not clearly minty, do not use it as mint." }
  ]
},
{
  id: "chamomile", common: "German Chamomile", scientific: "Matricaria chamomilla (Matricaria recutita)", icon: "flower",
  aliases: ["chamomile", "camomile", "matricaria", "sleep", "insomnia", "anxiety", "upset stomach", "calm", "teething"],
  habitat: "Gardens, fields, and disturbed ground. Mostly cultivated in North America, sometimes escaped.",
  season: "Flowers late spring to summer.",
  identification: ["Small daisy-like flowers with white petals around a yellow center.", "The yellow center is raised and HOLLOW inside when cut open (German chamomile).", "Finely divided, feathery, apple-scented leaves.", "Sweet, apple-like smell.", "Stems are thin and branching, usually under 2 feet."],
  parts: ["Flowers"],
  uses: ["Mild sleep aid and calming tea", "Upset stomach, gas, and cramps", "Skin and eye compress (cooled, strained)", "Mouth rinse for minor mouth irritation"],
  preparations: [
    { method: "Flower infusion", steps: ["Put 1 to 2 teaspoons dried flowers (or 1 tablespoon fresh) in a cup.", "Pour boiling water over, cover, and steep 5 to 10 minutes.", "Strain and drink. Before bed for sleep."] },
    { method: "Skin compress", steps: ["Make a strong infusion and let it cool.", "Strain through cloth, soak a clean cloth, and lay it on irritated skin."] }
  ],
  safety: ["Avoid if allergic to ragweed, daisies, chrysanthemums, or marigolds.", "Avoid during pregnancy unless approved.", "Can increase the effect of blood thinners and sedatives."],
  lookalikes: [
    { name: "Scentless chamomile / mayweed (Tripleurospermum, Anthemis)", danger: "low", note: "Look similar but have little smell and a solid (not hollow) flower center. Mayweeds can irritate skin." },
    { name: "Oxeye daisy (Leucanthemum)", danger: "low", note: "Much larger flowers on single stems, flat yellow center." },
    { name: "Feverfew (Tanacetum parthenium)", danger: "medium", note: "Similar small daisies but strong bitter smell and chrysanthemum-like leaves. Not chamomile." }
  ]
},
{
  id: "echinacea", common: "Purple Coneflower (Echinacea)", scientific: "Echinacea purpurea", icon: "flower",
  aliases: ["echinacea", "coneflower", "purple coneflower", "cold", "immune", "flu"],
  habitat: "Prairies, open woods, roadsides, and gardens. Native to the Midwest and widely planted.",
  season: "Flowers summer to early fall. Roots dug in fall.",
  identification: ["Large daisy-like flower with drooping pink-purple petals.", "Center cone is spiny and orange-brown. 'Echinacea' comes from the Greek word for hedgehog.", "Rough, hairy leaves and stems.", "Leaves are oval to lance-shaped with coarse teeth.", "Grows 2 to 4 feet tall."],
  parts: ["Roots", "Leaves", "Flowers"],
  uses: ["Traditional immune support at the start of a cold", "Traditional wound and skin wash"],
  preparations: [
    { method: "Root decoction", steps: ["Scrub and chop fresh or dried root.", "Simmer 1 teaspoon dried root in 1 cup water for 15 minutes.", "Strain and drink. Traditionally taken at the first sign of a cold."] },
    { method: "Leaf and flower infusion", steps: ["Steep 1 to 2 teaspoons dried leaf and flower in 1 cup boiling water for 10 to 15 minutes.", "Strain and drink, or cool and use as a skin wash."] }
  ],
  safety: ["Avoid if allergic to ragweed or daisies.", "Avoid with autoimmune diseases unless a clinician approves.", "Evidence for preventing or shortening colds is mixed and modest."],
  lookalikes: [
    { name: "Other coneflowers (Echinacea species, Rudbeckia)", danger: "low", note: "Pale purple coneflower (E. pallida) and narrow-leaved coneflower are related. Black-eyed Susans (Rudbeckia) have yellow petals and are not used the same way." },
    { name: "Asters", danger: "low", note: "Many thin petals and small yellow centers, no spiny cone." }
  ]
},
{
  id: "calendula", common: "Calendula (Pot Marigold)", scientific: "Calendula officinalis", icon: "flower",
  aliases: ["pot marigold", "marigold", "skin healing", "salve", "rash", "minor burn", "diaper rash", "cut"],
  habitat: "Gardens. Occasionally escaped. Grown throughout North America.",
  season: "Flowers summer to frost.",
  identification: ["Bright orange or yellow daisy-like flowers, 2 to 3 inches wide.", "Sticky, slightly hairy, lance-shaped leaves with a resinous smell.", "Curved, bumpy seeds shaped like tiny hooks or crescents.", "Garden plant, not the same as French or African marigolds (Tagetes)."],
  parts: ["Flowers"],
  uses: ["Minor cuts, scrapes, and skin irritation", "Dry or chapped skin", "Mild rashes", "Minor burns after cooling (on intact skin)"],
  preparations: [
    { method: "Infused oil", steps: ["Dry flowers completely to prevent mold.", "Fill a clean jar half full with dried flowers and cover with olive oil.", "Keep in a warm place for 2 to 4 weeks, shaking daily, or warm gently in a double boiler for 1 to 2 hours.", "Strain through cloth and store in a dark bottle."] },
    { method: "Salve", steps: ["Gently warm 1 cup infused oil with about 1/4 cup grated beeswax until the wax melts.", "Test firmness with a drop on a cold spoon.", "Pour into tins and let cool.", "Apply a thin layer to clean skin."] },
    { method: "Flower compress", steps: ["Steep 1 to 2 tablespoons flowers in 1 cup boiling water for 15 minutes.", "Cool, strain, soak a clean cloth, and apply."] }
  ],
  safety: ["Avoid if allergic to ragweed or daisies.", "External use mainly. Avoid during pregnancy for internal use."],
  lookalikes: [
    { name: "Tagetes marigolds (French or African marigold)", danger: "low", note: "Different genus, strong pungent smell, often two-toned flowers. Not used the same way." },
    { name: "Ornamental flowers treated with pesticides", danger: "medium", note: "Only use flowers grown without chemical sprays." }
  ]
},
{
  id: "comfrey", common: "Comfrey", scientific: "Symphytum officinale", icon: "leaf",
  aliases: ["symphytum", "knitbone", "bruise", "sprain", "external only", "poultice"],
  habitat: "Gardens, old homesteads, moist meadows, and roadsides. Introduced to North America.",
  season: "Spring through fall. Roots dug in fall.",
  identification: ["Large, rough, bristly-hairy leaves, lance to oval shaped.", "Leaf bases run down the stem as wings.", "Clusters of drooping, bell-shaped purple, pink, or cream flowers.", "Thick, black-skinned root with white inside.", "Grows 2 to 4 feet tall in clumps."],
  parts: ["Leaves and roots, EXTERNAL USE ONLY"],
  uses: ["Traditional poultice for bruises and sprains on UNBROKEN skin only"],
  preparations: [
    { method: "Leaf poultice (unbroken skin only)", steps: ["Confirm the skin is not broken. Do not use on cuts or open wounds.", "Crush or chop fresh leaves.", "Apply to the bruise or sprain and cover with a cloth.", "Leave for up to a few hours. Wash off afterward.", "Use for short periods only."] },
    { method: "Infused oil or salve (unbroken skin only)", steps: ["Dry leaves well.", "Infuse in oil as for calendula.", "Make a salve with beeswax if desired.", "Use only on unbroken skin, short term."] }
  ],
  safety: ["EXTERNAL USE ONLY.", "Comfrey contains pyrrolizidine alkaloids that can cause serious liver damage if swallowed, and they can be absorbed through broken skin.", "Never eat or drink comfrey.", "Never apply to broken skin or deep wounds.", "Do not use during pregnancy or breastfeeding, or on children.", "The FDA advised removing oral comfrey products from the market in 2001."],
  lookalikes: [
    { name: "Foxglove (Digitalis)", danger: "deadly", note: "DEADLY. Foxglove leaves are fuzzy but softer, and flowers are larger tubular bells. Never make tea from any large-leaved plant you have not positively identified." },
    { name: "Borage (Borago officinalis)", danger: "medium", note: "Also hairy, with star-shaped blue flowers. Also contains pyrrolizidine alkaloids." },
    { name: "Mullein", danger: "low", note: "Softer, felt-like leaves and yellow flower spike." }
  ]
},
{
  id: "garlic", common: "Garlic", scientific: "Allium sativum", icon: "root",
  aliases: ["allium", "cold", "immune", "antibiotic", "infection", "food medicine"],
  habitat: "Gardens. Wild onion and wild garlic (Allium species) grow in lawns, fields, and woods across the Midwest.",
  season: "Harvested summer. Available in stores year round.",
  identification: ["Bulb made of cloves wrapped in papery skin.", "Flat or hollow leaves from the base.", "Strong, unmistakable smell when crushed.", "Wild garlic has hollow round leaves. Wild onion has flat leaves. Both smell like onion or garlic."],
  parts: ["Bulb (cloves)"],
  uses: ["Traditional support for colds and respiratory infections", "Food with mild antimicrobial properties in lab studies", "General nutrition"],
  preparations: [
    { method: "Crushed raw garlic in food or honey", steps: ["Crush or chop 1 to 2 cloves and let sit 10 minutes to activate allicin.", "Eat with food, or mix into a spoonful of honey.", "Swallow with water. Do not hold raw garlic against gums or skin."] },
    { method: "Garlic broth or soup", steps: ["Simmer crushed garlic in broth for 10 minutes.", "Eat warm. Soothing for colds and adds fluids."] },
    { method: "Garlic and honey syrup (traditional)", steps: ["Chop garlic and cover with honey in a jar.", "Let sit a few days. Take 1 teaspoon as needed.", "Never give honey to babies under 1."] }
  ],
  safety: ["Raw garlic on skin can cause chemical burns and blisters. Do not put it in wounds, on skin, or against teeth.", "Can increase bleeding. Stop large amounts before surgery and use caution with blood thinners.", "Not a replacement for antibiotics for serious infections."],
  lookalikes: [
    { name: "Death camas (Toxicoscordion / Anticlea)", danger: "deadly", note: "DEADLY. Looks like wild onion but has NO onion or garlic smell. Bulbs look similar. Only eat wild bulbs that clearly smell like onion or garlic, and only if certain." },
    { name: "Lily of the valley (Convallaria)", danger: "deadly", note: "DEADLY. Young leaves can resemble wild garlic leaves but have no onion smell." },
    { name: "Star-of-Bethlehem (Ornithogalum)", danger: "high", note: "Grass-like leaves, no onion smell, toxic." }
  ]
},
{
  id: "white-pine", common: "Eastern White Pine", scientific: "Pinus strobus", icon: "needle",
  aliases: ["pine", "pine needle tea", "pine resin", "vitamin c", "cough", "congestion", "scurvy", "fatwood"],
  habitat: "Forests, yards, parks, and windbreaks across the northern Midwest and eastern North America.",
  season: "Needles year round.",
  identification: ["Needles in bundles of FIVE, soft, flexible, 2 to 5 inches long. Remember: W-H-I-T-E has five letters.", "Long, slender cones, 4 to 8 inches, often with white resin.", "Bark on young trees is smooth and greenish-gray.", "Branches often grow in whorls, one level per year of growth."],
  parts: ["Needles", "Inner bark (thin layer)", "Resin (pitch)"],
  uses: ["Needle tea rich in vitamin C (traditional prevention of scurvy)", "Steam or tea for coughs and congestion", "Resin salve for minor wounds and cracked skin (traditional antiseptic)", "Resin and fatwood as fire starters"],
  preparations: [
    { method: "Pine needle tea", steps: ["Collect fresh green needles away from roads and sprayed areas.", "Rinse and chop the needles to release more vitamin C.", "Pour hot water (not boiling, which drives off vitamin C) over 1 tablespoon chopped needles per cup.", "Steep covered for 10 to 20 minutes.", "Strain and drink warm."] },
    { method: "Steam inhalation", steps: ["Put a handful of needles in a bowl, pour hot water over, and breathe the steam under a towel, keeping a safe distance."] },
    { method: "Resin salve", steps: ["Collect hardened resin from wounds in the bark. Do not cut deeply into living trees.", "Warm gently with olive oil (about 1 part resin to 3 parts oil) until dissolved. Keep away from open flame; resin is flammable.", "Strain out bark bits, add beeswax if available, and pour into a tin.", "Apply a thin layer to small, clean wounds or cracked skin."] }
  ],
  safety: ["Avoid during pregnancy: some pine species (such as ponderosa pine) are linked to miscarriage in livestock. White pine is widely used, but avoid concentrated preparations when pregnant.", "Not every evergreen is safe. Yew is poisonous.", "Do not drink turpentine or essential oils."],
  lookalikes: [
    { name: "Yew (Taxus)", danger: "deadly", note: "DEADLY. Yew has single, flat, dark green needles attached one at a time in two rows, and red berry-like arils. It does not have needles in bundles. Never make tea from yew." },
    { name: "Norfolk Island pine and other ornamentals", danger: "medium", note: "Houseplant. Not a true pine." },
    { name: "Other pines, spruces, and firs", danger: "low", note: "Most true pines, spruces, and firs are safe for needle tea. Spruce needles are single and square, fir needles single and flat. Avoid yew." }
  ]
},
{
  id: "stinging-nettle", common: "Stinging Nettle", scientific: "Urtica dioica", icon: "leaf",
  aliases: ["nettle", "nettles", "urtica", "allergy", "hay fever", "joint pain", "nutritious greens", "anemia", "iron"],
  habitat: "Moist, rich soil along streams, ditches, woodland edges, and fencerows throughout the Midwest.",
  season: "Spring through early summer for tender tops. Wear gloves.",
  identification: ["Opposite pairs of pointed, heart-shaped to lance-shaped leaves with sharply toothed edges.", "Leaves and stems covered with tiny stinging hairs.", "Square stems.", "Drooping strings of tiny greenish flowers where leaves meet the stem.", "Usually 2 to 5 feet tall in dense patches."],
  parts: ["Leaves and young tops"],
  uses: ["Traditional allergy and hay fever support", "Nutritious cooked green (high in minerals)", "Traditional joint pain remedy (fresh nettle sting, folk use)", "Nettle sting relief: jewelweed or dock leaf nearby is traditional"],
  preparations: [
    { method: "Leaf infusion", steps: ["Wear gloves to harvest.", "Dry leaves, which removes the sting, or use fresh with care.", "Steep 1 to 2 teaspoons dried leaf (or a small handful fresh) in 1 cup boiling water for 10 minutes.", "Strain and drink, up to 3 cups a day."] },
    { method: "Cooked greens", steps: ["Wear gloves.", "Boil or steam young tops for 5 to 10 minutes. Cooking destroys the sting.", "Eat like spinach."] }
  ],
  safety: ["Fresh plant stings skin. Handle with gloves.", "Avoid large amounts during pregnancy.", "Can interact with blood pressure, diabetes, and diuretic medicines.", "For severe allergies or anaphylaxis, nettles are not a treatment."],
  lookalikes: [
    { name: "Wood nettle (Laportea canadensis)", danger: "low", note: "Alternate leaves, stings more. Edible cooked, similar uses." },
    { name: "Purple dead-nettle and henbit (Lamium)", danger: "low", note: "Look similar but do NOT sting, and have purple or pink flowers. Edible." },
    { name: "Coleus and other square-stemmed plants", danger: "medium", note: "Confirm stinging hairs and opposite toothed leaves." }
  ]
},
{
  id: "witch-hazel", common: "American Witch Hazel", scientific: "Hamamelis virginiana", icon: "tree",
  aliases: ["hamamelis", "astringent", "skin toner", "hemorrhoids", "bruise", "insect bite", "itch", "sunburn"],
  habitat: "Understory of moist woods, ravines, and stream banks in the eastern and midwestern United States.",
  season: "Distinctive yellow flowers in late fall to early winter, after leaves drop.",
  identification: ["Small tree or large shrub, often with several trunks.", "Oval leaves with wavy, scalloped edges, uneven at the base.", "Spidery yellow flowers with 4 thin, crinkled ribbon-like petals in fall.", "Woody seed capsules that shoot seeds several feet.", "Bark is smooth, light brown to gray."],
  parts: ["Leaves", "Twigs and bark"],
  uses: ["Astringent compress for minor skin irritation, insect bites, bruises, and hemorrhoids", "Traditional soothing wash for sunburn on intact skin"],
  preparations: [
    { method: "Decoction for compress", steps: ["Chop leaves, twigs, or bark.", "Simmer 2 tablespoons in 2 cups water for 15 to 20 minutes.", "Cool and strain through cloth.", "Soak a clean cloth and apply to intact skin for 10 to 15 minutes."] },
    { method: "Witch hazel with alcohol (storage)", steps: ["If you have rubbing alcohol, add a small amount (about 10 to 15 percent) to the cooled decoction to help it keep longer.", "Store in a closed bottle, cool and dark."] }
  ],
  safety: ["External use only. Do not drink homemade witch hazel.", "Do not use in the eyes.", "Stop if irritation develops."],
  lookalikes: [
    { name: "Hazelnut / American hazel (Corylus americana)", danger: "low", note: "Similar leaves, but flowers are catkins in spring, and nuts are enclosed in husks. Not toxic." },
    { name: "Other shrubs with wavy-edged leaves", danger: "medium", note: "The fall yellow ribbon-petaled flowers are the best confirmation." }
  ]
},
{
  id: "slippery-elm", common: "Slippery Elm", scientific: "Ulmus rubra", icon: "tree",
  aliases: ["red elm", "ulmus", "sore throat", "cough", "heartburn", "acid reflux", "stomach", "diarrhea", "demulcent"],
  habitat: "Moist woods, stream bottoms, and fencerows across the Midwest and eastern North America.",
  season: "Inner bark traditionally harvested in spring.",
  identification: ["Tree with rough, dark brown to reddish bark, deeply furrowed.", "Inner bark is reddish, fragrant, and very slippery and mucilaginous when chewed.", "Leaves are oval, pointed, with double-toothed edges, and feel very rough like sandpaper, especially on top.", "Leaf base is uneven.", "Buds are dark and hairy, unlike American elm's smooth buds."],
  parts: ["Inner bark"],
  uses: ["Soothes sore throat and cough", "Soothes heartburn and irritated stomach", "Supportive care for mild diarrhea", "Poultice for minor skin irritation (traditional)"],
  preparations: [
    { method: "Cold infusion (mucilage)", steps: ["Use powdered inner bark if available, or shred inner bark finely.", "Stir 1 teaspoon powder into 1 cup cold water.", "Let sit 1 hour or more, stirring occasionally, until slippery.", "Sip slowly."] },
    { method: "Gruel or warm tea", steps: ["Mix 1 teaspoon powder with a little cold water to make a paste.", "Add 1 cup hot water and stir.", "Simmer gently for a few minutes if desired.", "Sweeten with honey if available."] },
    { method: "Poultice", steps: ["Mix powder with warm water into a paste.", "Spread on a clean cloth and apply to irritated skin."] }
  ],
  safety: ["Slippery elm is threatened by Dutch elm disease and overharvesting. Never strip bark around a trunk (girdling), which kills the tree. Use fallen branches.", "Can slow absorption of medicines. Take medicines 1 to 2 hours apart.", "Avoid during pregnancy unless approved."],
  lookalikes: [
    { name: "American elm (Ulmus americana)", danger: "low", note: "Similar leaves, but inner bark is less slippery and whitish to light brown. American elm buds are smooth." },
    { name: "Basswood / linden (Tilia americana)", danger: "low", note: "Heart-shaped leaves and fibrous inner bark. Not slippery in the same way." },
    { name: "Siberian elm (Ulmus pumila)", danger: "low", note: "Smaller leaves, less rough." }
  ],
  relatedNote: "Tannin-rich teas: blackberry, raspberry, and oak leaves and bark make astringent teas that were traditionally used for mild diarrhea and as gargles. Simmer 1 tablespoon dried leaves in 1 cup water for 10 minutes, strain, and drink up to 3 cups a day. Identify blackberry by its thorny canes and compound leaves with 3 to 5 toothed leaflets. Tannin teas are supportive only. Rehydration is the priority."
},
{
  id: "ginger", common: "Ginger", scientific: "Zingiber officinale", icon: "root",
  aliases: ["zingiber", "ginger root", "nausea", "motion sickness", "morning sickness", "cold", "aches", "inflammation", "upset stomach"],
  habitat: "Tropical plant, grown indoors or bought fresh, dried, or powdered in stores.",
  season: "Available in stores year round. Store fresh root in a cool, dark place.",
  identification: ["Knobby, tan-skinned root (rhizome) with pale yellow flesh.", "Sharp, warm, spicy smell and taste.", "Store-bought ginger is easy to identify and safe. It keeps for weeks."],
  parts: ["Root (rhizome)"],
  uses: ["Nausea, motion sickness, and mild morning sickness", "Upset stomach and indigestion", "Colds and congestion (warming tea)", "Mild aches and menstrual cramps"],
  preparations: [
    { method: "Fresh ginger decoction", steps: ["Slice or grate a thumb-sized piece (about 1 inch) of fresh ginger, or use 1/2 teaspoon dried powder.", "Simmer in 2 cups water for 10 to 15 minutes.", "Strain, add honey if desired, and sip warm."] },
    { method: "Chewing or candied ginger", steps: ["Chew a thin slice of fresh or candied ginger for nausea or motion sickness."] },
    { method: "Compress for aches", steps: ["Soak a cloth in hot ginger tea, wring out, test temperature, and apply to sore muscles."] }
  ],
  safety: ["Generally safe. Large amounts may cause heartburn.", "Use caution with gallstones and blood thinners.", "Generally considered safe in food amounts during pregnancy, but ask a clinician about supplements."],
  lookalikes: [
    { name: "Wild ginger (Asarum canadense)", danger: "medium", note: "A different native woodland plant with heart-shaped leaves and a hidden reddish-brown flower at ground level. It is not a substitute for true ginger and is not recommended for medicinal use." },
    { name: "Turmeric (Curcuma longa)", danger: "low", note: "Looks like ginger but is bright orange inside. Safe, and used differently." }
  ],
  wildNote: "Wild ginger (Asarum canadense) is a different native woodland plant with heart-shaped leaves. It is not a substitute for true ginger and is not recommended for medicinal use."
},
{
  id: "turmeric", common: "Turmeric", scientific: "Curcuma longa", icon: "root",
  aliases: ["curcuma", "curcumin", "golden milk", "inflammation", "joint pain", "arthritis", "aches"],
  habitat: "Tropical plant. Bought fresh, dried, or powdered in stores.",
  season: "Available in stores year round.",
  identification: ["Fresh root looks like small ginger but is bright orange inside.", "Powder is deep yellow-orange and stains strongly.", "Earthy, slightly bitter taste."],
  parts: ["Root (rhizome)"],
  uses: ["Traditional anti-inflammatory for joint aches", "Minor wound dressing in traditional medicine (paste)", "Digestive support"],
  preparations: [
    { method: "Golden milk", steps: ["Warm 1 cup milk or water.", "Stir in 1/2 to 1 teaspoon turmeric powder and a pinch of black pepper.", "Add a little fat (milk, coconut oil) because curcumin absorbs better with fat.", "Sweeten with honey if desired. Drink once or twice a day."] },
    { method: "Fresh root decoction", steps: ["Slice 1 inch fresh turmeric.", "Simmer in 2 cups water for 10 to 15 minutes.", "Strain and drink."] },
    { method: "Paste (traditional, minor skin use)", steps: ["Mix turmeric powder with a little water to form a paste.", "Apply to minor intact-skin irritation. It stains skin and cloth yellow."] }
  ],
  safety: ["Avoid large supplement doses with gallstones or bile duct blockage.", "Can increase bleeding. Caution with blood thinners and before surgery.", "Food amounts are generally safe."],
  lookalikes: [
    { name: "Ginger", danger: "low", note: "Ginger flesh is pale yellow, not orange. Both are safe." }
  ]
},
{
  id: "aloe", common: "Aloe Vera", scientific: "Aloe vera (Aloe barbadensis)", icon: "spike",
  aliases: ["aloe", "aloe vera", "sunburn", "burn", "burn gel"],
  habitat: "Houseplant and warm-climate garden plant. Aloe gel is also sold in stores.",
  season: "Year round as a houseplant.",
  identification: ["Thick, fleshy, pointed leaves with small teeth along the edges.", "Leaves grow in a rosette.", "Inside the leaf is clear, slippery gel.", "Just under the skin is a yellow latex layer that is a strong laxative."],
  parts: ["Inner leaf gel"],
  uses: ["Cooling and soothing minor burns and sunburn", "Minor skin irritation"],
  preparations: [
    { method: "Fresh gel", steps: ["Cut a leaf and stand it upright in a cup for 10 to 15 minutes to drain the yellow latex.", "Trim off the spiny edges and peel away the green skin.", "Scoop out the clear gel.", "Apply a thin layer to cooled, minor burns or sunburn.", "Reapply as needed."] }
  ],
  safety: ["Do not swallow the yellow latex. It is a strong laxative.", "Use on minor burns only. Deep or large burns need medical care.", "Stop if a rash develops."],
  lookalikes: [
    { name: "Agave and other succulents", danger: "medium", note: "Agave sap can cause severe skin irritation. Confirm thick leaves with clear gel inside." }
  ]
},
{
  id: "raw-honey", common: "Raw Honey (pantry staple)", scientific: "Pantry reference", icon: "jar", pantry: true,
  aliases: ["honey", "cough", "wound dressing", "sore throat", "burn dressing"],
  habitat: "Pantry or from local beekeepers.",
  season: "Keeps for years if sealed and dry.",
  identification: ["Thick, sweet syrup.", "Crystallized honey is still good. Warm the jar gently in warm water."],
  parts: ["Honey"],
  uses: ["Cough relief for adults and children over 1 year", "Traditional dressing for minor wounds and burns", "Sore throat", "Energy food", "Sweetener in elderberry syrup and ORS alternatives"],
  preparations: [
    { method: "Cough", steps: ["Take 1 to 2 teaspoons honey as needed, or mix into warm tea.", "Never give honey to babies under 1 year old (infant botulism risk)."] },
    { method: "Wound or minor burn dressing", steps: ["Clean the wound with clean water first.", "Spread a thin layer of honey on a clean dressing.", "Cover and change daily.", "Medical-grade honey is preferred when available."] }
  ],
  safety: ["Never give honey to infants under 1.", "People with diabetes should monitor blood sugar.", "Honey does not replace medical care for deep, dirty, or infected wounds."],
  lookalikes: []
},
{
  id: "salt", common: "Salt (pantry staple)", scientific: "Sodium chloride", icon: "jar", pantry: true,
  aliases: ["salt", "saline", "salt water", "gargle", "oral rehydration", "ors", "wound rinse", "nasal rinse"],
  habitat: "Pantry. Table salt, sea salt, or canning salt. Avoid salt with anti-caking additives for nasal rinses if possible.",
  season: "Keeps indefinitely if dry.",
  identification: ["White crystals.", "Table salt may contain iodine, which is fine for eating and ORS."],
  parts: ["Salt"],
  uses: ["Homemade oral rehydration solution", "Saline wound rinse", "Salt water gargle for sore throat", "Saline nasal rinse", "Food preservation"],
  preparations: [
    { method: "Oral rehydration solution", steps: ["Use 1 liter (about 1 quart) of clean water.", "Add 6 level teaspoons of sugar.", "Add 1/2 level teaspoon of salt.", "Stir until dissolved. See the ORS calculator in Tools."] },
    { method: "Saline wound rinse", steps: ["Boil water and let it cool.", "Add about 1 teaspoon salt to 2 cups (500 mL) water.", "Pour over the wound to rinse."] },
    { method: "Sore throat gargle", steps: ["Dissolve 1/4 to 1/2 teaspoon salt in 1 cup warm water.", "Gargle and spit."] },
    { method: "Nasal rinse", steps: ["Use only distilled, sterile, or previously boiled and cooled water.", "Use a saline packet or about 1/4 teaspoon salt with a pinch of baking soda per cup.", "Do not use plain tap water in the nose."] }
  ],
  safety: ["Too much salt is dangerous, especially for babies. Measure ORS carefully.", "Do not drink seawater. It worsens dehydration."],
  lookalikes: [
    { name: "Sugar or other white powders", danger: "high", note: "Label containers. Confusing salt and sugar in ORS can be dangerous." }
  ]
},
{
  id: "baking-soda", common: "Baking Soda (pantry staple)", scientific: "Sodium bicarbonate", icon: "jar", pantry: true,
  aliases: ["baking soda", "bicarbonate", "itch", "insect bite", "heartburn", "toothpaste", "bee sting"],
  habitat: "Pantry.",
  season: "Keeps for years if dry.",
  identification: ["Fine white powder.", "Fizzes when mixed with vinegar or lemon juice."],
  parts: ["Powder"],
  uses: ["Itch relief paste for insect bites", "Soothing bath for itchy rashes and poison ivy", "Occasional heartburn relief", "Tooth cleaning", "Bee sting discomfort (traditional, limited evidence)"],
  preparations: [
    { method: "Itch paste", steps: ["Mix 3 parts baking soda with 1 part water.", "Apply to bites or itchy spots.", "Leave 10 to 15 minutes, then rinse."] },
    { method: "Soothing bath", steps: ["Add 1/2 to 1 cup baking soda to a lukewarm bath.", "Soak 15 to 20 minutes.", "Pat dry."] },
    { method: "Heartburn (occasional)", steps: ["Dissolve 1/2 teaspoon in 1/2 cup water.", "Drink slowly.", "Occasional use only."] }
  ],
  safety: ["High in sodium. Avoid frequent use with high blood pressure, kidney disease, or heart failure.", "Do not give to children for stomach upset.", "Do not use right after large meals; rare stomach rupture has occurred.", "Not the same as baking powder."],
  lookalikes: []
},
{
  id: "milk-thistle", common: "Milk Thistle", scientific: "Silybum marianum", icon: "flower",
  aliases: ["milkthistle", "silybum", "silymarin", "blessed milk thistle", "mary thistle", "liver", "liver support", "thistle"],
  habitat: "Sunny disturbed ground, fields, pastures, roadsides, and waste places. Common on the West Coast and in parts of the southern and eastern United States; less common but found in parts of the Midwest. Also grown in gardens.",
  season: "Basal rosette in fall to spring. Flowers late spring to summer. Seeds ripen in summer to early fall.",
  identification: ["Leaves are glossy dark green with bold white marbled veins or blotches, the easiest clue.", "Leaf edges have sharp yellow spines.", "Young plants form a large flat rosette of spiny leaves.", "Flower heads are large and purple to pink, with stiff spiny bracts under the flower.", "Stems are stout and can grow 2 to 6 feet tall.", "Seeds are small, hard, and dark brown to black, with a tuft of white hairs."],
  parts: ["Seeds (primary part used)", "Young leaves (peeled of spines) are sometimes eaten as a cooked green"],
  uses: ["Traditional liver support, from silymarin compounds in the seeds", "Mild digestive support as a bitter seed tea", "Food: young leaves and peeled stems"],
  preparations: [
    { method: "Crushed seed tea (decoction)", steps: ["Collect ripe seeds from dry flower heads and remove the white tufts.", "Lightly crush 1 teaspoon of seeds with a spoon or mortar.", "Simmer in 1 cup of water for 10 to 15 minutes.", "Strain well through a fine cloth to remove seed bits and drink warm.", "Silymarin does not dissolve well in water, so tea is weaker than standardized extracts."] },
    { method: "Ground seeds", steps: ["Grind dried seeds fresh in a coffee or spice grinder.", "Stir 1 teaspoon into food, oatmeal, or a small amount of water.", "Use within a short time, because ground seeds lose strength."] },
    { method: "Tincture or capsules (store-bought)", steps: ["Standardized milk thistle extracts and capsules are sold in stores.", "Follow the label directions.", "Store-bought products are more consistent in strength than wild seeds."] }
  ],
  safety: ["Avoid if allergic to ragweed, daisies, chrysanthemums, marigolds, or artichokes (same plant family, Asteraceae). Allergic reactions are possible.", "May lower blood sugar. People with diabetes or on blood sugar medicines should talk to a clinician first.", "May affect liver enzymes and how the body handles some medicines. Ask a clinician or pharmacist if you take prescription medicines, including those for liver conditions.", "Can cause mild stomach upset, loose stools, or headache.", "Avoid during pregnancy or breastfeeding unless a clinician approves.", "Wear thick gloves when handling; the spines are sharp.", "NOT a substitute for emergency care. In suspected poisoning, including amatoxin (death cap or destroying angel) mushroom poisoning, call 911 or Poison Control (1-800-222-1222) right away. Herbal milk thistle is not a proven home treatment for acute poisoning.", "Do not harvest from sprayed roadsides or fields."],
  lookalikes: [
    { name: "Bull thistle (Cirsium vulgare) and other common thistles", danger: "low", note: "Common thistles have purple flower heads too, but their leaves are plain green or gray-green and hairy or woolly, WITHOUT the bold white marbling of milk thistle. Bull thistle leaves also run down the stem as spiny wings. They are not poisonous, but they are not used like milk thistle." },
    { name: "Musk thistle / nodding thistle (Carduus nutans)", danger: "low", note: "Large purple flower heads that often nod to one side. Leaves are deep green, hairless, and spiny, without white marbled veins." }
  ]
},
];

// Photo and look-alike photo metadata (added for the Plant Medicine photo update).
(function () {
  var D = window.SURVIVAL_DATA;
  var photos = {
    "white-willow": { image: "images/plants/white-willow.jpg", caption: "White willow leaves: narrow, lance-shaped, silvery underneath.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "plantain": { image: "images/plants/plantain.jpg", caption: "Broadleaf plantain: oval leaves with parallel veins and upright flower spikes.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "yarrow": { image: "images/plants/yarrow.jpg", caption: "Yarrow: flat-topped cluster of small white flowers and feathery leaves.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "dandelion": { image: "images/plants/dandelion.jpg", caption: "Dandelion: single yellow flower head and jagged leaves in a rosette.", credit: "Photo: Wikimedia Commons, CC SA 1.0" },
    "elderberry": { image: "images/plants/elderberry.jpg", caption: "American elderberry: clusters of ripe purple-black berries.", credit: "Photo: Wikimedia Commons, CC BY 2.5" },
    "mullein": { image: "images/plants/mullein.jpg", caption: "Common mullein: fuzzy gray-green rosette and tall flower stalk.", credit: "Photo: Wikimedia Commons, CC BY 3.0" },
    "jewelweed": { image: "images/plants/jewelweed.jpg", caption: "Jewelweed: orange, spotted, horn-shaped flower.", credit: "Photo: Wikimedia Commons, CC BY-SA 2.5" },
    "peppermint": { image: "images/plants/peppermint.jpg", caption: "Peppermint: opposite toothed leaves on square stems.", credit: "Photo: Wikimedia Commons, CC BY 3.0" },
    "chamomile": { image: "images/plants/chamomile.jpg", caption: "German chamomile: small daisy-like flowers with white petals.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "echinacea": { image: "images/plants/echinacea.jpg", caption: "Purple coneflower: drooping pink-purple petals around a spiny cone.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "calendula": { image: "images/plants/calendula.jpg", caption: "Calendula: bright orange daisy-like flowers.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "comfrey": { image: "images/plants/comfrey.jpg", caption: "Comfrey: large hairy leaves and drooping purple bell-shaped flowers.", credit: "Photo: Wikimedia Commons, CC BY 2.5" },
    "garlic": { image: "images/plants/garlic.jpg", caption: "Garlic bulbs and cloves.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "white-pine": { image: "images/plants/white-pine.jpg", caption: "Eastern white pine: soft needles in bundles of five.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "stinging-nettle": { image: "images/plants/stinging-nettle.jpg", caption: "Stinging nettle: opposite toothed leaves and hanging flower clusters.", credit: "Photo: Wikimedia Commons, CC BY-SA 2.0" },
    "witch-hazel": { image: "images/plants/witch-hazel.jpg", caption: "American witch hazel: leaves and yellow ribbon-like flowers.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "slippery-elm": { image: "images/plants/slippery-elm.jpg", caption: "Slippery elm: rough, toothed leaves on a branch.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "ginger": { image: "images/plants/ginger.jpg", caption: "Fresh ginger rhizome with shoots.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "turmeric": { image: "images/plants/turmeric.jpg", caption: "Turmeric flower spike and leaves.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "aloe": { image: "images/plants/aloe.jpg", caption: "Aloe vera: thick, fleshy leaves with toothed edges.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "raw-honey": { image: "images/plants/raw-honey.jpg", caption: "Honey in a jar with honeycomb.", credit: "Photo: Wikimedia Commons, Public domain" },
    "salt": { image: "images/plants/salt.jpg", caption: "Table salt in a shaker and a bowl.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "baking-soda": { image: "images/plants/baking-soda.jpg", caption: "Baking soda powder.", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "milk-thistle": { image: "images/plants/milk-thistle.jpg", caption: "Milk thistle: glossy leaves with bold white marbling and spines, and a purple flower head.", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
  };
  var lookPhotos = {
    "poison-hemlock": { id: "poison-hemlock", common: "Poison Hemlock", scientific: "Conium maculatum", danger: "deadly", image: "images/lookalikes/poison-hemlock.jpg", credit: "Photo: Wikimedia Commons, CC BY 2.0" },
    "water-hemlock": { id: "water-hemlock", common: "Water Hemlock", scientific: "Cicuta maculata", danger: "deadly", image: "images/lookalikes/water-hemlock.jpg", credit: "Photo: Wikimedia Commons, CC0" },
    "pokeweed": { id: "pokeweed", common: "Pokeweed", scientific: "Phytolacca americana", danger: "deadly", image: "images/lookalikes/pokeweed.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "red-elderberry": { id: "red-elderberry", common: "Red Elderberry", scientific: "Sambucus racemosa", danger: "high", image: "images/lookalikes/red-elderberry.jpg", credit: "Photo: Wikimedia Commons, CC BY 4.0" },
    "foxglove": { id: "foxglove", common: "Foxglove", scientific: "Digitalis purpurea", danger: "deadly", image: "images/lookalikes/foxglove.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "death-camas": { id: "death-camas", common: "Death Camas", scientific: "Toxicoscordion venenosum", danger: "deadly", image: "images/lookalikes/death-camas.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "lily-of-the-valley": { id: "lily-of-the-valley", common: "Lily of the Valley", scientific: "Convallaria majalis", danger: "deadly", image: "images/lookalikes/lily-of-the-valley.jpg", credit: "Photo: Wikimedia Commons, CC BY 4.0" },
    "star-of-bethlehem": { id: "star-of-bethlehem", common: "Star-of-Bethlehem", scientific: "Ornithogalum umbellatum", danger: "high", image: "images/lookalikes/star-of-bethlehem.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 4.0" },
    "yew": { id: "yew", common: "Yew", scientific: "Taxus baccata", danger: "deadly", image: "images/lookalikes/yew.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "oleander": { id: "oleander", common: "Oleander", scientific: "Nerium oleander", danger: "high", image: "images/lookalikes/oleander.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "poison-ivy": { id: "poison-ivy", common: "Poison Ivy", scientific: "Toxicodendron radicans", danger: "medium", image: "images/lookalikes/poison-ivy.jpg", credit: "Photo: Wikimedia Commons, Public domain" },
    "agave": { id: "agave", common: "Agave", scientific: "Agave americana", danger: "medium", image: "images/lookalikes/agave.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "hosta": { id: "hosta", common: "Hosta", scientific: "Hosta species", danger: "medium", image: "images/lookalikes/hosta.jpg", credit: "Photo: Wikimedia Commons, Public domain" },
    "borage": { id: "borage", common: "Borage", scientific: "Borago officinalis", danger: "medium", image: "images/lookalikes/borage.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "wild-ginger": { id: "wild-ginger", common: "Wild Ginger", scientific: "Asarum canadense", danger: "medium", image: "images/lookalikes/wild-ginger.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
    "bull-thistle": { id: "bull-thistle", common: "Bull Thistle", scientific: "Cirsium vulgare", danger: "low", image: "images/lookalikes/bull-thistle.jpg", credit: "Photo: Wikimedia Commons, CC BY-SA 3.0" },
  };
  var mapping = {"milk-thistle": [["Bull thistle", "bull-thistle"]], "white-willow": [["Oleander", "oleander"]], "plantain": [["Hosta, lily of the valley", "hosta"], ["Hosta, lily of the valley", "lily-of-the-valley"]], "yarrow": [["Poison hemlock", "poison-hemlock"], ["Water hemlock", "water-hemlock"]], "elderberry": [["Pokeweed", "pokeweed"], ["Red elderberry", "red-elderberry"], ["Water hemlock and poison hemlock", "poison-hemlock"], ["Water hemlock and poison hemlock", "water-hemlock"]], "mullein": [["Foxglove", "foxglove"]], "jewelweed": [["Young poison ivy", "poison-ivy"]], "comfrey": [["Foxglove", "foxglove"], ["Borage", "borage"]], "garlic": [["Death camas", "death-camas"], ["Lily of the valley", "lily-of-the-valley"], ["Star-of-Bethlehem", "star-of-bethlehem"]], "white-pine": [["Yew", "yew"]], "ginger": [["Wild ginger", "wild-ginger"]], "aloe": [["Agave", "agave"]]};
  D.plants.forEach(function (p) {
    var ph = photos[p.id];
    if (ph) { p.image = ph.image; p.imageCaption = ph.caption; p.imageCredit = ph.credit; }
    var maps = mapping[p.id] || [];
    (p.lookalikes || []).forEach(function (l) {
      l.photos = [];
      maps.forEach(function (m) {
        if (l.name.indexOf(m[0]) === 0) l.photos.push(lookPhotos[m[1]]);
      });
    });
  });
  D.lookalikePhotos = lookPhotos;
})();

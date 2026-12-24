// FieldGuide Offline: OTC medication alternatives data.
// Loaded as a plain script so it works from file:// with no server.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.medications = [
{
  id: "ibuprofen",
  generic: "Ibuprofen",
  brands: ["Advil", "Motrin", "Motrin IB"],
  category: "Pain, fever, and inflammation",
  aliases: ["ibprophen", "ibuprophen", "ibuprofin", "ibuprophine", "advil", "motrin", "nsaid", "pain", "painkiller", "headache", "fever", "toothache", "body ache", "swelling", "inflammation", "menstrual cramps", "sprain pain", "muscle pain"],
  uses: ["Pain and inflammation (headache, toothache, muscle aches, sprains, cramps)", "Fever in adults and children over 6 months"],
  otcSwaps: [
    { name: "Acetaminophen (Tylenol)", detail: "Relieves pain and fever but does not reduce inflammation. It is the best swap for people who cannot take NSAIDs (stomach ulcers, kidney disease, blood thinners, late pregnancy). Never exceed 3,000 mg per day from all sources." },
    { name: "Naproxen (Aleve)", detail: "Another NSAID that lasts longer (about 12 hours). Same stomach, kidney, and bleeding cautions as ibuprofen. Do not take ibuprofen and naproxen together." },
    { name: "Aspirin (adults only)", detail: "Relieves pain, fever, and inflammation, but irritates the stomach more. Never give aspirin to anyone under 19 with a fever or viral illness (Reye's syndrome)." }
  ],
  plants: [
    { plantId: "white-willow", name: "White willow bark", prep: "Decoction (simmered tea) of inner bark", note: "Contains salicin, a natural relative of aspirin. Slow and mild compared with ibuprofen. Avoid if allergic to aspirin, in children and teens, during pregnancy, or if on blood thinners." },
    { plantId: "ginger", name: "Ginger", prep: "Fresh ginger tea (decoction)", note: "Traditional for aches, cramps, and inflammation. Mild effect, takes repeated cups." },
    { plantId: "turmeric", name: "Turmeric", prep: "Warm milk or water drink, or paste", note: "Traditional anti-inflammatory. Mild and slow. Best for ongoing aches, not sudden severe pain." }
  ],
  supportive: ["Rest the injured area.", "For sprains and swelling: ice or a cold cloth 15 to 20 minutes at a time, wrapped so it does not touch skin directly, elevate the limb.", "For muscle aches after the first 48 hours: warm compress or warm soak.", "Drink water. Dehydration makes headaches and cramps worse.", "Stretch gently and avoid the activity that caused the pain."],
  warnings: ["Take with food to reduce stomach upset.", "Avoid with stomach ulcers, kidney disease, heart failure, blood thinners, or in the last 3 months of pregnancy.", "Do not combine with other NSAIDs (naproxen, aspirin for pain).", "Do not give to babies under 6 months unless a clinician says so."]
},
{
  id: "acetaminophen",
  generic: "Acetaminophen (paracetamol)",
  brands: ["Tylenol", "Panadol", "Mapap"],
  category: "Pain and fever",
  aliases: ["tylenol", "paracetamol", "acetominophen", "acetaminphen", "fever", "headache", "pain", "painkiller", "safe for pregnancy", "child fever"],
  uses: ["Fever", "Mild to moderate pain (headache, toothache, aches)"],
  otcSwaps: [
    { name: "Ibuprofen (Advil, Motrin)", detail: "Also reduces inflammation. Avoid with stomach ulcers, kidney problems, or late pregnancy. Can be alternated with acetaminophen under medical advice, keeping track of times." },
    { name: "Naproxen (Aleve)", detail: "NSAID, longer lasting. Same cautions as ibuprofen." },
    { name: "Aspirin (adults only)", detail: "Never give to anyone under 19 with fever or viral illness (Reye's syndrome)." }
  ],
  plants: [
    { plantId: "white-willow", name: "White willow bark", prep: "Decoction of inner bark", note: "Traditional fever and pain remedy. Not for children or teens." },
    { plantId: "elderberry", name: "Elder flower", prep: "Infusion (tea) of dried flowers", note: "Traditional for feverish colds, taken warm to encourage sweating. Use flowers only." },
    { plantId: "peppermint", name: "Peppermint", prep: "Leaf infusion, or diluted oil rubbed on temples", note: "A cool cloth on the forehead plus peppermint tea is a traditional comfort for tension headaches and fever." }
  ],
  supportive: ["Remove extra layers and blankets for fever; do not bundle up.", "Lukewarm (not cold) sponge bath or cool damp cloth on forehead, neck, and armpits.", "Drink fluids often.", "Rest in a cool, shaded place.", "For headache: rest in a dark, quiet room and drink water."],
  warnings: ["Liver damage from overdose is the main danger. Adults: no more than 3,000 mg in 24 hours unless a doctor directs otherwise.", "Acetaminophen is hidden in many cold and flu products. Check every label and do not double up.", "Avoid alcohol while taking it.", "Children: dose by weight using the product label, not by age alone."]
},
{
  id: "aspirin",
  generic: "Aspirin (acetylsalicylic acid)",
  brands: ["Bayer", "Bufferin", "Ecotrin"],
  category: "Pain, fever, and inflammation",
  aliases: ["bayer", "bufferin", "asa", "salicylate", "pain", "fever", "inflammation", "heart attack", "chest pain"],
  uses: ["Pain, fever, and inflammation in adults", "Low-dose daily use prescribed to prevent heart attack and stroke", "Chewed during a suspected heart attack while waiting for emergency help (only if not allergic and emergency dispatchers advise it)"],
  otcSwaps: [
    { name: "Acetaminophen (Tylenol)", detail: "For pain and fever in anyone who should not take aspirin, including children, teens, and people with bleeding problems." },
    { name: "Ibuprofen (Advil, Motrin)", detail: "For pain and inflammation. Ibuprofen can interfere with low-dose aspirin used for heart protection, so ask a clinician if you take daily aspirin." },
    { name: "Naproxen (Aleve)", detail: "NSAID alternative for pain and inflammation in adults." }
  ],
  plants: [
    { plantId: "white-willow", name: "White willow bark", prep: "Decoction of inner bark", note: "The original natural source of salicylates. Shares aspirin's risks: not for children, aspirin allergy, bleeding disorders, or blood thinners." },
    { plantId: "ginger", name: "Ginger", prep: "Fresh ginger tea", note: "Traditional mild anti-inflammatory for aches." }
  ],
  supportive: ["Rest and fluids.", "Cold pack for swelling or heat for muscle aches.", "If someone has chest pain, call emergency services first. Do not let them drive themselves."],
  warnings: ["Never give aspirin to anyone under 19 who has a fever or viral illness. It can cause Reye's syndrome, a rare but deadly liver and brain illness.", "Can cause stomach bleeding. Avoid with ulcers, bleeding disorders, or blood thinners.", "Avoid in late pregnancy."]
},
{
  id: "diphenhydramine",
  generic: "Diphenhydramine",
  brands: ["Benadryl", "ZzzQuil", "Unisom SleepGels"],
  category: "Allergy and sleep",
  aliases: ["benadryl", "benedryl", "allergy", "hives", "itching", "itchy", "rash", "sleep aid", "insomnia", "antihistamine", "allergic reaction", "motion sickness"],
  uses: ["Allergic reactions: hives, itching, runny nose, sneezing", "Itching from insect bites and poison ivy", "Occasional sleep aid", "Motion sickness"],
  otcSwaps: [
    { name: "Cetirizine (Zyrtec) or Loratadine (Claritin)", detail: "Non-drowsy antihistamines that last 24 hours. Better for daytime allergy symptoms. Diphenhydramine works faster but causes drowsiness." },
    { name: "Hydrocortisone cream 1%", detail: "For itchy skin, bites, and rashes instead of an oral antihistamine." },
    { name: "Calamine lotion", detail: "Soothes itchy rashes and poison ivy on the skin." }
  ],
  plants: [
    { plantId: "stinging-nettle", name: "Stinging nettle", prep: "Freeze-dried leaf capsules or leaf infusion", note: "Traditional for seasonal allergies and hay fever. Mild." },
    { plantId: "jewelweed", name: "Jewelweed", prep: "Crushed fresh stems rubbed on skin", note: "Traditional itch relief for poison ivy and insect bites. External only." },
    { plantId: "baking-soda", name: "Baking soda", prep: "Paste or bath", note: "Baking soda paste or a lukewarm bath calms itchy skin." }
  ],
  supportive: ["Wash off allergens (pollen, sap) with soap and water.", "Cool compress on itchy skin.", "Keep fingernails short to avoid scratching and infection.", "Avoid driving or using tools after taking diphenhydramine."],
  warnings: ["Causes drowsiness. Do not drive or operate machinery.", "Avoid alcohol and other sedatives.", "Older adults may have confusion, falls, or trouble urinating.", "For a severe allergic reaction (trouble breathing, swelling of lips or tongue), use epinephrine if available and call emergency services. Antihistamines alone are not enough."]
},
{
  id: "cetirizine-loratadine",
  generic: "Cetirizine / Loratadine",
  brands: ["Zyrtec", "Claritin", "Alavert"],
  category: "Allergy",
  aliases: ["zyrtec", "claritin", "alavert", "cetirizine", "loratadine", "fexofenadine", "allegra", "allergy", "hay fever", "pollen", "sneezing", "runny nose", "itchy eyes", "antihistamine"],
  uses: ["Seasonal allergies and hay fever", "Hives and itching", "Allergy symptoms without much drowsiness"],
  otcSwaps: [
    { name: "The other one: cetirizine or loratadine", detail: "They work similarly. If one is unavailable, the other is a direct swap. Cetirizine may work slightly faster but can cause mild drowsiness in some people." },
    { name: "Fexofenadine (Allegra)", detail: "Another non-drowsy antihistamine." },
    { name: "Diphenhydramine (Benadryl)", detail: "Works, but causes drowsiness and lasts only 4 to 6 hours." },
    { name: "Saline nasal spray", detail: "Rinses pollen from the nose without medication." }
  ],
  plants: [
    { plantId: "stinging-nettle", name: "Stinging nettle", prep: "Freeze-dried leaf capsules or leaf infusion", note: "Traditional allergy support. Mild." },
    { plantId: "salt", name: "Salt water rinse", prep: "Saline nasal rinse with boiled or distilled water", note: "Flushes pollen and irritants from the nose." }
  ],
  supportive: ["Shower and change clothes after being outdoors to remove pollen.", "Keep windows closed on high pollen days.", "Cool compress over itchy eyes.", "Wear sunglasses outdoors to keep pollen out of eyes."],
  warnings: ["People with kidney or liver disease should ask a clinician before use.", "Cetirizine can cause drowsiness in some people.", "Not a treatment for anaphylaxis."]
},
{
  id: "loperamide",
  generic: "Loperamide",
  brands: ["Imodium", "Imodium A-D"],
  category: "Digestive",
  aliases: ["imodium", "diarrhea", "diarrhoea", "loose stool", "upset stomach", "runs", "stomach bug"],
  uses: ["Short-term control of diarrhea", "Reducing the number of loose stools"],
  otcSwaps: [
    { name: "Bismuth subsalicylate (Pepto-Bismol)", detail: "Helps diarrhea and upset stomach. Contains a salicylate: not for children or teens recovering from flu or chickenpox." },
    { name: "Oral rehydration solution", detail: "Not a diarrhea stopper, but the most important treatment. It replaces lost fluids and salts." }
  ],
  plants: [
    { plantId: "slippery-elm", name: "Blackberry or raspberry leaf (tannin-rich leaves)", prep: "Leaf decoction", note: "Traditional astringent tea for loose stools. See the tannin tea note on the slippery elm page." },
    { plantId: "slippery-elm", name: "Slippery elm", prep: "Inner bark gruel or cold infusion", note: "Soothes irritated gut lining. Supportive only." },
    { plantId: "chamomile", name: "Chamomile", prep: "Flower infusion", note: "Calms cramping and an upset stomach." }
  ],
  supportive: ["Rehydrate: sip oral rehydration solution often. This matters more than stopping the diarrhea.", "Eat bland foods when hungry: bananas, rice, applesauce, toast, crackers.", "Avoid dairy, caffeine, alcohol, and greasy or very sugary foods.", "Wash hands with soap and water after using the toilet and before handling food."],
  warnings: ["Do not use loperamide if there is blood in the stool, black stool, or high fever. Those need medical care.", "Do not give to children under 2.", "Never take more than the label dose. High doses can cause dangerous heart rhythms.", "In survival settings, diarrhea can kill through dehydration. Prioritize safe water and rehydration."]
},
{
  id: "bismuth-subsalicylate",
  generic: "Bismuth subsalicylate",
  brands: ["Pepto-Bismol", "Kaopectate"],
  category: "Digestive",
  aliases: ["pepto", "pepto bismol", "kaopectate", "upset stomach", "nausea", "diarrhea", "heartburn", "indigestion", "stomach ache", "traveler's diarrhea"],
  uses: ["Upset stomach, indigestion, and nausea", "Heartburn", "Diarrhea"],
  otcSwaps: [
    { name: "Calcium carbonate (Tums)", detail: "For heartburn and indigestion only." },
    { name: "Loperamide (Imodium)", detail: "For diarrhea only." },
    { name: "Oral rehydration solution", detail: "To replace fluids lost to vomiting or diarrhea." }
  ],
  plants: [
    { plantId: "ginger", name: "Ginger", prep: "Fresh ginger tea", note: "Traditional for nausea and upset stomach." },
    { plantId: "peppermint", name: "Peppermint", prep: "Leaf infusion", note: "Eases gas and stomach cramps. Avoid if you have bad acid reflux, because mint can relax the valve at the top of the stomach." },
    { plantId: "chamomile", name: "Chamomile", prep: "Flower infusion", note: "Gentle for upset stomach and cramping." }
  ],
  supportive: ["Sip clear fluids slowly.", "Eat small, bland meals.", "Avoid alcohol, caffeine, spicy, and fatty foods.", "Rest upright after eating for heartburn."],
  warnings: ["Contains a salicylate related to aspirin. Do not give to children or teenagers recovering from flu or chickenpox (Reye's syndrome).", "Avoid if allergic to aspirin or taking blood thinners.", "May turn the tongue or stool black. This is harmless and temporary.", "Stop if you hear ringing in the ears."]
},
{
  id: "antacids",
  generic: "Calcium carbonate / Antacids",
  brands: ["Tums", "Rolaids", "Maalox", "Mylanta"],
  category: "Digestive",
  aliases: ["tums", "rolaids", "maalox", "mylanta", "heartburn", "acid reflux", "indigestion", "sour stomach", "antacid", "gerd"],
  uses: ["Heartburn", "Sour stomach and acid indigestion"],
  otcSwaps: [
    { name: "Other antacids (Maalox, Mylanta, Rolaids)", detail: "Magnesium or aluminum based antacids work similarly. Magnesium can loosen stools, aluminum can cause constipation." },
    { name: "Famotidine (Pepcid AC)", detail: "Reduces acid production for longer, about 12 hours." },
    { name: "Bismuth subsalicylate (Pepto-Bismol)", detail: "For indigestion and upset stomach." }
  ],
  plants: [
    { plantId: "slippery-elm", name: "Slippery elm", prep: "Inner bark powder mixed with water", note: "Coats and soothes the throat and stomach. Traditional for heartburn." },
    { plantId: "chamomile", name: "Chamomile", prep: "Flower infusion after meals", note: "Gentle soothing tea." },
    { plantId: "ginger", name: "Ginger", prep: "Mild ginger tea", note: "Helps indigestion for some people, but can worsen reflux in others." },
    { plantId: "baking-soda", name: "Baking soda", prep: "1/2 teaspoon in 1/2 cup water, occasional use only", note: "Neutralizes acid quickly. High in sodium. Not for daily use, high blood pressure, kidney disease, or children." }
  ],
  supportive: ["Eat smaller meals and stop 3 hours before lying down.", "Raise the head of the bed 6 to 8 inches.", "Avoid trigger foods: spicy, fatty, chocolate, coffee, alcohol, tomato, mint.", "Loosen tight clothing around the waist.", "Do not lie flat right after eating."],
  warnings: ["Chest pain that spreads to the arm, jaw, or back, or comes with sweating or shortness of breath, can be a heart attack. Get emergency help.", "Calcium carbonate can interfere with some prescription medicines. Separate by 2 hours.", "Check kidney disease cautions on the label."]
},
{
  id: "triple-antibiotic",
  generic: "Triple antibiotic ointment (bacitracin, neomycin, polymyxin B)",
  brands: ["Neosporin", "Triple Antibiotic"],
  category: "Skin and wounds",
  aliases: ["neosporin", "antibiotic ointment", "bacitracin", "polysporin", "cut", "scrape", "wound", "infection", "minor burn"],
  uses: ["Preventing infection in minor cuts, scrapes, and burns"],
  otcSwaps: [
    { name: "Bacitracin or Polysporin (bacitracin plus polymyxin)", detail: "Good swaps if someone is allergic to neomycin, which is a common cause of rashes from triple antibiotic ointment." },
    { name: "Plain petroleum jelly (Vaseline)", detail: "Studies show plain petroleum jelly keeps minor wounds moist and protected about as well as antibiotic ointment for most people." },
    { name: "Povidone-iodine (Betadine)", detail: "Antiseptic for cleaning around wounds." }
  ],
  plants: [
    { plantId: "raw-honey", name: "Raw honey", prep: "Thin layer on a cleaned wound, covered", note: "Traditional wound dressing with natural antibacterial properties. Use medical-grade honey when available. Never give honey to babies under 1 year (by mouth)." },
    { plantId: "calendula", name: "Calendula", prep: "Infused oil or salve", note: "Traditional skin-healing salve for minor cuts and scrapes." },
    { plantId: "yarrow", name: "Yarrow", prep: "Crushed fresh leaf poultice", note: "Traditional first aid for minor bleeding cuts. Clean the wound first." },
    { plantId: "plantain", name: "Plantain leaf", prep: "Chewed or crushed leaf poultice", note: "Traditional soothing dressing for scrapes and bites." },
    { plantId: "white-pine", name: "Pine resin", prep: "Warmed resin salve", note: "Sticky resin has traditional antiseptic use on small wounds." }
  ],
  supportive: ["Wash the wound with clean running water and mild soap.", "Remove dirt and debris with clean tweezers.", "Cover with a clean bandage and change it daily or when wet or dirty.", "Watch for infection: increasing redness, warmth, swelling, pus, red streaks, or fever."],
  warnings: ["Stop using if a rash or itching develops at the site (possible neomycin allergy).", "Ointment does not replace cleaning.", "Deep, gaping, dirty, or bite wounds need medical care and possibly stitches or a tetanus shot."]
},
{
  id: "hydrocortisone",
  generic: "Hydrocortisone cream 1%",
  brands: ["Cortizone-10", "Cortaid"],
  category: "Skin and wounds",
  aliases: ["cortisone", "cortizone", "cortaid", "itch cream", "anti itch", "rash", "poison ivy", "eczema", "bug bite", "insect bite", "itchy skin"],
  uses: ["Itching and redness from insect bites, poison ivy, eczema, and minor rashes"],
  otcSwaps: [
    { name: "Diphenhydramine cream or oral antihistamine", detail: "For itching. Oral diphenhydramine helps at night." },
    { name: "Calamine lotion", detail: "Dries and soothes poison ivy and insect bites." },
    { name: "Colloidal oatmeal bath (Aveeno)", detail: "Soothes widespread itching." }
  ],
  plants: [
    { plantId: "jewelweed", name: "Jewelweed", prep: "Crushed fresh stems rubbed on skin", note: "Traditional poison ivy and itch remedy that grows in the Midwest." },
    { plantId: "plantain", name: "Plantain leaf", prep: "Crushed leaf poultice", note: "Traditional soothing poultice for bites and stings." },
    { plantId: "witch-hazel", name: "Witch hazel", prep: "Cooled decoction as a compress", note: "Astringent that reduces itching." },
    { plantId: "calendula", name: "Calendula", prep: "Infused oil or salve", note: "Soothes irritated skin." },
    { plantId: "baking-soda", name: "Baking soda or oatmeal", prep: "Paste or lukewarm bath", note: "Pantry itch relief." }
  ],
  supportive: ["Wash the area with soap and cool water as soon as possible after poison ivy exposure. Also wash clothes, tools, and pet fur.", "Cool, wet compresses for 15 to 30 minutes.", "Keep nails short.", "Wear loose clothing."],
  warnings: ["Do not use on infected skin, open wounds, or for more than 7 days without advice.", "Do not use on the face or groin for long periods.", "If a rash spreads to the eyes, mouth, or genitals, or covers a large area, seek medical care.", "Trouble breathing or swelling of the face after a bite or sting is an emergency."]
},
{
  id: "dextromethorphan",
  generic: "Dextromethorphan (cough suppressant)",
  brands: ["Robitussin DM", "Delsym", "DayQuil Cough"],
  category: "Cold and cough",
  aliases: ["robitussin", "delsym", "dm", "cough", "cough syrup", "dry cough", "night cough", "cold"],
  uses: ["Dry, hacking cough", "Cough that keeps you from sleeping"],
  otcSwaps: [
    { name: "Honey (for anyone over 1 year old)", detail: "Research shows honey can calm coughs about as well as some cough syrups. 1 to 2 teaspoons as needed, or in warm tea." },
    { name: "Cough drops or hard candy", detail: "Soothe the throat and trigger saliva that calms coughing." },
    { name: "Guaifenesin (Mucinex)", detail: "For a wet, chesty cough with mucus, thins mucus so it can be coughed up." }
  ],
  plants: [
    { plantId: "raw-honey", name: "Honey", prep: "1 to 2 teaspoons, plain or in warm tea", note: "Well-supported home remedy for cough. Never give to babies under 1." },
    { plantId: "slippery-elm", name: "Slippery elm", prep: "Inner bark tea or lozenge", note: "Coats and soothes an irritated throat." },
    { plantId: "mullein", name: "Common mullein", prep: "Strained leaf or flower infusion", note: "Traditional for coughs. Must be strained through cloth to remove tiny irritating hairs." },
    { plantId: "white-pine", name: "White pine", prep: "Needle tea or steam inhalation", note: "Traditional for chest congestion and cough." },
    { plantId: "peppermint", name: "Peppermint", prep: "Steam inhalation or tea", note: "Menthol opens the feeling of the airways." }
  ],
  supportive: ["Drink warm fluids.", "Breathe steam from a bowl of hot water with a towel over your head (keep a safe distance to avoid burns).", "Use a humidifier or a pan of water near a heat source.", "Sleep with the head raised.", "Salt water gargle for a sore throat."],
  warnings: ["Do not give cough medicine to children under 4 unless directed by a clinician.", "Many products combine several drugs. Check labels to avoid doubling acetaminophen or other ingredients.", "See a clinician for a cough lasting more than 3 weeks, coughing blood, or cough with difficulty breathing."]
},
{
  id: "decongestant",
  generic: "Pseudoephedrine / Phenylephrine (decongestant)",
  brands: ["Sudafed", "Sudafed PE", "Mucinex D"],
  category: "Cold and cough",
  aliases: ["sudafed", "pseudoephedrine", "phenylephrine", "stuffy nose", "congestion", "nasal congestion", "sinus", "blocked nose", "cold"],
  uses: ["Stuffy nose and sinus pressure from colds or allergies"],
  otcSwaps: [
    { name: "Pseudoephedrine vs phenylephrine", detail: "Pseudoephedrine (behind the pharmacy counter) works. Oral phenylephrine (Sudafed PE) was found ineffective by an FDA advisory panel in 2023. Choose pseudoephedrine or a nasal spray." },
    { name: "Oxymetazoline nasal spray (Afrin)", detail: "Fast relief. Do not use more than 3 days in a row, or rebound congestion occurs." },
    { name: "Saline nasal spray or rinse", detail: "Safe for all ages, no drug effects." },
    { name: "Cetirizine or loratadine", detail: "If congestion is from allergies." }
  ],
  plants: [
    { plantId: "peppermint", name: "Peppermint", prep: "Steam inhalation or tea", note: "Menthol gives a cooling, open feeling." },
    { plantId: "white-pine", name: "White pine", prep: "Needle steam inhalation", note: "Traditional for congestion." },
    { plantId: "ginger", name: "Ginger", prep: "Hot ginger tea", note: "Warm fluids and steam help loosen mucus." },
    { plantId: "salt", name: "Salt water", prep: "Saline rinse or gargle", note: "Clears nasal passages." }
  ],
  supportive: ["Steam inhalation.", "Warm compress over the sinuses.", "Drink plenty of fluids.", "Sleep with the head raised.", "Use a saline rinse made with boiled, distilled, or sterile water only."],
  warnings: ["Pseudoephedrine can raise blood pressure and heart rate and cause jitteriness or trouble sleeping. Avoid with high blood pressure, heart disease, thyroid disease, or prostate problems unless a clinician approves.", "Avoid mixing with MAOI antidepressants."]
},
{
  id: "guaifenesin",
  generic: "Guaifenesin (expectorant)",
  brands: ["Mucinex", "Robitussin Chest Congestion"],
  category: "Cold and cough",
  aliases: ["mucinex", "expectorant", "chest congestion", "phlegm", "mucus", "wet cough", "chesty cough"],
  uses: ["Loosening mucus in a wet, chesty cough"],
  otcSwaps: [
    { name: "Store-brand guaifenesin", detail: "Same drug, same strength. Check the label for mg per dose." },
    { name: "Honey and warm fluids", detail: "Supportive relief for cough." }
  ],
  plants: [
    { plantId: "mullein", name: "Common mullein", prep: "Strained leaf infusion", note: "Traditional expectorant." },
    { plantId: "white-pine", name: "White pine", prep: "Needle tea, bark decoction, or steam", note: "Traditional for chest congestion." },
    { plantId: "ginger", name: "Ginger", prep: "Hot tea", note: "Warming and soothing." }
  ],
  supportive: ["Drink lots of water. Hydration thins mucus better than most medicines.", "Steam inhalation.", "Gentle chest tapping (postural drainage) for children.", "Stay active if able to help clear the chest."],
  warnings: ["Check combination products for duplicated ingredients.", "A cough with shortness of breath, chest pain, or high fever needs medical care."]
},
{
  id: "antiseptics",
  generic: "Antiseptics: rubbing alcohol, hydrogen peroxide, povidone-iodine",
  brands: ["Isopropyl alcohol", "Hydrogen peroxide", "Betadine"],
  category: "Skin and wounds",
  aliases: ["rubbing alcohol", "isopropyl", "hydrogen peroxide", "peroxide", "betadine", "iodine", "povidone", "antiseptic", "disinfect", "clean wound", "sanitize"],
  uses: ["Cleaning skin around wounds", "Disinfecting tools like tweezers", "Hand sanitizing when soap and water are not available (alcohol 60% or more)"],
  otcSwaps: [
    { name: "Soap and clean running water", detail: "The best wound cleaner in most cases. Plain clean water is better than harsh antiseptics inside a wound." },
    { name: "Povidone-iodine diluted to the color of weak tea", detail: "Gentler on tissue than full-strength peroxide or alcohol." },
    { name: "Boiled and cooled water", detail: "If no clean water is available, boil water and let it cool before rinsing wounds." }
  ],
  plants: [
    { plantId: "salt", name: "Salt water", prep: "About 1 teaspoon salt per 2 cups boiled and cooled water", note: "Mild rinse for wounds and gargling." },
    { plantId: "white-pine", name: "Pine resin", prep: "Salve", note: "Traditional antiseptic." },
    { plantId: "yarrow", name: "Yarrow", prep: "Strong cooled infusion as a wash", note: "Traditional wound wash." },
    { plantId: "garlic", name: "Garlic", prep: "Do not put raw garlic in wounds", note: "Raw garlic can burn skin. Use food only." }
  ],
  supportive: ["Rinse wounds with plenty of clean water.", "Clean tweezers or needles with alcohol or by heating and cooling before use.", "Wash hands before and after wound care."],
  warnings: ["Do not pour full-strength hydrogen peroxide or alcohol deep into wounds. They can damage healing tissue.", "Never drink hydrogen peroxide or rubbing alcohol.", "Keep alcohol away from flames. It is very flammable.", "Do not mix bleach with peroxide, alcohol, or ammonia."]
},
{
  id: "oral-rehydration",
  generic: "Oral rehydration salts / solution (ORS)",
  brands: ["Pedialyte", "Liquid I.V.", "DripDrop", "WHO ORS packets"],
  category: "Hydration",
  aliases: ["pedialyte", "liquid iv", "ors", "electrolytes", "rehydration", "dehydration", "dehydrated", "diarrhea", "vomiting", "heat exhaustion", "gatorade", "sports drink"],
  uses: ["Replacing fluids and salts lost to diarrhea, vomiting, fever, or heavy sweating"],
  otcSwaps: [
    { name: "WHO homemade ORS", detail: "1 liter clean water, 6 level teaspoons sugar, 1/2 level teaspoon salt. Use the ORS calculator in Tools." },
    { name: "Sports drinks", detail: "Better than plain water in a pinch, but usually too much sugar and too little salt for serious diarrhea. Dilute with an equal amount of water." },
    { name: "Broth and diluted juice", detail: "Broth supplies salt. Juice supplies some sugar and potassium." }
  ],
  plants: [
    { plantId: "salt", name: "Salt and sugar", prep: "Homemade ORS", note: "The pantry ingredients for rehydration solution." },
    { plantId: "peppermint", name: "Peppermint or chamomile tea", prep: "Weak infusion, slightly sweetened, with a pinch of salt", note: "Helps people who cannot keep plain water down. Not a full replacement for ORS." },
    { plantId: "ginger", name: "Ginger", prep: "Weak tea", note: "May ease nausea so fluids stay down." }
  ],
  supportive: ["Give small sips every few minutes instead of large gulps.", "If vomiting, wait 10 minutes, then start with 1 teaspoon every minute and slowly increase.", "Continue breastfeeding infants.", "Watch urine: dark urine or no urine for 6 to 8 hours means more fluids are needed."],
  warnings: ["Measure carefully. Too much salt is dangerous, especially for infants.", "Use clean (boiled, treated, or bottled) water.", "Use homemade solution within 24 hours.", "Severe dehydration (lethargy, sunken eyes, no tears, no urine) needs urgent medical care."]
},
{
  id: "antifungal",
  generic: "Antifungal cream (clotrimazole, miconazole, tolnaftate, terbinafine)",
  brands: ["Lotrimin", "Lotrimin AF", "Tinactin", "Lamisil AT", "Micatin"],
  category: "Skin and wounds",
  aliases: ["lotrimin", "tinactin", "lamisil", "clotrimazole", "miconazole", "tolnaftate", "athlete's foot", "athletes foot", "ringworm", "jock itch", "fungus", "yeast"],
  uses: ["Athlete's foot", "Jock itch", "Ringworm"],
  otcSwaps: [
    { name: "Any other OTC antifungal", detail: "Terbinafine (Lamisil AT) often works faster. Clotrimazole, miconazole, and tolnaftate also work. Keep using for 1 to 2 weeks after the skin looks healed." },
    { name: "Undecylenic acid", detail: "Older OTC antifungal found in some foot products." }
  ],
  plants: [
    { plantId: "garlic", name: "Garlic", prep: "Not on broken skin", note: "Garlic has lab-shown antifungal activity, but raw garlic on skin can cause chemical burns. Not recommended on irritated skin." },
    { plantId: "salt", name: "Salt water soaks", prep: "Soak feet in warm salty water, then dry thoroughly", note: "Helps keep feet dry and clean. Supportive only." },
    { plantId: "baking-soda", name: "Baking soda", prep: "Sprinkle in shoes and socks", note: "Helps keep feet dry and reduces odor." }
  ],
  supportive: ["Keep the area clean and completely dry.", "Change socks daily, choose cotton or wool.", "Alternate pairs of shoes so each dries out.", "Wear sandals in shared showers.", "Do not share towels.", "Wash clothes and towels in hot water."],
  warnings: ["See a clinician if the rash does not improve in 2 to 4 weeks, spreads, or is on the scalp (scalp ringworm needs oral medicine).", "People with diabetes should get foot infections checked early."]
},
{
  id: "topical-pain-burn",
  generic: "Topical burn and pain gel (lidocaine, benzocaine)",
  brands: ["Solarcaine", "Aspercreme with Lidocaine", "Orajel (mouth)"],
  category: "Skin and wounds",
  aliases: ["lidocaine", "benzocaine", "solarcaine", "aspercreme", "orajel", "sunburn", "burn gel", "numbing", "aloe", "toothache"],
  uses: ["Pain from minor burns and sunburn", "Minor skin pain and itching", "Toothache (oral benzocaine gels)"],
  otcSwaps: [
    { name: "Aloe vera gel", detail: "Soothes and cools minor burns and sunburn." },
    { name: "Ibuprofen or acetaminophen", detail: "Oral pain relief for burns." },
    { name: "Cool running water", detail: "The best first treatment for any burn: 20 minutes of cool running water." }
  ],
  plants: [
    { plantId: "aloe", name: "Aloe vera", prep: "Fresh inner gel from a leaf", note: "Traditional cooling gel for minor burns." },
    { plantId: "calendula", name: "Calendula", prep: "Cooled infusion compress or salve", note: "Use only after the burn has cooled and on unbroken blisters." },
    { plantId: "raw-honey", name: "Honey", prep: "Thin layer on minor burns, covered", note: "Traditional burn dressing after cooling." },
    { plantId: "witch-hazel", name: "Witch hazel", prep: "Cool compress", note: "Soothing for sunburn on intact skin." }
  ],
  supportive: ["Cool the burn under cool running water for 20 minutes.", "Remove rings and tight items before swelling starts.", "Cover loosely with plastic wrap or a clean non-stick dressing.", "Do not pop blisters."],
  warnings: ["Do not put ice directly on a burn.", "Do not use butter, grease, or oils on fresh burns.", "Benzocaine products can rarely cause a serious blood condition. Do not use oral benzocaine in children under 2.", "Burns that are large, deep, or on the face, hands, feet, genitals, or joints need medical care."]
},
{
  id: "saline-wash",
  generic: "Saline solution (eye wash, wound wash, nasal rinse)",
  brands: ["Saline wound wash", "Contact lens saline", "NeilMed", "Simply Saline"],
  category: "Wounds and eyes",
  aliases: ["saline", "eye wash", "eyewash", "wound wash", "nasal rinse", "neti pot", "something in eye", "eye irritation", "contact lens"],
  uses: ["Flushing dirt or chemicals from eyes", "Rinsing wounds", "Clearing the nose"],
  otcSwaps: [
    { name: "Homemade saline", detail: "Mix about 1 teaspoon of non-iodized salt into 2 cups (500 mL) of boiled and cooled water for wound rinsing. For eyes, use sterile commercial saline if possible." },
    { name: "Clean drinking water", detail: "Acceptable for flushing eyes or wounds when saline is unavailable. Flush for at least 15 minutes for chemical splashes." },
    { name: "Contact lens saline", detail: "Sterile, suitable for eyes." }
  ],
  plants: [
    { plantId: "salt", name: "Salt", prep: "Homemade saline with boiled and cooled water", note: "See the salt pantry entry." },
    { plantId: "chamomile", name: "Chamomile", prep: "Cooled, well-strained infusion as a compress on closed eyelids", note: "Traditional soothing compress. Never pour unsterile plant tea into the eye itself." }
  ],
  supportive: ["Wash hands first.", "Tilt the head so rinse water drains away from the other eye.", "For chemicals, remove contact lenses and flush continuously for at least 15 minutes, then seek medical care."],
  warnings: ["Never use homemade salt water in a neti pot with tap water that has not been boiled, distilled, or filtered (1 micron or smaller). Rare but deadly amoeba infections have occurred.", "Eye injuries with vision changes, embedded objects, or cuts to the eyeball need emergency care. Do not remove embedded objects."]
}
];

FieldGuide Offline: Survival and Emergency Reference
====================================================

WHAT THIS IS
A survival and emergency reference that works with no internet.
It covers emergency first aid, alternatives for common over-the-counter
medicines, Midwest and North American plant medicine, fire without matches,
water and shelter, knots and lashings, long-term food storage and
shelf-stable recipes, go bag and bug-out packing, sanitation and hygiene,
home utility shutoffs and safe heating, communications and emergency radio,
navigation without GPS, Midwest severe weather playbooks, a printable family
emergency info card, and a few calculators. Plant pages, knot guides, and the
stings, bites, and plant rashes picture guide include photos, which are
stored in the "images" folder.

HOW TO OPEN IT
1. Plug this USB drive into any Windows, Mac, or Linux computer.
2. Open the "Survival-Guide" folder.
3. Double-click "Survival Guide.html". It opens in your web browser
   (Chrome, Edge, Safari, or Firefox).
4. If it opens in the wrong program, right-click "Survival Guide.html",
   choose "Open with", and pick your web browser.

No installation, no internet, and no administrator password are needed.
Keep all the files together in this folder. The "data" folder must stay
next to "Survival Guide.html".

ON A PHONE OR TABLET
Many phones cannot open web pages directly from a USB drive.
On a computer it always works. If you want it on a phone, copy the folder
to the phone and open "Survival Guide.html" with a browser app that can read local files.

HOW TO USE IT IN AN EMERGENCY
- The Home screen has big red buttons under "Need Help Right Now?".
  Tap the emergency to get numbered steps. Check off each step as you do it.
- Use the search bar at the top to look up anything: a medicine name
  (brand or generic, even if misspelled, like "ibprophen"), a symptom
  like "headache", a plant, or a skill like "bow drill".
- Use the tabs to browse. The tabs are grouped so they fit on screen
  without sideways scrolling:
  - Home / Emergency
  - Health: OTC Alternatives, First Aid, Plant Medicine
  - Skills: Fire, Water & Shelter, Knots, Navigation
  - Preparedness: Go Bag, Food Storage, Sanitation, Utilities & Heating,
    Comms & Radio, Severe Weather, Family Card
  - Calculators & Tools
  The Home screen also lists every section in the same groups.
- Tap or click any plant, look-alike, or knot picture to enlarge it.
- Food Storage & Recipes has planning guides, a Food Storage Planner
  Calculator (adults, kids, and days), and 10 balanced recipes.

DISPLAY OPTIONS (top right)
- Light, Dark, or Night Red. Night Red keeps the screen dim and red
  so it does not ruin your night vision.
- Text size: normal "A" or large "A".
Your choices are remembered on that computer when the browser allows it.

CALCULATORS AND TOOLS
- Bleach Water Purification Calculator: enter how much water you have
  to see how many drops of unscented bleach to add.
- Oral Rehydration Solution Mixer: enter an amount of clean water to see
  how much salt and sugar to add for a rehydration drink.
- Emergency Go-Bag Checklist: a packing list you can check off. It now includes a
  Defense & Firearms group: rifle + ammo, handgun + ammo, and hearing
  and eye protection (only if trained and lawful).

NEW SECTIONS (PHASE 3)
- Go Bag: how to choose and pack a 72-hour go bag, a pack weight check,
  a tiered packing checklist you can check off (saved on the device),
  and a Security, Firearms, and Ammo Packing guide.
- Sanitation: two-bucket emergency toilet, latrine siting, handwashing
  stations and greywater, CDC bleach disinfection ratios for surfaces,
  and hygiene when water is scarce.
- Utilities & Heating: gas, water, and electrical shutoffs, preventing
  burst pipes, safe indoor heating and carbon monoxide, generator safety.
- Comms & Radio: NOAA Weather Radio frequencies, FRS/GMRS walkie-talkies,
  emergency listening frequencies, and a family communication and
  rally-point plan.
- Navigation: compass basics, finding direction without a compass,
  estimating remaining daylight, and the STOP rule if you are lost.
- Severe Weather: tornado, winter ice storm and blackout, and flooding
  playbooks.
- Family Card: fill in family medical details, contacts, shutoff
  locations, and rally points. Entries are saved on the device. Print
  the card filled in or blank, or clear it.
- First Aid, Allergic Reaction / Stings page: a picture guide to stings
  vs. bites (bee and wasp stings, tick bites and Lyme rash, brown recluse
  and black widow, mosquito, chigger, and flea bites) and common plant
  rashes (poison ivy, stinging nettle, wild parsnip and giant hogweed).
- Plant Medicine: added Milk Thistle, with a bull thistle look-alike
  comparison.

IMPORTANT SAFETY NOTES
- This guide is general information. It is not a substitute for trained
  medical care. Call 911 or your local emergency number whenever you can.
- Never eat or use a wild plant unless you are 100% sure what it is.
  Read the red "Toxic Look-Alikes" box on every plant page.
- Plant remedies are usually milder than medicine. They are a backup,
  not an equal replacement.

FILES
"Survival Guide.html"  Open this file.
styles.css        Appearance.
app.js            App logic, search, and calculators.
phase3.js         Logic for the Phase 3 sections and family card.
data/             Content for each section.
images/           Plant, look-alike, knot, bite, and rash pictures.
README.txt        This file.

HOW TO UPDATE THIS USB DRIVE
If you were given this USB drive and want the latest version, connect the
computer to the internet and run the updater for your system. No Git and no
extra software are needed. The updater downloads the latest files from the
FieldGuide Offline repository on GitHub and replaces the guide files in this
folder. The guide itself stays 100% offline during normal use. Only the
updater goes online, and only when you run it.

- Windows: double-click "Update-FieldGuide.bat".
- Mac: double-click "Update-FieldGuide.command". The first time on a Mac,
  if macOS asks for permission, right-click the file, choose Open, then
  click Open again. You can also open Terminal, go to this folder, and run:
  bash update-fieldguide.sh
- Linux: open Terminal in this folder and run:
  ./update-fieldguide.sh
  or: bash update-fieldguide.sh

When it finishes, a message says whether the update worked. If the download
fails, your existing files are left unchanged. Check the internet connection
and try again. The GitHub repository must be public for this no-login update.

FILES ADDED FOR UPDATES
Update-FieldGuide.bat       Windows updater. Double-click to update.
Update-FieldGuide.command   Mac updater. Double-click to update.
update-fieldguide.sh        Linux updater. Run it from Terminal.

# FieldGuide Offline

FieldGuide Offline is a portable USB emergency and survival web app. Copy the folder onto a USB drive and open it on any Windows, Mac, or Linux computer. The guide runs entirely in the browser with local files.

## Use it offline

1. Copy this repository folder onto a USB drive (or any local folder).
2. Plug the drive into a Windows, Mac, or Linux computer.
3. Open `"Survival Guide.html"` directly in Chrome, Edge, Safari, or Firefox. Double-click the file, or right-click it and choose **Open with** your browser.
4. Keep `"Survival Guide.html"`, `styles.css`, `app.js`, `phase3.js`, `data/`, and `images/` together in the same folder.

Zero internet and zero installs are needed. The app loads its styles, scripts, data, and photos from the same folder as `"Survival Guide.html"`.

JavaScript must be enabled in the browser. On a phone or tablet, copy the folder to the device and open `"Survival Guide.html"` with a browser that can read local files. A computer is the most reliable way to run it from USB.

`README.txt` is the short on-drive guide that ships with the app.

## How to Update a USB Drive

If you already have FieldGuide Offline on a USB drive and want the latest version, connect the computer to the internet and run the updater for your system. No Git and no extra software are needed. The updater downloads the latest files from this repository and replaces the guide files in the folder. The app itself stays 100% offline during normal use. Only the updater goes online, and only when you run it.

- **Windows**: double-click `Update-FieldGuide.bat`.
- **Mac**: double-click `Update-FieldGuide.command`. The first time on a Mac, if macOS asks for permission, right-click the file, choose Open, then click Open again. You can also open Terminal, go to this folder, and run `bash update-fieldguide.sh`.
- **Linux**: open Terminal in this folder and run `./update-fieldguide.sh`.

When it finishes, a message says whether the update worked. If the download fails, your existing files are left unchanged. Check the internet connection and try again. The GitHub repository must be public for this no-login update.

## Major sections

- **Emergency Triage**: numbered steps for urgent situations from the Home screen.
- **OTC Medication Alternatives**: common over-the-counter medicines and backup options.
- **Plant & Pantry Medicine**: useful plants and pantry items, with toxic look-alikes.
- **First Aid**: first aid procedures, including the Stings vs. Bites & Plant Rashes visual guide.
- **Fire Without Matches**: friction, spark, and other fire-starting methods.
- **Water/Shelter/Signaling**: finding and treating water, shelter, and distress signals.
- **Knots**: illustrated knots and lashings.
- **Food Storage & Recipes**: long-term storage planning and shelf-stable recipes.
- **Go Bag & Bug-Out Packing**: 72-hour bag setup, weight checks, and packing lists.
- **Sanitation & Hygiene**: emergency toilets, handwashing, disinfection, and hygiene when water is scarce.
- **Utilities & Safe Heating**: shutoffs, frozen pipes, indoor heating, carbon monoxide, and generators.
- **Comms & Radio**: NOAA Weather Radio, walkie-talkies, listening frequencies, and a family comms plan.
- **Navigation Without GPS**: compass basics, natural direction finding, daylight estimates, and the STOP rule.
- **Midwest Severe Weather**: tornado, ice storm, blackout, and flooding playbooks.
- **Printable Family Emergency Info Card**: medical details, contacts, shutoffs, and rally points.
- **Offline Calculators & Checklists**: bleach water purification, oral rehydration mixing, food storage planning, and go-bag checklists.

Search at the top of the page finds medicines, symptoms, plants, and skills. Light, Dark, and Night Red themes, plus normal or large text, are in the top right.

## Safety

FieldGuide Offline is general emergency information for times when professional help is delayed. Call 911 or your local emergency number whenever you can. Identify any wild plant with certainty before eating or using it, and read the toxic look-alike notes on each plant page.

## Files

| Path | Role |
| --- | --- |
| `"Survival Guide.html"` | Open this file to start the app. |
| `styles.css` | Appearance and themes. |
| `app.js` | App logic, search, and calculators. |
| `phase3.js` | Go bag, sanitation, utilities, comms, navigation, weather, and family card. |
| `data/` | Content for each section. |
| `images/` | Plant, look-alike, knot, bite, and rash photos. |
| `README.txt` | Short offline usage notes for the USB copy. |
| `Update-FieldGuide.bat` | Windows updater. Double-click to update the USB copy. |
| `Update-FieldGuide.command` | Mac updater. Double-click to update the USB copy. |
| `update-fieldguide.sh` | Linux updater. Run it from Terminal to update the USB copy. |

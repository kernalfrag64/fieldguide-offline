// FieldGuide Offline: knots and lashings.
window.SURVIVAL_DATA = window.SURVIVAL_DATA || {};
window.SURVIVAL_DATA.ropeTerms = [
  { term: "Standing part", meaning: "The long, unused part of the rope, away from the end you are working with." },
  { term: "Working end (running end)", meaning: "The free end of the rope that you move to tie the knot." },
  { term: "Bight", meaning: "A U-shaped bend in the rope where the two sides do not cross." },
  { term: "Loop", meaning: "A circle made by crossing the rope over itself." },
  { term: "Turn", meaning: "A loop passed around an object such as a post, ring, or another rope." },
  { term: "Round turn", meaning: "A full wrap around an object, making a complete circle plus a little more." },
  { term: "Hitch", meaning: "A knot that ties a rope to an object, such as a post, tree, or rail. It usually falls apart if the object is removed." },
  { term: "Bend", meaning: "A knot that joins two rope ends together." },
  { term: "Dress the knot", meaning: "Arrange the parts so they lie neatly side by side and are not twisted." },
  { term: "Set (cinch) the knot", meaning: "Pull each part tight so the knot is snug before it takes a load." }
];
window.SURVIVAL_DATA.knots = [
{
  id: "bowline", name: "Bowline", difficulty: "Beginner to Intermediate",
  aliases: ["bow line", "rescue loop", "fixed loop", "king of knots"],
  overview: "The bowline makes a fixed loop at the end of a rope that will not slip or tighten. It is easy to untie even after it has been loaded, which is why it is often called the king of knots.",
  bestUsedFor: ["Making a secure loop around a person for a rescue (around the chest, under the arms)", "Tying a rope to a ring, post, or anchor point", "Securing a line that must be easy to untie later"],
  doNotUseFor: ["Loads that come and go (the knot can shake loose when not under tension; add a backup half hitch or use a figure-eight loop)", "Climbing life-support without training and a backup"],
  steps: [
    { image: "images/knots/bowline-1.jpg", text: "Decide how big the loop should be. Make a small loop (the rabbit hole) in the standing part, with the working end coming up through it." },
    { image: "images/knots/bowline-2.jpg", text: "Check that the small loop is on top and the working end points up through it. The long standing part goes down to the bottom." },
    { image: "images/knots/bowline-3.jpg", text: "Bring the working end up through the small loop (the rabbit comes out of the hole)." },
    { image: "images/knots/bowline-4.jpg", text: "Pass the working end behind the standing part (around the tree), then bring it back down through the small loop (back into the hole)." },
    { image: "images/knots/bowline-5.jpg", text: "Hold the working end and the side of the big loop together, and pull the standing part to tighten. Dress the knot so it looks like a small collar around the standing part, and leave a tail of at least 4 inches. For extra security, tie a backup half hitch with the tail around the loop." }
  ],
  tips: ["Memory phrase: the rabbit comes out of the hole, goes around the tree, and goes back down the hole.", "Tug on the loop and the standing part to make sure it holds before trusting it."],
  credit: "Photos: Wikimedia Commons, As de guia 1 to 5, CC BY-SA 2.5"
},
{
  id: "figure-eight", name: "Figure-Eight Stopper Knot", difficulty: "Beginner",
  aliases: ["figure 8", "stopper knot", "overhand stopper"],
  overview: "A stopper knot keeps the end of a rope from slipping through a hole, pulley, or your hands. The figure-eight is bulkier than an overhand knot and is easier to untie after loading.",
  bestUsedFor: ["Stopping a rope end from pulling through a block, grommet, or harness", "Giving your hand something to grip at the end of a rope", "Keeping the end of a rope from unraveling"],
  doNotUseFor: ["Joining ropes or attaching to objects (use a bend or hitch instead)"],
  steps: [
    { image: "images/knots/figure-eight-1.jpg", text: "Make a loop near the end of the rope, leaving a tail of several inches." },
    { image: "images/knots/figure-eight-2.jpg", text: "Twist the loop so it crosses itself, forming a small loop on top." },
    { image: "images/knots/figure-eight-3.jpg", text: "Bring the working end around behind the standing part." },
    { image: "images/knots/figure-eight-4.jpg", text: "Push the working end through the first loop from front to back." },
    { image: "images/knots/figure-eight-5.jpg", text: "Pull the working end and the standing part in opposite directions to tighten." },
    { image: "images/knots/figure-eight-6.jpg", text: "The finished knot looks like the number 8. Dress it so the strands lie side by side." }
  ],
  tips: ["Leave a tail long enough that it cannot pull back through."],
  credit: "Photos: frames from Wikimedia Commons video Endacht.webm, CC BY-SA 3.0"
},
{
  id: "figure-eight-loop", name: "Figure-Eight on a Bight (Figure-Eight Loop)", difficulty: "Beginner",
  aliases: ["figure 8 loop", "figure eight on a bight", "climbing loop", "fixed loop"],
  overview: "The figure-eight on a bight makes a very strong, secure loop at the end of a doubled rope. It is a standard climbing loop and is less likely to loosen than a bowline when loads change.",
  bestUsedFor: ["Attaching a rope to a carabiner, harness, or anchor", "Making a strong fixed loop for hauling or rescue", "Any loop that will see changing loads"],
  doNotUseFor: ["Tying around something you cannot pass the loop over (tie a retraced figure-eight instead)", "Ropes that must be untied quickly after heavy loading (it can be hard to untie)"],
  steps: [
    { image: "images/knots/figure-eight-loop-1.jpg", text: "Fold the end of the rope back on itself to make a bight (a doubled section). The size of the bight decides how big the final loop will be." },
    { image: "images/knots/figure-eight-loop-2.jpg", text: "Treat the doubled rope like a single rope. Make a loop in the doubled rope." },
    { image: "images/knots/figure-eight-loop-3.jpg", text: "Wrap the bight around behind the standing part." },
    { image: "images/knots/figure-eight-loop-4.jpg", text: "Bring the bight to the front and push it through the first loop." },
    { image: "images/knots/figure-eight-loop-5.jpg", text: "Pull the bight (the loop) and the standing part in opposite directions to tighten." },
    { image: "images/knots/figure-eight-loop-6.jpg", text: "The finished knot has a fixed loop and an 8 shape. Dress it so the doubled strands run side by side without crossing." }
  ],
  tips: ["Check that both strands of the doubled rope follow the same path through the knot."],
  credit: "Photos: frames from Wikimedia Commons video Achterknoten (Schlaufe).webm, CC BY-SA 3.0"
},
{
  id: "taut-line-hitch", name: "Taut-Line Hitch", difficulty: "Intermediate",
  aliases: ["tent line hitch", "guy line hitch", "adjustable hitch", "midshipman's hitch"],
  overview: "The taut-line hitch is an adjustable hitch used on tent guy lines. It grips the standing part under tension but can be slid along the rope to tighten or loosen the line.",
  bestUsedFor: ["Tightening tent guy lines and tarps", "Adjustable clotheslines", "Any line that needs to be tightened or loosened without retying"],
  doNotUseFor: ["Life support or climbing", "Very slippery or stiff rope, where it may slide (use a midshipman's hitch or add turns)"],
  steps: [
    { image: "images/knots/taut-line-hitch-1.jpg", text: "Pass the working end around the anchor (tent stake or tree) and bring it back alongside the standing part. Wrap the working end around the standing part, inside the loop, twice, working toward the anchor (panels 1 to 3). Then make one more turn around the standing part outside the loop, on the side away from the anchor (panel 4)." },
    { image: "images/knots/taut-line-hitch-2.jpg", text: "Pull the knot snug and slide the whole knot along the standing part to adjust tension. The two inside turns grip the rope; the outside turn locks it." }
  ],
  tips: ["If the hitch slips, add a third inside turn, or tie the midshipman's hitch, which puts a half hitch outside instead.", "Keep the rope under light tension so the hitch grips."],
  credit: "Photos: Wikimedia Commons, TautlineHitch-ABOK-1799 and Taut Line Hitch Final, CC BY-SA 2.5 and CC BY-SA 3.0"
},
{
  id: "clove-hitch", name: "Clove Hitch", difficulty: "Beginner",
  aliases: ["mastwurf", "post hitch", "lashing start"],
  overview: "The clove hitch is a quick hitch for tying a rope to a post, pole, or tree. It is fast to tie and adjust, and it is the usual starting and finishing knot for lashings.",
  bestUsedFor: ["Starting and finishing a lashing", "Temporarily tying a rope to a post or rail", "Securing the end of a line where it can be checked often"],
  doNotUseFor: ["Critical loads left unattended (it can slip or work loose, especially if the load changes direction; back it up with two half hitches)", "Life support"],
  steps: [
    { image: "images/knots/clove-hitch-1.jpg", text: "The diagram shows three stages. Stage 1: pass the rope around the pole once, crossing the standing part. Stage 2: go around the pole a second time and tuck the working end under the second turn, so it comes out between the two turns. Stage 3: pull both ends to tighten. You can also make two loops in your hands, drop the second loop over the first, and slide both over the end of a post." }
  ],
  tips: ["Keep tension on the rope; the clove hitch holds best under a steady pull.", "For a more secure hold, finish with a half hitch around the standing part."],
  credit: "Diagram: Wikimedia Commons, Mastwurf Binden, GFDL"
},
{
  id: "two-half-hitches", name: "Two Half Hitches", difficulty: "Beginner",
  aliases: ["half hitch", "tie to post", "mooring hitch"],
  overview: "Two half hitches tie a rope to a post, ring, or tree. A half hitch is simply an overhand knot tied around the standing part. Two of them together hold well and are easy to learn.",
  bestUsedFor: ["Tying a rope to a post, ring, or tree", "Securing a line that will stay under steady tension", "Backing up other knots"],
  doNotUseFor: ["Loads that jerk or change direction repeatedly without checking", "Very slippery synthetic cord, where it may need an extra hitch"],
  steps: [
    { image: "images/knots/two-half-hitches-1.jpg", text: "Pass the rope around the post or through the ring. Bring the working end around the standing part and through the loop it made. This is the first half hitch." },
    { image: "images/knots/two-half-hitches-2.jpg", text: "Pull the first half hitch snug against the post." },
    { image: "images/knots/two-half-hitches-3.jpg", text: "Tie a second half hitch the same way, right next to the first, going in the same direction. Pull tight. The two hitches together form a clove hitch around the standing part." }
  ],
  tips: ["Make both half hitches in the same direction so they sit neatly together.", "For heavy loads, start with a round turn around the post before tying the hitches (round turn and two half hitches)."],
  credit: "Photos: Wikimedia Commons, Two half hitches 1 to 3, Public domain"
},
{
  id: "sheet-bend", name: "Sheet Bend", difficulty: "Beginner",
  aliases: ["becket bend", "join ropes", "tie two ropes together", "weaver's knot"],
  overview: "The sheet bend joins two ropes, even ropes of different thickness. It is more secure than a square knot for joining ropes.",
  bestUsedFor: ["Joining two ropes to make a longer line", "Joining ropes of different sizes", "Attaching a rope to a loop or eye"],
  doNotUseFor: ["Climbing or life-support joins without a proper, inspected knot and backup", "Very slippery rope, where the double sheet bend is better"],
  steps: [
    { image: "images/knots/sheet-bend-1.jpg", text: "Make a bight (a U-shaped bend) in the end of the thicker rope." },
    { image: "images/knots/sheet-bend-2.jpg", text: "Pass the thinner rope up through the bight from underneath." },
    { image: "images/knots/sheet-bend-3.jpg", text: "Take the thinner rope around behind both parts of the bight." },
    { image: "images/knots/sheet-bend-4.jpg", text: "Tuck the thinner rope under itself where it came through the bight. Pull all four ends to tighten. Both working ends should come out on the same side of the knot." }
  ],
  tips: ["The thicker rope forms the bight.", "For slippery or unequal ropes, pass the thinner rope around the bight twice (double sheet bend)."],
  credit: "Photos: Wikimedia Commons, Barb. Schotstek 14 to 17, CC BY-SA 4.0"
},
{
  id: "square-knot", name: "Square Knot (Reef Knot)", difficulty: "Beginner",
  aliases: ["reef knot", "tie bandage", "flat knot"],
  overview: "The square knot joins two ends of the same rope or cord, such as the ends of a bandage or a bundle. It lies flat. It is not safe for joining two separate ropes that carry a load.",
  bestUsedFor: ["Tying bandages and slings", "Tying bundles, packages, and shoelaces", "Joining the two ends of one rope around an object"],
  doNotUseFor: ["Joining two ropes that carry weight (it can capsize and spill; use a sheet bend)", "Any life-support or critical load"],
  steps: [
    { image: "images/knots/square-knot-1.jpg", text: "Left panel: cross the left end over the right end and tuck it under. Middle panel: now cross the right end over the left end and tuck it under. The rule is right over left, then left over right. Right panel: pull all four ends tight. A correct square knot is flat and symmetric, with each working end lying next to its own standing part." }
  ],
  tips: ["If the ends come out crossed and the knot twists into a loop shape, you tied a granny knot, which slips. Untie and redo it.", "If you pull one standing part, a square knot can spill into a slip knot. Do not use it for loads."],
  credit: "Diagram: Wikimedia Commons, direct square knot tying diagram, CC0"
},
{
  id: "truckers-hitch", name: "Trucker's Hitch", difficulty: "Intermediate",
  aliases: ["truckers hitch", "rope tackle", "tie down", "load securing", "dolly knot"],
  overview: "The trucker's hitch makes a loop in the middle of a rope that works like a pulley. It lets you pull a line very tight, which is useful for securing loads, tarps, and ridgelines.",
  bestUsedFor: ["Tying down loads on a truck, trailer, or sled", "Tightening tarp ridgelines and shelter lines", "Pulling a line tight between two points"],
  doNotUseFor: ["Life support", "Weak rope or anchor points that cannot handle the extra force you can apply"],
  steps: [
    { image: "images/knots/truckers-hitch-1.jpg", text: "Tie the fixed end of the rope to one anchor. Make a bight (a loop) in the standing part where you want the pulley loop." },
    { image: "images/knots/truckers-hitch-2.jpg", text: "Twist the bight to start a slip loop (the dolly knot shown is one easy way to make the loop)." },
    { image: "images/knots/truckers-hitch-3.jpg", text: "Pull a bight of the rope through the twist to form the loop." },
    { image: "images/knots/truckers-hitch-4.jpg", text: "Tighten the twist around the base of the new loop." },
    { image: "images/knots/truckers-hitch-5.jpg", text: "The loop is now formed in the middle of the rope. A figure-eight loop or an alpine butterfly also works and is stronger." },
    { image: "images/knots/truckers-hitch-6.jpg", text: "Check the loop: it should hold its shape when pulled but release when you pull the slipped end." },
    { image: "images/knots/truckers-hitch-7.jpg", text: "Pass the working end around the second anchor and back through the loop. Pull on the working end to tighten the line like a pulley. When tight, lock it off with two half hitches around the standing part, right below the loop." }
  ],
  tips: ["A slip loop releases quickly after use; for long-term or heavy loads, use a fixed loop.", "Do not over-tighten thin rope; the pulley effect multiplies your pull."],
  credit: "Photos: Wikimedia Commons, Barb.02 to Barb.07 English Trucker's Hitch (Dolly Knot), CC BY-SA 4.0; Seilspanner, Public domain"
},
{
  id: "timber-hitch", name: "Timber Hitch", difficulty: "Beginner",
  aliases: ["drag logs", "log hitch"],
  overview: "The timber hitch attaches a rope to a log or pole so it can be dragged or lifted. It tightens under load and is easy to undo when the load is released.",
  bestUsedFor: ["Dragging logs or bundles of firewood", "Starting a diagonal lashing", "Lifting poles or spars with a steady pull"],
  doNotUseFor: ["Loads that swing or lose tension (add a half hitch farther along the log)", "Life support"],
  steps: [
    { image: "images/knots/timber-hitch-1.jpg", text: "Left side: pass the rope around the log and bring the working end around the standing part. Right side: twist the working end back around itself, tucking it through the loop beside the log at least three times, like winding it around its own part. Pull on the standing part to tighten; the twists grip the log." }
  ],
  tips: ["Add more twists for slippery logs.", "To drag a long log straight, add a half hitch near the front end of the log."],
  credit: "Photo: Wikimedia Commons, Timber Hitch HowTo, CC BY-SA 3.0"
},
{
  id: "prusik", name: "Prusik Knot", difficulty: "Intermediate",
  aliases: ["prusik", "friction hitch", "climbing hitch", "ascender knot"],
  overview: "The Prusik is a friction hitch tied with a loop of thinner cord around a thicker rope. It grips when loaded and slides when unloaded, which makes it useful for climbing a rope or tensioning lines.",
  bestUsedFor: ["Gripping a fixed rope (with proper training and equipment)", "Making an adjustable attachment point on a taut line", "Hauling systems and tightening shelters"],
  doNotUseFor: ["Life support without training, correct cord size, and backup", "Wet, icy, or muddy rope, where it may not grip well"],
  steps: [
    { image: "images/knots/prusik-1.jpg", text: "Use a loop of cord thinner than the main rope. Lay the loop behind the main rope with the joining knot of the loop out of the way." },
    { image: "images/knots/prusik-2.jpg", text: "Bring the loop around the main rope and pass it through itself, forming a girth hitch." },
    { image: "images/knots/prusik-3.jpg", text: "Pass the loop around the main rope and through itself again, so there are wraps on both sides." },
    { image: "images/knots/prusik-4.jpg", text: "Dress the knot so the wraps lie neatly side by side without crossing." },
    { image: "images/knots/prusik-5.jpg", text: "Pull on the loop to test. It should grip when loaded and slide along the rope when you push the wraps while unloaded. Three wraps on each side grip better." }
  ],
  tips: ["The cord should be clearly thinner than the rope, often about 60 to 80 percent of its diameter.", "Test the grip before trusting it."],
  credit: "Photos: Wikimedia Commons, Prusikhowto 1 to 5, CC BY-SA 3.0"
},
{
  id: "square-lashing", name: "Square Lashing", difficulty: "Intermediate",
  aliases: ["kreuzbund", "lash poles", "pioneering", "tripod lashing"],
  overview: "A square lashing binds two poles that cross at right angles. It is used to build camp structures such as tables, frames, ladders, and shelters.",
  bestUsedFor: ["Building camp furniture, frames, and racks", "Joining poles that cross at a right angle", "Shelter and tripod construction"],
  doNotUseFor: ["Poles that cross at a slant (use a diagonal lashing)", "Heavy structural loads without checking and tightening regularly"],
  steps: [
    { image: "images/knots/square-lashing-1.jpg", text: "Start with a clove hitch on the upright pole, just below where the cross pole will sit. Tuck the short end under the standing part." },
    { image: "images/knots/square-lashing-2.jpg", text: "Wrap the rope around both poles: in front of the cross pole, behind the upright, in front of the cross pole on the other side, and behind the upright again." },
    { image: "images/knots/square-lashing-3.jpg", text: "Keep the wrapping turns outside the previous turns on the cross pole and inside them on the upright pole." },
    { image: "images/knots/square-lashing-4.jpg", text: "Make three to four full wrapping turns, pulling each one tight." },
    { image: "images/knots/square-lashing-5.jpg", text: "Then make two or three frapping turns: pass the rope between the poles and around the wrapping turns, pulling them together tightly." },
    { image: "images/knots/square-lashing-6.jpg", text: "Pull the frapping turns very tight. This is what makes the lashing rigid." },
    { image: "images/knots/square-lashing-7.jpg", text: "Finish with a clove hitch on the cross pole. Trim or tuck loose ends." }
  ],
  tips: ["If the structure wobbles, tighten the frapping turns.", "Natural fiber rope grips better than slick cord."],
  credit: "Diagrams: Wikimedia Commons, Kreuzbund01 to Kreuzbund15, GFDL"
}
];

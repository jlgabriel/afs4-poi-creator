# PCT — the guide

**Decorate your Aerofly FS 4 world with the sim's own built-in objects.** Place them on a real
satellite map, and PCT hands you a scenery folder you drop straight into the sim. No modelling, no
file editing.

This guide is written to be read straight through the first time, and dipped into afterwards. Each
section stands on its own.

| § | Section | What's in it |
|---|---|---|
| 1 | [What PCT actually does](#1-what-pct-actually-does) | The idea in two pictures, and three things to know up front. |
| 2 | [Getting PCT running](#2-getting-pct-running) | Download, the one-time warning from your OS, the first-run wizard. |
| 3 | [Quickstart](#3-quickstart--one-object-five-minutes) | The shortest route to "it worked": one object, five minutes. |
| 4 | [The editor in one screen](#4-the-editor-in-one-screen) | Four panels, and what each one is for. |
| 5 | [Placing, moving, rotating](#5-placing-moving-rotating) | Placement, the rotate handle, whole selections, tidy rows, shortcuts. |
| 6 | [Heights](#6-heights--the-one-thing-that-isnt-obvious) | The one genuinely fiddly part, with a worked example flown at KDAG. |
| 7 | [Lights and plants](#7-lights-and-plants) | Why a light shows nothing at noon, and the two fields both called "height". |
| 8 | [Exporting and installing](#8-exporting-and-installing) | The Export dialog field by field. Uninstalling, and sharing what you made. |
| 9 | [Airports](#9-airports--somewhere-to-fly-from) | Runways, helipads, stands and glider starts — turning the same project into a place Aerofly will let you start a flight from. |
| 10 | [Cookbook](#10-cookbook--eight-things-worth-building) | Eight scenes worth building, and a starter project to take apart. |
| 11 | [Making the catalog yours](#11-making-the-catalog-yours--photos-and-footprints) | Your own photos on the cards, and sizes for the objects the sim doesn't measure. |
| 12 | [Your own models](#12-your-own-models) | Placing custom XREF objects you've added to the sim. |
| 13 | [When something goes wrong](#13-when-something-goes-wrong) | Symptom by symptom — and where the log file is. |
| 14 | [Where to go next](#14-where-to-go-next) | The forum, the source, and who built what. |

**In a hurry?** Section 3 puts one object into the sim in five minutes. If it doesn't turn up, the
answer is almost always the first line of section 13.

---

## 1. What PCT actually does

Aerofly FS 4 already contains hundreds of scenery objects — hangars, control towers, terminals,
fuel tanks, vehicles, parked aircraft, street lamps, trees. They sit in your install, and normally
only IPACS's own scenery uses them.

PCT lets you place those same objects yourself. You click on a satellite map, PCT writes a standard
POI scenery folder, you drop it into Aerofly, and the objects are there next time you fly.

![Shot 01.1 — an object placed on the satellite map in PCT, beside the runway at KDAG](images/01_1_map_in_pct.jpg)

Placed in PCT, on a satellite map. And then the same spot, flown:

![Shot 01.2 — the same place, seen from the cockpit in Aerofly FS 4](images/01_2_same_place_in_sim.jpg)

That is the whole idea: what you arrange on the map is what you fly through in the sim.

PCT can write that same scene out a second way, as an **airport** — a small airfield of your own that
Aerofly lists among the places you can start a flight from. A runway, a helipad, a parking stand, a
glider start: you place them on the same map, in the same way, and the sim lets you begin a flight
there. That's [section 9](#9-airports--somewhere-to-fly-from), and the rest of the guide applies to it
unchanged — same map, same objects, same heights.

Three things are worth knowing up front:

- **PCT ships no Aerofly content.** It reads the object catalog out of *your* installed copy of the
  sim. You only ever place objects you already own, and the folder PCT writes contains only the
  *names* of the objects you chose — never the objects themselves.
- **The POIs you make are yours.** They're the program's output, not covered by PCT's license.
  Share them, post them, sell them.
- **Nothing is permanent.** PCT installs POI and airport folders, and can uninstall the ones it made.

A stock install gives PCT **several hundred objects**, **41 plants** and **22 airport light fixtures** to
work with, plus a parametric point light of PCT's own.

---

## 2. Getting PCT running

**Download.** Grab the build for your system from the releases page:
https://github.com/jlgabriel/afs4-poi-creator/releases/latest

Windows installer or portable · macOS `.dmg` (arm64 and Intel) · Linux AppImage.

**First launch needs one extra click.** The builds carry no developer certificate — this is a small
open-source project, and one costs money every year — so your OS warns you once:

- Windows: SmartScreen says "Windows protected your PC" → More info → Run anyway.
- macOS: open PCT once from Applications and dismiss the warning (not "Move to Trash"), then go to
  System Settings → Privacy & Security, scroll to the bottom, and press Open Anyway. On macOS 14 and
  earlier, right-click the app → Open → Open also works; Apple removed that shortcut in macOS 15.
- If a build from v2.0.1 or earlier says "PCT.app is damaged and can't be opened", it isn't — those
  went out with no signature, which is what Apple Silicon reports as damage, and that dialog has no
  way through. Later builds are signed and do not do this. To rescue the copy you have, drag PCT.app
  into Applications and run this once in Terminal:

      xattr -cr /Applications/PCT.app

**Then point PCT at your sim.** A short wizard runs on first launch. Three screens, and that is the
whole setup.

![Shot 2.1 — the wizard's welcome screen](images/02_1_wizard_welcome.jpg)

It auto-detects where Aerofly FS 4 is installed and asks you to confirm. If it guessed wrong — a
non-standard Steam library, a moved install — use **Browse…** and pick the folder that *contains*
the sim's `scenery` directory. Then press **Scan**.

![Shot 2.2 — confirming the Aerofly FS 4 install folder](images/02_2_wizard_install_folder.jpg)

The scan takes a few seconds and reports what it found, bundle by bundle. Press **Open editor** and
you're in.

![Shot 2.3 — the catalog PCT found, bundle by bundle](images/02_3_wizard_catalog_ready.jpg)

Bundles you added yourself are listed here too, tagged `user` instead of `install` — that's the
`xref_air_race_pylons` line above, and section 12 covers how to register your own.

**No Aerofly FS 4 on this computer?** Press **Continue without Aerofly FS 4**. PCT opens normally and
you can draw a whole airport, but some things come from the install and aren't there:

- The object catalog lists only your own models, from the user folder set in **Settings**.
- **Plants** and **airport lights** are not listed. The point light still is.
- Objects, plants and lights already in a project or a `.tap` stay in it, marked as **missing**.
- PCT can't check an airport code against the sim's own airports, so choosing a free one is up to you.

To get your work out, use **Export TAP…**, or **Export /poi…** with **A folder I choose…**. PCT exports
for Aerofly FS 4 only: using the result in Aerofly FS Global means converting it yourself. If you
install the sim later, press **Rescan** and point PCT at it.

You can change the install folder later in **Settings**, and you can re-run this same scan at any
time with **Rescan** — which is how PCT picks up anything you add to the sim afterwards. Settings is
also where the photo and footprint folders live (section 11) and where the log file is (section 13).

![Shot 13 — Settings: the install and user folders, the photos folder, map tiles, the elevation provider, Rescan, the footprints Import / Export, and Diagnostics](images/13_settings.jpg)

---

## 3. Quickstart — one object, five minutes

The fastest possible route to "it worked". One object, somewhere you can't miss it.

We'll use **Barstow-Daggett (KDAG)** — a quiet airfield in the California desert. Flat, empty,
and nothing around to hide what you place.

1. **Find the airport.** Type `KDAG` into the airport search in the top bar. The map recenters on
   the field. Zoom in until you can see the runway clearly.
2. **Pick an object you cannot possibly miss.** In the Catalog panel, open **Objects** and search
   for `tower00_large`. It's 24 × 27 metres on the ground and **80 metres tall** — a skyscraper,
   in a desert. Click its card once; the card highlights to show placement is armed.
3. **Click the map**, on open ground beside the runway — not on it. The object appears as a
   rectangle drawn at its true size, with a cyan handle showing which way it faces.
4. **Leave the height alone.** The default is *Terrain*, which means "on the ground here". That's
   what you want.
5. **Export it.** Click **Export /poi…**. Type a POI name — `kdag_first_tower` — leave *Anchor* on
   *Auto*, leave *Destination* on **Aerofly FS 4 — …/scenery/poi**, and click **Export to /poi**.
6. **Restart Aerofly FS 4** and fly to KDAG.

![Shot 03 — the tower placed beside the KDAG runway in PCT](images/03_quickstart_map.jpg)

![Shot 04 — the same tower seen from the runway in the sim](images/04_quickstart_sim.jpg)

**A restart is required.** Aerofly reads `scenery/poi/` at startup; it will not pick up a new POI
mid-session. This catches everybody once.

If you don't see it, jump to section 13 — but the overwhelmingly common cause is simply not having
restarted the sim.

To take it out again: **Export /poi…** → the **Installed POIs** list at the bottom → **Uninstall**.

That loop — place, export, restart, look — is the whole of PCT. Everything after this section refines
it: [section 6](#6-heights--the-one-thing-that-isnt-obvious) for getting things properly onto the
ground, and [section 10](#10-cookbook--eight-things-worth-building) for ideas about what to build.

---

## 4. The editor in one screen

Four areas, and that's the whole app.

![Shot 05 — the whole editor: top bar, catalog, map, inspector](images/05_editor_overview.jpg)

**The top bar** holds the project (name, New / Open / Save / Save As…), **Undo** and **Redo**, the three
output buttons, **Rescan**, **Settings**, **Help ↗**, the airport search, the **Heights** mode switch,
the map style switch (Satellite / Streets / Custom), and a running count of what you've placed.

**The first two output buttons are named for where they write**, because that is the only difference
that matters: **Export /poi…** writes scenery you fly to, into `…FS 4/scenery/poi`, and **Export
/airports…** writes an airfield you can start a flight from, into `…FS 4/scenery/airports`. Sections
[8](#8-exporting-and-installing) and [9](#9-airports--somewhere-to-fly-from) are one button each. The
third, **Export TAP…**, installs nothing: it saves the airport as one `.tap` file for a TAP converter —
see [A TAP file for a converter](#a-tap-file-for-a-converter).

![Shot 14 — the top bar: project, New / Open / Save / Save As…, Undo, Redo, Export /poi…, Export /airports…, Rescan, Settings, Help, the airport search, the Heights switch, the map style switch, and the object count](images/14_topbar.jpg)

**The Catalog panel**, on the left, is everything you can place, in four collapsible sections:

- **Objects** — the built-in XREF models, with a category tree (buildings, aircraft, vehicles, items,
  jetways, construction, furniture, people, churches, comm-towers…) and a search box.
- **Lights** — the sim's 22 airport light fixtures plus a fully parametric point light.
- **Plants** — 41 trees and shrubs.
- **Airport** — seven cards, and none of them is scenery: the airfield itself, its **Boundary**, a
  **Runway**, a **Helipad**, a **Parking** stand, an **Aerotow** and a **Winch Launch**
  ([section 9](#9-airports--somewhere-to-fly-from)).

![Shot 18 — the Catalog panel as it opens: four sections shut, and their counts](images/18_catalog_collapsed.jpg)

All four start collapsed, so you can see the families and their counts at a glance; open the
ones you're working with. Each card shows the object's name, its real footprint in metres, and its
category. **Rest the mouse on a card** for a second and a preview pops up with the object's exact id
spelled out.

![Shot 15 — the Catalog panel with its first three sections open: the search box, the category tree, and cards carrying each object's name, footprint and category](images/15_catalog_objects.jpg)

The Objects count reads a little lower than the number the scan reported. The difference is the
flexible jetways: most of those parts are bends and passenger bridges that only line up when an
airport's own scenery assembles them, and on their own they're noise in a browser. PCT hides those and
keeps the free-standing footway pieces you can place yourself. Nothing is lost — a hidden object stays in the
catalog, so an old project that used one still opens, exports and flies.

**The map**, in the middle. Satellite imagery from Esri by default; switch to streets when the
imagery is poor in your area, or plug in your own tile URL in Settings. Every placed object is
drawn as a rectangle **at its true size** — that's what lets you line things up against real
features.

**The Inspector**, on the right, edits whatever is selected: exact coordinates, heading, scale,
height, a free-text label, and a lock. Select more than one object and it turns into the arrange
panel instead — section 5; select an airport part and it shows that part's own fields — section 9.
Collapsed at the bottom, **FS4 internal (.wad)** reads the same position back in the projected units
the sim uses inside its own airport database; it changes nothing and is there for the few people who
hand-build those files. Double-click a `.wad` read-out to copy it.

![Shot 16 — the Inspector with one object selected: the object's name and category, Lon/Lat, Heading °, Scale ×, the Height control, Label, Lock, and the FS4 internal (.wad) row shut at the bottom](images/16_inspector_object.jpg)

![Shot 25 — the FS4 internal (.wad) block expanded: the projected longitude and latitude, and the rotation in radians](images/25_wad_readout.jpg)

Below the Inspector, **the placed list** is everything in the project. Click a row to select it,
shift-click to add to the selection, **double-click to send the map to it** — handy once a project has
grown past what fits on screen — and **Duplicate** / **Hide** at the top of the list act on whatever
is selected; **Duplicate** copies airport parts too *(v2.8.8)*, see [section 9](#9-airports--somewhere-to-fly-from). To delete, press **Delete**, or **right-click** a row (or the element on the map) and pick
**Delete** — there is no Delete button, so nothing is deleted by a stray click. Airport parts get rows of their own pinned above the objects — the airport first, then
its parts in the same order the catalog lists them — and they stay out of the object count.

![Shot 17 — the placed list: every object in the project, one row selected, with Duplicate and Delete above](images/17_placed_list.jpg)

---

## 5. Placing, moving, rotating

**To place:** click a catalog card to arm it, then click the map. The card stays armed, so you can
drop a row of the same object with repeated clicks. Click the armed card again — or press **Esc** —
to disarm.

**To move:** drag the object on the map. Or select it and use the **arrow keys**: 0.5 m per press,
**Shift** for 5 m. Or type exact coordinates into the Inspector.

**To rotate:** drag the **cyan handle**, holding **Shift** to snap to 5°. Or press **R** to jump
straight to the rotation field and type a number.

![Shot 06 — rotating an object: the footprint rectangle swung off the cardinals, the cyan handle, and the angle read out beside it](images/06_rotate_handle.jpg)

**"Heading °" is a real compass heading** — 0 = north, 90 = east, clockwise. PCT applies the
object-facing convention it calibrated inside the sim, so the number means what you'd expect from
flying. It holds for the large majority of objects; if one comes out turned the wrong way, ignore
the number and line its **footprint rectangle** up with the imagery instead — that reads true no
matter how the model was authored.

**Scale ×** resizes the object uniformly. Useful, but a scaled object often looks scaled — treat it
as a nudge, not a modelling tool.

**Lock** in the Inspector ("ignore map drag & rotate") protects an object you've finished
positioning from a stray click. Set it once a piece is exactly where you want it.

**Label** is a note to yourself. It never reaches the sim.

### Several objects at once

**Shift-click** adds an object to the selection — on the map, or in the placed list. The Inspector
header changes to "N objects selected", and the editing gestures start working on the whole set:

- **Arrow keys** move all of them together, 0.5 m per press and 5 m with **Shift**. Dragging on the
  map is the one gesture that stays single: it moves the object you grabbed and leaves the rest.
- **Ctrl+D** duplicates everything selected — 5 m east — and leaves *the copies* selected, so a
  second **Ctrl+D** gives you a third set rather than a second one.
- **Delete** removes them all — the key, or **Delete N objects** from the right-click menu of any of
  them.

Each gesture is a single undo step, however many objects it moved. Holding an arrow key down counts
as one gesture too, so **Ctrl+Z** takes back the whole slide rather than the last half-metre of it.

### Tidy rows — Line up, Space evenly

Rows are what people build most: parked aircraft along an apron, lamps down a taxiway, trees along a
track. Placed by hand they come out nearly-but-not-quite straight, and nearly-but-not-quite evenly
spaced.

Select three or more objects and the Inspector offers two buttons for exactly that. Both read the row
you already made — the line through the **two objects farthest apart** — and the line beneath them
reports what PCT found, e.g. `Row: 143.6 m at 128.4°`:

- **Line up** slides every object sideways onto that line. The two at the ends are already on it, so
  they don't move.
- **Space evenly** gives every gap along the line the same length, and leaves each object's distance
  *off* the line alone.

They're independent: run either one, or both, in any order. There's no "align left" here on purpose —
left is *west*, and the row you actually want is hardly ever north-south or east-west. Both tools work
along the row itself, whatever angle it runs at.

Underneath, when everything selected is the same kind of thing, one **Heading °** field writes a
single heading to all of them; blank means they currently disagree. **Match row** turns the whole
selection to face along the row, which is the fast way to park a line of aircraft nose-to-tail — add
180 to the number if they end up facing the wrong end of it.

Two objects are a line already, so both buttons wait for a third. Objects that are **locked** still
count when PCT works out where the row runs, but they stay put — so a piece you'd already finished
positioning doesn't get pulled into line with the rest.

What the panel covers is positions and headings. **Heights are still edited one object at a time** —
that's [section 6](#6-heights--the-one-thing-that-isnt-obvious).

![Shot 10.1 — five aircraft parked by hand along the apron at KDAG: nearly straight, nearly evenly spaced](images/10_1_arrange_before.jpg)

The same five, selected together, after **Line up** and **Space evenly** — and with one heading
written across the whole selection:

![Shot 10.2 — the tidied row, with the arrange panel reading Row: 368.8 m at 50.8°](images/10_2_arrange_after.jpg)

### The keyboard

| Gesture | What it does |
|---|---|
| Click a card, then the map | Place. The card stays armed for the next click. |
| **Esc** | Disarm placement. |
| Drag an object | Move it. |
| **Arrow keys** · **Shift** + arrows | Move the selection 0.5 m · 5 m. Airport parts too (section 9). |
| Drag the cyan handle · with **Shift** | Rotate freely · snap to 5°. |
| **R** | Jump to the rotation field and select it. |
| **Shift**-click | Add to the selection. |
| **Ctrl+D** | Duplicate the selection, 5 m east. An airport part lands beside the original *(v2.8.8)*. |
| **Delete** or **Backspace** | Remove the selection. |
| **Ctrl+Z** · **Ctrl+Shift+Z** or **Ctrl+Y** | Undo · redo. |
| **Ctrl+S** · **Ctrl+Shift+S** | Save · Save As. Works even while you're typing in a field. |
| **Ctrl+N** · **Ctrl+O** | New project · Open. |

On macOS, **Cmd** does the job of Ctrl throughout.

---

## 6. Heights — the one thing that isn't obvious

Everything else in PCT is a click on a map. Height is the part that repays two minutes of reading,
and the worked example at the end of this section is the whole of it in practice.

Aerofly places library objects at an **absolute elevation** — metres above sea level. There is no
"just put it on the ground" in the file format. So PCT has to work out what the ground is.

**Per object**, the Inspector offers three modes:

- **Terrain** — sit on the ground here. *This does not mean 0.* It means "resolve the ground
  elevation under this point".
- **Terrain + offset** — ground plus N metres. For anything on a rooftop, or deliberately floating.
- **ASL** — an absolute number you type.

The ± buttons nudge by 0.5 m and 5 m. Nudging a *Terrain* object quietly promotes it to
*Terrain + offset*, so "lift it half a metre" is one click. **Fetch elevation** looks up the ground
under the selected object and shows it as `terrain ≈ 588.0 m ASL`.

![Shot 19 — the Height control after one press of −0.5: Terrain has become Terrain + offset, and the offset reads −0.50 m](images/19_height_control.jpg)

**Per project**, the top bar picks how those modes reach the sim:

- **Baked ASL** (the default) — PCT resolves each object's ground elevation and writes an absolute
  number into the POI. It looks the elevation up online, once, at export.
- **Sim autoheight (beta)** — shortened to **Autoheight** on the top bar. Aerofly itself grounds each
  object when it loads the scenery. The export is then **fully offline**, and objects follow the
  terrain even if a sim update re-levels it. In this mode *Terrain* means "on the ground",
  *Terrain + offset* floats N metres above it, and *ASL* has no meaning at all.

Autoheight is generally the more reliable of the two, because the sim's own terrain is the final
authority — the elevation service and the sim's mesh disagree by a few metres in places (at KDAG:
584 m from the service, 588 m in the sim). It's marked beta because it leans on undocumented sim
behaviour that could change with a sim update.

**Two limits of autoheight**, both enforced before export so you find out here rather than in the
air:

- **It can't place lights.** The sim buries them below the terrain. Lights need Baked ASL.
- **It can't use ASL heights**, since there's no absolute reference to hang them on.

**No internet at export time?** Use Baked ASL and type a figure into **Base elevation (m ASL)** in
the Export dialog. Every object that needs a ground height uses that one number — fine for a flat
site, wrong for a hillside. (KDAG is 588 m.)

### A worked example: getting a site onto the ground

Height is where a POI stops being a map exercise. It normally takes three passes, and the third one
takes several — which isn't a sign of doing it wrong, it's the job. Re-exporting over an installed
POI is one click and a few seconds, so this is a loop worth running rather than something to get
right first time.

Here is `guide/example/kdag_starter.json`, a twelve-object outpost at KDAG, pass by pass.

**Pass one — export with the defaults.** Leave **Base elevation** empty and PCT asks an online
elevation service what the ground is. At KDAG it answered 585 m.

![Shot 09.1 — the outpost on the elevation service's figure, sitting into the ground](images/09_1_defaults_sunk.jpg)

The whole site is underground. Read *how* it fails, because that is the diagnostic: the cars and the
parked Cessnas have vanished outright, the fuel tanks show only their tops and their walkway, and the
hangar merely looks oddly squat. One error, applied equally to all twelve objects — but a metre costs
a 1.5-metre car far more than a 7-metre hangar. **When the small objects disappear while the tall
ones only look low, suspect the site figure, not the objects.**

**Pass two — give the whole site the sim's own figure.** The sim's terrain is the only authority on
the sim's terrain, so go and read it off the instruments: altitude minus height-above-ground. Type
that into **Base elevation** and export again.

Expect to need more than one try at it. Read from the air the figure is a metre or two out, because
you are over *near* the objects rather than on them, and the ground here slopes away toward the
runway: 588 m overshot and left everything hovering, 587 m landed it. The reading with no parallax
in it is **to set down beside the objects and take the altitude with height-above-ground at zero**.

![Shot 09.2 — the same outpost once the site figure is right](images/09_2_site_figure_fixed.jpg)

That is the site correct: the hangar sits, and the cars and the aircraft are back. Look at the
shadows, though — the tanks, the cars and the palms are all hovering slightly off the ground. One
figure can describe a site, but not its slope.

**Pass three — the last half-metre, object by object.** Select each object that's out and press
**−0.5** or **+0.5** in the Inspector. *Terrain* becomes *Terrain + offset*, which is exactly what
it's for, and negative values are perfectly normal. Export, restart, look, repeat. There is no shame
in a pass 3.1, 3.2 and 3.3 — each round is a couple of minutes, and each one is smaller than the
last.

![Shot 09.3 — the same outpost with every object on the ground](images/09_3_offsets_tuned.jpg)

The palms here took −1.5 m, which had a second benefit: it tucked the plant anchor disc out of sight
as well. Section 7 explains that one.

Three things worth taking from this:

- **Fix the site first, the objects second.** Nudging twelve objects to compensate for one wrong site
  figure is work you can skip.
- **Yes, Sim autoheight would have done all of it for you** — and this project can't use it, because
  it has two apron lights. That's the trade-off described above, in a real case rather than in the
  abstract.
- **Flying out to look is part of building a POI, not evidence that you got it wrong.** No elevation
  service and no figure in this guide beats reading it off your own instruments.

The example project ships as it came out of pass one, on purpose. Install it, fly out, and take it
through the other two yourself.

Sim autoheight was designed on the forum by **@chrispriv**, with **@ApfelFlieger**.

---

## 7. Lights and plants

### Lights

Two kinds, both in the **Lights** section:

- **Airport light fixtures** — the sim's own runway edge, threshold, centre line, PAPI, approach,
  taxiway and helipad lights. Pick the fixture, then optionally override its **Colour**, and a
  second colour for the **Opposite** direction ("white one way, red the other"). **Orientation °**
  is a raw rotation, not a compass heading — it matters when you've set an opposite colour.
- **The point light** — fully parametric. Pick a colour, an intensity (0 = off, ~1000 = visible,
  up to 100000 = very bright), and optionally a flash pattern.

![Shot 20 — the Lights section open: PCT's parametric point light at the top, then the sim's own fixtures](images/20_lights_catalog.jpg)

**Lights only render at night.** This is Aerofly's behaviour, not a bug, and it is the single most
common "PCT is broken" report. The **Visibility group** field on each light controls the window:

| Visibility group | On for |
|---|---|
| 0 | night ±40 min |
| 1 | night ±90 min |
| 2 | night ±90 min |
| 3 | **always on (24 h)** |

While you're building in daylight, set group 3 so you can see what you're doing, and drop it back to
0 or 1 when the row is right. Or leave it at 3 on purpose: a light that burns through the afternoon is
wrong for a runway edge and right for a lit-up factory yard.

![Shot 21 — a runway end light in the Inspector: the fixture, Orientation °, red one way and green the other, and the visibility group](images/21_light_inspector.jpg)

**Flashing** takes four numbers, of which three matter: *Cycle*, *Sequence* (the phase), and
*Length*. The light blinks once every 6 seconds ÷ *Cycle*, so a bigger *Cycle* blinks **faster**:
1 = every 6 s, 2 = every 3 s, and 0.6 = every 10 s, six times a minute. Each flash lasts one cycle ÷
*Length*, so a bigger *Length* gives a shorter flash. *Cycle* and *Length* take decimals (`0.6` or
`0,6`). Stagger *Sequence* 1, 2, 3, 4… across a row
of point lights and you get a running-light sweep down the row — worth doing after **Space evenly**
(section 5), since a sweep is only convincing if the gaps it crosses are equal.

![Shot 22 — the point light in the Inspector: the colour swatches, the intensity, and the Flashing tick-box that opens those four numbers](images/22_point_light.jpg)

Remember: lights need **Baked ASL**.

### Plants

41 trees and shrubs — broadleaf, conifer, conifer forest, palm, shrub and alley — from 0.8 m of
scrub to a 28 m forest conifer. Pick one, click the map, and set how tall it grows.

Plants are **billboards**: they always turn to face you, so there's no heading to set and no
rotation to get wrong.

**Two different fields are both called "height", and mixing them up is the classic mistake:**

- **Plant height (m)** — how tall the tree grows.
- **Height** (the shared control below it) — where its base sits, same as every other object.

![Shot 23 — a conifer in the Inspector: Plant height (m) is how tall it grows, and the Height control below it is where its base sits](images/23_plant_height.jpg)

Each plant card shows its natural height — the size the texture was authored at. Straying far from
it makes the tree look stretched or squashed.

**A grey disc lying among your plants?** Because plants are billboards with no mesh of their own,
Aerofly can't size the scenery tile around them, and left alone they blink in and out as you fly. So
any POI containing plants carries one small flat disc of ours, placed at the centre of the plants at
their average height, purely to give the tile something to measure. If the site is baked a little
high — the same half-metre from section 6, surfacing in one more place — that disc ends up lying on
the ground where you can see it.

The fix is one field: give the plants a **larger negative offset** until it goes under the surface
with them. Minus 1.5 m was enough at KDAG. Plants take burial well — you lose the very bottom of the
trunk and nothing else.

---

## 8. Exporting and installing

**Export /poi…** opens one dialog that does everything. (Its title bar still reads *Export POI* —
the button was renamed in v1.8 and the dialog has not caught up yet.)

![Shot 07 — the Export dialog](images/07_export_dialog.jpg)

**POI name (folder slug)** — lowercase letters, digits and underscores. This names the folder.

**Folder name** shows you the actual folder PCT will write, live: your slug plus an encoded
coordinate. That coordinate is how Aerofly finds the POI in the world, which is why it's generated
rather than typed.

**Anchor** decides which coordinate gets encoded — *Auto* uses the centroid of everything you've
placed (right almost always), or *Current map center* if you want to pin it deliberately.

**Heights** repeats the Baked ASL / Sim autoheight choice from the top bar. Same setting, shown in
both places so it can't surprise you at the last step.

**Base elevation — m ASL** is the ground figure PCT uses for every object that needs one, instead of
looking it up. Leave it empty and PCT asks an online elevation service; fill it in and that number
wins. It's worth filling in: the service and the sim's terrain mesh disagree by a few metres in
places, and only the sim's number puts your objects on the sim's ground. The worked example in
section 6 is exactly this, measured in flight.

**Shift — metres** nudges the whole scene east/west and north/south. It exists because Aerofly's
terrain tiles don't always agree perfectly with satellite imagery: if everything you built lands
consistently a few metres off in the sim, shift the lot rather than moving every object.

**Destination** — *Aerofly FS 4 — …/scenery/poi* writes straight into your `scenery/poi/`, and the
button at the foot of the dialog reads **Export to /poi**. *A folder I choose…* writes it somewhere
else — for sharing, or for a manual install — and the button becomes **Export to folder…**. To update
an earlier export, pick the same folder again, or the POI's own folder: PCT asks before replacing it.
The dialog's **Reveal in folder** opens the place where the POI landed.

The folder's name starts with the anchor's coordinates, so if you moved the objects far with the anchor
on Auto, the export writes a new folder beside the old one. PCT tells you when that happens; in
`scenery/poi/`, uninstall the old copy or its objects keep loading too.

Then: **restart Aerofly FS 4**. The dialog says so for a reason.

**Installing again, and files of your own.** Install the same POI again and PCT replaces only the files
it writes itself: `pct.tsl`, `pct.toc`, `pct_anchor.*`, and the two information files whose names
start with two underscores (`__README.txt` and the `__….json` copy of the project — Aerofly skips any
file named that way). Anything else in the folder is left where it is. So if you add objects of your
own by hand, put them in a file of your own — `user.tsl`, say — beside your own TMB, TMA and TTX
files, and every new install from PCT keeps them. **Uninstall** still removes the whole folder, your
files included.

**Uninstalling.** The bottom of the dialog lists the POIs currently installed. Anything PCT made
gets an **Uninstall** button. Anything else is listed as "not by PCT" and left alone — PCT will not
delete a folder it didn't create.

![Shot 24 — the foot of the Export dialog: the POIs currently installed, each with its Uninstall button](images/24_installed_pois.jpg)

**Sharing.** Export to a folder, zip it, post it. Whoever unzips it into their own
`Aerofly FS 4/scenery/poi/` gets your scene, as long as they own the same objects — which, for
built-in objects, everyone does.

There are two different things you can hand someone, and they're worth keeping straight:

| What you hand over | What it is | What they can do with it |
|---|---|---|
| **The project file** (`.json`) | What **Save** writes: a plain text list of what you placed and where. | Open it in PCT and change it. Needs PCT; installs nothing on its own. |
| **The POI folder** | What **Export** writes: the scenery Aerofly reads. | Drop it into `scenery/poi/` and fly. Needs nothing but the sim. |

Post both and you've given people something to fly *and* something to learn from — which is exactly
what the starter project in section 10 is.

A POI is not the only thing PCT can install. The next section turns the same project into somewhere
you can start a flight.

---

## 9. Airports — somewhere to fly from

A POI is scenery you fly **to**. It appears in the world and that is all it does: Aerofly's
start-location list never hears about it, so you always begin somewhere else and fly over.

**Export /airports…** writes the same project a second way, as a small airport of your own. It turns up
in Aerofly's **LOCATION** list, and when you pick it you are standing on your own field with everything
you placed around you.

![Shot 26 — a project with an airport in it: the Airport section in the catalog, a runway, a helipad, a stand and two glider starts on the map, the airport in the Inspector, and its rows at the top of the placed list](images/26_airport_editor.jpg)

It is the same scene either way — same objects, same headings, same heights. What changes is where it
gets written (`scenery/airports/` rather than `scenery/poi/`) and that it carries what Aerofly needs in
order to list a place: a code, a name, a country, and at least one spot to start from.

**Install one or the other, not both.** The airport takes its own copy of everything you placed, so a
project installed as a POI *and* as an airport puts every object into the world twice.

This section is long because there are thirteen pieces to describe. You do not need all of them: an airport with
one helipad on it is a complete, working airport, and that is where most people stop.

| | |
|---|---|
| [What PCT writes, and what it doesn't](#what-pct-writes-and-what-it-doesnt) | Read this one first. |
| [The twelve cards](#the-twelve-cards) | The rule they share, and the ways they differ. |
| [Showing and hiding](#showing-and-hiding) | Taking parts off the map while you work, without deleting them. |
| [Airport — the name and the code](#airport--the-name-and-the-code) | Identity, and the point the whole field is filed under. |
| [Boundary](#boundary) | The polygon around the whole field, for Export TAP — drawn from the Airport panel. |
| [Runway](#runway) · [Helipad](#helipad) · [Parking](#parking) | The three you are most likely to place. |
| [Tarmac](#tarmac) · [Line](#line) | Paved areas and painted lines, for Export TAP. |
| [Ground Text](#ground-text) · [Taxi Sign](#taxi-sign) · [Jetway](#jetway) · [Car Lot](#car-lot) | Painted letters, taxiway signs, boarding bridges and car parks, for Export TAP. |
| [Aerotow](#aerotow) · [Winch Launch](#winch-launch) | The two glider starts. |
| [Installing it](#installing-it) | The dialog, and the one rule Aerofly enforces. |
| [Finding it in the sim](#finding-it-in-the-sim) | Why the row in LOCATION may come up blank. |
| [Changing it, and taking it out](#changing-it-and-taking-it-out) | Replacing, uninstalling, sharing. |

### What PCT writes, and what it doesn't

Before anything else in this section:

> **The runway's data, not its asphalt: no markings, no centre line, no surface. Aerofly draws the
> ground — this tells it where the runway is and how to use it.**

That sentence is ApfelFlieger's, and it is the one thing to understand about this whole feature. PCT
does not lay concrete. It writes the *description* of an airfield — where the runway is, which way it
points, where a helicopter sits, where a glider waits — into the two files Aerofly reads when it builds
its list of places. What you see under your runway in the sim is whatever the terrain already had
there.

So the scene you are making is still made of objects: the hangar, the fuel tanks, the windsock,
the parked aircraft. The airport is what turns that scene into a place the sim will let you *begin* a
flight at.

Painting the ground — tarmac, markings — is a different job, done with a different file: a `.tap`, which
a TAP converter turns into the airport's ground. PCT writes that file too, with **Export TAP…**, and
the [Tarmac](#tarmac), [Line](#line), [Ground Text](#ground-text), [Taxi Sign](#taxi-sign), [Jetway](#jetway)
and [Car Lot](#car-lot) cards are what go into it. **Export /airports…** leaves them out.

### The twelve cards

Open **Airport** in the catalog and there are twelve. *(v2.7)* The boundary is the thirteenth piece but has
no card: it belongs to the airport, so it is drawn from the [Airport panel](#boundary).

![Shot 27 — the Airport section: Airport, Runway, Helipad, Parking, Aerotow and Winch Launch, each with a line saying what it does](images/27_airport_section.jpg)

All twelve behave the way the rest of PCT behaves: **click the card to arm it, click the map to drop it,
Esc to cancel.** Nothing here lives in a dialog, and nothing needs filling in before you can put it on
the map.

They differ in how many clicks they take, and each card says which it is on its own second line:

- **Seven are repeatable and stay armed** — Helipad, Parking, Ground Text, Taxi Sign, Jetway, Car Lot,
  Aerotow. Drop
  one, drop another, keep going. Each click puts down one more.
- **Two lay out a whole shape and then disarm** — Runway and Winch Launch. Both are made of *two*
  points, so the click cannot put the finished thing under the cursor. It drops a starter — a 200 m
  strip, 900 m of rope, both pointing north — and the next thing you do is drag an end.
- **Two take as many clicks as they have points** — Tarmac and Line. Click the map once per point and
  **double-click the last one**: that finishes the shape. As many as you like — the card draws a new
  one each time. The boundary is drawn the same way, from the Airport panel.

**Airport** is the odd one, honestly so: it places no part. It is the airfield itself — its name, its
code, and the single point the whole thing is filed under. Its card puts that point on the map the
first time, and after that it is the way back to the identity fields.

**The order is the same in both columns.** Airport · Runway · Aerotow · Winch Launch · Helipad · Parking ·
Tarmac · Line · Ground Text · Taxi Sign · Jetway · Car Lot, in the catalog on the left and in the placed list
on the right — the two glider starts right after the runway they belong to *(v2.7)*. That is deliberate, and it is
ApfelFlieger's rule: the sequences match so that finding a thing in one column tells you where it is in
the other.

**Duplicating a part** *(v2.8.8)*. Select any part except the airport itself and its boundary, and press
**Ctrl+D**, click **Duplicate** above the placed list, or right-click it and pick **Duplicate**. The copy
keeps every field — names and runway identifiers included, so change what has to differ — and lands
beside the original, selected and ready to drag: a helipad, stand, aerotow, taxi sign, jetway or car lot
to its right, side by side; a runway alongside, two widths across; a winch launch 20 m to the right of its
rope; a ground text one line below; a tarmac or a line a little to the south-east. **Ctrl+Z** takes it back.

On the map each part is drawn at its real size, and each one looks like itself:

![Shot 28 — a whole small airfield on the map: the runway as a strip with a threshold handle at each end, the helipad's white circle, the stand's violet one, the pink dots of the two glider starts with the winch's rope running off down the extended centreline, and the airport's own crosshair in the middle](images/28_airfield_on_map.jpg)

- the **boundary** is a dashed yellow line around the field;
- the **runway** is a strip, with a white handle on each threshold and each end's identifier (`05`,
  `23`) just past it — so you can see at a glance which end is which;
- a **tarmac** is a filled area tinted by its material — green for ground, grey for apron, dark for
  runway, a faint dashed outline for flatten — and lies under everything else;
- a **line** is drawn in its paint colour (yellow, white, blue, orange, red), dashed when the marking is;
- the **helipad** is a white circle with an **H** in it, the **stand** a violet one with a **P**;
- a **ground text** is its letters, painted in its own colours and turned with it; a **taxi sign** both
  its faces laid flat *(v2.7)*, one each side of its point — the front on the side it faces, the back on
  the other, each readable from its own side, and an empty face as a blank grey plate; a **jetway** three
  indigo parts *(v2.7)*: its base, a square at the mounting point, the extension, a tunnel turned by its
  extension direction and as long as its extension, and the exit, a square at the end turned by its exit
  direction; a **car lot** a green rectangle about the size of its spaces, with its rows × spaces written
  inside;
- the two **glider starts** are pink — the aerotow a dot with a short rope, the winch launch a dot, a
  long rope and a square at the winch end;
- the **airport** itself is a crosshair, ⊕, and nothing else on the map looks like it.

Everything a project has placed is at its true size, so the pad really is that small next to the
runway. Zoom in and the letters appear; zoom out far enough and they go away again rather than
turning into labels floating over the ocean.

![Shot 39 — the placed list: the airport's own row at the top, then its five parts in the same order as the catalog, then the objects](images/39_placed_list_airport.jpg)

Airport parts get their own rows above the objects, and they **stay out of the object count** — they
are not scenery. Click a row to select it, **double-click to send the map to it**, and the **arrow
keys** nudge a selected part the same 0.5 m and 5 m they nudge an object. **Delete** — the key, or
the right-click menu of the row or the part on the map — removes the selected part; on the airport's
own row it asks first, because deleting the airport takes every part with it.

**A small `?` beside a field opens a note about it.** The panels below are described here in full, so
you should not need them — but they are there, on the field, at the moment you are looking at it.
Warnings, live read-outs and anything explaining why a field is missing never fold away.

### Showing and hiding

*(v2.7)* A busy airfield puts a lot of shapes in a small space. Two things take them off the map while
you work, and neither changes the project or any export:

- **Show ▾**, in the top bar beside the map style, has one box per kind of element — objects, lights,
  plants, and every airport part. Untick one and all of that kind leave the map.
- **Hide**, above the placed list, hides whatever is selected. Its row stays in the list, faded and struck
  through, so you can select it again and press **Show**.

While anything is hidden the **Show** button turns amber and says how many. **Show all** in its menu brings
everything back. A new or opened project starts with nothing hidden one by one; the kinds you unticked
stay unticked.

### Airport — the name and the code

![Shot 30 — the Inspector on the airport itself: Lon and Lat, Name with its counter, ICAO code with its availability check, Country code, and the Export /airports… button](images/30_inspector_airport.jpg)

This panel is what makes an airfield installable. **None of it is needed to place or move anything on
the map** — you can build a whole field and never open it. Only the install needs it.

**Name** is free text, up to **29 characters**, and PCT counts them for you. The limit is Aerofly's and
it is unforgiving: past 29 the sim does not truncate the name, it **drops the entire airport**, without
a message. PCT writes the same name into three places in the files it generates, so there is one box
here rather than three.

**ICAO code** is four to six letters or digits. It has to be one your Aerofly is not already using, and
PCT checks every airport in your install as you type: **Free on this machine**, or a warning. Take the
warning seriously — installing over an existing code does not merge with that airport, it makes it
disappear. Invented codes are completely normal here; `PCT001` is as good as anything. (Six characters
work today because Aerofly accepts them; four is the safe length if you would rather not rely on that.)

**Country code** is two letters — `us`, `de`, `cl`. All it decides is which folder your airport is
filed under, the way Aerofly files its own: `scenery/airports/de/…`.

**Elevation** is the airport's height above sea level, and only **Export TAP…** uses it (see
[A TAP file for a converter](#a-tap-file-for-a-converter)). Leave it on **Terrain** and PCT looks up the
ground under the airport's point when you export; pick **ASL** to type the number yourself — it starts
from the ground height, and **Fetch elevation** shows that height any time.

**Lon / Lat is the airport's own point**, and it behaves differently from everything else on this
panel:

- The **first element you place gives it that point** — drop a runway and the airport appears under its
  west threshold.
- **After that it stays where it is.** Moving a helipad, dragging a runway end, adding a stand: none of
  them move the airport. It is sown once and then frozen.
- You can put it wherever you like — drag the ⊕ on the map, or type the numbers here. The middle of the
  field is the sensible place, since it is the coordinate Aerofly measures distances to.

That point is the one field the install cannot do without. Everything else can wait.

### Boundary

The polygon around the whole airfield. Only **Export TAP…** uses it — the TAP converter needs it to
convert everything — so an airport you install with **Export /airports…** can do without one.

**Drawing it.** *(v2.7)* Open the Airport panel — its card or its row — and click **Draw Boundary**, then
click the map once for each corner, going round the field. A dashed line follows the cursor to show how the polygon would close. **Double-click the last
corner** and the polygon closes; it needs at least three. **Esc** throws away a polygon you have not
closed yet.

There is one boundary per airport. Once it exists, the button reads **Edit Boundary** and selects it
instead of starting another; to draw it again from scratch, delete it and click **Draw Boundary**. The
boundary has no row of its own in the placed list: it is part of the airport.

**Changing it.** Select it — with **Edit Boundary**, or by clicking its outline — and its corners
appear:

- **drag a white point** to move that corner;
- **drag a grey point** (there is one halfway along each side) and it becomes a new corner;
- **right-click a white point** to remove it — a boundary keeps at least three;
- **drag inside the polygon** to move the whole boundary. The arrow keys move it too.

The sides must not cross each other. If a dragged corner makes them cross, the Inspector says so, and
so does Export TAP.

While it is not selected, only its outline answers the mouse: inside it the map behaves as usual, so
you can place and select everything else in the airport.

### Runway

![Shot 31.1 — the Inspector on a runway: its width, the length and both headings read back from the two thresholds, and END 1 with its identifier, coordinates, approach lighting, PAPI and REIL](images/31_inspector_runway_1.jpg)

**The two points ARE the runway.** Drag either white threshold handle on the map and the strip follows.
Its length and its direction are whatever those two points say, which is why there is no heading to
type — the line under the width reads them back to you (`695 m long · 080° / 260° true`) as the cheapest
sanity check on screen. It is how you notice you have just dragged a 12 km runway.

A fresh runway is **200 m long and 40 m wide, pointing north**. Both numbers are starting values: the
length you fix by dragging, the width you type.

**Width — m** is not cosmetic, even though PCT draws no pavement from it. Aerofly reads it when it flies
an automatic landing onto your runway.

**Material** and **Brightness** *(v2.3)* are the runway's surface, and only **Export TAP…** uses them:
the converter paints the runway with them. The material is `asphalt_runway__typestd` by default; the menu
offers the runway surfaces first (`asphalt_runway__typeblue`, `grass01` for a grass strip), then every
apron and ground material *(v2.6)* — all the tarmac materials except `flatten` and `hole`. Brightness runs
from `0.1` to `1.0`, default `0.5`. The grasses take no brightness, so the field turns itself off.

**SIDELINES** and **CENTERLINES** *(v2.6)* paint the side lines and the centre line along the whole
runway. Both are on by default, and only **Export TAP…** uses them.

The two ends are two blocks, **END 1** and **END 2**, either of which can be folded away.

![Shot 31.2 — the same panel scrolled down to END 2](images/31_inspector_runway_2.jpg)

Per end:

- **Identifier** — `08`, `26`, `18L`. One to three characters. Both may be left empty; PCT will not
  guess them from the heading, because naming a runway is a claim about the real world and a default
  bearing cannot make it.
- **Extended runway** *(v2.8.2)* — beside the identifier: metres of pavement added beyond that end, up
  to five digits, `0` for none. For **Export TAP…** only.
- **Lon / Lat** — that end's threshold, if you would rather type it than drag it.
- **Approach lighting** — eleven systems, from `NONE` through `MALSF` and `ALSF-2` to the older
  `CALVERT` and `ODALS`.
- **PAPI** — none, left, right or both.
- **REIL** — the runway end identifier lights: none, unidirectional or omnidirectional.
- **LANDING** / **TAKEOFF** — both on by default. Turning one off tells Aerofly not to use that end for
  that.
- **Markings** *(v2.6)* — the paint at that end, for **Export TAP…** only: **RWY NUMBER**, **THRESHOLD
  LINE** and **PIANO LINE** (on by default), **SKIDMARKS**, **TOUCHDOWN ZONE** and **AIMING POINT** (off).
  An end without an identifier gets no number, whatever the box says.

### Helipad

Where a helicopter flight starts. A pad is drawn as a white circle at its real size, with an **H** in it
once it is big enough on screen to hold one, a tick showing which way it faces, and — **once you select
it** — a cyan grip to turn it.

![Shot 29 — a pad and a stand close up: the pad selected, so its ring is amber and its cyan grip is showing, and the stand beside it in violet with its P](images/29_helipad_close.jpg)

Drag the circle to move it, drag the grip to turn it, hold **Shift** to snap to 5°. Same gestures an
object has, because it is the same control.

It is **not** one of your objects. It never joins the object count and it takes no height of its own,
and that separation is the reason it exists: a start position that was one of the placed objects would
sooner or later spawn the helicopter inside a building.

![Shot 32 — the Inspector on one pad: Lon, Lat, Heading — true, Size — m, and Name](images/32_inspector_helipad.jpg)

**Place as many as you like.** Each is its own start position, and the name is what tells them apart.

**Heading — true** is a true compass heading, like everything else in PCT. Aerofly's own panel reports a
heading as **magnetic**, so expect the sim to show yours a few degrees off. That gap is the local
magnetic variation; nothing has gone wrong.

**Size — m is a radius.** The circle you see on the map is twice that across, which is the thing that
surprises people. A new pad starts at 10 m, which comfortably clears an EC135's rotor. Aerofly's own
panel labels the pad's *Size* — we have not measured which of the two figures it reports there, so if
you need it exact, look in the sim.

**Name** is free text and may be left empty; an unnamed pad is written as `FATO/TLOF`, which is what
PCT always wrote before names existed. `Helipad1` is the sort of thing to type. With several pads the
name is the only thing that distinguishes them in the file, so give them distinct ones.

Looking for the code, the airport name, or the install button? They are in **Airport**, at the top of
the list on the right — not here. This panel is the pad.

### Parking

A stand: somewhere an aircraft is parked and can start a flight from. It is the helipad's twin in
violet — its own point, not one of your objects, with the same white-circle-and-cyan-grip gestures and
a **P** in it once it is big enough to show one.

![Shot 33 — the Inspector on a stand: Lon, Lat, Heading — true, Size — m, Name, and Type](images/33_inspector_parking.jpg)

**Size — m is a radius here too**, and the map draws it twice that across.

**Type** is the one field with a side effect. Three choices — **General Aviation**, **Jet**,
**Pushback** — and PCT starts a new stand on General Aviation, which is the smallest and the common
case. Changing the type **resizes the stand** (7.5 m for General Aviation, 40 m for the other two)
*unless you have already typed a size of your own*, in which case your number wins. It is the one place
in PCT where the app changes a number you did not touch, so it is worth knowing.

**Pushback** is the type whose behaviour is not in its name: it activates the pushback function
regardless of size.

**Name** — `Parking1`, `Parking_W`, `FuelStation`. Empty is legal; an unnamed stand is written as
`Parking`.

### Tarmac

*(v2.3)* A paved, grass or flattened area — an apron, a taxiway, the ground around them. Only **Export
TAP…** uses it: the converter turns each one into ground in the airport. An airport can have as many as
you like.

**Drawing one.** Exactly like the [boundary](#boundary): click the **Tarmac** card, click the map once
for each corner, and **double-click the last corner** to close it (three at least). **Esc** throws away
one you have not closed. The card draws a new tarmac every time you click it.

**Changing it.** Click inside it on the map, or on its row in the placed list, to select it. Then the
boundary's gestures apply: drag a white point to move it, drag a grey point to add one, right-click a
white point to remove it, drag inside the area to move it all, or use the arrow keys. While it is not
selected, a click inside selects it and a drag pans the map as usual.

In the Inspector:

- **Level** — where two areas overlap, the **higher level covers the lower one**. A new tarmac starts
  on level 1. *(v2.6)* Flatten is always **level 0**, below everything, and its level cannot be changed;
  every other material is level 1 or higher.
- **Material** — grouped in four:
  - **Flatten** (`flatten`) is invisible: it levels the terrain under the airport.
  - **Ground** — `grass00`, `hole` and six variations of `concrete_ground_green` — is the ground
    *outside* aprons, taxiways and runways.
  - **Apron and taxiway** — asphalt, concrete and concrete plates, each as `typestd` or `typeblue`. A new
    tarmac starts as `asphalt_apron__typestd`.
  - **Runway** — `asphalt_runway__typestd`, `asphalt_runway__typeblue` and `grass01`.
- **Brightness** — `0.1` to `1.0`, default `0.5`. Flatten, hole and the two grasses take none, and the
  field turns itself off for them.

The sides must not cross each other; the Inspector and Export TAP say so if they do.

### Line

*(v2.3)* A painted line: a taxiway centre line, an edge line, a hold position, a stand lead-in. Only
**Export TAP…** uses it. Any number per airport.

**Drawing one.** Click the **Line** card, click the map once for each point along the line, and
**double-click the last one** to finish (two at least). Unlike a tarmac it does not close: the last
point stays the end of the line.

**Changing it.** The same gestures as a tarmac — select it by clicking on the line; drag a white point,
drag a grey point to add one, right-click a white point to remove it (a line keeps at least two); drag
the line itself, or use the arrow keys, to move it all.

**Curves** *(v2.8.8)*. Click **Bend edges** in the Inspector and the grey points turn blue: drag one
sideways and its edge bends into an arc through it. Drag it back onto the straight edge, or right-click
it, and that edge is straight again; **Straighten all** does every edge at once. Two edges bent by half
their length make a circle. **Esc**, or the button again, ends it — the white points still move while it
is on, and a grey point added on a curved edge sits on the curve. Export TAP writes each arc as a row of
points along it.

**Marking** is the one field: which line it is, from the converter's list — `taxi_center` by default,
`taxi_edge`, `hold_pos_b`, `stand_lead_in` and so on. A name ending in `_dashed` is the dashed version of
the same line, and one with `_black` has a black border, for light pavement. The map draws the line in
its paint colour, dashed when the marking is.

### Ground Text

*(v2.4)* Letters painted on the pavement: a taxiway letter, a stand number, `TAXI B`. Only **Export
TAP…** uses it. Any number per airport.

**Placing one.** Click the **Ground Text** card, click the map where the middle of the text goes. It starts
as a yellow `A` on a black box. Drag the text to move it, and the cyan grip to turn it: **the tops of the
letters point along the heading**, and the grip sits on that side.

In the Inspector:

- **Text** — capital letters, digits, spaces, `+` and `-`. Lowercase becomes capitals; anything else is
  left out. An empty text paints nothing, and Export TAP says so.
- **Lon**, **Lat**, **Heading — true**, between **↺ 15°** and **↻ 15°**, and **Align** *(v2.8.8)*: it turns
  the text exactly parallel or square to the nearest runway — whichever of the four directions is
  closest to how it stands now. It needs a runway in the airport.
- **Letter size** — the width and the height of **one** letter, in metres. The two standard sizes are a
  button each: `1 × 3` and `3 × 4.25`.
- **Text colour**, **Background** (`box` or `circle`), **Background colour** and **Outline colour** —
  `none`, `black`, `blue`, `green`, `red`, `white` or `yellow`. `none` leaves that part out.
- **Pointing** — `none`, `left`, `right`, `up` or `down`: an arrow with the text, pointing that way. The
  map draws `left` at the left end of the text and the other three at the right end.
- **Name** — the element's name in the file. Optional: left empty, the row stays empty.

### Taxi Sign

*(v2.5)* A taxiway sign: a location, a destination with its arrow, a runway, the distance remaining. Only
**Export TAP…** uses it. Any number per airport.

**Placing one.** Click the **Taxi Sign** card and click the map where the middle of the sign stands. It
starts as a location sign reading `A`, facing south. Drag the sign to move it, and the cyan grip to turn
it: **the front face looks toward the grip**. On the map both faces are drawn laid flat *(v2.7)*, one each
side of the sign's point: the front on the grip's side, reading the right way up from there, and the back
on the other side, reading the right way up from behind. A face with nothing on it shows as a blank grey
plate.

**Components.** A sign is built from components, shown left to right on its front face. Each one is a
row in the Inspector — its type, its text, ▲ ▼ to move it, ✕ to remove it — and the buttons under the
list add one of each type:

| Type | Looks like | Takes |
|---|---|---|
| `runway` | white on red | digits, capital letters, space, `-` — `23L-05R` |
| `destination` | black on yellow | capital letters, digits, space, `-`, and arrows |
| `location` | yellow on black | capital letters |
| `remainingrunway` | white on black | digits — `10` |
| `linebreak` | — | nothing: what comes after it goes on the **back** face |

Lowercase becomes capitals and anything a type does not take is left out as you type. A **destination**
carries its arrows and hold marks inline: click in its text, then on one of the buttons under it — `↑ ↖ ← ↙ ↓`
for the left-hand arrows, `↑ ↗ → ↘ ↓` for the right-hand ones, and `HOLD0`, `HOLD1`. They are written as
`<LEFT45>`, `<RIGHT90>`, `<HOLD0>` and so on: `B<RIGHT90>` reads **B →**. *(v2.6)* An arrow takes any
angle from `0` to `180`, not only the ones on the buttons: change the number in the text, as in
`<RIGHT30>`. There are only the two hold marks. A `<…>` that is none of these is left out of the file,
and the Inspector says so.

Two examples: a runway sign with a hold mark on its back is `runway 23-05`, `linebreak`,
`destination <HOLD0>`; a location sign with a direction beside it is `location B`, `destination B<RIGHT90>`.

The rest of the Inspector:

- **Lon**, **Lat**, **Facing — true** — the direction the front face looks toward.
- **Size type** — `1` to `4`; `3` to start with.
- **Brightness** — `0.0` to `1.0`; `0.5` to start with.
- **Name** — the element's name in the file. Empty is written as `TAXISIGN`.

### Jetway

*(v2.4)* A boarding bridge on a terminal. Only **Export TAP…** uses it. Any number per airport.

**Placing one.** Click the **Jetway** card and click the map **where the jetway is mounted on the
terminal wall**, then set its heading with the cyan grip. On the map it is drawn in three parts *(v2.7)*:
the base, a square at the mounting point; the extension, a tunnel turned by the extension direction and as
long as the extension amount; and the exit, a square at its end, turned by the exit direction.

In the Inspector, besides **Lon**, **Lat** and **Heading — true**:

- **Mounting elevation** — the height of the mounting point, `3.6` to `6` m.
- **Extension direction** — `-80` to `+80`°, counter-clockwise from the jetway's heading; `0` to start
  with.
- **Extension pitch** — degrees; `-1` by default.
- **Extension amount** — how far it reaches, up to `24.5` m; `0` to start with.
- **Exit direction** — `-80` to `+80`°; `0` to start with.
- **Docked** — whether it starts docked.

A value outside its range is brought back to the nearest end of it.

### Car Lot

*(v2.4)* Rows of parking spaces, filled with cars at random. Only **Export TAP…** uses it. Any number per
airport.

**Placing one.** Click the **Car Lot** card and click the map where the middle of the car park goes; drag
it and turn it like the others. In the Inspector, besides **Lon**, **Lat** and **Heading — true**:
**Rows** and **Spaces per row**, `1` to `100` each, `2` and `10` to start with.

### Aerotow

Where a glider waits to be towed into the air by the DR400. One point and a heading: the tow runs along
that heading. Drag the pink dot or its rope on the map, and the cyan grip to turn it.

![Shot 34 — the Inspector on an aerotow: Lon, Lat, Heading — true, and Name](images/34_inspector_aerotow.jpg)

**Does it need a runway?** No. It usually sits on one, or on the runway's extension when the runway is
too short — but nothing in the format requires one, and PCT does not.

**Name** is normally the runway the start belongs to — `26`. PCT does not guess it for you: a name
guessed from the nearest runway would be a claim about which runway this start feeds, and a wrong one
is worse than an empty box.

### Winch Launch

A glider launched on a cable. Two points — the glider, and the winch at the far end of the rope — and
**no heading**, because the length and the direction are whatever those two points say. Drag either
pink dot, the square winch, or the rope between them.

![Shot 35 — the Inspector on a winch launch: the glider's coordinates, the winch's coordinates, the rope length read back, the glider spacing, and the name](images/35_inspector_winch.jpg)

A fresh winch launch lays out **900 m of rope** pointing north, and the read-out under the two coordinate
pairs gives you the length and the bearing back: `899 m of rope · 260° true. Usually 800–1000 m.` That
range is what a real winch launch uses.

**Glider spacing — m** is for the two-rope case: a two-rope winch launches two gliders side by side, and
this is how far apart they stand — basically a wingspan. PCT starts at 0, which is a single rope; leave it
there unless the launch has two.

**Name** — the runway again, with a letter added if it needs one: `26`, `26W`.

### Installing it

**Export /airports…** in the top bar opens the dialog, and so does the button at the foot of the
**Airport** panel.

![Shot 36 — the Export to /airports dialog: what is about to be written, and the base elevation](images/36_airports_dialog.jpg)

The dialog only writes. Everything under **About to install** is read back from the Inspector rather
than typed here, so there is exactly one place to correct anything.

**Base elevation — m ASL** behaves as it does in the Export dialog: blank asks the elevation service, a
number of your own wins over it, and [section 6](#6-heights--the-one-thing-that-isnt-obvious) is the
argument for measuring one. On a project set to **Sim autoheight** the field disappears, because
everything follows the sim's terrain.

**One rule is Aerofly's, and PCT will not let you past it: an airport needs at least one helipad or one
runway.** With neither, the simulator rejects the whole thing outright and does not add it to its
list. Parking positions and glider starts do not count towards
that floor, however many you place. PCT refuses the install rather than writing something the sim will
throw away.

Everything else is optional, including the objects: an airport with nothing around it installs
perfectly well, and is a reasonable way to find out what Aerofly already has at a spot.

Saving a project has no such rule. A half-built airport is a perfectly ordinary thing to have on the
map, and **Save** never argues with you about it.

### Finding it in the sim

![Shot 37 — installed, with the folder it went into and what to do next](images/37_airports_done.jpg)

Then **restart Aerofly FS 4**, open **LOCATION**, and **search for the name — not the code.**

Aerofly's location search matches airport *names* only. And for a code you invented, the row it hands
back can come up **blank**: your airport really is there — its distance is right, and the map panel
draws it under your own name and code. That one is Aerofly, not you.

This is the single most common "it didn't work" — including for people who built the feature. If the
row is blank, look at the map panel, and you will see your airfield sitting exactly where you put it.

If the blank row bothers you, there is a way around it: use the **real** code of the place you are
building, looked up on ourairports.com or metar-taf.com. Aerofly already knows that one, so the
search row comes back filled in — under *its* name rather than yours. It costs a minute, and it is the
only difference an invented code makes.

Airports go into your **Documents** folder rather than the sim's install directory:
`Aerofly FS 4/scenery/airports/<country>/<code>_<name>/`.

### Changing it, and taking it out

Change anything, install again, and PCT **replaces** what it wrote, and only that: a file you added to
the folder yourself stays — the button reads **Replace in /airports** as soon as it recognises the code
as one of yours. There is no need to burn a fresh code on
every attempt: build, fly, come back, adjust, install again.

![Shot 38 — the airports PCT has installed, each with its own Uninstall](images/38_installed_airports.jpg)

The dialog lists what PCT has installed, with **Uninstall** on each. As with POIs, PCT only lists — and
only removes — folders it made itself, so somebody else's airport can never appear in that list.

You can zip that folder and hand it over the same way you would a POI, as long as its code is not
already an airport on the other machine.

### A TAP file for a converter

**Export TAP…** writes the same airport a third way: as one text file, `<CODE>.tap`, for a TAP
converter, which builds an airport folder from it. This time PCT installs nothing. The file goes into a
folder you choose — usually the converter's input folder — and what happens next is the converter's job.

The first time, the dialog asks for that folder (**Choose…**). PCT remembers it, and **Settings → TAP
folder** shows it and changes it.

What goes in: the airport, its boundary, runways, helipads, parking positions, [tarmacs](#tarmac),
[lines](#line), [ground texts](#ground-text), [taxi signs](#taxi-sign), [jetways](#jetway) and
[car lots](#car-lot), and every object
you placed. **Glider starts** go in a second file beside it, `<CODE>_addendum.tap`, which the converter adds
in when it finds both files side by side. A project without glider starts writes no addendum.
The code, the name and the country follow the same rules as for **Export /airports…**, and the airport
needs its point on the map.

**Set the airport's elevation** in the Airport panel. The converter places every XREF at that height,
so an elevation of 0 puts them at sea level. On **Terrain**, PCT looks the height up when you export; if
the lookup cannot be made (offline, say), the dialog takes a base elevation instead.

Draw the airport's [boundary](#boundary) before you export: without one the dialog warns you, because
the converter needs it.

Two things a `.tap` does not carry, and the dialog tells you when your project has them:

- **An XREF's scale** — it comes out at its normal size.
- **A height for XREFs and plants.** Point lights and airport lights keep theirs.

Each runway end's direction follows its identifier: an end named `05` points about 050°, whichever
threshold on the map it belongs to. An end without a runway number points toward the other end.

Each runway goes in with its **Material** and **Brightness** (standard asphalt at `0.5` until you change
them), its side and centre lines, and each end's markings — see [Runway](#runway).

If a file with that name is already in the folder, PCT asks before replacing it — you may have edited it
by hand since the last export. The same goes for the addendum. If your project no longer has glider
starts but an addendum from an earlier export is still there, replacing removes it, since the converter
would otherwise add its glider starts back in. Nothing else in the folder is ever touched.

### Importing a TAP file

*(v2.8)* **Import TAP…**, beside Export TAP…, goes the other way: it opens a `<CODE>.tap` as a **new
project**, with the airport and everything in it on the map. When `<CODE>_addendum.tap` sits beside it,
its glider starts come in too; picking the addendum itself opens the pair. Like **Open**, it asks first
when the project you have open has unsaved changes.

The import is forgiving, because a `.tap` may come from another tool or have been edited by hand:

- the elements can be in any order, and their numbering can be missing or wrong;
- the rows inside an element can be in any order;
- a missing list is simply empty, and a missing or unreadable value takes PCT's default;
- an element that cannot be placed — no position, a polygon with too few points — is left out;
- a file that ends before its last blocks are closed is read up to its end.

When anything was filled in or left out, a list of notes says what, element by element, once the
project is open. The list scrolls and has **Copy list**, and until the next import **Import notes (N)**
in the top bar opens it again — handy while you correct the `.tap`.

What a `.tap` does not hold comes back as PCT's defaults: XREFs and plants on the terrain, every XREF
at its normal size. Lights and airport lights keep the height their position carries.

The new project has no file yet: **Save** asks where to put it.

### The numbers underneath

Every coordinate and every heading in these panels carries a small grey **`WAD:`** chip under it: the
same value in the units Aerofly keeps inside its own world-airport database — a 0–65536 projected grid
for positions, radians for directions. It changes nothing. It is there because a handful of people
build these entries by hand and were converting the numbers in a spreadsheet. **Double-click a chip to
copy it**; it flashes green when the copy has actually happened.

---

## 10. Cookbook — eight things worth building

A map and several hundred names is a blank canvas, and a blank canvas is the hardest place to start. Here are
eight scenes that take minutes and teach the tool. The first three are all rows, because rows are most
of what anyone builds — and the three of them together are a tour of section 5.

**A row of trees along a road.** Place one plant at each end of the stretch and a handful in between:
the catalog card stays armed, so that's just clicking. Then shift-click the lot and press **Space
evenly**. Don't reach for **Line up** unless the road is genuinely straight — Space evenly keeps each
tree's distance off the line, so a row that follows a bend stays bent and only its gaps get tidied.
Vary the species and the height every few trees or the row reads as a fence. Plants are billboards, so
nothing needs rotating.

**A lit runway where there isn't one.** Plenty of small strips in the sim have no lighting at all.
Place a point light near each end of one edge and four or five roughly along it, shift-click them all,
then **Line up** and **Space evenly** — the row is now as straight and as regular as a real one, at
whatever angle the strip happens to run. To mirror it on the other side, keep the row selected, press
**Ctrl+D**, and walk the copy across with **Shift** + arrow keys, 5 m a press, watching the footprints
against the imagery. White, intensity around 1000. Set visibility group 3 while you're working so you
can see them in daylight, then drop it to 0 and come back at dusk. (Remember: lights need Baked ASL.)

**A line of parked aircraft.** The thing that makes an apron look like an airport rather than a car
park. Drop four or five airliners or light aircraft roughly along the stand, shift-click them, then
**Line up**, **Space evenly**, and **Match row** — that last one turns every one of them to face along
the row, so they park nose-to-tail in one click. If they end up pointing at the wrong end of it, add
180 to the heading, which is one edit for the whole selection. Real stands are hardly ever
north-south, and none of these tools mind what angle yours runs at.

**A working-looking apron.** A hangar, a fuel installation beside it, two or three parked light
aircraft angled toward the taxiway, a couple of cars, and a windsock. Five minutes, and an empty
concrete rectangle turns into a place someone works.

**Your own field.** The airstrip you know, the one that's bare in the sim. This is the scene most
people actually want, and it's the one nobody thinks of first.

**A landmark you can navigate by.** A tall comm mast or a big tower on a ridge, placed where you
always end up looking for one on approach. Set *Terrain*, let PCT find the ground, and you've built
yourself a visual reference.

**Somewhere to start the helicopter.** The hospital roof, the oil platform, the ridge-top clearing,
the pad at the field you fly out of — anywhere Aerofly won't currently let you begin. Drop a
**Helipad**, put a windsock and a hangar beside it so it looks lived-in, fill in a name and a code in
the **Airport** panel, and export it to `/airports`
([section 9](#9-airports--somewhere-to-fly-from)). This is the one that changes how you fly rather
than what you fly past.

**A glider field.** The one scene that uses the parts nobody else uses. Lay a **Runway** along a strip
of flat grass — 600 m is plenty — put an **Aerotow** at one threshold and a **Winch Launch** beside it
with its winch 900 m down the field, and park a **Helipad** or a **Parking** stand by the clubhouse you
build out of a hangar and a couple of cars. Name both glider starts after the runway they belong to.
Then start a flight there in a glider and get winched off your own field.

**A starter project to open and take apart:** `guide/example/kdag_starter.json` in this repository.
It's a small desert outpost beside the runway at Barstow-Daggett — a hangar, a windsock, two parked
Cessnas, a fuel installation, palms and a couple of point lights. Open it in PCT, export it, fly
there, then come back and change things. Learning by modifying something that already works beats
starting from an empty map.

---

## 11. Making the catalog yours — photos and footprints

Two features that cost nothing to skip, and pay off if you use PCT a lot.

### Photos

A catalog card normally shows a drawn icon, sized to the object's real footprint. That icon says
very little: a runway edge light and a taxiway edge light get the same glyph, and Broadleaf 00 and
01 are the same tree a metre apart.

So PCT can show **your own photos** instead — on every card, including lights and plants.

1. Choose where they live: **Settings → Object photos folder**.
2. In the sim, frame the object and take a screenshot **to the clipboard** — `Win+Shift+S` on
   Windows, `Cmd+Ctrl+Shift+4` on macOS.
3. Back in PCT, **right-click that object's card** → **Paste photo from clipboard**.

![Shot 08 — the right-click menu open on a catalog card](images/08_paste_photo.jpg)

That's it: no filename to type, no id to match. The card knows which object it is — the menu prints
the exact name at the top — so the file is named correctly by construction. **Open photos folder** is
in the same menu, and **Remove photo** joins it once the card has one.

![Shot 11 — one card carrying a photo taken in the sim, among cards still showing the drawn icon, with the hover preview enlarging it and the object's exact id spelled out underneath](images/11_photo_on_cards.jpg)

From then on the card carries the photo everywhere it appears, and resting the mouse on it enlarges
the shot — which is the point: two runway light fixtures that share one glyph stop being
interchangeable.

The photos are yours. They're read from your disk, never bundled into PCT, and never written into
your POIs.

You can also fill the folder by hand — name a file after the card's id, in jpg, jpeg, png or webp.
Objects use their bare id (`a380_klm.jpg`); lights and plants are prefixed, because all three share
one folder: `light.runway_edge_light.jpg`, `light.point.jpg`, `plant.palm.08.jpg`. Resting the
mouse on any card tells you the exact name it wants.

### Footprints

An object is drawn on the map as a rectangle at its true size — the sim's own index says how big
each one is. **Lights and plants aren't indexed at all**, so PCT has nothing to draw and they
appear as bare points. A 60-metre approach light bar looks exactly like a single lamp.

If you know the size, tell PCT: **right-click the card → Set footprint…**, type width × depth ×
height in metres, Save. From then on it draws as a real rectangle you can align.

- **Width (X) runs along the facing arrow**, depth (Y) across it. If the box comes out turned 90°,
  swap the two numbers — for a light, PCT has no way to know which way its model was built, so it
  assumes the common case and lets you correct it.
- Height is stored but doesn't change the map: a footprint is a ground outline.
- It works on objects too, if your install's own figure is wrong or missing.
- **Nothing here is exported.** The POI format has no footprint field. This only changes what PCT
  draws while you're placing things.

Your measurements live in your own file, and **rescanning your install never clears them**.
**Settings → Object footprints** has Export and Import, so one person can measure a family of
fixtures once and post the file for everyone else.

![Shot 12 — the footprint dialog on a light fixture: width, depth and height in metres, and a note recording how it was measured](images/12_set_footprint.jpg)

---

## 12. Your own models

Beyond the built-in catalog, PCT can place custom XREF objects you've added to Aerofly yourself —
`.tmb` model files that you, or a scenery add-on, put in your `Aerofly FS 4/scenery/xref/` folder.

A loose `.tmb` won't render on its own: Aerofly needs a small scene-index (`.tmi`) generated for it,
in its own subfolder. PCT does that:

1. **Drop your model** into `…/Aerofly FS 4/scenery/xref/` — the `.tmb` plus its `.ttx` textures.
2. **Rescan** in PCT. Your objects appear with an **unregistered** badge, and a banner offers to
   register them.
3. **Click Register.** PCT reads each model's name and size, generates its `.tmi`, and moves it into
   its own subfolder next to its textures.
4. **Place, rotate, set the height, export** — exactly like a built-in object.

**What's supported:** text-format `.tmb` — what Aerofly's SDK and the AC3D exporter produce — are
read fully. IPACS's pre-compiled binary `.tmb` can't be read automatically and stay greyed out.

**The icon follows the folder's name.** Your objects are listed under **user**, and their icon comes
from the name of the folder they sit in. Name it the way Aerofly names its own (`xref_aircraft`,
`xref_vehicles`, `xref_buildings`), or use a plain word like `helicopters`, `hangars` or `trucks`,
and every object in it shows the matching icon. That includes anyone you share the folder with. A
name PCT can't read gets the generic icon, and a photo of your own still replaces either one.

As everywhere else, PCT copies no model bytes: it re-lays *your* files and writes the small index
next to them.

---

## 13. When something goes wrong

**I placed things, but the sim shows nothing.**

- **Did you restart Aerofly?** It reads `scenery/poi/` at startup only. This is the answer most of
  the time.
- Are you in the right place? The POI folder name encodes its coordinate; fly to what you placed,
  not to where you think you placed it.
- Check the install actually happened: **Export /poi…** → the **Installed POIs** list should show
  your folder.

**I placed a light and see nothing.** Lights only render at night. Set **Visibility group** to
**3 — always on (24 h)** while you're building, or come back at dusk.

**My objects float, or they're buried.** That's the height mode. In **Baked ASL**, PCT bakes an
elevation from an online lookup, and the sim's terrain mesh can differ from it by a few metres.
Either switch the project to **Sim autoheight**, or select the object and use the ± buttons.

**Everything is offset by the same few metres.** Don't move every object — use **Shift — metres**
in the Export dialog to move the whole scene at once.

**An object came out facing the wrong way.** Ignore the heading number and rotate until the
**footprint rectangle** matches the imagery. The rectangle is always true; the heading convention
holds for most models but not every one.

**Export says it can't get the terrain elevation.** No connection, or the service is down. Type a
figure into **Base elevation (m ASL)** and export again, or switch the project to **Sim
autoheight**, which needs no lookup at all.

**Export refuses in autoheight mode.** Autoheight can't place lights (the sim buries them) and
can't use ASL heights. Switch those objects to Terrain, or switch the project to Baked ASL.

**Line up and Space evenly are greyed out.** They need **three or more** objects selected —
shift-click to add to a selection — since two objects are a straight, evenly spaced row already. If
three are selected and the buttons are still dead, they're all sitting on the same spot, and a row of
coincident points has no direction to line up along.

**Arrange moved everything except one object.** That one is **locked**. Locked objects still count
when PCT works out where the row runs, but they never move; clear the lock in the Inspector if you
want it included.

**The catalog says fewer objects than the scan did.** Expected: the Objects list hides the
flexible-jetway parts, which only line up assembled inside an airport's own scenery. Section 4 has the detail.

**I installed an airport and can't find it in LOCATION.** Restart the sim first — an airport is read
at startup just like a POI. Then search for the **name**, not the code: Aerofly's location search
matches names only. If the row that comes back is blank, that is expected for an invented code and your
airport is still there — the map panel draws it under your own name and code. Section 9.

**PCT says my airport code is already an airport on this machine.** Then it is, and installing over it
would make that airport disappear, so PCT won't. Pick another code — they're free to invent.

**Export /airports… says Aerofly needs a helipad or a runway.** That is the simulator's own floor, not
PCT's: an airport with neither is rejected outright and never appears in LOCATION. Place one of the two
from the catalog and install again. Stands and glider starts don't count towards it.

**Export /airports… says the airport is not on the map yet.** It has no coordinate of its own. Place
any element and it takes its point from that, or put it down yourself — **Airport** in the catalog,
then click the map.

**My airport name got cut off, or the airport never appeared at all.** Twenty-nine characters is
Aerofly's limit, and past it the sim drops the whole airport rather than shortening the name. PCT
counts them for you under the field.

**The heading the sim shows isn't the one I typed.** PCT's **Heading — true** is true; Aerofly
reports these headings as magnetic. The difference is the local magnetic variation.

**My helipad or my stand came out twice the size I asked for.** **Size — m** is a *radius*. The circle
on the map is twice that across, and so is the pad.

**I changed a stand's type and its size changed too.** That's the one field in PCT that edits a number
you didn't touch: General Aviation is 7.5 m and the other two are 40 m, applied only while you have
never typed a size of your own. Type one and it stops happening.

**Everything I built is in the world twice.** The project is installed both as a POI and as an airport,
and the airport carries its own copy of every object. Uninstall one of them.

**Something else.** PCT keeps a plain-text log of the session: which folders it used, what the scan
found, and anything that failed. **Settings → Diagnostics → Open log file**. It's rewritten from
scratch every time PCT starts, so it never grows, and nothing in it is sent anywhere. Pasting it
into a forum post saves a round of questions.

---

## 14. Where to go next

**The forum.** PCT was born on the Aerofly forum and most of what's in it came from people there.
Questions, bug reports and scenes you've built are all welcome:
https://www.aerofly.com/community/

**The source.** PCT is GPL-3.0, Electron + TypeScript:
https://github.com/jlgabriel/afs4-poi-creator

**Credit where it's due.** PCT is a community tool. Michael (@ApfelFlieger) had the idea, guided
it from the first sketch to the airports, and argued for a scope that made a first release realistic.
Frank Boës (@Armitage) let PCT bundle his open airport dataset. Christophe (@chrispriv) and Rodeo
untangled how Aerofly decides an object's height, and Christophe went on to design the
Sim-autoheight mode. The full list is in the project README.

PCT is an independent, unofficial community project — not affiliated with or endorsed by IPACS.
Aerofly FS 4 and all its content belong to IPACS; PCT bundles none of it, and the POIs you create
only reference objects you already own.

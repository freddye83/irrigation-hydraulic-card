# Irrigation Hydraulic Card

**English** · [Français](README.fr.md)

[![Validate](https://github.com/freddye83/irrigation-hydraulic-card/actions/workflows/validate.yml/badge.svg)](https://github.com/freddye83/irrigation-hydraulic-card/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Lovelace card for [Home Assistant](https://www.home-assistant.io/) that draws your **garden irrigation** on top of a **2D plan of your plot**. Every piece of equipment is placed freely: controllers (as many as you have), solenoid valves, sprinklers, drip lines, manifold, meter, sensors. Pipes and control wires are drawn point by point. Water flows through the pipes of every open valve and the sprinklers come alive.

It uses the same engine as its sister card [pool-hydraulic-card](https://github.com/freddye83/pool-hydraulic-card), so configurations look alike.

![Screenshot](docs/images/screenshot-light.png)

## Features

- **Plot plan as background**: any image (cadastral plan, cropped satellite view, drawing). You can set its opacity, its fit and where it sits on the canvas.
- **Free equipment**: 26 item types, each placed and sized at the pixel (list below). Any number of each, including **several controllers**.
- **Polygonal watered areas** that follow the real outline of a lawn or a bed, edited corner by corner.
- **Item tree**: sprinklers attached to their zone (`parent`) use coordinates relative to it and follow it when it moves.
- **Zoom** buttons on the plan (and Ctrl + mouse wheel).
- **Sprinklers that show their coverage**: spray heads and micro-sprinklers with an arc and a direction, and rotors whose jet sweeps that arc. Drip lines can have several parallel lines.
- **Pipes** between items with free waypoints. Fluids are mains, rain or well water, fertiliser, drain, control wire and power. A pipe flows when its entities are on (all of them, or at least one), when the solenoid valves it crosses are open, or always.
- **Controllers** with one LED per station, wired to their valves.
- **Visual editor** in the Lovelace UI, the same as pool-hydraulic-card's:
  - drag & drop on a live preview;
  - **Shift + click** on two items creates a pipe;
  - waypoints are added by double-click;
  - the corners of a polygonal area are dragged, added and removed the same way;
  - the *General*, *Items* and *Pipes* tabs hold every option, with entity pickers;
  - full-screen mode.
- Bypass groups, value badges with colour thresholds, alarms and availability frames, tap actions.
- Animations pause when the card is off-screen or when *reduce motion* is requested.
- Follows the Home Assistant theme and language (English / French).

## Installation

### HACS (custom repository)

1. HACS → ⋮ → *Custom repositories* → add `https://github.com/freddye83/irrigation-hydraulic-card`, category **Dashboard**.
2. Install **Irrigation Hydraulic Card**, then reload the browser.

### Manual

Copy `dist/irrigation-hydraulic-card.js` to `/config/www/` and add the resource `/local/irrigation-hydraulic-card.js` (JavaScript module).

## Quick start

1. Copy your plot plan to `/config/www/plans/`, for example `parcelle_1386.png` (see [examples](examples)).
2. Add the card from the card picker (a small example is created), or paste [`examples/parcelle-1386.yaml`](examples/parcelle-1386.yaml).
3. In the editor, set the plan image under *General*, then add and place your equipment and draw the pipes.

## Visual editor

- **Preview**: drag an item to move it. The handle at the bottom-right resizes it. **Alt** moves without the grid.
- **Pipes**: select an item, then **Shift + click** a second one. On a selected pipe you can:
  - drag its points and ends (drop an end on another item to reconnect it);
  - double-click the pipe to add a point, or double-click a point to remove it.
- **Polygonal areas**: select the area, then:
  - drag a corner to move it;
  - drag the small dot in the middle of a side to add a corner;
  - double-click a corner to remove it (3 corners minimum).
  - Set *Shape* to *Polygon* to turn a rectangle or an ellipse into a polygon.
- **General**: title, canvas size (the *Scale the drawing to the width* button rescales everything to a new width), grid, pipe thickness, animations, plot plan (image, opacity, fit, position), bypasses, fluid colours.
- **Items**: list (order = drawing order), add / duplicate / delete, and the full form of the selected item with its value badges.
- **Pipes**: list and form (ends, sides, waypoints, fluid, flow entities, valves crossed, speed, colour).

## Configuration

The drawing uses a virtual canvas of `width` × `height` pixels that scales to the card width.

```yaml
type: custom:irrigation-hydraulic-card
title: Garden
width: 800
height: 460
background:
  image: /local/plans/garden.png
items:
  - { type: controller, id: ctl, name: Controller, at: [20, 40], stations: [switch.lawn] }
  - { type: tap, id: supply, name: Water supply, at: [20, 382] }
  - { type: solenoid, id: v_lawn, name: Lawn, at: [180, 160], entity: switch.lawn }
  - { type: rotor, id: r1, at: [465, 60], size: [170, 170], entity: switch.lawn }
pipes:
  - { start: supply, end: v_lawn, end_edge: bottom, points: [[200, 396]], always_flow: true }
  - { start: v_lawn, start_edge: top, end: r1, end_edge: center, points: [[200, 145], [550, 145]], valves: [v_lawn] }
  - { start: ctl, end: v_lawn, end_edge: left, fluid: signal }
```

### Card options

| Option | Default | Description |
|---|---|---|
| `title` | | Card title |
| `width` / `height` | `1000` / `600` | Virtual canvas size |
| `background` | | `image` (`/local/...`), `opacity` (0–1), `fit` (`contain`, `cover`, `stretch`), `at` / `size` (default: whole canvas) |
| `items` | **required** | Equipment, see below |
| `pipes` | | Pipes and wires, see below |
| `bypasses` | | Groups of manual valves toggled together (`id`, `name`, `line`, `bypass`, `default`, `entity`) |
| `fluids` | | Override fluid colours, e.g. `{ eau: "#2196f3" }` |
| `grid_size`, `pipe_width`, `line_radius`, `flow_speed` | `5`, `8`, `8`, `40` | Editor grid, pipe look, flow speed |
| `scale`, `max_scale`, `font` | | Fixed scale, maximum scale, font |
| `show_toggles`, `animations`, `show_values`, `debug` | | Header buttons and their default state |
| `show_zoom` | `true` | Zoom buttons (− / 100 % / +) on the plan |

### Items

Common options: `type`, `id` (**required**, unique), `name`, `at`, `size`, `parent` (id of a `plan`, `area` or `zone`: `at` — or `points` for a polygon area or a free drip line — becomes relative to its top-left corner and the item follows it; zones and frames can themselves hang on a plan or a frame), `entity`, `on_state`, `on_above`, `status_entity`, `alarm_entity`, `alarm_state`, `label_position` (`bottom`, `top`, `left`, `right`, `inside`, `none`), `fluid`, `accent_color`, `badges`, `badges_offset`, `tap_action`.

`orientation: vertical` lays an item on its side (a quarter turn clockwise; omit it or use `horizontal` for the default). It works for every piece of equipment except the round ones (heads, gauge, tee) and `valve3` / `check_valve`, which use `rotation`. Without `size`, the default width and height are swapped; in the visual editor, changing the orientation turns the frame around its centre.

| Type | What it is | Specific options |
|---|---|---|
| `plan` | Plot plan image as a movable item, drawn under the pipes; hook zones, frames and equipment on it with `parent` so they follow it | `image`, `opacity`, `fit` (`contain`, `cover`, `stretch`) |
| `area` | Watered area, lights up while watering | `color`, `shape` (`polygon`, `rounded`, `rect`, `ellipse`), `points` (polygon corners `[[x, y], …]` in canvas coordinates, replace `at` / `size`), `opacity` |
| `zone` | Dashed frame (valve box, room) | `color` |
| `controller` | Controller / timer | `stations` (zone entities, one LED each) |
| `solenoid` | Solenoid valve (open when `entity` is on) | `orientation`, `default_state` |
| `valve`, `valve3`, `check_valve` | Manual valve, 3-way valve, check valve | `orientation` / `rotation`, `default_state` |
| `sprinkler`, `micro` | Spray head, micro-sprinkler (size = coverage) | `arc` (°), `rotation` (direction of the arc centre, 0 = up) |
| `rotor` | Rotor, the jet sweeps the arc | `arc`, `rotation`, `speed_entity` |
| `drip` | Drip line(s): a rectangle of straight lines, or a free line | `lines`, `spacing`; free line: `points` (`[[x, y], …]`, relative to the parent if any) and `drippers` (number of drippers spread along it) |
| `manifold` | Manifold | `outlets`, `flip` (outlets on top; vertical: outlets on the right, on the left with `flip`) |
| `tap`, `well`, `pump`, `tank` | Water supply, well, pump, tank / rain barrel | `level_entity` (tank), `speed_entity` (pump) |
| `filter`, `pressure_reducer`, `flowmeter`, `gauge` | Line equipment | gauge: `min`, `max`, `warn_above`, `alarm_above`, `unit`, `decimals` |
| `rain_sensor` | Rain sensor (animated when on) | |
| `moisture` | Soil moisture sensor (soil darkens with the value) | `min`, `max` |
| `junction`, `device`, `badge`, `label` | Tee, generic icon or image, values only, text | `icon`, `image` / `direction` / `font_size`, `align`, `bold` |

### Pipes

| Option | Description |
|---|---|
| `start`, `end` | Item ids |
| `start_edge`, `end_edge` | `top`, `right`, `bottom`, `left`, `center` |
| `start_point`, `end_point` | Position along the side, in % |
| `start_outlet`, `end_outlet` | Manifold outlet number (1 = left, or top when vertical) the pipe is attached to; replaces the edge and the % |
| `points` | Waypoints `[[x, y], …]`; without them the route is automatic |
| `fluid` | `eau`, `pluie`, `puits`, `engrais`, `vidange`, `air`, `signal`, `electrique` |
| `flow_entity` | Flows when these entities are on (all of them, or one with `flow_any: true`) |
| `valves` | Valves crossed: closed = no flow. A solenoid with an entity makes the pipe flow when it is open |
| `always_flow`, `reverse`, `style`, `width`, `speed`, `color`, `tap_action` | |

### Upgrading from 0.x

Version 1.0 replaces the 0.x `zones` / `supply` / `manifold` / `controller` schema. A 0.x configuration is still displayed: the card converts it into items and pipes on the fly. Open the visual editor and save once to store the new format, then adjust the positions.

## Demo

Open [`demo/index.html`](demo/index.html) in a browser (from a local clone): a fake `hass` simulates the entities of the plot 1386 example.

## License

[MIT](LICENSE)

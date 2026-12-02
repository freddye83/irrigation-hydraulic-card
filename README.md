# Irrigation Hydraulic Card

**English** · [Français](README.fr.md)

[![Validate](https://github.com/freddye83/irrigation-hydraulic-card/actions/workflows/validate.yml/badge.svg)](https://github.com/freddye83/irrigation-hydraulic-card/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Lovelace card for [Home Assistant](https://www.home-assistant.io/) that draws your **garden irrigation** on top of a **2D plan of your plot**: zones, valve manifold, controller, rain sensor and supply line. Water flows through the pipes of every running zone and the sprinklers come alive.

Sister card of [pool-hydraulic-card](https://github.com/freddye83/pool-hydraulic-card).

![Screenshot](docs/images/screenshot-light.png)

> **Status: 0.1.0, early version.** YAML configuration only (no visual editor yet), rectangular zones.

## Features

- **Plot plan as background**: any image (cadastral plan, cropped satellite view, drawing), with opacity and `contain` / `cover` fit.
- **Zones** drawn on the plan, with their emitters: `spray` heads, `rotor`s, `micro`-sprinklers, `drip` line, `drip_lines` (vegetable garden).
- **Supply line**: water meter, filter, pressure reducer and gauge, master valve, flow meter.
- **Valve manifold**: one valve per zone, ordered from left to right to limit pipe crossings.
- **Controller** with status and **rain sensor** (zones shown as paused when it is active).
- **Animated flow** in the pipes of every running zone; pauses when the card is off-screen or when *reduce motion* is requested.
- **Place zones** mode: drag and resize zones on the plan, then copy the generated `zones:` YAML into your configuration.
- Follows the Home Assistant theme and language (English / French).

## Installation

### HACS (custom repository)

1. HACS → ⋮ → *Custom repositories* → add `https://github.com/freddye83/irrigation-hydraulic-card`, category **Dashboard**.
2. Install **Irrigation Hydraulic Card**, then reload the browser.

### Manual

Copy `dist/irrigation-hydraulic-card.js` to `/config/www/` and add the resource `/local/irrigation-hydraulic-card.js` (JavaScript module).

## Quick start

1. Copy your plot plan to `/config/www/plans/` (for example `parcelle_1386.png`, see [examples](examples)).
2. Add the card, starting from [`examples/parcelle-1386.yaml`](examples/parcelle-1386.yaml) or [`examples/minimal.yaml`](examples/minimal.yaml).
3. Click **Place zones**, move every zone where it really is, click **Copy YAML** and paste the `zones:` block into the card configuration.

## Configuration

The drawing uses a virtual canvas of `width` × `height` pixels that scales to the card width. The plan occupies `plan.at` / `plan.size`; the technical band (controller, supply, manifold) sits under it, its pipe at `supply.y`.

### Card options

| Option | Default | Description |
|---|---|---|
| `title` | | Card title |
| `width` / `height` | `1200` / `1065` | Virtual canvas size |
| `background.image` | | URL of the plan image (`/local/...`) |
| `background.fit` | `contain` | `contain` or `cover` |
| `background.opacity` | `1` | 0.1 to 1 |
| `plan.at` / `plan.size` | `[10, 10]` / 75 % of the height | Area of the plan; zones are kept inside it |
| `show_edit_button` | `true` | Show the **Place zones** button |
| `zones` | **required** | List of zones, see below |
| `supply` | | `y` (pipe height, default `height - 70`), `room_name`, `meter`, `pressure`, `master_valve`, `flow` |
| `manifold` | | `name`, `x` (first valve, default `450`), `step` (spacing, default `140`) |
| `controller` | | `name`, `entity`, `status_entity` (red dashed frame when off), `badges` (first one shown) |
| `rain_sensor` | | `at`, `entity`, `on_state` |
| `badges` | | Value badges under the manifold: `entity`, `name`, `attribute`, `unit`, `decimals`, `at` |

`meter`, `pressure` (`min`, `max`, `unit`, `decimals`), `master_valve` and `flow` take an `entity`.

### Zones

| Option | Description |
|---|---|
| `id` | **Required**, unique |
| `name` | Label |
| `kind` | `spray` (default), `rotor`, `micro`, `drip`, `drip_lines` |
| `heads` | Number of heads, or of lines for `drip_lines` |
| `at` / `size` | **Required**, position and size on the canvas |
| `color` | Zone colour (CSS colour) |
| `entity` | Running state (`on`, `open`, `running`, `watering`…) |
| `on_state` | Custom running state(s) |
| `control_entity` | Entity toggled by the valve, if different from `entity` |
| `moisture_entity` | Soil moisture badge |
| `badges` | Extra badges |
| `label` | Replaces the kind under the name |
| `tap_action` | Tap on the zone, default `more-info` |
| `valve_tap_action` | Tap on the valve, default `toggle` |
| `valve_x` | Force the valve position on the manifold |

Actions: `more-info`, `toggle`, `perform-action` / `call-service` (`perform_action`, `data`, `target`), `navigate`, `none`.

### With OpenSprinkler

The OpenSprinkler integration exposes, for each station, a *running* binary sensor and services to start and stop it. Use the binary sensor as `entity` and a `valve_tap_action` calling the integration's run service. Check the exact entity and service names in *Developer tools*, they depend on your station names.

## Demo

Open [`demo/index.html`](demo/index.html) in a browser (from a local clone): a fake `hass` simulates the entities of the plot 1386 example.

## License

[MIT](LICENSE)

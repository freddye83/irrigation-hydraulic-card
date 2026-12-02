# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

*Toutes les évolutions notables du projet sont listées ici. Chaque entrée est en anglais puis en français.*

## [Unreleased]

## [1.0.1] - 2026-12-02

### Fixed
- A pipe crossing a solenoid valve whose entity does not exist or is unavailable no longer shows water flowing.

*Corrigé : un tuyau qui traverse une électrovanne dont l'entité n'existe pas ou est indisponible n'affiche plus d'eau qui coule.*

## [1.0.0] - 2026-12-02

### Changed (breaking)
- The card is now fully configurable, on the pool-hydraulic-card engine. Every piece of equipment is a free `items` entry with its own position and size, and pipes are `pipes` entries with free waypoints. This replaces the 0.x `zones` / `supply` / `manifold` / `controller` / `rain_sensor` schema. 0.x configurations are converted on the fly; save once from the visual editor to store the new format.

### Added
- 26 item types:
  - watered area, frame, controller (as many as needed, with station LEDs);
  - solenoid valve, manual, 3-way and check valves;
  - spray head, rotor and micro-sprinkler with arc and direction, drip line(s);
  - manifold, water supply, well, pump, tank, filter, pressure reducer, meter, gauge;
  - rain sensor, soil moisture sensor;
  - junction, generic device, badges, text.
- Pipes:
  - irrigation fluids, including a control-wire fluid for controller-to-valve wiring;
  - `flow_any` (flows when at least one entity is on);
  - a pipe crossing a solenoid valve with an entity flows when that valve is open.
- `background` option for the plot plan (image, opacity, fit, position), editable from the *General* tab.
- Visual editor like pool-hydraulic-card's:
  - drag & drop, Shift + click to draw a pipe, waypoints;
  - *General*, *Items* and *Pipes* tabs;
  - bypass groups, value badges, full screen.
- New plot 1386 example and demo.

*Modifié (rupture) : la carte est entièrement paramétrable, sur le moteur de pool-hydraulic-card. Chaque équipement est un élément `items` libre et chaque tuyau un élément `pipes` avec ses points de passage. Les configs 0.x sont converties à la volée ; enregistre une fois depuis l'éditeur visuel.*

*Ajouté :*
- *26 types d'équipements, dont zones arrosées, programmateurs multiples avec voyants de stations, électrovannes, tuyères, turbines et micro-asperseurs avec angle, goutte-à-goutte, nourrice, compteur, capteur de pluie et sonde d'humidité ;*
- *câbles de commande et `flow_any` ;*
- *plan du terrain en fond réglable dans l'éditeur ;*
- *éditeur visuel complet (glisser-déposer, Maj + clic pour un tuyau, points de passage) ;*
- *nouvel exemple parcelle 1386.*

## [0.2.0] - 2026-12-02

### Added
- Visual editor in the Lovelace UI, built like pool-hydraulic-card's: live preview where zones are dragged and resized on the plan (click a zone to select it), *General* (title, size, plan image, fit, opacity, plan area), *Zones* (list, add, duplicate, delete, reorder, full zone form with entity pickers and actions) and *Equipment* (controller, rain sensor, water supply, manifold, badges) tabs, full-screen mode, English and French labels.
- The card shows a live preview in the card picker.

*Ajouté : éditeur visuel dans l'interface Lovelace, sur le modèle de pool-hydraulic-card. Aperçu en direct où l'on déplace et redimensionne les zones sur le plan, onglets Général, Zones et Équipements avec formulaires et sélecteurs d'entités, mode plein écran, libellés en français et en anglais. Aperçu de la carte dans le sélecteur de cartes.*

## [0.1.0] - 2026-12-02

### Added
- First version: 2D plot plan as background, rectangular watering zones (spray heads, rotors, micro-sprinklers, drip line, drip lines), supply line (meter, filter, pressure reducer and gauge, master valve, flow meter), valve manifold, controller and rain sensor.
- Water flows in the pipes of every running zone; sprinklers and drippers light up.
- Tap a valve to toggle its zone, tap a zone or a value for more-info; `tap_action` / `valve_tap_action` configurable.
- "Place zones" mode: drag and resize zones on the plan, then copy the generated `zones:` YAML.
- English / French interface following the Home Assistant language.

*Ajouté : première version. Plan du terrain en fond, zones (tuyères, turbines, micro-asperseurs, goutte-à-goutte), arrivée d'eau (compteur, filtre, réducteur, manomètre, vanne maîtresse, débitmètre), nourrice, contrôleur et capteur de pluie. Eau animée dans les zones en cours, mode « Placer les zones » avec YAML à copier, interface en français et en anglais.*

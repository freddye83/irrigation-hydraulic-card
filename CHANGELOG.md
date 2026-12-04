# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

*Toutes les évolutions notables du projet sont listées ici. Chaque entrée est en anglais puis en français.*

## [Unreleased]

## [1.6.0] - 2026-12-04

### Added
- Editor: drag an item's label on the plan (the name of a watered area, for instance) to move it. The offset is stored in `badges_offset`, as with the *Label offset X / Y* fields.
- Editor: every colour field (area, frame, text, pipe, accent colour) gets a palette, a "default colour" choice, a custom colour picker (with the browser's eyedropper where available) and free input. The *General* tab gets the same picker for each fluid colour.

### Fixed
- Dropping a pipe end on a vertical manifold picks the outlet by height.

*Ajouté : le libellé d'un équipement (nom d'une zone arrosée…) se déplace en le faisant glisser sur le plan ; sélecteur de couleurs (palette, couleur par défaut, couleur personnalisée avec pipette, saisie libre) pour tous les champs couleur et pour les couleurs des fluides. Corrigé : tuyau déposé sur une nourrice verticale accroché à la bonne sortie.*

## [1.5.0] - 2026-12-04

### Added
- `plan` item: the plot plan image as a movable, resizable item, drawn under the pipes (`image`, `opacity`, `fit`). Zones, frames and equipment hooked on it with `parent` follow it when it moves. In the editor, click the plan to select it, then drag it. The *General* tab offers to turn the current `background` into a plan item with the whole drawing hooked on it (nothing moves on screen). `background` keeps working as before.
- Watered areas and frames can now have a `parent` too (a plan, or another frame / area); polygon corners then become relative to the parent, like free drip lines. The editor only offers parents that do not create a loop.
- Deleting a parent hooks its children on the grandparent (or makes them absolute), without moving them.

*Ajouté : équipement `plan` (image du plan déplaçable, sous les tuyaux) auquel on accroche zones, cadres et équipements avec `parent` ; dans l'éditeur, clic sur le plan puis glisser. Bouton « Transformer en équipement Plan déplaçable » dans l'onglet Général pour convertir le fond actuel. Les zones arrosées et les cadres peuvent eux aussi avoir un parent (plan ou cadre).*

## [1.4.0] - 2026-12-04

### Added
- `orientation: vertical` for every piece of equipment (manifold, filter, pump, tank, tap, well, pressure reducer, flowmeter, controller, rain and moisture sensors, valves, drip line, generic device): the drawing is turned a quarter turn clockwise in its frame. Without `size`, the default width and height are swapped. In the editor, *Orientation* turns the frame around its centre.
- Vertical manifold: outlets on the right (on the left with `flip`), outlet 1 at the top. Pipes attached by `start_outlet` / `end_outlet` follow, and connecting a pipe in the editor picks the nearest outlet by height.

*Ajouté : `orientation: vertical` pour tous les équipements (nourrice, filtre, pompe, cuve, robinet, puits, réducteur, débitmètre, contrôleur, capteurs, vannes, goutte-à-goutte, équipement générique), dessin tourné d'un quart de tour ; nourrice verticale avec sorties à droite (à gauche avec `flip`), n° 1 en haut, et tuyaux raccordés en conséquence.*

## [1.3.2] - 2026-12-04

### Fixed
- Editor: selecting a pipe on the plan now also scrolls the pipe list to it (1.3.1 only did it for items).

*Corrigé : un tuyau sélectionné sur le plan est maintenant amené dans la partie visible de la liste des tuyaux (la 1.3.1 ne le faisait que pour les équipements).*

## [1.3.1] - 2026-12-04

### Fixed
- Editor: typing in the *Unique ID* (or name) field no longer loses focus after each letter. A rename now only refreshes the item list and the title, the form stays in place.
- Editor: selecting an item on the plan scrolls the item list to it, even far down a long list (the position was measured before the icons were drawn). In full screen, the side panel also scrolls back to the list if needed.

*Corrigé : la saisie de l'identifiant unique (ou du nom) ne fait plus perdre le focus à chaque lettre ; un équipement sélectionné sur le plan est amené dans la partie visible de la liste, même en bas d'une longue liste (et en plein écran, le panneau latéral revient sur la liste).*

## [1.3.0] - 2026-12-02

### Added
- Manifold outlets: a pipe can be attached to a manifold outlet by its number with `start_outlet` / `end_outlet` (1 = left). The pipe follows the outlet when the manifold moves or changes its number of outlets, with no `start_point` % to adjust. In the editor, connecting or dropping a pipe end on a manifold picks the nearest outlet.
- Free drip lines: a `drip` item can be a free-form line drawn point by point like a pipe (`points`), with a set number of drippers (`drippers`) spread evenly along it. In the editor, *Free line* switches between the line and the classic rectangle; corners are dragged, a double-click on a segment adds one and on a corner removes it. New drip lines are created as free lines. A free line follows its parent zone like any other item.

*Ajouté : les tuyaux s'accrochent à une sortie de la nourrice par son numéro (`start_outlet` / `end_outlet`, 1 = à gauche), sans pourcentage à régler, et la suivent quand elle bouge ; le goutte-à-goutte peut être une ligne libre tracée point par point (`points`) avec un nombre de goutteurs fixé (`drippers`), répartis le long de la ligne. Case « Ligne libre » dans l'éditeur.*

## [1.2.1] - 2026-12-02

### Fixed
- The editor preview (and the card) went blank after a change made in the form, such as a zone's X / Y: the rebuilt drawing was not scaled again until the zoom changed.

*Corrigé : l'aperçu de l'éditeur (et la carte) devenait blanc après une modification dans le formulaire, par exemple le X / Y d'une zone : le dessin reconstruit n'était plus mis à l'échelle tant qu'on ne touchait pas au zoom.*

## [1.2.0] - 2026-12-02

### Added
- Item tree: any item can have a `parent` (a watered `area` or a `zone` frame). Its `at` is then relative to the parent's top-left corner, so moving the zone moves its sprinklers. In the visual editor, the *Parent zone* field attaches an item without moving it; the item list shows each zone with its items indented below it. Moving a zone also moves the waypoints of the pipes between its own items, and editing a polygon's corners leaves its sprinklers in place.
- Zoom buttons (− / 100 % / +) on the plan, and Ctrl + mouse wheel. When zoomed in, the plan scrolls inside the card. `show_zoom: false` hides the buttons.
- Selecting an item on the plan scrolls the editor's item list to it.
- Editor, *General* tab: *Scale the drawing to the width* scales the whole drawing (plan, items, pipes) to the card width, keeping its proportions; the height follows.

*Ajouté : arborescence zones / arroseurs (`parent`, coordonnées relatives, la zone entraîne ses arroseurs ; champ « Zone parente » et liste en arbre dans l'éditeur) ; boutons de zoom − / 100 % / + sur le plan et Ctrl + molette ; la liste des équipements défile jusqu'à l'équipement sélectionné sur le plan ; bouton « Mettre le dessin à l'échelle de la largeur » dans l'onglet Général.*

### Fixed
- The page could freeze ("page not responding"): when the card's height made the page scrollbar appear and disappear, the card resized itself in a loop. The card now detects this and keeps a stable size.

*Corrigé : la page pouvait se figer (« page ne répondant pas ») quand la hauteur de la carte faisait apparaître puis disparaître la barre de défilement : la carte se redimensionnait en boucle.*

## [1.1.0] - 2026-12-02

### Added
- Polygonal watered areas: an `area` with `shape: polygon` and `points: [[x, y], …]` (plan coordinates) follows the real outline of a lawn, a bed or a hedge.
- Visual editor: a selected polygonal area shows its corners. Drag a corner to move it, drag the small dot in the middle of a side to add a corner, double-click a corner to remove it, double-click the area to add a corner on the nearest side. Moving and resizing the whole area still work.
- The *Shape* field gains *Polygon*: switching a rectangle or an ellipse to a polygon creates its corners, and switching back keeps its bounding box. A new area is a polygon by default.
- The plot 1386 example uses the new plan, with the valve box at the top and areas that follow the plot.

*Ajouté : zones arrosées polygonales (`shape: polygon`, `points` en coordonnées du plan). Dans l'éditeur visuel, une zone polygonale sélectionnée montre ses sommets : glisser un sommet pour le déplacer, glisser le petit point au milieu d'un côté pour ajouter un sommet, double-clic sur un sommet pour le supprimer. Le champ Forme propose Polygone (conversion depuis rectangle ou ellipse), et une nouvelle zone est un polygone. L'exemple parcelle 1386 utilise le nouveau plan avec le regard en haut.*

### Fixed
- Double-clicking a waypoint of a selected pipe removes it again (the pointer capture sent the double-click to the canvas).

*Corrigé : le double-clic sur un point d'un tuyau sélectionné le supprime de nouveau.*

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

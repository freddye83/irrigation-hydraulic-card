/*!
 * irrigation-hydraulic-card — plan d'arrosage animé pour Home Assistant (Lovelace)
 * Même moteur que pool-hydraulic-card : équipements positionnés librement sur le plan du terrain,
 * tuyaux tracés point par point, plusieurs contrôleurs, éditeur visuel complet.
 * https://github.com/freddye83/irrigation-hydraulic-card — Licence MIT
 */
const IHC_VERSION = "1.6.0";
const CARD_TAG = "irrigation-hydraulic-card";
const EDITOR_TAG = "irrigation-hydraulic-card-editor";

console.info(
  `%c IRRIGATION-HYDRAULIC-CARD %c v${IHC_VERSION} `,
  "color:#fff;background:#43a047;font-weight:700;border-radius:3px 0 0 3px",
  "color:#2e7d32;background:#e8f5e9;font-weight:700;border-radius:0 3px 3px 0"
);

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const FLUIDS_DEFAULT = {
  eau: "#29b6f6",
  pluie: "#4dd0e1",
  puits: "#26a69a",
  engrais: "#9ccc65",
  vidange: "#8d6e63",
  air: "#b0bec5",
  signal: "#9e9e9e",
  electrique: "#fbc02d",
};
/* ------------------------------------------------------------------ */
/* Traductions (anglais / français selon la langue de Home Assistant)  */
/* ------------------------------------------------------------------ */

const I18N = {
  en: {
    "type.area": "Watered area", "type.zone": "Frame / room", "type.controller": "Controller", "type.solenoid": "Solenoid valve",
    "type.valve": "Manual valve", "type.valve3": "3-way valve", "type.check_valve": "Check valve", "type.sprinkler": "Spray head",
    "type.rotor": "Rotor", "type.micro": "Micro-sprinkler", "type.drip": "Drip line(s)", "type.manifold": "Manifold",
    "type.tap": "Water supply / tap", "type.well": "Well / borehole", "type.pump": "Pump", "type.tank": "Tank / rain barrel",
    "type.filter": "Filter", "type.pressure_reducer": "Pressure reducer", "type.flowmeter": "Water meter / flow meter",
    "type.gauge": "Pressure gauge", "type.rain_sensor": "Rain sensor", "type.moisture": "Soil moisture sensor",
    "type.junction": "Junction / tee", "type.device": "Generic device (icon)", "type.badge": "Values only (badges)", "type.label": "Text", "type.plan": "Plot plan (image)",
    "fluid.eau": "Mains water", "fluid.pluie": "Rain water", "fluid.puits": "Well water", "fluid.engrais": "Fertiliser",
    "fluid.vidange": "Drain", "fluid.air": "Air", "fluid.signal": "Control wire", "fluid.electrique": "Power",
    "f.arc": "Spray arc (°)", "f.lines": "Number of lines", "f.spacing": "Dripper spacing (px)", "f.outlets": "Outlets", "f.flip": "Outlets on top (left when vertical)", "f.free_line": "Free line (drawn point by point)", "f.drippers": "Number of drippers", "f.start_outlet": "Start: manifold outlet no.", "f.end_outlet": "End: manifold outlet no.",
    "f.shape": "Shape", "f.parent": "Parent zone (moves with it, X / Y relative to it)", "f.opacity": "Opacity", "f.stations": "Stations (zone entities, LEDs)",
    "f.bg_image": "Plan image (/local/…)", "f.bg_opacity": "Opacity", "f.bg_fit": "Fit", "f.bg_x": "Plan X", "f.bg_y": "Plan Y", "f.bg_w": "Plan width", "f.bg_h": "Plan height",
    "opt.shape.rect": "Rectangle", "opt.shape.rounded": "Rounded", "opt.shape.ellipse": "Ellipse", "opt.shape.polygon": "Polygon",
    "opt.fit.contain": "Whole image", "opt.fit.cover": "Fill (crop)", "opt.fit.stretch": "Stretch",
    "ui.background": "Plot plan (background)", "ui.fit_drawing": "Scale the drawing to the width", "ui.fit_hint": "After changing the width: scales the whole drawing (plan, items, pipes) to fill that width, keeping its proportions. The height follows.",
    "ui.background_hint": "Put the image in /config/www/ (for example /config/www/plans/plot.png) and enter /local/plans/plot.png. Empty X/Y/width/height = whole card.",
    "f.type": "Item type", "f.id": "ID (unique)", "f.name": "Displayed name", "f.x": "X", "f.y": "Y", "f.w": "Width", "f.h": "Height",
    "f.entity": "State entity (watering / open / rain…)", "f.on_state": "\"On\" states (comma separated)", "f.on_above": "On when value >",
    "f.status_entity": "Availability entity (offline = red frame)", "f.alarm_entity": "Alarm entity (blinks)", "f.alarm_state": "Alarm state",
    "f.label_position": "Label position", "f.fluid": "Fluid", "f.accent_color": "Accent colour", "f.icon": "Icon", "f.image": "Image (URL)", "f.fit": "Fit", "ui.bg_to_plan": "Turn into a movable plan item", "ui.bg_to_plan_hint": "The plan becomes an item hooking the whole drawing: moving it (in the list, or click it then drag it) moves the zones, frames and equipment hooked on it (Parent field).",
    "f.tap_action": "Tap action",
    "f.level_entity": "Level (%)",
    "f.min": "Minimum", "f.max": "Maximum", "f.warn_above": "Orange threshold (value or entity)", "f.alarm_above": "Red threshold (value or entity)",
    "f.unit": "Unit", "f.decimals": "Decimals", "f.orientation": "Orientation", "f.default_state": "State without entity", "f.rotation": "Rotation (°)",
    "f.speed_entity": "Speed entity", "f.speed_min": "Minimum speed", "f.speed_max": "Maximum speed", "f.font_size": "Text size", "f.color": "Colour", "ui.custom_color": "Custom colour (picker)", "ui.no_color": "Default colour", "ui.fluid_colors": "Fluid colours",
    "f.align": "Alignment", "f.bold": "Bold", "f.direction": "Layout", "f.bdx": "Label offset X (or drag the label on the plan)", "f.bdy": "Label offset Y", "f.show_name": "Show name",
    "f.attribute": "Attribute (optional)", "f.thresholds": "Colour thresholds", "f.title": "Title", "f.width": "Plan width (px)", "f.height": "Plan height (px)",
    "f.pipe_width": "Pipe thickness", "f.line_radius": "Bend radius", "f.flow_speed": "Flow speed (px/s)", "f.bypass_storage": "Bypass storage",
    "f.storage_key": "Storage key (default: title)", "f.show_bypass_buttons": "Bypass buttons", "f.grid_size": "Editor grid step",
    "f.show_toggles": "Animations / Values / Grid buttons", "f.animations": "Animations on by default", "f.show_values": "Values shown by default",
    "f.debug": "Grid shown by default", "f.fluids": "Fluid colours", "f.scale": "Scale (empty = fit width)", "f.max_scale": "Maximum scale", "f.font": "Font",
    "f.start": "Start (item)", "f.start_edge": "Start side", "f.start_point": "Start position (%)", "f.end": "End (item)", "f.end_edge": "End side",
    "f.end_point": "End position (%)", "f.points_txt": "Waypoints (x,y x,y …)", "f.flow_entity": "Flows when these entities are on",
    "f.flow_any": "Flows when at least one is on", "f.flow_on_above": "Flows when value >", "f.always_flow": "Always flowing", "f.reverse": "Reverse direction", "f.hot_entity": "Hot water when (entity on)",
    "f.valves": "Valves crossed (closed = no flow; a solenoid with an entity makes the pipe flow when open)", "f.style": "Animation style", "f.speed": "Speed (px/s)",
    "bp.id": "ID", "bp.name": "Name (button)", "bp.line": "Line valves (closed when the bypass is on)", "bp.bypass": "Bypass valves (open when it is on)",
    "bp.default": "On by default", "bp.entity": "Control entity (optional, e.g. input_boolean)",
    "opt.edge.top": "Top", "opt.edge.right": "Right", "opt.edge.bottom": "Bottom", "opt.edge.left": "Left", "opt.edge.center": "Centre",
    "opt.pos.bottom": "Below", "opt.pos.top": "Above", "opt.pos.left": "Left", "opt.pos.right": "Right", "opt.pos.inside": "Inside", "opt.pos.none": "Hidden",
    "opt.align.left": "Left", "opt.align.center": "Centre", "opt.align.right": "Right", "opt.dir.row": "In a row", "opt.dir.column": "In a column",
    "opt.orient.horizontal": "Horizontal", "opt.orient.vertical": "Vertical", "opt.vstate.open": "Open", "opt.vstate.closed": "Closed",
    "opt.v3.a": "Port A (right)", "opt.v3.b": "Port B (bottom)", "opt.v3route.a": "→ port A", "opt.v3route.b": "→ port B",
    "opt.style.dots": "Dots", "opt.style.dashes": "Dashes", "opt.style.none": "None",
    "opt.storage.system": "Shared (all devices and users)", "opt.storage.user": "Per user", "opt.storage.local": "This browser only",
    "ui.animations": "Animations", "ui.values": "Values", "ui.grid": "Grid", "ui.on": "on", "ui.off": "off", "ui.click_toggle": "click to toggle",
    "ui.unavailable": "unavail.", "ui.fullscreen": "Full screen", "ui.fullscreen_exit": "Exit full screen", "ui.fullscreen_title": "Interactive plan in full screen (Esc to exit)",
    "ui.hint": "Interactive plan: drag an item to move it, drag the handle at the bottom-right to resize it. <b>Shift + click</b> a second item: creates a pipe. Selected pipe: drag the points / ends (drop an end on an item to reconnect it), <b>double-click</b> the pipe: adds a point, a point: removes it. <b>Alt</b>: move without the grid. Selected polygonal zone or free drip line: drag a corner to move it, drag a small middle dot to add a corner, <b>double-click</b> a corner: removes it.",
    "ui.tab_general": "General", "ui.tab_items": "Items", "ui.tab_pipes": "Pipes", "ui.bypasses": "Bypasses", "ui.add_bypass": "Add a bypass",
    "ui.bypass_hint": "A click on a valve of the group (or on its button) toggles the whole bypass: line valves closed, bypass valves open. The position is stored as set above (\"Shared\" needs an administrator account to change it).",
    "ui.delete": "Delete", "ui.move_up_below": "Move up (drawn below)", "ui.move_down_above": "Move down (drawn on top)", "ui.duplicate": "Duplicate", "ui.add": "Add",
    "ui.move_up": "Move up", "ui.no_items": "No items.", "ui.no_parent": "None", "ui.zoom_in": "Zoom in", "ui.zoom_out": "Zoom out", "ui.zoom_reset": "Back to 100 %", "ui.values_title": "Displayed values (badges)", "ui.add_value": "Add a value",
    "ui.no_pipes": "No pipes. Tip: select an item, then Shift + click another one on the plan.", "ui.reverse_pipe": "Swap start / end", "ui.add_pipe": "Add a pipe",
    "ui.pipe_title": "Pipe: {a} → {b}", "ui.clear_points": "Clear the points (automatic route)", "ui.new_bypass": "Bypass {n}",
    "err.items": "irrigation-hydraulic-card: the \"items\" list is required.", "err.item": "items[{i}]: invalid item.", "err.type": "items[{i}]: unknown type \"{t}\". Types: {list}",
    "err.id": "items[{i}]: \"id\" is required.", "err.dup": "items[{i}]: duplicate id \"{id}\".", "err.pipes": "irrigation-hydraulic-card: \"pipes\" must be a list.",
    "err.bypasses": "irrigation-hydraulic-card: \"bypasses\" must be a list.", "err.bp_id": "bypasses[{i}]: \"id\" is required.",
    "err.pipe_ends": "pipes[{i}]: ends not found (start \"{s}\" / end \"{e}\").", "err.pipe_unknown": "pipes[{i}]: unknown item \"{id}\".",
    "stub.title": "Watering", "stub.lawn": "Lawn", "stub.beds": "Flower beds",
    "card.name": "Irrigation plan", "card.desc": "Animated watering plan on your plot: controllers, solenoid valves, sprinklers, drip lines, pipes, sensors, freely placed.",
  },
  fr: {
    "type.area": "Zone arrosée", "type.zone": "Cadre / local", "type.controller": "Programmateur / contrôleur", "type.solenoid": "Électrovanne",
    "type.valve": "Vanne manuelle", "type.valve3": "Vanne 3 voies", "type.check_valve": "Clapet anti-retour", "type.sprinkler": "Tuyère",
    "type.rotor": "Turbine", "type.micro": "Micro-asperseur", "type.drip": "Goutte-à-goutte", "type.manifold": "Nourrice / collecteur",
    "type.tap": "Arrivée d'eau / robinet", "type.well": "Puits / forage", "type.pump": "Pompe / surpresseur", "type.tank": "Cuve / récupérateur",
    "type.filter": "Filtre", "type.pressure_reducer": "Réducteur de pression", "type.flowmeter": "Compteur / débitmètre",
    "type.gauge": "Manomètre", "type.rain_sensor": "Capteur de pluie", "type.moisture": "Sonde d'humidité du sol",
    "type.junction": "Raccord / Té", "type.device": "Accessoire générique (icône)", "type.badge": "Valeurs seules (badges)", "type.label": "Texte", "type.plan": "Plan du terrain (image)",
    "fluid.eau": "Eau du réseau", "fluid.pluie": "Eau de pluie", "fluid.puits": "Eau de puits", "fluid.engrais": "Engrais",
    "fluid.vidange": "Vidange", "fluid.air": "Air", "fluid.signal": "Câble de commande", "fluid.electrique": "Alimentation",
    "f.arc": "Angle d'arrosage (°)", "f.lines": "Nombre de lignes", "f.spacing": "Écart des goutteurs (px)", "f.outlets": "Sorties", "f.flip": "Sorties en haut (à gauche si verticale)", "f.free_line": "Ligne libre (tracée point par point)", "f.drippers": "Nombre de goutteurs", "f.start_outlet": "Départ : n° de sortie de la nourrice", "f.end_outlet": "Arrivée : n° de sortie de la nourrice",
    "f.shape": "Forme", "f.parent": "Zone parente (suit ses déplacements, X / Y relatifs à elle)", "f.opacity": "Opacité", "f.stations": "Stations (entités des zones, voyants)",
    "f.bg_image": "Image du plan (/local/…)", "f.bg_opacity": "Opacité", "f.bg_fit": "Ajustement", "f.bg_x": "Plan X", "f.bg_y": "Plan Y", "f.bg_w": "Largeur du plan", "f.bg_h": "Hauteur du plan",
    "opt.shape.rect": "Rectangle", "opt.shape.rounded": "Arrondi", "opt.shape.ellipse": "Ellipse", "opt.shape.polygon": "Polygone",
    "opt.fit.contain": "Image entière", "opt.fit.cover": "Remplir (rogner)", "opt.fit.stretch": "Étirer",
    "ui.background": "Plan du terrain (fond)", "ui.fit_drawing": "Mettre le dessin à l'échelle de la largeur", "ui.fit_hint": "Après un changement de largeur : met tout le dessin (plan, équipements, tuyaux) à l'échelle de cette largeur, en gardant ses proportions. La hauteur suit.",
    "ui.background_hint": "Copie l'image dans /config/www/ (par exemple /config/www/plans/terrain.png) puis saisis /local/plans/terrain.png. X/Y/largeur/hauteur vides = toute la carte.",
    "f.type": "Type d'équipement", "f.id": "Identifiant (unique)", "f.name": "Nom affiché", "f.x": "X", "f.y": "Y", "f.w": "Largeur", "f.h": "Hauteur",
    "f.entity": "Entité d'état (arrosage / ouvert / pluie…)", "f.on_state": "États « marche » (séparés par ,)", "f.on_above": "Marche si valeur >",
    "f.status_entity": "Entité de disponibilité (hors ligne = cadre rouge)", "f.alarm_entity": "Entité d'alarme (clignote)", "f.alarm_state": "État d'alarme",
    "f.label_position": "Position du libellé", "f.fluid": "Fluide", "f.accent_color": "Couleur d'accent", "f.icon": "Icône", "f.image": "Image (URL)", "f.fit": "Ajustement", "ui.bg_to_plan": "Transformer en équipement Plan déplaçable", "ui.bg_to_plan_hint": "Le plan devient un équipement auquel tout le dessin est accroché : le déplacer (clic dessus puis glisser) déplace les zones, cadres et équipements qui y sont accrochés (champ Parent).",
    "f.tap_action": "Action au clic",
    "f.level_entity": "Niveau (%)",
    "f.min": "Minimum", "f.max": "Maximum", "f.warn_above": "Seuil orange (valeur ou entité)", "f.alarm_above": "Seuil rouge (valeur ou entité)",
    "f.unit": "Unité", "f.decimals": "Décimales", "f.orientation": "Orientation", "f.default_state": "État si pas d'entité", "f.rotation": "Rotation (°)",
    "f.speed_entity": "Entité de vitesse", "f.speed_min": "Vitesse min", "f.speed_max": "Vitesse max", "f.font_size": "Taille du texte", "f.color": "Couleur", "ui.custom_color": "Couleur personnalisée (sélecteur)", "ui.no_color": "Couleur par défaut", "ui.fluid_colors": "Couleurs des fluides",
    "f.align": "Alignement", "f.bold": "Gras", "f.direction": "Disposition", "f.bdx": "Décalage libellé X (ou glisser le libellé sur le plan)", "f.bdy": "Décalage libellé Y", "f.show_name": "Afficher le nom",
    "f.attribute": "Attribut (optionnel)", "f.thresholds": "Seuils de couleur", "f.title": "Titre", "f.width": "Largeur du plan (px)", "f.height": "Hauteur du plan (px)",
    "f.pipe_width": "Épaisseur des tuyaux", "f.line_radius": "Rayon des coudes", "f.flow_speed": "Vitesse du flux (px/s)", "f.bypass_storage": "Mémorisation des by-pass",
    "f.storage_key": "Clé de mémorisation (défaut : titre)", "f.show_bypass_buttons": "Boutons de by-pass", "f.grid_size": "Pas de la grille d'édition",
    "f.show_toggles": "Boutons Animations / Valeurs / Grille", "f.animations": "Animations actives par défaut", "f.show_values": "Valeurs affichées par défaut",
    "f.debug": "Grille affichée par défaut", "f.fluids": "Couleurs des fluides", "f.scale": "Échelle (vide = ajustée à la largeur)", "f.max_scale": "Échelle maximale", "f.font": "Police",
    "f.start": "Départ (équipement)", "f.start_edge": "Côté départ", "f.start_point": "Position départ (%)", "f.end": "Arrivée (équipement)", "f.end_edge": "Côté arrivée",
    "f.end_point": "Position arrivée (%)", "f.points_txt": "Points de passage (x,y x,y …)", "f.flow_entity": "Flux actif si ces entités sont en marche",
    "f.flow_any": "Flux si au moins une est en marche", "f.flow_on_above": "Flux si valeur >", "f.always_flow": "Flux permanent", "f.reverse": "Sens inverse", "f.hot_entity": "Eau chaude si (entité en marche)",
    "f.valves": "Vannes traversées (fermées = pas de flux ; une électrovanne avec entité fait couler le tuyau quand elle est ouverte)", "f.style": "Style d'animation", "f.speed": "Vitesse (px/s)",
    "bp.id": "Identifiant", "bp.name": "Nom (bouton)", "bp.line": "Vannes de la ligne (fermées quand le by-pass est activé)", "bp.bypass": "Vannes du by-pass (ouvertes quand il est activé)",
    "bp.default": "Activé par défaut", "bp.entity": "Entité de commande (optionnel, ex. input_boolean)",
    "opt.edge.top": "Haut", "opt.edge.right": "Droite", "opt.edge.bottom": "Bas", "opt.edge.left": "Gauche", "opt.edge.center": "Centre",
    "opt.pos.bottom": "Dessous", "opt.pos.top": "Dessus", "opt.pos.left": "À gauche", "opt.pos.right": "À droite", "opt.pos.inside": "À l'intérieur", "opt.pos.none": "Masqué",
    "opt.align.left": "Gauche", "opt.align.center": "Centre", "opt.align.right": "Droite", "opt.dir.row": "En ligne", "opt.dir.column": "En colonne",
    "opt.orient.horizontal": "Horizontale", "opt.orient.vertical": "Verticale", "opt.vstate.open": "Ouverte", "opt.vstate.closed": "Fermée",
    "opt.v3.a": "Voie A (droite)", "opt.v3.b": "Voie B (bas)", "opt.v3route.a": "→ voie A", "opt.v3route.b": "→ voie B",
    "opt.style.dots": "Points", "opt.style.dashes": "Tirets", "opt.style.none": "Aucune",
    "opt.storage.system": "Partagée (tous appareils et utilisateurs)", "opt.storage.user": "Par utilisateur", "opt.storage.local": "Ce navigateur seulement",
    "ui.animations": "Animations", "ui.values": "Valeurs", "ui.grid": "Grille", "ui.on": "activé", "ui.off": "désactivé", "ui.click_toggle": "cliquer pour basculer",
    "ui.unavailable": "indispo.", "ui.fullscreen": "Plein écran", "ui.fullscreen_exit": "Quitter le plein écran", "ui.fullscreen_title": "Plan interactif en plein écran (Échap pour quitter)",
    "ui.hint": "Plan interactif : glisser un équipement pour le déplacer, poignée en bas à droite pour le redimensionner. <b>Maj + clic</b> sur un 2ᵉ équipement : crée un tuyau. Tuyau sélectionné : glisser les points / extrémités (déposer une extrémité sur un équipement pour la rebrancher), <b>double-clic</b> sur le tuyau : ajoute un point, sur un point : le supprime. <b>Alt</b> : déplacement sans grille. Zone polygonale ou goutte-à-goutte libre sélectionné : glisser un sommet pour le déplacer, glisser un petit point au milieu d'un côté pour ajouter un sommet, <b>double-clic</b> sur un sommet : le supprime.",
    "ui.tab_general": "Général", "ui.tab_items": "Équipements", "ui.tab_pipes": "Tuyaux", "ui.bypasses": "By-pass", "ui.add_bypass": "Ajouter un by-pass",
    "ui.bypass_hint": "Un clic sur une vanne du groupe (ou sur son bouton) bascule tout le by-pass : vannes de ligne fermées, vannes de by-pass ouvertes. La position est mémorisée selon le réglage ci-dessus (« Partagée » nécessite un compte administrateur pour modifier).",
    "ui.delete": "Supprimer", "ui.move_up_below": "Monter (dessous)", "ui.move_down_above": "Descendre (dessus)", "ui.duplicate": "Dupliquer", "ui.add": "Ajouter",
    "ui.move_up": "Monter", "ui.no_items": "Aucun équipement.", "ui.no_parent": "Aucune", "ui.zoom_in": "Zoom avant", "ui.zoom_out": "Zoom arrière", "ui.zoom_reset": "Revenir à 100 %", "ui.values_title": "Valeurs affichées (badges)", "ui.add_value": "Ajouter une valeur",
    "ui.no_pipes": "Aucun tuyau. Astuce : sélectionne un équipement puis Maj + clic sur un autre dans le plan.", "ui.reverse_pipe": "Inverser départ / arrivée", "ui.add_pipe": "Ajouter un tuyau",
    "ui.pipe_title": "Tuyau : {a} → {b}", "ui.clear_points": "Effacer les points (tracé auto)", "ui.new_bypass": "By-pass {n}",
    "err.items": "irrigation-hydraulic-card : la liste « items » est obligatoire.", "err.item": "items[{i}] : élément invalide.", "err.type": "items[{i}] : type « {t} » inconnu. Types : {list}",
    "err.id": "items[{i}] : « id » obligatoire.", "err.dup": "items[{i}] : id « {id} » en double.", "err.pipes": "irrigation-hydraulic-card : « pipes » doit être une liste.",
    "err.bypasses": "irrigation-hydraulic-card : « bypasses » doit être une liste.", "err.bp_id": "bypasses[{i}] : « id » obligatoire.",
    "err.pipe_ends": "pipes[{i}] : extrémités introuvables (start « {s} » / end « {e} »).", "err.pipe_unknown": "pipes[{i}] : équipement « {id} » inconnu.",
    "stub.title": "Arrosage", "stub.lawn": "Pelouse", "stub.beds": "Massifs",
    "card.name": "Plan d'arrosage", "card.desc": "Plan d'arrosage animé sur le terrain : programmateurs, électrovannes, arroseurs, goutte-à-goutte, tuyaux et capteurs placés librement.",
  },
};

// Langue de l'interface : celle de Home Assistant (fr → français, toute autre langue → anglais).
let LANG = String((typeof navigator !== "undefined" && navigator.language) || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
const setLang = (hass) => {
  const code = String(hass?.locale?.language || hass?.language || "").toLowerCase();
  if (!code) return false;
  const next = code.startsWith("fr") ? "fr" : "en";
  const changed = next !== LANG;
  LANG = next;
  return changed;
};
const T = (key, vars) => {
  let s = I18N[LANG][key] ?? I18N.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
};
const tLabel = (prefix) => (name) => (I18N[LANG][`${prefix}.${name}`] ?? I18N.en[`${prefix}.${name}`] ?? name);

const THIN_FLUIDS = new Set(["signal", "electrique"]);

const TYPES = {
  area: { size: [240, 140], icon: "mdi:grass" },
  zone: { size: [400, 200], icon: "mdi:selection" },
  controller: { size: [120, 86], icon: "mdi:timer-cog-outline" },
  solenoid: { size: [40, 40], icon: "mdi:valve" },
  valve: { size: [28, 28], icon: "mdi:valve" },
  valve3: { size: [40, 40], icon: "mdi:call-split" },
  check_valve: { size: [30, 30], icon: "mdi:arrow-right-bold-circle-outline" },
  sprinkler: { size: [90, 90], icon: "mdi:sprinkler" },
  rotor: { size: [140, 140], icon: "mdi:sprinkler-variant" },
  micro: { size: [44, 44], icon: "mdi:water-outline" },
  drip: { size: [180, 30], icon: "mdi:dots-horizontal" },
  manifold: { size: [160, 36], icon: "mdi:pipe" },
  tap: { size: [56, 46], icon: "mdi:faucet" },
  well: { size: [50, 60], icon: "mdi:water-well" },
  pump: { size: [100, 80], icon: "mdi:pump" },
  tank: { size: [50, 66], icon: "mdi:barrel" },
  filter: { size: [44, 72], icon: "mdi:filter" },
  pressure_reducer: { size: [50, 42], icon: "mdi:arrow-collapse-horizontal" },
  flowmeter: { size: [70, 40], icon: "mdi:speedometer" },
  gauge: { size: [54, 54], icon: "mdi:gauge" },
  rain_sensor: { size: [48, 40], icon: "mdi:weather-rainy" },
  moisture: { size: [26, 56], icon: "mdi:water-percent" },
  junction: { size: [12, 12], icon: "mdi:circle-small" },
  device: { size: [70, 60], icon: "mdi:puzzle" },
  badge: { size: [120, 24], icon: "mdi:numeric" },
  label: { size: [120, 24], icon: "mdi:format-text" },
  plan: { size: [800, 500], icon: "mdi:floor-plan" },
};
// Types placés sous les autres à l'ajout (fonds de zone).
const UNDER_TYPES = new Set(["plan", "zone", "area"]);
// Types qui laissent passer ou bloquent l'eau selon leur état (utilisables dans « valves » d'un tuyau).
const VALVE_TYPES = new Set(["valve", "solenoid"]);
const HEAD_TYPES = new Set(["sprinkler", "rotor", "micro"]);
// Équipements qu'on peut poser à l'horizontale ou à la verticale (`orientation: vertical`).
// Les vannes tournent leur dessin elles-mêmes, le goutte-à-goutte suit sa forme ; les autres sont dessinés
// à l'horizontale puis tournés d'un quart de tour (sens horaire) dans leur cadre.
const ORIENT_TYPES = new Set(["valve", "solenoid", "manifold", "filter", "pump", "tank", "tap", "well", "pressure_reducer", "flowmeter", "controller", "rain_sensor", "moisture", "drip", "device"]);
const SELF_ORIENT = new Set(["valve", "solenoid", "drip", "device"]);
const isVert = (it) => !!it && it.orientation === "vertical" && ORIENT_TYPES.has(it.type);

const DEFAULT_LABEL_POS = {
  area: "inside", gauge: "left", tank: "bottom", manifold: "top", rain_sensor: "right", moisture: "right",
  valve: "none", valve3: "none", check_valve: "none", junction: "none",
  sprinkler: "none", rotor: "none", micro: "none", drip: "none",
};
const DEFAULT_FLUID = {};
const DEFAULT_ACCENT = { rain_sensor: "@pluie", area: "#66bb6a" };
const BASE_DUR = { pump: 0.8, flowmeter: 1.0, rotor: 3.5 };
const NO_META = new Set(["label", "badge", "zone", "junction", "plan"]);
// Pas d'état « marche » visuel propre (pas de grisé quand l'entité est à l'arrêt).
const NO_DIM = new Set(["plan", "valve", "valve3", "check_valve", "solenoid", "junction", "tank", "zone", "label", "badge", "manifold", "area", "moisture"]);

const OFF_STATES = new Set([
  "off", "closed", "closing", "false", "idle", "standby", "stop", "stopped", "not_home",
  "none", "0", "offline", "disconnected", "paused", "low",
]);
const COLORS = {
  red: "var(--error-color, #db4437)", orange: "var(--warning-color, #ffa600)",
  green: "var(--success-color, #43a047)", yellow: "#fdd835", blue: "var(--info-color, #039be5)",
  grey: "var(--disabled-text-color, #9e9e9e)", gray: "var(--disabled-text-color, #9e9e9e)",
  primary: "var(--primary-color)",
};

/* ------------------------------------------------------------------ */
/* Utilitaires                                                         */
/* ------------------------------------------------------------------ */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const isNumStr = (s) => typeof s === "string" && /^\s*-?\d+(\.\d+)?\s*$/.test(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Colours come from the config and from entity attributes: only well-formed CSS colours are used,
// anything else (quotes, semicolons, markup…) is dropped before it reaches a style or an attribute.
const CSS_COLOR_RE = /^(?:#[0-9a-f]{3,8}|[a-z]{3,30}|(?:rgb|rgba|hsl|hsla)\(\s*[-+0-9.%\s,/]+\)|var\(--[a-z0-9_-]+(?:\s*,\s*(?:#[0-9a-f]{3,8}|[a-z]{3,30}))?\))$/i;
const cssColor = (v) => {
  if (v == null) return null;
  const s = String(v).trim();
  return CSS_COLOR_RE.test(s) ? s : null;
};
const col = (c) => (c == null ? null : COLORS[c] || cssColor(c));
const rgbOf = (a) =>
  Array.isArray(a) && a.length >= 3 && a.slice(0, 3).every((n) => Number.isFinite(Number(n)))
    ? `rgb(${a.slice(0, 3).map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))).join(",")})`
    : null;
const r2 = (v) => Math.round(v * 100) / 100;
// Zones polygonales : « points » en coordonnées absolues du plan ; « at » / « size » en sont déduits.
const isPoly = (it) => !!it && it.type === "area" && Array.isArray(it.points) && it.points.filter((a) => Array.isArray(a)).length >= 3;
// Goutte-à-goutte en ligne libre : « points » (relatifs au parent s'il y en a un), « drippers » goutteurs répartis.
const isLine = (it) => !!it && it.type === "drip" && Array.isArray(it.points) && it.points.filter((a) => Array.isArray(a)).length >= 2;
const hasPts = (it) => isPoly(it) || isLine(it);
const polyPts = (it) => it.points.filter((a) => Array.isArray(a)).map((a) => [Number(a[0]) || 0, Number(a[1]) || 0]);
function polyBox(pts) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, w: Math.max(1, Math.max(...xs) - x), h: Math.max(1, Math.max(...ys) - y) };
}
// Place un équipement dans la boîte x, y, w, h (pour un polygone : translation + mise à l'échelle des sommets).
function setBox(it, x, y, w, h) {
  if (!hasPts(it)) { it.at = [x, y]; if (w != null) it.size = [w, h]; return; }
  const pts = polyPts(it), b = polyBox(pts);
  const sx = w != null ? w / b.w : 1, sy = h != null ? h / b.h : 1;
  it.points = pts.map(([px, py]) => [r2(x + (px - b.x) * sx), r2(y + (py - b.y) * sy)]);
  delete it.at; delete it.size;
}
// Arborescence : un équipement avec « parent » (zone arrosée ou cadre) a des coordonnées relatives
// au coin haut-gauche de son parent, et le suit quand on le déplace.
// Le plan (image) porte zones, cadres et équipements ; une zone ou un cadre peut à son tour être accroché au plan
// (ou à un autre cadre). Les sommets d'un polygone ou d'une ligne libre accrochés sont relatifs au parent.
const PARENT_TYPES = new Set(["plan", "area", "zone"]);
const canHaveParent = (it) => !!it && it.type !== "plan";
function localGeo(it) {
  if (hasPts(it)) return polyBox(polyPts(it));
  const d0 = TYPES[it.type]?.size || [40, 40];
  const d = isVert(it) && !VALVE_TYPES.has(it.type) ? [d0[1], d0[0]] : d0;
  const at = Array.isArray(it.at) ? it.at : [0, 0];
  const sz = Array.isArray(it.size) ? it.size : d;
  return { x: Number(at[0]) || 0, y: Number(at[1]) || 0, w: Number(sz[0]) || d[0], h: Number(sz[1]) || d[1] };
}
// Origine (coin haut-gauche absolu) du parent d'un équipement, [0, 0] sans parent.
function parentOrigin(find, it, depth = 0) {
  if (!canHaveParent(it) || it.parent == null || it.parent === "" || depth > 8) return [0, 0];
  const p = find(String(it.parent));
  if (!p || p === it) return [0, 0];
  const g = localGeo(p), o = parentOrigin(find, p, depth + 1);
  return [g.x + o[0], g.y + o[1]];
}
const finder = (items) => (id) => items.find((o) => String(o.id) === id);

// Boîte englobante absolue de tout le dessin (plan, équipements, points des tuyaux).
function drawingBox(cfg) {
  const find = finder(cfg.items || []);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x, y, w = 0, h = 0) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + h); };
  (cfg.items || []).forEach((it) => { const g = localGeo(it), o = parentOrigin(find, it); add(g.x + o[0], g.y + o[1], g.w, g.h); });
  (cfg.pipes || []).forEach((p) => (Array.isArray(p?.points) ? p.points : []).forEach((a) => Array.isArray(a) && add(Number(a[0]) || 0, Number(a[1]) || 0)));
  const b = cfg.background;
  if (b && typeof b === "object" && b.image && Array.isArray(b.at) && Array.isArray(b.size)) add(Number(b.at[0]) || 0, Number(b.at[1]) || 0, Number(b.size[0]) || 0, Number(b.size[1]) || 0);
  return x0 === Infinity ? null : { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

// Met tout le dessin à l'échelle k puis le translate de (tx, ty) : coordonnées absolues = a * k + t,
// coordonnées relatives à un parent = a * k, tailles = taille * k.
function scaleDrawing(cfg, k, tx, ty) {
  const R = (v) => Math.round(v * 10) / 10;
  const P = (a) => [R(Number(a[0]) * k + tx), R(Number(a[1]) * k + ty)];
  (cfg.items || []).forEach((it) => {
    const rel = canHaveParent(it) && it.parent != null && it.parent !== "";
    if (hasPts(it)) { it.points = polyPts(it).map((a) => (rel ? [R(a[0] * k), R(a[1] * k)] : P(a))); return; }
    const at = Array.isArray(it.at) ? it.at : [0, 0];
    it.at = rel ? [R(Number(at[0]) * k), R(Number(at[1]) * k)] : P(at);
    const sz = Array.isArray(it.size) ? it.size : TYPES[it.type]?.size;
    if (sz) it.size = [R(Number(sz[0]) * k), R(Number(sz[1]) * k)];
    if (Array.isArray(it.badges_offset)) it.badges_offset = it.badges_offset.map((v) => R(Number(v) * k));
    if (it.spacing != null) it.spacing = R(Number(it.spacing) * k);
    if (it.font_size != null) it.font_size = R(Number(it.font_size) * k);
  });
  (cfg.pipes || []).forEach((p) => { if (Array.isArray(p?.points)) p.points = p.points.filter((a) => Array.isArray(a)).map(P); });
  const b = cfg.background;
  if (b && typeof b === "object" && Array.isArray(b.at) && Array.isArray(b.size)) { b.at = P(b.at); b.size = [R(b.size[0] * k), R(b.size[1] * k)]; }
}
// Sommets d'un polygone tirés d'une boîte (rectangle, ou ellipse à 12 côtés).
function boxPoly(g, ellipse) {
  if (!ellipse) return [[g.x, g.y], [g.x + g.w, g.y], [g.x + g.w, g.y + g.h], [g.x, g.y + g.h]];
  const out = [];
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; out.push([Math.round(g.x + g.w / 2 + (g.w / 2) * Math.cos(a)), Math.round(g.y + g.h / 2 + (g.h / 2) * Math.sin(a))]); }
  return out;
}
const ENTITY_RE = /^[a-z_]+\.[a-z0-9_]+$/;
const uidOf = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, "_");

function evalOn(st, opt = {}) {
  if (!st || st.state === "unavailable" || st.state === "unknown") return null;
  const s = String(st.state);
  if (opt.on_state != null && opt.on_state !== "") {
    const list = Array.isArray(opt.on_state) ? opt.on_state : String(opt.on_state).split(",");
    return list.map((x) => String(x).trim().toLowerCase()).includes(s.toLowerCase());
  }
  if (isNumStr(s)) return parseFloat(s) > (num(opt.on_above) ?? 0);
  return !OFF_STATES.has(s.toLowerCase());
}

function thresholdColor(value, list) {
  if (value == null || !Array.isArray(list)) return null;
  let c = null;
  for (const t of list) {
    if (!t) continue;
    if (t.above != null && value > Number(t.above)) c = t.color;
    if (t.below != null && value < Number(t.below)) c = t.color;
  }
  return col(c);
}

// Points répartis le long d'une ligne brisée : n points aux fractions (i + 0,5) / n de sa longueur.
function alongLine(pts, n) {
  const seg = [];
  let tot = 0;
  for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); tot += l; }
  const out = [];
  for (let k = 0; k < n; k++) {
    let d = (tot * (k + 0.5)) / n, i = 0;
    while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
    const t = seg[i] ? d / seg[i] : 0, a = pts[i], b = pts[i + 1] || a;
    out.push([r2(a[0] + (b[0] - a[0]) * t), r2(a[1] + (b[1] - a[1]) * t)]);
  }
  return out;
}

function anchor(g, edge, pct) {
  const p = (pct == null || pct === "" ? 50 : Number(pct)) / 100;
  switch (edge) {
    case "top": return [g.x + g.w * p, g.y];
    case "bottom": return [g.x + g.w * p, g.y + g.h];
    case "left": return [g.x, g.y + g.h * p];
    case "right": return [g.x + g.w, g.y + g.h * p];
    default: return [g.x + g.w / 2, g.y + g.h / 2];
  }
}

function autoRoute(s, se, e, ee) {
  if (Math.abs(s[0] - e[0]) < 0.6 || Math.abs(s[1] - e[1]) < 0.6) return [];
  const H = (x) => x === "left" || x === "right";
  const V = (x) => x === "top" || x === "bottom";
  if (H(se) && H(ee)) { const m = Math.round((s[0] + e[0]) / 2); return [[m, s[1]], [m, e[1]]]; }
  if (V(se) && V(ee)) { const m = Math.round((s[1] + e[1]) / 2); return [[s[0], m], [e[0], m]]; }
  if (V(se)) return [[s[0], e[1]]];
  return [[e[0], s[1]]];
}

function roundedPath(raw, r) {
  const pts = [];
  for (const p of raw) {
    const l = pts[pts.length - 1];
    if (!l || Math.abs(l[0] - p[0]) > 0.01 || Math.abs(l[1] - p[1]) > 0.01) pts.push(p);
  }
  if (pts.length < 2) return "";
  const D = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
    const d1 = D(p0, p1), d2 = D(p1, p2);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    if (rr < 0.5) { d += ` L${r2(p1[0])} ${r2(p1[1])}`; continue; }
    const a = [p1[0] + ((p0[0] - p1[0]) * rr) / d1, p1[1] + ((p0[1] - p1[1]) * rr) / d1];
    const b = [p1[0] + ((p2[0] - p1[0]) * rr) / d2, p1[1] + ((p2[1] - p1[1]) * rr) / d2];
    d += ` L${r2(a[0])} ${r2(a[1])} Q${r2(p1[0])} ${r2(p1[1])} ${r2(b[0])} ${r2(b[1])}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${r2(l[0])} ${r2(l[1])}`;
}

function gaugeArc(n1, n2, r = 21) {
  const a1 = ((135 + 270 * n1) * Math.PI) / 180, a2 = ((135 + 270 * n2) * Math.PI) / 180;
  const x1 = 30 + r * Math.cos(a1), y1 = 30 + r * Math.sin(a1), x2 = 30 + r * Math.cos(a2), y2 = 30 + r * Math.sin(a2);
  return `M${r2(x1)} ${r2(y1)}A${r} ${r} 0 ${270 * (n2 - n1) > 180 ? 1 : 0} 1 ${r2(x2)} ${r2(y2)}`;
}

/* ------------------------------------------------------------------ */
/* Pictogrammes SVG                                                    */
/* ------------------------------------------------------------------ */

// Point sur un cercle : angle en degrés, 0 = haut, sens horaire.
const polar = (cx, cy, r, deg) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
function sectorPath(cx, cy, r, a0, arc) {
  if (arc >= 359.9) return `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`;
  const p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a0 + arc);
  return `M${cx} ${cy}L${r2(p0[0])} ${r2(p0[1])}A${r} ${r} 0 ${arc > 180 ? 1 : 0} 1 ${r2(p1[0])} ${r2(p1[1])}Z`;
}
function headPicto(c, kind) {
  const arc = clamp(Number(c.arc) || 360, 10, 360);
  const a0 = (Number(c.rot) || 0) - arc / 2;
  const R = 47;
  let jets = "";
  if (kind === "rotor") {
    const full = arc >= 359.9;
    const [x, y] = polar(50, 50, 44, 0);
    jets = `<g class="sweep${full ? " full" : ""}" style="--a0:${r2(a0)}deg;--a1:${r2(full ? a0 + 360 : a0 + arc)}deg"><path class="jet" d="M50 50L${r2(x)} ${r2(y)}" vector-effect="non-scaling-stroke"/></g>`;
  } else {
    const n = kind === "micro" ? Math.max(6, Math.round(arc / 30)) : Math.max(3, Math.round(arc / 30));
    for (let k = 0; k < n; k++) {
      const a = a0 + (arc * (k + 0.5)) / n;
      const [x1, y1] = polar(50, 50, 10, a), [x2, y2] = polar(50, 50, R - 4, a);
      jets += `<path class="jet" style="animation-delay:${((k % 3) * 0.2).toFixed(1)}s" d="M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}" vector-effect="non-scaling-stroke"/>`;
    }
  }
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
    <path class="cov" d="${sectorPath(50, 50, R, a0, arc)}" vector-effect="non-scaling-stroke"/>${jets}
    <circle class="head" cx="50" cy="50" r="${kind === "micro" ? 9 : 6}" vector-effect="non-scaling-stroke"/><circle class="hub" cx="50" cy="50" r="2.2"/></svg>`;
}

function wavePath(y, amp, len, from, to) {
  let d = `M${from} ${y}`;
  for (let x = from; x < to; x += len) d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
  return d;
}

const PICTO = {
  pump: () => `<svg viewBox="0 0 100 80">
    <rect class="base" x="6" y="68" width="88" height="7" rx="3"/>
    <rect class="b" x="6" y="26" width="40" height="38" rx="7"/>
    <path class="t" d="M14 32v26M21 32v26M28 32v26M35 32v26"/>
    <rect class="b" x="44" y="36" width="8" height="18"/>
    <circle class="b" cx="72" cy="45" r="21"/><circle class="acc-s" cx="72" cy="45" r="15"/>
    <g class="spin"><circle class="ghost" cx="72" cy="45" r="13"/><path class="blade" d="M72 45V32M72 45l11.3 6.5M72 45l-11.3 6.5"/></g>
    <circle class="hub" cx="72" cy="45" r="3.5"/>
    <rect class="b" x="63" y="6" width="18" height="17" rx="3"/><path class="t" d="M63 14h18"/>
    <circle class="led" cx="15" cy="19" r="3.5"/></svg>`,
  filter: () => `<svg viewBox="0 0 44 72">
    <rect class="b" x="2" y="8" width="40" height="10" rx="3"/>
    <path class="b" d="M8 18H36V58Q36 68 22 68Q8 68 8 58Z"/>
    <path class="flfill" d="M10 20H34V56Q34 66 22 66Q10 66 10 56Z"/>
    <path class="t" d="M12 28H32M12 36H32M12 44H32M12 52H32"/>
    <rect class="b" x="16" y="0" width="12" height="8" rx="2"/></svg>`,
  controller: (c) => {
    const st = Array.isArray(c.stations) ? c.stations.slice(0, 12) : [];
    const leds = st.length
      ? st.map((on, k) => { const x = st.length === 1 ? 50 : r2(12 + (76 * k) / (st.length - 1)); return `<circle class="st${on === true ? " on" : on === null ? " unk" : ""}" cx="${x}" cy="56" r="4.2"/><text class="stn" x="${x}" y="68" text-anchor="middle">${k + 1}</text>`; }).join("")
      : `<rect class="base" x="12" y="52" width="12" height="8" rx="2"/><rect class="base" x="28" y="52" width="12" height="8" rx="2"/><rect class="base" x="44" y="52" width="12" height="8" rx="2"/>`;
    return `<svg viewBox="0 0 100 76">
    <rect class="b" x="4" y="4" width="92" height="68" rx="7"/>
    <rect class="scr2" x="12" y="12" width="54" height="28" rx="3"/>
    <path class="sig" d="M18 26a8 8 0 1 0 16 0a8 8 0 1 0-16 0M26 21v5l3 2"/><path class="sig" d="M40 33q4-10 8-2t8-6"/>
    <circle class="led" cx="80" cy="18" r="4"/><circle class="led blink" cx="80" cy="31" r="4"/>
    ${leds}</svg>`;
  },
  tank: (c) => `<svg viewBox="0 0 60 80">
    <defs><clipPath id="tk-${c.uid}"><path d="M8 20Q8 14 14 14H46Q52 14 52 20V72Q52 76 48 76H12Q8 76 8 72Z"/></clipPath></defs>
    <rect class="b" x="18" y="4" width="16" height="10" rx="2"/>
    <path class="t" d="M40 14V6h10v8"/>
    <path class="b" d="M8 20Q8 14 14 14H46Q52 14 52 20V72Q52 76 48 76H12Q8 76 8 72Z"/>
    ${c.level != null ? `<g clip-path="url(#tk-${c.uid})"><rect class="tankfl" x="0" y="${r2(76 - 62 * c.level)}" width="60" height="80"/></g>` : `<path class="t" d="M14 70L46 22" stroke-dasharray="3 3"/>`}
    <path class="t" d="M44 30h8M44 45h8M44 60h8"/></svg>`,
  gauge: (c) => {
    const g = c.gauge || { norm: 0, warn: null, alarm: null };
    const nw = g.warn ?? 1, na = g.alarm ?? 1;
    const a = ((135 + 270 * g.norm) * Math.PI) / 180;
    return `<svg viewBox="0 0 60 60"><circle class="b" cx="30" cy="30" r="27"/>
      <path class="gz" stroke="var(--success-color,#43a047)" d="${gaugeArc(0, Math.min(nw, na))}"/>
      ${nw < na ? `<path class="gz" stroke="var(--warning-color,#ffa600)" d="${gaugeArc(nw, na)}"/>` : ""}
      ${na < 1 ? `<path class="gz" stroke="var(--error-color,#db4437)" d="${gaugeArc(na, 1)}"/>` : ""}
      <line class="needle" x1="30" y1="30" x2="${r2(30 + 19 * Math.cos(a))}" y2="${r2(30 + 19 * Math.sin(a))}"/>
      <circle class="hub" cx="30" cy="30" r="3"/>
      ${c.valueText ? `<text class="gtxt" x="30" y="45" text-anchor="middle">${esc(c.valueText)}</text>` : ""}
      ${c.unitText ? `<text class="gunit" x="30" y="52" text-anchor="middle">${esc(c.unitText)}</text>` : ""}</svg>`;
  },
  flowmeter: () => `<svg viewBox="0 0 70 40"><rect class="b" x="2" y="14" width="66" height="12" rx="3"/><circle class="b" cx="35" cy="20" r="15"/><circle class="glass" cx="35" cy="20" r="11"/>
    <g class="spin"><circle class="ghost" cx="35" cy="20" r="9"/><path class="blade" style="stroke-width:3" d="M35 11v18M26 20h18"/></g><circle class="hub" cx="35" cy="20" r="2.5"/></svg>`,
  valve: (c) => {
    const open = c.vstate !== "closed";
    return `<svg viewBox="0 0 60 60"><g transform="${c.vert ? "rotate(90 30 30)" : ""}">
      <path class="vb ${open ? "open" : "closed"} ${c.vstate === "unknown" ? "unk" : ""}" d="M8 16L30 30L8 44ZM52 16L30 30L52 44Z"/>
      <g class="handle ${open ? "" : "shut"}" transform="${open ? "" : "rotate(90 30 30)"}"><path d="M30 30V9M20 9H40"/></g>
      <circle class="hub" cx="30" cy="30" r="3.5"/></g></svg>`;
  },
  valve3: (c) => {
    const b = c.vstate === "b";
    return `<svg viewBox="0 0 60 60"><g transform="rotate(${c.rot || 0} 30 30)">
      <path class="vb open" d="M6 18L30 30L6 42Z"/>
      <path class="vb ${b ? "closed" : "open"}" d="M54 18L30 30L54 42Z"/>
      <path class="vb ${b ? "open" : "closed"}" d="M18 54L30 30L42 54Z"/>
      <path class="arrow" d="${b ? "M30 30V46" : "M30 30H46"}"/>
      <circle class="hub" cx="30" cy="30" r="4"/></g></svg>`;
  },
  check_valve: (c) => `<svg viewBox="0 0 60 60"><g transform="rotate(${c.rot || 0} 30 30)"><circle class="b" cx="30" cy="30" r="20"/><path class="accfl" d="M20 19L41 30L20 41Z"/><path class="bar" d="M44 17V43"/></g></svg>`,
  junction: () => `<svg viewBox="0 0 12 12"><circle class="jn" cx="6" cy="6" r="4.5"/></svg>`,
  solenoid: (c) => {
    const open = c.vstate !== "closed";
    return `<svg viewBox="0 0 60 60"><g transform="${c.vert ? "rotate(90 30 30)" : ""}">
      <path class="vb ${open ? "open" : "closed"} ${c.vstate === "unknown" ? "unk" : ""}" d="M6 30L30 44L6 58ZM54 30L30 44L54 58Z"/>
      <path class="t" style="opacity:.8" d="M30 44V24"/>
      <rect class="b" x="16" y="4" width="28" height="22" rx="4"/>
      <path class="coil" d="M21 10h18M21 15h18M21 20h18"/>
      <circle class="hub" cx="30" cy="44" r="3"/></g></svg>`;
  },
  sprinkler: (c) => headPicto(c, "sprinkler"),
  rotor: (c) => headPicto(c, "rotor"),
  micro: (c) => headPicto(c, "micro"),
  drip: (c) => {
    const W = Math.max(4, c.w), H = Math.max(4, c.h), horiz = W >= H;
    const L = horiz ? W : H, S = horiz ? H : W;
    const n = clamp(Math.round(Number(c.lines) || 1), 1, 30), gap = Math.max(5, Number(c.spacing) || 30);
    let d = "", em = "";
    for (let i = 0; i < n; i++) {
      const o = r2((S * (i + 0.5)) / n);
      d += horiz ? `M4 ${o}H${r2(W - 4)}` : `M${o} 4V${r2(H - 4)}`;
      let k = 0;
      for (let p = gap / 2; p < L - 4; p += gap, k++) {
        const x = horiz ? r2(p) : o, y = horiz ? o : r2(p);
        em += `<circle class="em" cx="${x}" cy="${y}" r="2.2"/><circle class="drop" cx="${x}" cy="${y + 2}" r="1.7" style="animation-delay:${(((k * 7 + i * 3) % 10) * 0.16).toFixed(2)}s"/>`;
      }
    }
    return `<svg viewBox="0 0 ${r2(W)} ${r2(H)}"><path class="dl" d="${d}"/>${em}</svg>`;
  },
  manifold: (c) => {
    const W = Math.max(20, c.w), H = Math.max(14, c.h), n = clamp(Math.round(Number(c.outlets) || 4), 1, 24);
    const bh = Math.max(8, H * 0.5), by = c.flip ? H - bh - 1 : 1;
    let o = "";
    for (let k = 0; k < n; k++) { const x = r2((W * (k + 0.5)) / n); o += `<rect class="b" x="${r2(x - 4)}" y="${c.flip ? 0 : r2(bh - 2)}" width="8" height="${r2(H - bh + 1)}" rx="1.5"/>`; }
    return `<svg viewBox="0 0 ${r2(W)} ${r2(H)}">${o}<rect class="b" x="1" y="${r2(by)}" width="${r2(W - 2)}" height="${r2(bh)}" rx="${r2(bh / 2)}"/><rect class="flfill" x="4" y="${r2(by + 3)}" width="${r2(W - 8)}" height="${r2(bh - 6)}" rx="${r2((bh - 6) / 2)}"/></svg>`;
  },
  tap: () => `<svg viewBox="0 0 60 50">
    <rect class="base" x="0" y="8" width="7" height="30" rx="2"/>
    <rect class="b" x="7" y="16" width="28" height="12" rx="3"/>
    <path class="b" d="M35 16h10a9 9 0 0 1 9 9v9h-9v-7a2 2 0 0 0-2-2h-8z"/>
    <path class="handle-t" d="M21 16V8M13 7h16"/>
    <rect class="stream" x="46.5" y="35" width="6" height="14" rx="3"/></svg>`,
  well: () => `<svg viewBox="0 0 50 60">
    <path class="t" d="M0 18H50"/><path class="soilh" d="M2 22l6-4M10 22l6-4M34 22l6-4M42 22l6-4"/>
    <rect class="b" x="16" y="6" width="18" height="52" rx="3"/>
    <rect class="flfill" x="18" y="30" width="14" height="26" rx="2"/>
    <path class="t" d="M25 6V30"/>
    <rect class="b" x="10" y="0" width="30" height="9" rx="3"/><circle class="led" cx="33" cy="4.5" r="2"/></svg>`,
  pressure_reducer: () => `<svg viewBox="0 0 60 50">
    <rect class="b" x="1" y="32" width="58" height="13" rx="3"/>
    <rect class="flfill" x="4" y="35" width="52" height="7" rx="2"/>
    <path class="b" d="M17 32V20a13 13 0 0 1 26 0V32Z"/>
    <path class="coil" d="M23 28l14-3-14-3 14-3-14-3"/>
    <rect class="b" x="26" y="0" width="8" height="9" rx="2"/></svg>`,
  rain_sensor: () => `<svg viewBox="0 0 60 50">
    <path class="b" d="M16 32a9 9 0 0 1 1-18A13 13 0 0 1 42 13a9.5 9.5 0 0 1 2 19Z"/>
    <path class="rain" d="M20 38l-3 8M30 38l-3 8M40 38l-3 8"/>
    <circle class="led" cx="30" cy="23" r="3.5"/></svg>`,
  moisture: (c) => `<svg viewBox="0 0 26 56">
    <rect class="soil" x="0" y="30" width="26" height="26" rx="3"/>
    <rect class="soilw" x="0" y="30" width="26" height="26" rx="3" style="fill-opacity:${c.level == null ? 0 : r2(0.1 + 0.7 * c.level)}"/>
    <path class="t" style="opacity:.9;stroke-width:2.5" d="M9 26V50M17 26V50"/>
    <rect class="b" x="4" y="6" width="18" height="22" rx="4"/><circle class="led" cx="13" cy="14" r="2.6"/>
    <path class="t" d="M13 6C13 1 20 0 24 2"/></svg>`,

};

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const CARD_CSS = `
:host{display:block;--ihc-stroke:var(--primary-text-color,#212121);--ihc-body:var(--card-background-color,var(--ha-card-background,#fff));}
ha-card{display:block;overflow:hidden;height:100%;box-sizing:border-box;container-type:inline-size}
@container (max-width: 560px){.tools button span{display:none}.tools button{padding:2px 5px}}
.hdr{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px 0;min-height:8px}
.title{font-size:var(--ha-card-header-font-size,24px);color:var(--ha-card-header-color,var(--primary-text-color));line-height:1.2;font-weight:var(--ha-font-weight-normal,400)}
.tools{display:flex;gap:4px;margin-left:auto}
.tools button{background:none;border:1px solid var(--divider-color,#ccc);border-radius:14px;color:var(--secondary-text-color);padding:2px 8px;cursor:pointer;display:flex;align-items:center;gap:3px;font:inherit;font-size:11px;line-height:18px}
.tools button.on{color:var(--primary-color);border-color:var(--primary-color)}
.tools ha-icon{--mdc-icon-size:14px}
.tools{flex-wrap:wrap;justify-content:flex-end}
.tools .bps{display:flex;gap:4px;flex-wrap:wrap;margin-right:6px}
.tools button.bp.act{color:var(--warning-color,#ffa600);border-color:var(--warning-color,#ffa600)}
.item.bpv{cursor:pointer}
.item.bpv:hover svg{filter:drop-shadow(0 0 4px var(--primary-color))}
.wrap{position:relative;overflow:hidden;margin:6px 12px 12px}
.wrap.zoomed{overflow:auto;overscroll-behavior:contain}
.sizer{position:absolute;left:0;top:0;pointer-events:none}
.tools .zm{display:flex;gap:0;margin-left:4px}
.tools .zm button{border-radius:0;padding:2px 6px}
.tools .zm button:first-child{border-radius:14px 0 0 14px}
.tools .zm button:last-child{border-radius:0 14px 14px 0}
.tools .zm button+button{border-left:none}
.tools .zm .zv{display:inline!important;min-width:34px;text-align:center}
.stage{position:absolute;left:0;top:0;transform-origin:0 0;font-family:var(--ihc-font,inherit);user-select:none;-webkit-user-select:none}
.stage.editing{touch-action:none}
.stage.grid{background-image:linear-gradient(to right,rgba(127,127,127,.13) 1px,transparent 1px),linear-gradient(to bottom,rgba(127,127,127,.13) 1px,transparent 1px);background-size:10px 10px;outline:1px dashed rgba(127,127,127,.4)}
svg.layer{position:absolute;left:0;top:0;overflow:visible}
.items,.metas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.errors{color:var(--error-color);font-size:12px;padding:0 16px 10px;white-space:pre-line}
/* tuyaux */
.pipe .wall{fill:none;stroke:var(--ihc-pipe-wall,rgba(127,127,127,.42));stroke-linecap:round;stroke-linejoin:round}
.pipe .water{fill:none;stroke:var(--fc);stroke-linecap:round;stroke-linejoin:round;opacity:.32;transition:opacity .5s,stroke .5s}
.pipe.flow .water{opacity:.92}
.pipe .dots{fill:none;stroke:rgba(255,255,255,.9);stroke-linecap:round;stroke-dasharray:.01 20;display:none;animation:ihcflow var(--dur,.5s) linear infinite}
.pipe .dots.dashes{stroke-dasharray:8 12;stroke-linecap:butt;stroke:rgba(255,255,255,.55)}
.pipe.flow .dots{display:inline}
.pipe.flow .dots.none{display:none}
.pipe.rev .dots{animation-direction:reverse}
.pipe.thin .water{stroke-dasharray:5 4;opacity:.55}
.pipe.thin.flow .water{opacity:.9}
.pipe.thin .dots{stroke:var(--fc)}
.pipe .hit{fill:none;stroke:transparent;stroke-width:14;pointer-events:stroke;cursor:pointer}
.pipe.sel .water{stroke-dasharray:none;opacity:1;filter:drop-shadow(0 0 3px var(--primary-color))}
@keyframes ihcflow{to{stroke-dashoffset:-20}}
/* équipements */
.item{position:absolute;box-sizing:border-box;pointer-events:auto;cursor:pointer;--a:var(--primary-color);--fl:#29b6f6}
.item svg{width:100%;height:100%;display:block;overflow:visible}
.item .rotv{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(90deg);pointer-events:none}
.item .b{fill:var(--ihc-body);stroke:var(--ihc-stroke);stroke-width:2;stroke-opacity:.7}
.item .base{fill:var(--ihc-stroke);opacity:.22}
.item .t{fill:none;stroke:var(--ihc-stroke);stroke-width:1.5;opacity:.45}
.item .acc{fill:var(--a)} .item .accfl{fill:var(--fl)}
.item .acc-s{fill:none;stroke:var(--a);stroke-width:2.5}
.item .blade{fill:none;stroke:var(--a);stroke-width:4;stroke-linecap:round}
.item .hub{fill:var(--ihc-stroke);opacity:.8}
.item .led{fill:var(--a)}
.item .ghost{fill:transparent;stroke:none}
.item .glass{fill:var(--fl);fill-opacity:.14;stroke:var(--ihc-stroke);stroke-width:2;stroke-opacity:.7}
.item .flfill{fill:var(--fl);opacity:.15;transition:opacity .5s}
.item.on .flfill,.item.noent .flfill{opacity:.55}
.item .sol{opacity:0}.item.on .sol{opacity:.3}
.item .sand{fill:#d7b98e;opacity:.75}
.item .scr{fill:var(--a);opacity:.85}
.item .scr2{fill:var(--ihc-stroke);opacity:.1}
.item .sig{fill:none;stroke:var(--a);stroke-width:2;stroke-linejoin:round}
.item .plate{stroke:var(--a);stroke-width:3;stroke-linecap:round}
.item .coil{fill:none;stroke:var(--a);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.item .uvl{fill:var(--a);opacity:.85}
.item .lens{fill:var(--a);opacity:.22;transition:opacity .4s}
.item.on .lens{opacity:.95}
.item .bulb{fill:none;stroke:var(--ihc-stroke);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;opacity:.75}
.item.on .bulb{stroke:#6d4c00;opacity:1}
.item .rays{fill:none;stroke:var(--a);stroke-width:1.8;stroke-linecap:round;opacity:0;transition:opacity .4s}
.item.on .rays{opacity:1}
.item .tankfl{fill:var(--fl);opacity:.8}
.item .gz{fill:none;stroke-width:4}
.item .needle{stroke:var(--error-color,#db4437);stroke-width:2.2;stroke-linecap:round}
.item .gtxt{font-size:9px;fill:var(--primary-text-color);font-weight:600}
.item .gunit{font-size:6px;fill:var(--secondary-text-color)}
.item .vb{stroke:var(--ihc-stroke);stroke-width:2;stroke-opacity:.7;stroke-linejoin:round}
.item .vb.open{fill:var(--fl)}
.item .vb.closed{fill:var(--disabled-text-color,#9e9e9e);fill-opacity:.35}
.item .vb.unk{fill-opacity:.15;stroke-dasharray:3 2}
.item .handle path{fill:none;stroke:var(--ihc-stroke);stroke-width:3.5;stroke-linecap:round}
.item .handle.shut path{stroke:var(--error-color,#db4437)}
.item .arrow{fill:none;stroke:var(--ihc-stroke);stroke-width:3;stroke-linecap:round}
.item .bar{stroke:var(--ihc-stroke);stroke-width:3;stroke-linecap:round}
.item .jn{fill:var(--fl);stroke:var(--ihc-pipe-wall,rgba(127,127,127,.6));stroke-width:2}
.item .coping{fill:var(--ihc-body);stroke:var(--ihc-stroke);stroke-width:2;stroke-opacity:.5}
.item .wv{fill:none;stroke:rgba(255,255,255,.65);stroke-width:1.5}
.item .cover{fill:var(--ihc-stroke);opacity:.35}
.item .bub{fill:#fff;opacity:0}
.spin{transform-box:fill-box;transform-origin:center}
.item.on .spin{animation:ihcspin var(--dur,1s) linear infinite}
.item.on .bub{animation:ihcbub 1.8s ease-in infinite}
.item.on .wave{animation:ihcwave 6s linear infinite}
.item.on .pulse{animation:ihcpulse 1.4s ease-in-out infinite}
.item.on .blink{animation:ihcblink 1.2s steps(2) infinite}
.item.unav{opacity:.45}
.item.down svg{filter:grayscale(1)}
.item.down{outline:2px dashed var(--error-color,#db4437);outline-offset:3px;border-radius:6px}
.item.alarm{animation:ihcalarm 1s ease-in-out infinite;border-radius:6px}
.item.t-zone{pointer-events:none;cursor:default;border:1.5px dashed var(--divider-color,rgba(127,127,127,.5));border-radius:12px;background:rgba(127,127,127,.04)}
.item.t-zone .zcap{position:absolute;left:10px;top:6px;font-size:12px;font-weight:500;color:var(--secondary-text-color);pointer-events:auto;cursor:pointer;text-transform:uppercase;letter-spacing:.05em}
.item.t-label{display:flex;align-items:center;color:var(--primary-text-color);white-space:nowrap}
.item.t-badge .bl{display:flex;gap:4px;flex-wrap:wrap}
.item.t-badge .bl.col{flex-direction:column;align-items:flex-start}
.item.t-device .dev{width:100%;height:100%;box-sizing:border-box;border:2px solid rgba(127,127,127,.5);border-radius:10px;background:var(--ihc-body);display:flex;align-items:center;justify-content:center;overflow:hidden}
.item.t-device .dev ha-icon{--mdc-icon-size:min(60%,40px);color:var(--a)}
.item.t-device .dev img{max-width:100%;max-height:100%;object-fit:contain}
/* arrosage */
.bg{position:absolute;left:0;top:0;pointer-events:none}
.item .cov{fill:var(--fl);fill-opacity:.07;stroke:var(--fl);stroke-opacity:.45;stroke-width:1.2;stroke-dasharray:4 4;transition:fill-opacity .5s}
.item.on .cov{fill-opacity:.26;stroke-dasharray:none}
.item .head{fill:var(--ihc-body);stroke:var(--ihc-stroke);stroke-width:1.5;stroke-opacity:.7}
.item.on .head{fill:var(--fl)}
.item .jet{fill:none;stroke:var(--fl);stroke-width:2;stroke-linecap:round;stroke-dasharray:2 5;opacity:0}
.item.on .jet{opacity:.95;animation:ihcjet .5s linear infinite}
.item .sweep{transform-box:view-box;transform-origin:50px 50px;transform:rotate(var(--a0))}
.item.on .sweep{animation:ihcsweep var(--dur,3.5s) ease-in-out infinite alternate}
.item.on .sweep.full{animation-timing-function:linear;animation-direction:normal}
.item .dl{fill:none;stroke:var(--ihc-stroke);stroke-opacity:.5;stroke-width:3;stroke-linecap:round;transition:stroke .5s}
.item.on .dl{stroke:var(--fl);stroke-opacity:.9}
.item .em{fill:var(--ihc-stroke);opacity:.55}
.item.on .em{fill:var(--fl);opacity:1}
.item .drop{fill:var(--fl);opacity:0}
.item.on .drop{animation:ihcdrop 1.6s ease-in infinite}
.item .stream{fill:var(--fl);opacity:0;transition:opacity .4s}
.item.on .stream{opacity:.85;animation:ihcpulse 1s ease-in-out infinite}
.item .handle-t{fill:none;stroke:var(--a);stroke-width:3.5;stroke-linecap:round}
.item .rain{fill:none;stroke:var(--fl);stroke-width:2.5;stroke-linecap:round;opacity:0}
.item.on .rain{opacity:1;animation:ihcrain .8s linear infinite;stroke-dasharray:4 4}
.item .soil{fill:#8d6e63;opacity:.45}
.item .soilw{fill:var(--fl)}
.item .soilh{fill:none;stroke:#8d6e63;stroke-width:1.5;opacity:.7}
.item .st{fill:var(--ihc-stroke);opacity:.2}
.item .st.on{fill:var(--success-color,#43a047);opacity:1}
.item .st.unk{opacity:.08}
.item .stn{font-size:7px;fill:var(--secondary-text-color)}
.item.t-area{border:2px dashed var(--ac);overflow:hidden;transition:border-color .5s}
.item.t-area .ar{position:absolute;inset:0;background:var(--ac);opacity:var(--ao,.16);transition:opacity .5s}
.item.t-area.on{border-style:solid}
.item.t-area.on .ar{opacity:calc(var(--ao,.16) + .2);animation:ihcarea 2.4s ease-in-out infinite}
@keyframes ihcjet{to{stroke-dashoffset:-7}}
@keyframes ihcsweep{from{transform:rotate(var(--a0))}to{transform:rotate(var(--a1))}}
@keyframes ihcdrop{0%{opacity:0;transform:translateY(0)}25%{opacity:1}100%{opacity:0;transform:translateY(7px)}}
@keyframes ihcrain{to{stroke-dashoffset:-8}}
@keyframes ihcarea{50%{filter:brightness(1.25)}}
.item.t-area.poly{border:none;overflow:visible;pointer-events:none;background:none}
.item.t-drip.line{pointer-events:none;overflow:visible}
.item.t-drip.line svg{position:absolute;left:0;top:0;overflow:visible}
.item.t-drip.line .dl{stroke-width:3.5;stroke-linejoin:round}
.item.t-drip.line .dlh{fill:none;stroke:transparent;stroke-width:16;stroke-linecap:round;stroke-linejoin:round;pointer-events:stroke;cursor:pointer}
.editing .item.t-drip.line .dlh{cursor:move}
.item.t-area.poly .pg{position:absolute;left:0;top:0;overflow:visible}
.item.t-area.poly polygon{fill:var(--ac);fill-opacity:var(--ao,.16);stroke:var(--ac);stroke-width:2;stroke-dasharray:7 5;stroke-linejoin:round;pointer-events:visiblePainted;cursor:pointer;transition:fill-opacity .5s}
.item.t-area.poly.on polygon{stroke-dasharray:none;fill-opacity:calc(var(--ao,.16) + .2);animation:ihcarea 2.4s ease-in-out infinite}
.editing .item.t-area.poly polygon{cursor:move}
@keyframes ihcspin{to{transform:rotate(360deg)}}
@keyframes ihcbub{0%{opacity:0;transform:translateY(0)}20%{opacity:.9}100%{opacity:0;transform:translateY(-22px)}}
@keyframes ihcwave{to{transform:translateX(-50px)}}
@keyframes ihcpulse{50%{opacity:.35}}
@keyframes ihcblink{50%{opacity:.2}}
@keyframes ihcalarm{0%,100%{box-shadow:0 0 0 0 transparent}50%{box-shadow:0 0 0 3px var(--error-color,#db4437),0 0 14px var(--error-color,#db4437)}}
/* libellés & badges */
.meta{position:absolute;display:flex;flex-direction:column;gap:3px;pointer-events:none;font-size:12px;color:var(--primary-text-color)}
.meta.m-bottom{transform:translateX(-50%);align-items:center;text-align:center}
.meta.m-top{transform:translate(-50%,-100%);align-items:center;text-align:center;flex-direction:column}
.meta.m-left{transform:translate(-100%,-50%);align-items:flex-end;text-align:right}
.meta.m-right{transform:translateY(-50%);align-items:flex-start}
.meta.m-inside{justify-content:center;align-items:center;text-align:center}
.meta.m-free{align-items:flex-start}
.meta .cap{font-weight:500;line-height:14px;white-space:nowrap;text-shadow:0 0 3px var(--ihc-body),0 0 3px var(--ihc-body)}
.meta .pcap{position:absolute;left:16px;bottom:12px;font-weight:500;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.55)}
.meta .tmp{font-size:28px;font-weight:600;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.55);line-height:1.1}
.meta .bl{display:flex;flex-wrap:wrap;gap:3px;justify-content:inherit}
.meta.m-bottom .bl,.meta.m-top .bl,.meta.m-inside .bl{justify-content:center}
.meta.m-left .bl,.meta.m-right .bl{flex-direction:column;align-items:inherit}
.bdg{display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:10px;background:var(--secondary-background-color,rgba(127,127,127,.15));border:1px solid var(--bc,transparent);font-size:11px;line-height:16px;color:var(--primary-text-color);white-space:nowrap;pointer-events:auto;cursor:pointer}
.bdg .bn{color:var(--secondary-text-color)}
.bdg .bv{font-weight:600;color:var(--bc,var(--primary-text-color))}
.bdg ha-icon{--mdc-icon-size:13px;color:var(--secondary-text-color)}
.bdg.unav .bv{color:var(--disabled-text-color,#9e9e9e);font-weight:400}
.hide-values .bdg{display:none}
.paused *,.noanim *{animation-play-state:paused!important}
@media (prefers-reduced-motion: reduce){.stage *{animation:none!important}}
/* mode édition */
.editing .item{cursor:move}
.editing .meta,.editing .bdg{pointer-events:none}
.editing .item.t-zone .zcap{cursor:move}
.editing .item.t-area{cursor:move}
.editing .meta .cap{pointer-events:auto;cursor:move;border-radius:4px}
.editing .meta .cap:hover{outline:1px dashed var(--primary-color)}
.editing .item.sel:not(.t-zone){filter:drop-shadow(0 0 4px var(--primary-color))}
svg.ovl{pointer-events:none}
svg.ovl .selr{fill:none;stroke:var(--primary-color);stroke-width:1.5;stroke-dasharray:4 3}
svg.ovl .hdl{fill:var(--primary-color);stroke:#fff;stroke-width:1.5;pointer-events:all;cursor:pointer}
svg.ovl .hdl.rz{cursor:nwse-resize}
svg.ovl .hdl.auto{fill:var(--ihc-body);stroke:var(--primary-color)}
svg.ovl .hdl.end{fill:var(--accent-color,#ff9800)}
svg.ovl .selp{fill:none;stroke:var(--primary-color);stroke-width:1.5;stroke-dasharray:4 3}
svg.ovl .hdl.vx{cursor:move}
svg.ovl .hdl.vmid{fill:var(--ihc-body);stroke:var(--primary-color);cursor:copy;opacity:.85}
.coords{position:absolute;right:4px;bottom:2px;font-size:10px;color:var(--secondary-text-color);background:var(--ihc-body);padding:0 4px;border-radius:4px;pointer-events:none;opacity:.85}
`;

/* ------------------------------------------------------------------ */
/* Carte                                                               */
/* ------------------------------------------------------------------ */

class IrrigationHydraulicCard extends HTMLElement {
  static getConfigElement() { return document.createElement(EDITOR_TAG); }
  static getStubConfig() {
    // noms de l'exemple dans la langue de l'interface
    const stub = clone(STUB_CONFIG);
    stub.title = T("stub.title");
    const nm = { pelouse: "stub.lawn", ev1: "stub.lawn", massifs: "stub.beds", ev2: "stub.beds" };
    for (const it of stub.items) if (it.name) it.name = nm[it.id] ? T(nm[it.id]) : T(`type.${it.type}`);
    return stub;
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._nodes = new Map();
    this._editing = false;
    this._sel = null;
    this._drag = null;
    this._scale = 1;
  }

  setConfig(config) {
    config = migrateLegacy(config);
    if (!config || !Array.isArray(config.items)) throw new Error(T("err.items"));
    const seen = new Set();
    config.items.forEach((it, i) => {
      if (!it || typeof it !== "object") throw new Error(T("err.item", { i }));
      if (!it.type || !TYPES[it.type]) throw new Error(T("err.type", { i, t: it.type, list: Object.keys(TYPES).join(", ") }));
      if (!it.id) throw new Error(T("err.id", { i }));
      if (seen.has(String(it.id))) throw new Error(T("err.dup", { i, id: it.id }));
      seen.add(String(it.id));
    });
    if (config.pipes != null && !Array.isArray(config.pipes)) throw new Error(T("err.pipes"));
    if (config.bypasses != null && !Array.isArray(config.bypasses)) throw new Error(T("err.bypasses"));
    (config.bypasses || []).forEach((b, i) => { if (!b || !b.id) throw new Error(T("err.bp_id", { i })); });
    this._config = clone(config);
    this._bpByValve = new Map();
    (this._config.bypasses || []).forEach((bp) => {
      [].concat(bp.line || []).forEach((v) => this._bpByValve.set(String(v), { bp, role: "line" }));
      [].concat(bp.bypass || []).forEach((v) => this._bpByValve.set(String(v), { bp, role: "bypass" }));
    });
    this._entities = null;
    this._ui = this._loadUi();
    this._built = false;
    this._nodes = new Map();
    this._render();
  }

  set hass(h) {
    const old = this._hass;
    this._hass = h;
    const langChanged = setLang(h);
    if (!this._config) return;
    if (!this._entities) this._entities = this._collectEntities();
    this._initStore();
    if (!old || langChanged || this._entities.some((e) => old.states[e] !== h.states[e]) || old.themes !== h.themes) this._render();
  }
  get hass() { return this._hass; }

  getCardSize() { return Math.max(3, Math.round((Number(this._config?.height) || 500) / 60)); }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  getLayoutOptions() { return { grid_columns: 4, grid_min_columns: 2 }; }

  connectedCallback() {
    if (window.ResizeObserver && !this._ro) {
      this._ro = new ResizeObserver(() => this._applyScale(true));
    }
    if (window.IntersectionObserver && !this._io) {
      this._io = new IntersectionObserver((ent) => {
        const vis = ent.some((e) => e.isIntersecting);
        this._root?.classList.toggle("paused", !vis);
      });
    }
    if (this._built) this._observe();
    if (this._hass && this._config) this._initStore();
  }
  disconnectedCallback() { this._ro?.disconnect(); this._io?.disconnect(); this._unsubStore(); }
  _observe() {
    if (this._wrap) { this._ro?.observe(this._wrap); this._io?.observe(this); }
  }

  /* ---------- préférences d'affichage (boutons) ---------- */
  _uiKey() { return `${CARD_TAG}:${this._config?.title || "default"}`; }
  _loadUi() {
    const c = this._config || {};
    const d = { anim: c.animations !== false, values: c.show_values !== false, grid: !!c.debug };
    try { const s = JSON.parse(localStorage.getItem(this._uiKey()) || "null"); if (s && c.show_toggles !== false) Object.assign(d, s); } catch (e) { /* stockage indisponible */ }
    return d;
  }
  _saveUi() { try { localStorage.setItem(this._uiKey(), JSON.stringify(this._ui)); } catch (e) { /* ignoré */ } }

  _collectEntities() {
    const out = new Set();
    const walk = (v) => {
      if (typeof v === "string") { if (ENTITY_RE.test(v)) out.add(v); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(this._config.items); walk(this._config.pipes); walk(this._config.bypasses);
    return [...out];
  }

  /* ---------- by-pass : position mémorisée ---------- */
  _storeKey() {
    const base = String(this._config.storage_key || this._config.title || "default").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_");
    return `irrigation_hydraulic_card_${base}`;
  }
  _storeMode() { return ["system", "user", "local"].includes(this._config.bypass_storage) ? this._config.bypass_storage : "system"; }
  _initStore() {
    const c = this._config;
    if (!c?.bypasses?.length || !this._hass) return;
    const key = this._storeKey(), mode = this._storeMode(), sig = `${key}|${mode}`;
    if (this._storeSig === sig) return;
    this._unsubStore();
    this._storeSig = sig;
    try { const s = JSON.parse(localStorage.getItem(key) || "null"); if (s && typeof s === "object") this._bpStore = s; } catch (e) { /* */ }
    if (mode === "local" || !this._hass.connection) return;
    const apply = (v) => {
      if (this._storeSig !== sig || !v || typeof v !== "object") return;
      this._bpStore = v;
      try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* */ }
      this._render();
    };
    const sub = mode === "user" ? "frontend/subscribe_user_data" : "frontend/subscribe_system_data";
    const get = mode === "user" ? "frontend/get_user_data" : "frontend/get_system_data";
    this._storeSub = this._hass.connection.subscribeMessage((m) => apply(m?.value), { type: sub, key }).catch(() =>
      this._hass.callWS({ type: get, key }).then((r) => apply(r?.value)).catch(() => {}).then(() => null)
    );
  }
  _unsubStore() {
    const s = this._storeSub;
    this._storeSub = null;
    this._storeSig = null;
    if (s) Promise.resolve(s).then((f) => typeof f === "function" && f()).catch(() => {});
  }
  _bpActive(bp) {
    if (!bp) return false;
    if (bp.entity) return evalOn(this._st(bp.entity), {}) === true;
    const v = this._bpStore?.[bp.id];
    return v === undefined ? !!bp.default : !!v;
  }
  async _toggleBypass(id) {
    const bp = (this._config.bypasses || []).find((b) => String(b.id) === String(id));
    if (!bp) return;
    if (bp.entity) { this._hass.callService("homeassistant", "toggle", { entity_id: bp.entity }); return; }
    this._bpStore = { ...(this._bpStore || {}), [bp.id]: !this._bpActive(bp) };
    this._render();
    const key = this._storeKey(), mode = this._storeMode(), val = this._bpStore;
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* */ }
    if (mode === "local" || !this._hass?.callWS) return;
    if (mode === "system" && this._hass.user && !this._hass.user.is_admin) {
      console.warn("irrigation-hydraulic-card: bypass position stored in this browser only (shared storage needs an administrator account).");
      return;
    }
    try { await this._hass.callWS({ type: mode === "user" ? "frontend/set_user_data" : "frontend/set_system_data", key, value: val }); }
    catch (e) { console.warn("irrigation-hydraulic-card : enregistrement du by-pass impossible", e); }
  }

  _st(id) { return id && this._hass ? this._hass.states[id] : undefined; }
  _numOrEntity(v) {
    if (v == null || v === "") return null;
    if (typeof v === "string" && ENTITY_RE.test(v)) return num(this._st(v)?.state);
    return num(v);
  }
  _fluids() {
    const own = {};
    const cfg = this._config.fluids;
    if (cfg && typeof cfg === "object") for (const [k, v] of Object.entries(cfg)) { const c = cssColor(v); if (c) own[k] = c; }
    return { ...FLUIDS_DEFAULT, ...own };
  }
  _fluidColor(name) { const f = this._fluids(); return f[name] || col(name) || f.eau; }
  _grid() { return Number(this._config.grid_size) || 5; }

  // Géométrie absolue (sans « this » : géométrie locale, relative au parent)
  _geo(it) {
    const g = localGeo(it);
    if (!this || !this._config || !it.parent) return g;
    const o = parentOrigin(this._findItem(), it);
    return { x: g.x + o[0], y: g.y + o[1], w: g.w, h: g.h };
  }
  _findItem() { const m = this._byId; return m && m.size ? (id) => m.get(id) : finder(this._config.items); }
  _origin(it) { return parentOrigin(this._findItem(), it); }
  // Les enfants d'un parent gardent leur place absolue quand l'origine du parent bouge de (dx, dy).
  _keepChildren(id, dx, dy) {
    if (!dx && !dy) return;
    this._config.items.forEach((o) => {
      if (!canHaveParent(o) || String(o.parent ?? "") !== String(id)) return;
      if (hasPts(o)) o.points = polyPts(o).map(([px, py]) => [r2(px - dx), r2(py - dy)]);
      else if (Array.isArray(o.at)) o.at = [r2(Number(o.at[0]) - dx), r2(Number(o.at[1]) - dy)];
    });
  }
  // Ids d'un équipement et de tous ses descendants
  _family(id) {
    const out = new Set([String(id)]);
    let grew = true;
    while (grew) {
      grew = false;
      for (const o of this._config.items) {
        if (canHaveParent(o) && o.parent != null && out.has(String(o.parent)) && !out.has(String(o.id))) { out.add(String(o.id)); grew = true; }
      }
    }
    return out;
  }

  _valveState(it) {
    const v3 = it.type === "valve3";
    if (it.entity) {
      const st = this._st(it.entity);
      const on = evalOn(st, it);
      if (on === null) return v3 ? it.default_state || "a" : "unknown";
      return v3 ? (on ? "b" : "a") : on ? "open" : "closed";
    }
    const g = this._bpByValve?.get(String(it.id));
    if (g) {
      const act = this._bpActive(g.bp);
      if (v3) return act ? "b" : "a";
      return (g.role === "bypass") === act ? "open" : "closed";
    }
    return it.default_state || (v3 ? "a" : "open");
  }

  /* ---------- état d'un équipement ---------- */
  _itemState(it) {
    const st = it.entity ? this._st(it.entity) : null;
    let on = it.entity ? evalOn(st, it) : undefined;
    const unav = !!it.entity && on === null;
    let alarm = false, down = false;
    if (it.alarm_entity) {
      const a = this._st(it.alarm_entity);
      const want = String(it.alarm_state ?? "on").toLowerCase();
      alarm = !!a && String(a.state).toLowerCase() === want;
    }
    if (it.status_entity) down = evalOn(this._st(it.status_entity), {}) !== true;
    const fluid = this._fluidColor(it.fluid || DEFAULT_FLUID[it.type] || "eau");
    let accent;
    if (col(it.accent_color)) accent = col(it.accent_color);
    else if (DEFAULT_FLUID[it.type]) accent = fluid;
    else {
      const da = DEFAULT_ACCENT[it.type];
      accent = da ? (da.startsWith("@") ? this._fluidColor(da.slice(1)) : da) : "var(--primary-color)";
    }
    if (NO_DIM.has(it.type)) {
      // ces éléments n'ont pas d'état « marche » visuel propre
    } else if (on === false) accent = "var(--disabled-text-color, #9e9e9e)";
    let dur = BASE_DUR[it.type] || 1;
    if (it.speed_entity) {
      const v = num(this._st(it.speed_entity)?.state);
      const mn = num(it.speed_min) ?? 0, mx = num(it.speed_max) ?? 100;
      if (v != null && mx > mn) dur = dur / (0.3 + 1.7 * clamp((v - mn) / (mx - mn), 0, 1));
    }
    const cls = [on === true ? "on" : "", on === false ? "off" : "", on === undefined ? "noent" : "", unav ? "unav" : "", alarm ? "alarm" : "", down ? "down" : ""];
    return { on, unav, alarm, down, cls: cls.filter(Boolean).join(" "), accent, fluid, dur, st };
  }

  /* ---------- géométrie des tuyaux ---------- */
  _pipeGeom(p) {
    const si = p.start != null && p.start !== "" ? this._byId.get(String(p.start)) : null;
    const ei = p.end != null && p.end !== "" ? this._byId.get(String(p.end)) : null;
    const pts = Array.isArray(p.points) ? p.points.filter((a) => Array.isArray(a) && a.length >= 2).map((a) => [Number(a[0]), Number(a[1])]) : [];
    let se = p.start_edge || "right", ee = p.end_edge || "left";
    let sp = pts[0], ep = pts[pts.length - 1];
    if (si) [sp, se] = this._endAnchor(si, se, p.start_point, p.start_outlet);
    if (ei) [ep, ee] = this._endAnchor(ei, ee, p.end_point, p.end_outlet);
    if (!sp || !ep) return null;
    let mid = pts.slice(si ? 0 : 1, ei ? pts.length : pts.length - 1);
    let auto = false;
    if (!pts.length && si && ei) { mid = autoRoute(sp, se, ep, ee); auto = true; }
    return { sp, ep, mid, auto, all: [sp, ...mid, ep], si, ei };
  }

  // Point d'accroche d'un tuyau : sortie n° N d'une nourrice, début (ou fin, côté « end ») d'un goutte-à-goutte libre,
  // sinon côté + position en %.
  _endAnchor(it, edge, pct, outlet) {
    const g = this._geo(it);
    if (it.type === "manifold" && Number(outlet) >= 1) {
      const n = clamp(Math.round(Number(it.outlets) || 4), 1, 24), k = clamp(Math.round(Number(outlet)), 1, n) - 1;
      const top = !!it.flip;
      // verticale : sorties à droite (à gauche si « flip »), n° 1 en haut
      if (isVert(it)) return [[top ? g.x : g.x + g.w, g.y + (g.h * (k + 0.5)) / n], top ? "left" : "right"];
      return [[g.x + (g.w * (k + 0.5)) / n, top ? g.y : g.y + g.h], top ? "top" : "bottom"];
    }
    if (isLine(it)) {
      const o = this._origin(it), ps = polyPts(it), q = edge === "end" ? ps[ps.length - 1] : ps[0];
      return [[q[0] + o[0], q[1] + o[1]], "center"];
    }
    return [anchor(g, edge, pct), edge];
  }

  _pipeFlow(p) {
    const fe = p.flow_entity;
    const list = fe ? (Array.isArray(fe) ? fe : [fe]) : [];
    const isOn = (e) => evalOn(this._st(e), { on_above: p.flow_on_above, on_state: p.flow_state }) === true;
    // sans entité de flux : le tuyau coule dès que ses électrovannes / vannes pilotées sont ouvertes
    const driven = [].concat(p.valves || []).some((v) => { const vi = this._byId.get(String(v).split(":")[0]); return vi && vi.entity && (VALVE_TYPES.has(vi.type) || vi.type === "valve3"); });
    let ok = list.length ? (p.flow_any ? list.some(isOn) : list.every(isOn)) : !!p.always_flow || driven;
    if (ok && p.valves) {
      for (const v of [].concat(p.valves)) {
        const [vid, port] = String(v).split(":");
        const vi = this._byId.get(vid);
        if (!vi) continue;
        const s = this._valveState(vi);
        // vanne fermée, ou entité introuvable / indisponible : pas de flux
        if (port ? s !== port : s === "closed" || s === "unknown") { ok = false; break; }
      }
    }
    return ok;
  }

  _pipeHtml(p, i) {
    const g = this._pipeGeom(p);
    if (!g) { this._errors.push(T("err.pipe_ends", { i, s: p.start ?? "", e: p.end ?? "" })); return ""; }
    if (p.start && !g.si) this._errors.push(T("err.pipe_unknown", { i, id: p.start }));
    if (p.end && !g.ei) this._errors.push(T("err.pipe_unknown", { i, id: p.end }));
    const d = roundedPath(g.all, Number(this._config.line_radius ?? 8));
    const fluidName = p.fluid || "eau";
    const thin = THIN_FLUIDS.has(fluidName);
    let color = this._fluidColor(fluidName);
    if (p.hot_entity && evalOn(this._st(p.hot_entity), {}) === true) color = this._fluidColor(p.hot_fluid || "chaude");
    if (col(p.color)) color = col(p.color);
    const flow = this._pipeFlow(p);
    const w = Number(p.width ?? (thin ? 2 : this._config.pipe_width ?? 8));
    let speed = Number(p.speed ?? this._config.flow_speed ?? 40);
    if (p.speed_entity) {
      const v = num(this._st(p.speed_entity)?.state);
      const mn = num(p.speed_min) ?? 0, mx = num(p.speed_max) ?? 100;
      if (v != null && mx > mn) speed = speed * (0.3 + 1.7 * clamp((v - mn) / (mx - mn), 0, 1));
    }
    const dur = r2(20 / Math.max(1, speed));
    const style = p.style || "dots";
    const sel = this._editing && this._sel?.kind === "pipe" && this._sel.idx === i;
    return `<g class="pipe${flow ? " flow" : ""}${p.reverse ? " rev" : ""}${thin ? " thin" : ""}${sel ? " sel" : ""}" data-pipe="${i}" style="--fc:${esc(color)};--dur:${dur}s">
      ${thin ? "" : `<path class="wall" d="${d}" stroke-width="${w + 4}"/>`}
      <path class="water" d="${d}" stroke-width="${w}"/>
      <path class="dots ${esc(style)}" d="${d}" stroke-width="${thin ? w + 2 : Math.max(2, w * 0.5)}"/>
      <path class="hit" d="${d}"/></g>`;
  }

  /* ---------- rendu des équipements ---------- */
  _itemHtml(it, i) {
    const g = this._geo(it);
    const s = this._itemState(it);
    const sel = this._editing && this._sel?.kind === "item" && this._sel.idx === i;
    const base = `left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px;--a:${esc(s.accent)};--fl:${esc(s.fluid)};--dur:${r2(s.dur)}s`;
    const cls = `item t-${it.type} ${s.cls}${sel ? " sel" : ""}`;
    const da = `data-item="${i}"`;
    if (it.type === "plan") return "";
    if (it.type === "zone") {
      return `<div class="${cls}" ${da} style="${base}${it.color ? `;border-color:${esc(col(it.color))}` : ""}"><div class="zcap" ${da}>${esc(it.name ?? "")}</div></div>`;
    }
    if (isLine(it)) {
      const lg = localGeo(it);
      const pts = polyPts(it).map(([px, py]) => [r2(px - lg.x), r2(py - lg.y)]);
      const n = clamp(Math.round(Number(it.drippers) || 8), 1, 300);
      const pl = pts.map((q) => q.join(",")).join(" ");
      const em = alongLine(pts, n).map(([x, y], k) => `<circle class="em" cx="${x}" cy="${y}" r="2.4"/><circle class="drop" cx="${x}" cy="${y + 2}" r="1.8" style="animation-delay:${(((k * 7) % 10) * 0.16).toFixed(2)}s"/>`).join("");
      return `<div class="${cls} line" ${da} style="${base}"><svg width="${g.w}" height="${g.h}"><polyline class="dl" points="${pl}"/>${em}<polyline class="dlh" ${da} points="${pl}"/></svg></div>`;
    }
    if (it.type === "area" && isPoly(it)) {
      const ac = col(it.color) || "#66bb6a";
      const op = num(it.opacity);
      const lg = localGeo(it);
      const pts = polyPts(it).map(([px, py]) => `${r2(px - lg.x)},${r2(py - lg.y)}`).join(" ");
      return `<div class="${cls} poly" ${da} style="${base};--ac:${esc(ac)}${op != null ? `;--ao:${clamp(op, 0, 1)}` : ""}"><svg class="pg" width="${g.w}" height="${g.h}" viewBox="0 0 ${g.w} ${g.h}"><polygon ${da} points="${pts}"/></svg></div>`;
    }
    if (it.type === "area") {
      const ac = col(it.color) || "#66bb6a";
      const op = num(it.opacity);
      const rad = it.shape === "ellipse" ? "50%" : it.shape === "rect" ? "3px" : "14px";
      return `<div class="${cls}" ${da} style="${base};--ac:${esc(ac)};border-radius:${rad}${op != null ? `;--ao:${clamp(op, 0, 1)}` : ""}"><div class="ar"></div></div>`;
    }
    if (it.type === "label") {
      return `<div class="${cls}" ${da} style="${base};font-size:${Number(it.font_size) || 14}px;justify-content:${{ center: "center", right: "flex-end" }[it.align] || "flex-start"};${it.color ? `color:${esc(col(it.color))};` : ""}font-weight:${it.bold ? 600 : 400}">${esc(it.name ?? "")}</div>`;
    }
    if (it.type === "badge") {
      const bl = (it.badges || []).map((b) => this._badgeHtml(b)).join("");
      return `<div class="${cls}" ${da} style="${base}"><div class="bl ${it.direction === "column" ? "col" : ""}">${bl}</div></div>`;
    }
    if (it.type === "device") {
      const inner = it.image ? `<img src="${esc(it.image)}" alt="">` : `<ha-icon icon="${esc(it.icon || "mdi:puzzle")}"></ha-icon>`;
      return `<div class="${cls}" ${da} style="${base}"><div class="dev">${inner}</div></div>`;
    }
    const ctx = { uid: uidOf(it.id), on: s.on === true, vert: it.orientation === "vertical", rot: Number(it.rotation) || 0, w: g.w, h: g.h, arc: it.arc, lines: it.lines, spacing: it.spacing, outlets: it.outlets, flip: !!it.flip };
    if (VALVE_TYPES.has(it.type) || it.type === "valve3") ctx.vstate = this._valveState(it);
    if (it.type === "controller" && it.stations) ctx.stations = [].concat(it.stations).map((e) => evalOn(this._st(e), {}));
    if (it.type === "moisture" && it.entity) {
      const v = num(this._st(it.entity)?.state), mn = num(it.min) ?? 0, mx = num(it.max) ?? 100;
      ctx.level = v == null || mx <= mn ? null : clamp((v - mn) / (mx - mn), 0, 1);
    }
    if (it.type === "tank" && it.level_entity) {
      const lv = num(this._st(it.level_entity)?.state);
      ctx.level = lv == null ? null : clamp(lv / 100, 0, 1);
    } else if (it.type === "tank") ctx.level = 1;
    if (it.type === "gauge") {
      const mn = this._numOrEntity(it.min) ?? 0, mx = this._numOrEntity(it.max) ?? 3;
      const v = it.entity ? num(this._st(it.entity)?.state) : null;
      const n = (x) => (x == null || mx <= mn ? null : clamp((x - mn) / (mx - mn), 0, 1));
      ctx.gauge = { norm: n(v) ?? 0, warn: n(this._numOrEntity(it.warn_above)), alarm: n(this._numOrEntity(it.alarm_above)) };
      if (v != null) {
        const dec = it.decimals != null ? Number(it.decimals) : 2;
        const lang = this._hass?.locale?.language || this._hass?.language || "fr";
        ctx.valueText = v.toLocaleString(lang, { minimumFractionDigits: dec, maximumFractionDigits: dec });
        ctx.unitText = it.unit ?? this._st(it.entity)?.attributes?.unit_of_measurement ?? "";
        const al = this._numOrEntity(it.alarm_above);
        if (al != null && v > al && !s.cls.includes("alarm")) s.cls += " alarm";
      }
    }
    const rotv = isVert(it) && !SELF_ORIENT.has(it.type);
    if (rotv) { ctx.w = g.h; ctx.h = g.w; ctx.flip = !ctx.flip; }
    const fn = PICTO[it.type];
    let svg = fn ? fn(ctx) : "";
    if (rotv && svg) svg = `<div class="rotv" style="width:${r2(g.h)}px;height:${r2(g.w)}px">${svg}</div>`;
    const grp = (VALVE_TYPES.has(it.type) || it.type === "valve3") && !it.entity ? this._bpByValve?.get(String(it.id)) : null;
    const tip = grp ? ` title="${esc(grp.bp.name || grp.bp.id)} : ${this._bpActive(grp.bp) ? T("ui.on") : T("ui.off")} — ${T("ui.click_toggle")}"` : "";
    return `<div class="item t-${it.type} ${s.cls}${grp ? " bpv" : ""}${sel ? " sel" : ""}" ${da} style="${base}"${tip}>${svg}</div>`;
  }

  _fmt(entity, attribute, unit, decimals) {
    const h = this._hass, st = this._st(entity);
    if (!st) return { txt: "—", n: null, unav: true };
    if (!attribute && (st.state === "unavailable" || st.state === "unknown")) return { txt: st.state === "unknown" ? "?" : T("ui.unavailable"), n: null, unav: true };
    const raw = attribute ? st.attributes?.[attribute] : st.state;
    if (raw == null) return { txt: "—", n: null, unav: true };
    const n = isNumStr(String(raw)) ? parseFloat(raw) : null;
    const lang = h?.locale?.language || h?.language || "fr";
    const u = unit ?? (attribute ? "" : st.attributes?.unit_of_measurement || "");
    let txt;
    if (n != null && (decimals != null && decimals !== "")) {
      const d = Number(decimals);
      txt = n.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d }) + (u ? ` ${u}` : "");
    } else if (n != null && unit != null) {
      txt = n.toLocaleString(lang) + (u ? ` ${u}` : "");
    } else if (attribute) {
      txt = h?.formatEntityAttributeValue ? h.formatEntityAttributeValue(st, attribute) : String(raw);
    } else {
      txt = h?.formatEntityState ? h.formatEntityState(st) : `${raw}${u ? " " + u : ""}`;
    }
    return { txt, n, unav: false };
  }

  _badgeHtml(b) {
    if (!b || !b.entity) return "";
    const f = this._fmt(b.entity, b.attribute, b.unit, b.decimals);
    let c = thresholdColor(f.n, b.thresholds);
    if (!c && b.color) c = col(b.color);
    return `<div class="bdg${f.unav ? " unav" : ""}" data-entity="${esc(b.entity)}"${c ? ` style="--bc:${esc(c)}"` : ""}>${b.icon ? `<ha-icon icon="${esc(b.icon)}"></ha-icon>` : ""}${b.name ? `<span class="bn">${esc(b.name)}</span>` : ""}<span class="bv">${esc(f.txt)}</span></div>`;
  }

  _metaHtml(it, i) {
    if (NO_META.has(it.type)) return "";
    const g = this._geo(it);
    let pos = it.label_position || DEFAULT_LABEL_POS[it.type] || "bottom";
    const showName = pos !== "none" && it.show_name !== false && (it.name ?? "") !== "";
    if (pos === "none") pos = "bottom";
    const badges = this._ui.values ? (it.badges || []).filter((b) => b && b.entity) : [];
    const isBasin = false, temp = null;
    if (!showName && !badges.length && !temp) return "";
    const off = Array.isArray(it.badges_offset) ? it.badges_offset.map(Number) : [0, 0];
    const bl = badges.length ? `<div class="bl">${badges.map((b) => this._badgeHtml(b)).join("")}</div>` : "";
    if (pos === "inside") {
      const cap = showName ? (isBasin ? `<div class="pcap">${esc(it.name)}</div>` : `<div class="cap">${esc(it.name)}</div>`) : "";
      return `<div class="meta m-inside" data-meta="${i}" style="left:${g.x + off[0]}px;top:${g.y + off[1]}px;width:${g.w}px;height:${g.h}px">${cap}${temp ? `<div class="tmp">${esc(temp.txt)}</div>` : ""}${bl}</div>`;
    }
    let lx, ly;
    switch (pos) {
      case "top": lx = g.x + g.w / 2; ly = g.y - 4; break;
      case "left": lx = g.x - 6; ly = g.y + g.h / 2; break;
      case "right": lx = g.x + g.w + 6; ly = g.y + g.h / 2; break;
      default: lx = g.x + g.w / 2; ly = g.y + g.h + 3;
    }
    const maxw = pos === "top" || pos === "bottom" ? `max-width:${Math.max(g.w + 80, 170)}px;` : `max-width:220px;`;
    const cap = showName ? `<div class="cap">${esc(it.name)}</div>` : "";
    const body = pos === "top" ? `${cap}${bl}` : `${cap}${bl}`;
    return `<div class="meta m-${pos}" data-meta="${i}" style="left:${lx + off[0]}px;top:${ly + off[1]}px;${maxw}">${body}${temp ? `<div class="cap">${esc(temp.txt)}</div>` : ""}</div>`;
  }

  /* ---------- rendu principal ---------- */
  _build() {
    const c = this._config;
    this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style>
      <ha-card>
        <div class="hdr">${c.title ? `<div class="title">${esc(c.title)}</div>` : ""}<div class="tools"></div></div>
        <div class="wrap"><div class="sizer"></div><div class="stage">
          <svg class="layer bgl" xmlns="http://www.w3.org/2000/svg"></svg>
          <svg class="layer pipes" xmlns="http://www.w3.org/2000/svg"></svg>
          <div class="items"></div>
          <div class="metas"></div>
          <svg class="layer ovl" xmlns="http://www.w3.org/2000/svg"></svg>
        </div><div class="coords" hidden></div></div>
        <div class="errors" hidden></div>
      </ha-card>`;
    const R = this.shadowRoot;
    this._root = R.querySelector("ha-card");
    this._wrap = R.querySelector(".wrap");
    this._sizer = R.querySelector(".sizer");
    this._wrap.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      this._setZoom((this._zoom || 1) * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e);
    }, { passive: false });
    this._stage = R.querySelector(".stage");
    this._pipesEl = R.querySelector(".pipes");
    this._bgEl = R.querySelector(".bgl");
    this._bgHtmlCache = null;
    this._toolsHtml = null;
    // nouveau DOM : l'échelle doit être réappliquée (sinon scène sans transformation et cadre de hauteur nulle)
    this._scaleKey = null;
    this._itemsEl = R.querySelector(".items");
    this._metasEl = R.querySelector(".metas");
    this._ovl = R.querySelector(".ovl");
    this._coords = R.querySelector(".coords");
    this._errEl = R.querySelector(".errors");
    this._toolsEl = R.querySelector(".tools");
    this._hdr = R.querySelector(".hdr");
    this._stage.addEventListener("pointerdown", (e) => this._onDown(e));
    this._stage.addEventListener("pointermove", (e) => this._onMove(e));
    this._stage.addEventListener("pointerup", (e) => this._onUp(e));
    this._stage.addEventListener("pointercancel", (e) => this._onUp(e));
    this._stage.addEventListener("dblclick", (e) => this._onDbl(e));
    this._stage.addEventListener("click", (e) => this._onClick(e));
    this._toolsEl.addEventListener("click", (e) => {
      const bpb = e.target.closest("button[data-bp]");
      if (bpb) { this._toggleBypass(bpb.dataset.bp); return; }
      const zb = e.target.closest("button[data-z]");
      if (zb) { const z = this._zoom || 1; this._setZoom(zb.dataset.z === "in" ? z * 1.25 : zb.dataset.z === "out" ? z / 1.25 : 1); return; }
      const b = e.target.closest("button[data-t]");
      if (!b) return;
      const k = b.dataset.t;
      this._ui[k] = !this._ui[k];
      this._saveUi();
      this._render();
    });
    this._built = true;
    if (this.isConnected) this._observe();
  }

  _render() {
    if (!this._config) return;
    if (!this._built) this._build();
    const c = this._config;
    const W = Number(c.width) || 1000, H = Number(c.height) || 600;
    this._W = W; this._H = H;
    this._errors = [];
    this._byId = new Map(c.items.map((it) => [String(it.id), it]));

    if (c.font) this._stage.style.setProperty("--ihc-font", c.font); else this._stage.style.removeProperty("--ihc-font");
    this._stage.style.width = `${W}px`;
    this._stage.style.height = `${H}px`;
    this._pipesEl.setAttribute("width", W); this._pipesEl.setAttribute("height", H);
    this._bgEl.setAttribute("width", W); this._bgEl.setAttribute("height", H);
    const bgHtml = this._bgHtml(W, H);
    if (this._bgHtmlCache !== bgHtml) { this._bgEl.innerHTML = bgHtml; this._bgHtmlCache = bgHtml; }
    this._ovl.setAttribute("width", W); this._ovl.setAttribute("height", H);
    this._stage.classList.toggle("grid", !!this._ui.grid || this._editing);
    this._stage.classList.toggle("editing", this._editing);
    this._stage.classList.toggle("noanim", !this._ui.anim);
    this._stage.classList.toggle("hide-values", !this._ui.values);

    // barre d'outils
    const showT = c.show_toggles !== false;
    const tools = showT ? [
      ["anim", this._ui.anim ? "mdi:pause-circle-outline" : "mdi:play-circle-outline", T("ui.animations")],
      ["values", "mdi:numeric", T("ui.values")],
      ["grid", "mdi:grid", T("ui.grid")],
    ].map(([k, ic, l]) => `<button data-t="${k}" class="${this._ui[k] ? "on" : ""}" title="${esc(l)}"><ha-icon icon="${ic}"></ha-icon><span>${esc(l)}</span></button>`).join("") : "";
    const bps = c.show_bypass_buttons !== false ? (c.bypasses || []).map((bp) => {
      const on = this._bpActive(bp);
      return `<button data-bp="${esc(bp.id)}" class="bp${on ? " on act" : ""}" title="${esc(bp.name || bp.id)} : ${on ? T("ui.on") : T("ui.off")}"><ha-icon icon="${on ? "mdi:source-branch-check" : "mdi:source-branch"}"></ha-icon><span>${esc(bp.name || bp.id)}</span></button>`;
    }).join("") : "";
    const z = this._zoom || 1;
    const zoom = c.show_zoom !== false ? `<div class="zm">
      <button data-z="out" title="${esc(T("ui.zoom_out"))}"><ha-icon icon="mdi:magnify-minus-outline"></ha-icon></button>
      <button data-z="reset" class="${z !== 1 ? "on" : ""}" title="${esc(T("ui.zoom_reset"))}"><span class="zv">${Math.round(z * 100)} %</span></button>
      <button data-z="in" title="${esc(T("ui.zoom_in"))}"><ha-icon icon="mdi:magnify-plus-outline"></ha-icon></button></div>` : "";
    const allTools = (bps ? `<div class="bps">${bps}</div>` : "") + tools + zoom;
    if (this._toolsHtml !== allTools) { this._toolsEl.innerHTML = allTools; this._toolsHtml = allTools; }
    this._hdr.hidden = !c.title && !showT && !bps && c.show_zoom === false;

    this._patch(this._pipesEl, (c.pipes || []).map((p, i) => ({ key: `p${i}`, html: p ? this._pipeHtml(p, i) : "" })), true);
    this._patch(this._itemsEl, c.items.map((it, i) => ({ key: `i${it.id}`, html: this._itemHtml(it, i) })));
    this._patch(this._metasEl, c.items.map((it, i) => ({ key: `m${it.id}`, html: this._metaHtml(it, i) })));
    this._ovl.innerHTML = this._overlayHtml();
    this._coords.hidden = !(this._editing || this._ui.grid);

    const err = this._errors.join("\n");
    this._errEl.hidden = !err;
    this._errEl.textContent = err;
    this._applyScale();
  }

  _bgHtml(W, H) {
    // équipements « plan » : images sous les tuyaux, dans l'ordre de la liste
    const plans = (this._config.items || []).filter((it) => it.type === "plan" && it.image).map((it) => {
      const g = this._geo(it), op = num(it.opacity);
      const fit = it.fit === "cover" ? "xMidYMid slice" : it.fit === "stretch" ? "none" : "xMidYMid meet";
      return `<image href="${esc(it.image)}" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" preserveAspectRatio="${fit}"${op != null ? ` opacity="${clamp(op, 0, 1)}"` : ""}/>`;
    }).join("");
    return this._bgImg(W, H) + plans;
  }

  _bgImg(W, H) {
    const b = this._config.background;
    const img = typeof b === "string" ? b : b?.image;
    if (!img) return "";
    const at = Array.isArray(b?.at) ? b.at : [0, 0], sz = Array.isArray(b?.size) ? b.size : [W, H];
    const fit = b?.fit === "cover" ? "xMidYMid slice" : b?.fit === "stretch" ? "none" : "xMidYMid meet";
    const op = num(b?.opacity);
    return `<image href="${esc(img)}" x="${num(at[0]) ?? 0}" y="${num(at[1]) ?? 0}" width="${num(sz[0]) ?? W}" height="${num(sz[1]) ?? H}" preserveAspectRatio="${fit}"${op != null ? ` opacity="${clamp(op, 0, 1)}"` : ""}/>`;
  }

  _applyScale(fromResize) {
    if (!this._wrap || !this._W) return;
    const z = this._zoom || 1;
    let cw = this._wrap.clientWidth;
    // Anti-oscillation : quand la hauteur de la carte fait apparaître puis disparaître la barre de défilement
    // de la page, la largeur alterne entre deux valeurs à chaque image (page figée). On garde alors la plus petite.
    if (fromResize) {
      const now = Date.now();
      const hist = (this._cwHist = (this._cwHist || []).filter((h) => now - h[1] < 1000));
      if (!hist.length || hist[hist.length - 1][0] !== cw) hist.push([cw, now]);
      if (hist.length > 6) hist.shift();
      const l = hist.map((h) => h[0]).slice(-4);
      if (l.length === 4 && l[0] === l[2] && l[1] === l[3] && l[0] !== l[1] && Math.abs(l[0] - l[1]) <= 40) this._cwLock = [Math.min(l[0], l[1]), Math.max(l[0], l[1])];
    }
    if (this._cwLock && (cw === this._cwLock[0] || cw === this._cwLock[1])) cw = this._cwLock[0];
    else this._cwLock = null;
    if (z > 1 && this._fitW) cw = this._fitW; // zoomé : la barre de défilement de la carte ne change pas l'échelle de base
    let fit = this._config.scale && this._config.scale !== "auto" ? Number(this._config.scale) || 1 : cw ? cw / this._W : 1;
    if (this._config.max_scale) fit = Math.min(fit, Number(this._config.max_scale));
    if (this._maxH > 0) fit = Math.min(fit, this._maxH / this._H);
    if (z <= 1) this._fitW = cw;
    const s = fit * z;
    const key = `${s}|${fit}|${z}|${this._W}|${this._H}`;
    if (key === this._scaleKey) return;
    this._scaleKey = key;
    this._scale = s;
    this._stage.style.transform = `scale(${s})`;
    this._wrap.classList.toggle("zoomed", z > 1);
    if (this._sizer) { this._sizer.style.width = `${Math.ceil(this._W * s)}px`; this._sizer.style.height = `${Math.ceil(this._H * s)}px`; }
    this._wrap.style.height = `${Math.ceil(this._H * Math.min(s, fit))}px`;
  }

  // Zoom de la vue (boutons +/- ou Ctrl + molette), centré sur le pointeur ou sur le centre visible.
  _setZoom(z, ev) {
    z = clamp(Math.round(z * 100) / 100, 0.5, 6);
    if (Math.abs(z - 1) < 0.04) z = 1;
    const old = this._scale || 1, w = this._wrap;
    const r = w.getBoundingClientRect();
    const ax = ev ? ev.clientX - r.left : w.clientWidth / 2, ay = ev ? ev.clientY - r.top : w.clientHeight / 2;
    const cx = (w.scrollLeft + ax) / old, cy = (w.scrollTop + ay) / old;
    this._zoom = z;
    this._toolsHtml = null;
    this._render();
    const s = this._scale;
    w.scrollLeft = Math.max(0, cx * s - ax);
    w.scrollTop = Math.max(0, cy * s - ay);
  }

  _patch(container, entries, svg = false) {
    let map = this._nodes.get(container);
    if (!map) { map = new Map(); this._nodes.set(container, map); }
    const keep = new Set();
    let prev = null;
    const tpl = document.createElement("template");
    for (const { key, html } of entries) {
      keep.add(key);
      let rec = map.get(key);
      if (!rec || rec.html !== html) {
        let el;
        if (!html) el = svg ? document.createElementNS("http://www.w3.org/2000/svg", "g") : document.createElement("span");
        else if (svg) { tpl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${html}</svg>`; el = tpl.content.firstElementChild.firstElementChild; }
        else { tpl.innerHTML = html; el = tpl.content.firstElementChild; }
        if (rec) rec.el.replaceWith(el);
        rec = { el, html };
        map.set(key, rec);
      }
      const want = prev ? prev.nextSibling : container.firstChild;
      if (rec.el !== want) container.insertBefore(rec.el, want);
      prev = rec.el;
    }
    for (const [k, rec] of map) if (!keep.has(k)) { rec.el.remove(); map.delete(k); }
  }

  /* ---------- actions (tap) ---------- */
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true })); }

  _onClick(e) {
    if (this._editing) return;
    const bdg = e.target.closest(".bdg[data-entity]");
    if (bdg) { this._fire("hass-more-info", { entityId: bdg.dataset.entity }); return; }
    const itEl = e.target.closest("[data-item]");
    if (itEl) {
      const it = this._config.items[Number(itEl.dataset.item)];
      const grp = it && (VALVE_TYPES.has(it.type) || it.type === "valve3") && !it.entity && !it.tap_action ? this._bpByValve.get(String(it.id)) : null;
      if (grp) { this._toggleBypass(grp.bp.id); return; }
      if (it) this._doAction(it.tap_action, it.entity || it.level_entity || it.badges?.[0]?.entity);
      return;
    }
    const pEl = e.target.closest("[data-pipe]");
    if (pEl) {
      const p = this._config.pipes[Number(pEl.dataset.pipe)];
      const fe = p && [].concat(p.flow_entity || [])[0];
      if (p) this._doAction(p.tap_action, fe);
    }
  }

  _doAction(action, defEntity) {
    const a = action || { action: "more-info" };
    const entity = a.entity || defEntity;
    switch (a.action) {
      case "none": return;
      case "toggle": if (entity) this._hass.callService("homeassistant", "toggle", { entity_id: entity }); return;
      case "navigate": if (a.navigation_path) { history.pushState(null, "", a.navigation_path); this._fire("location-changed", { replace: false }); window.dispatchEvent(new CustomEvent("location-changed")); } return;
      case "url": if (a.url_path) window.open(a.url_path, "_blank"); return;
      case "perform-action": case "call-service": {
        const svc = a.perform_action || a.service;
        if (!svc) return;
        const [d, s] = svc.split(".");
        this._hass.callService(d, s, { ...(a.data || a.service_data || {}) }, a.target);
        return;
      }
      case "fire-dom-event": this._fire("ll-custom", a); return;
      default: if (entity) this._fire("hass-more-info", { entityId: entity });
    }
  }

  /* ---------- mode édition (utilisé par l'éditeur visuel) ---------- */
  setEditing(on) { this._editing = !!on; this._render(); }
  setSelection(sel) { this._sel = sel; if (this._config) this._render(); }

  _overlayHtml() {
    if (!this._editing || !this._sel) return "";
    const s = this._sel;
    if (s.kind === "item") {
      const it = this._config.items[s.idx];
      if (!it) return "";
      const g = this._geo(it);
      if (hasPts(it)) {
        const closed = isPoly(it), o = this._origin(it);
        const pts = polyPts(it).map((a) => [a[0] + o[0], a[1] + o[1]]);
        let h = `<${closed ? "polygon" : "polyline"} class="selp" points="${pts.map((p) => p.join(",")).join(" ")}"/>`;
        pts.forEach((a, k) => {
          if (!closed && k === pts.length - 1) return;
          const b = pts[(k + 1) % pts.length];
          h += `<circle class="hdl vmid" data-handle="vmid" data-k="${k}" cx="${r2((a[0] + b[0]) / 2)}" cy="${r2((a[1] + b[1]) / 2)}" r="4"/>`;
        });
        pts.forEach((a, k) => { h += `<circle class="hdl vx" data-handle="vx" data-k="${k}" cx="${a[0]}" cy="${a[1]}" r="6"/>`; });
        return h + `<rect class="hdl rz" data-handle="resize" x="${g.x + g.w - 4}" y="${g.y + g.h - 4}" width="10" height="10" rx="2"/>`;
      }
      return `<rect class="selr" x="${g.x - 3}" y="${g.y - 3}" width="${g.w + 6}" height="${g.h + 6}" rx="4"/>
        <rect class="hdl rz" data-handle="resize" x="${g.x + g.w - 4}" y="${g.y + g.h - 4}" width="10" height="10" rx="2"/>`;
    }
    if (s.kind === "pipe") {
      const p = this._config.pipes?.[s.idx];
      const g = p && this._pipeGeom(p);
      if (!g) return "";
      let h = "";
      const explicit = Array.isArray(p.points) ? p.points.filter((a) => Array.isArray(a)).map((a) => [Number(a[0]), Number(a[1])]) : [];
      if (g.auto) g.mid.forEach((pt, k) => { h += `<circle class="hdl auto" data-handle="pt" data-k="${k}" cx="${pt[0]}" cy="${pt[1]}" r="5"/>`; });
      else explicit.forEach((pt, k) => { h += `<circle class="hdl" data-handle="pt" data-k="${k}" cx="${pt[0]}" cy="${pt[1]}" r="5"/>`; });
      if (g.si) h += `<circle class="hdl end" data-handle="end" data-which="start" cx="${g.sp[0]}" cy="${g.sp[1]}" r="6"/>`;
      if (g.ei) h += `<circle class="hdl end" data-handle="end" data-which="end" cx="${g.ep[0]}" cy="${g.ep[1]}" r="6"/>`;
      return h;
    }
    return "";
  }

  _pt(e) {
    const r = this._stage.getBoundingClientRect();
    return [(e.clientX - r.left) / this._scale, (e.clientY - r.top) / this._scale];
  }
  _snap(v, free) { const g = free ? 1 : this._grid(); return Math.round(v / g) * g; }
  _emitChange() { this._fire("ihc-change", { config: clone(this._config) }); }
  _select(sel) { this._sel = sel; this._fire("ihc-select", sel ? { ...sel } : { kind: null }); this._render(); }

  _onDown(e) {
    if (!this._editing || e.button !== 0) return;
    const p = this._pt(e);
    const hd = e.target.closest("[data-handle]");
    const cfg = this._config;
    if (hd && this._sel) {
      const t = hd.dataset.handle;
      if (t === "resize") {
        const it = cfg.items[this._sel.idx]; const g = this._geo(it);
        this._drag = { mode: "resize", idx: this._sel.idx, start: p, orig: [g.w, g.h], box: g };
      } else if (t === "vx" || t === "vmid") {
        const it = cfg.items[this._sel.idx];
        let k = Number(hd.dataset.k);
        it.points = polyPts(it);
        const o = this._origin(it);
        if (t === "vmid") { k += 1; it.points.splice(k, 0, [this._snap(p[0] - o[0]), this._snap(p[1] - o[1])]); }
        this._drag = { mode: "vx", idx: this._sel.idx, k, start: p, orig: [...it.points[k]], moved: t === "vmid" };
        if (t === "vmid") this._render();
      } else if (t === "pt") {
        const pipe = cfg.pipes[this._sel.idx];
        const g = this._pipeGeom(pipe);
        if (g.auto) pipe.points = g.mid.map((a) => [Math.round(a[0]), Math.round(a[1])]);
        const k = Number(hd.dataset.k);
        this._drag = { mode: "pt", idx: this._sel.idx, k, start: p, orig: [...pipe.points[k]] };
      } else if (t === "end") {
        this._drag = { mode: "end", idx: this._sel.idx, which: hd.dataset.which, start: p };
      }
    } else if (e.target.closest(".meta .cap") && e.target.closest("[data-meta]")) {
      // libellé d'un équipement (nom d'une zone arrosée…) : on le fait glisser, décalage stocké dans badges_offset
      const idx = Number(e.target.closest("[data-meta]").dataset.meta), it = cfg.items[idx];
      const off = Array.isArray(it.badges_offset) ? it.badges_offset.map((v) => Number(v) || 0) : [0, 0];
      if (!(this._sel?.kind === "item" && this._sel.idx === idx)) this._select({ kind: "item", idx });
      this._drag = { mode: "meta", idx, start: p, orig: off };
    } else {
      const itEl = e.target.closest("[data-item]");
      const pEl = e.target.closest("[data-pipe]");
      if (itEl) {
        const idx = Number(itEl.dataset.item);
        if (e.shiftKey && this._sel?.kind === "item" && this._sel.idx !== idx) { this._connect(this._sel.idx, idx); return; }
        const g = this._geo(cfg.items[idx]);
        const mit = cfg.items[idx];
        const fam = this._family(mit.id);
        // tuyaux internes à la famille (zone + ses arroseurs) : leurs points suivent le déplacement
        const inner = fam.size > 1 ? (cfg.pipes || []).map((pp, k) => [pp, k]).filter(([pp]) => pp && Array.isArray(pp.points) && fam.has(String(pp.start)) && fam.has(String(pp.end))).map(([pp, k]) => [k, pp.points.map((a) => [Number(a[0]), Number(a[1])])]) : [];
        this._drag = { mode: "move", idx, start: p, orig: [g.x, g.y], w: g.w, h: g.h, pts: hasPts(mit) ? polyPts(mit) : null, origin: this._origin(mit), inner };
        if (!(this._sel?.kind === "item" && this._sel.idx === idx)) this._select({ kind: "item", idx });
      } else if (pEl) {
        this._select({ kind: "pipe", idx: Number(pEl.dataset.pipe) });
      } else {
        // plan du terrain (dessiné en fond) : 1er clic = sélection, puis glisser = déplacement avec tout ce qui y est accroché
        let pi = -1;
        cfg.items.forEach((o, k) => { if (o.type === "plan") { const g = this._geo(o); if (p[0] >= g.x && p[0] <= g.x + g.w && p[1] >= g.y && p[1] <= g.y + g.h) pi = k; } });
        if (pi < 0) this._select(null);
        else if (!(this._sel?.kind === "item" && this._sel.idx === pi)) this._select({ kind: "item", idx: pi });
        else {
          const mit = cfg.items[pi], g = this._geo(mit), fam = this._family(mit.id);
          const inner = (cfg.pipes || []).map((pp, k) => [pp, k]).filter(([pp]) => pp && Array.isArray(pp.points) && fam.has(String(pp.start)) && fam.has(String(pp.end))).map(([pp, k]) => [k, pp.points.map((a) => [Number(a[0]), Number(a[1])])]);
          this._drag = { mode: "move", idx: pi, start: p, orig: [g.x, g.y], w: g.w, h: g.h, pts: null, origin: this._origin(mit), inner };
        }
      }
    }
    if (this._drag) { try { this._stage.setPointerCapture(e.pointerId); } catch (er) { /* */ } e.preventDefault(); }
  }

  _onMove(e) {
    if (!this._editing && !this._ui.grid) return;
    const p = this._pt(e);
    if (this._coords) this._coords.textContent = `x ${Math.round(p[0])}  y ${Math.round(p[1])}`;
    const d = this._drag;
    if (!d) return;
    const dx = p[0] - d.start[0], dy = p[1] - d.start[1];
    const free = e.altKey;
    const cfg = this._config;
    if (d.mode === "move") {
      const it = cfg.items[d.idx];
      let ox, oy;
      if (d.pts) {
        // polygone : on cale le coin haut-gauche sur la grille et on translate tous les sommets
        ox = this._snap(d.orig[0] + dx, free) - d.orig[0]; oy = this._snap(d.orig[1] + dy, free) - d.orig[1];
        it.points = d.pts.map(([px, py]) => [r2(px + ox), r2(py + oy)]);
      } else {
        const cx = this._snap(d.orig[0] + dx + d.w / 2, free), cy = this._snap(d.orig[1] + dy + d.h / 2, free);
        ox = r2(cx - d.w / 2) - d.orig[0]; oy = r2(cy - d.h / 2) - d.orig[1];
        // coordonnées stockées relatives au parent
        it.at = [r2(cx - d.w / 2 - d.origin[0]), r2(cy - d.h / 2 - d.origin[1])];
      }
      d.inner.forEach(([k, pts]) => { cfg.pipes[k].points = pts.map(([px, py]) => [r2(px + ox), r2(py + oy)]); });
    } else if (d.mode === "resize") {
      const it = cfg.items[d.idx];
      const w = Math.max(8, this._snap(d.orig[0] + dx, free)), h = Math.max(8, this._snap(d.orig[1] + dy, free));
      if (hasPts(it)) {
        const b = polyBox(polyPts(it));
        setBox(it, b.x, b.y, w, h);
        const b1 = polyBox(polyPts(it));
        this._keepChildren(it.id, b1.x - b.x, b1.y - b.y);
      } else it.size = [w, h];
    } else if (d.mode === "vx") {
      const it = cfg.items[d.idx];
      const b0 = polyBox(polyPts(it));
      it.points[d.k] = [this._snap(d.orig[0] + dx, free), this._snap(d.orig[1] + dy, free)];
      const b1 = polyBox(polyPts(it));
      this._keepChildren(it.id, b1.x - b0.x, b1.y - b0.y);
    } else if (d.mode === "meta") {
      const it = cfg.items[d.idx];
      const o = [Math.round(d.orig[0] + dx), Math.round(d.orig[1] + dy)];
      if (o[0] || o[1]) it.badges_offset = o; else delete it.badges_offset;
    } else if (d.mode === "pt") {
      cfg.pipes[d.idx].points[d.k] = [this._snap(d.orig[0] + dx, free), this._snap(d.orig[1] + dy, free)];
    } else if (d.mode === "end") {
      d.cur = p;
      this._render();
      this._ovl.insertAdjacentHTML("beforeend", `<circle class="hdl end" cx="${p[0]}" cy="${p[1]}" r="7"/>`);
      d.moved = true;
      return;
    }
    d.moved = true;
    this._render();
  }

  _onUp(e) {
    const d = this._drag;
    if (!d) return;
    this._drag = null;
    try { this._stage.releasePointerCapture(e.pointerId); } catch (er) { /* */ }
    if (d.mode === "end" && d.cur) {
      const hit = this._hitItem(d.cur);
      if (hit) {
        const pipe = this._config.pipes[d.idx];
        pipe[d.which] = hit.it.id;
        pipe[`${d.which}_edge`] = hit.edge;
        if (hit.pct === 50) delete pipe[`${d.which}_point`]; else pipe[`${d.which}_point`] = hit.pct;
        delete pipe[`${d.which}_outlet`];
        if (hit.it.type === "manifold") {
          // déposé sur une nourrice : accroché à la sortie la plus proche
          const g = this._geo(hit.it), n = clamp(Math.round(Number(hit.it.outlets) || 4), 1, 24);
          const f = isVert(hit.it) ? (d.cur[1] - g.y) / g.h : (d.cur[0] - g.x) / g.w;
          pipe[`${d.which}_outlet`] = clamp(Math.floor(f * n), 0, n - 1) + 1;
          delete pipe[`${d.which}_edge`]; delete pipe[`${d.which}_point`];
        } else if (isLine(hit.it)) { pipe[`${d.which}_edge`] = "center"; delete pipe[`${d.which}_point`]; }
      }
      this._render();
    }
    if (d.moved) this._emitChange();
  }

  _hitItem(p) {
    const items = this._config.items;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (["zone", "label", "badge"].includes(it.type)) continue;
      const g = this._geo(it);
      const m = 6;
      if (p[0] < g.x - m || p[0] > g.x + g.w + m || p[1] < g.y - m || p[1] > g.y + g.h + m) continue;
      if (it.type === "junction") return { it, edge: "center", pct: 50 };
      const dl = Math.abs(p[0] - g.x), dr = Math.abs(g.x + g.w - p[0]), dt = Math.abs(p[1] - g.y), db = Math.abs(g.y + g.h - p[1]);
      const mn = Math.min(dl, dr, dt, db);
      const edge = mn === dl ? "left" : mn === dr ? "right" : mn === dt ? "top" : "bottom";
      const raw = edge === "left" || edge === "right" ? ((p[1] - g.y) / g.h) * 100 : ((p[0] - g.x) / g.w) * 100;
      return { it, edge, pct: clamp(Math.round(raw / 5) * 5, 0, 100) };
    }
    return null;
  }

  _connect(a, b) {
    const cfg = this._config;
    const A = cfg.items[a], B = cfg.items[b];
    const ga = this._geo(A), gb = this._geo(B);
    const dx = gb.x + gb.w / 2 - (ga.x + ga.w / 2), dy = gb.y + gb.h / 2 - (ga.y + ga.h / 2);
    let se, ee;
    if (Math.abs(dx) >= Math.abs(dy)) { se = dx > 0 ? "right" : "left"; ee = dx > 0 ? "left" : "right"; }
    else { se = dy > 0 ? "bottom" : "top"; ee = dy > 0 ? "top" : "bottom"; }
    if (A.type === "junction") se = "center";
    if (B.type === "junction") ee = "center";
    if (HEAD_TYPES.has(B.type) || isLine(B)) ee = "center";
    if (isLine(A)) se = "end";
    const SIG = ["controller", "rain_sensor", "moisture"];
    const thin = SIG.includes(A.type) || SIG.includes(B.type);
    const fluid = thin ? "signal" : A.fluid || B.fluid || (A.type === "tank" ? "pluie" : A.type === "well" ? "puits" : "eau");
    const pipe = { start: A.id, start_edge: se, end: B.id, end_edge: ee, fluid };
    // nourrice : le tuyau part de (ou arrive à) la sortie la plus proche de l'autre équipement
    const outletNear = (M, gm, go) => {
      const n = clamp(Math.round(Number(M.outlets) || 4), 1, 24);
      const f = isVert(M) ? (go.y + go.h / 2 - gm.y) / gm.h : (go.x + go.w / 2 - gm.x) / gm.w;
      return clamp(Math.floor(f * n), 0, n - 1) + 1;
    };
    // côté de l'autre équipement qui fait face aux sorties de la nourrice
    const facing = (M) => (isVert(M) ? (M.flip ? "right" : "left") : M.flip ? "bottom" : "top");
    if (A.type === "manifold") { pipe.start_outlet = outletNear(A, ga, gb); delete pipe.start_edge; if (!HEAD_TYPES.has(B.type) && !isLine(B) && B.type !== "junction") pipe.end_edge = facing(A); }
    if (B.type === "manifold") { pipe.end_outlet = outletNear(B, gb, ga); delete pipe.end_edge; if (!isLine(A) && A.type !== "junction") pipe.start_edge = facing(B); }
    // eau qui sort d'une électrovanne : le tuyau ne coule que si elle est ouverte
    if (!thin && VALVE_TYPES.has(A.type)) pipe.valves = [String(A.id)];
    if (fluid === "eau") delete pipe.fluid;
    cfg.pipes = cfg.pipes || [];
    cfg.pipes.push(pipe);
    this._emitChange();
    this._select({ kind: "pipe", idx: cfg.pipes.length - 1 });
  }

  // double-clic sur un sommet : le supprime (3 au minimum) ; sur le polygone : ajoute un sommet sur le côté le plus proche
  _polyDbl(e) {
    const it = this._config.items[this._sel.idx];
    const pts = polyPts(it);
    const closed = isPoly(it), o = this._origin(it);
    const tg = this._target(e);
    const hd = tg.closest('[data-handle="vx"]');
    if (hd) {
      if (pts.length <= (closed ? 3 : 2)) return;
      pts.splice(Number(hd.dataset.k), 1);
    } else {
      if (!tg.closest(`[data-item="${this._sel.idx}"]`) && !tg.closest(".selp")) return;
      const p0 = this._pt(e), p = [p0[0] - o[0], p0[1] - o[1]];
      let best = 0, bd = Infinity;
      for (let k = 0; k < (closed ? pts.length : pts.length - 1); k++) {
        const a = pts[k], b = pts[(k + 1) % pts.length];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const t = clamp(((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (L * L), 0, 1);
        const dd = Math.hypot(p[0] - (a[0] + t * (b[0] - a[0])), p[1] - (a[1] + t * (b[1] - a[1])));
        if (dd < bd) { bd = dd; best = k; }
      }
      pts.splice(best + 1, 0, [this._snap(p[0]), this._snap(p[1])]);
    }
    const b0 = polyBox(polyPts(it));
    it.points = pts;
    const b1 = polyBox(polyPts(it));
    this._keepChildren(it.id, b1.x - b0.x, b1.y - b0.y);
    this._render(); this._emitChange();
  }

  // cible réelle sous le pointeur (la capture du pointeur pendant le glisser redirige les clics vers la scène)
  _target(e) {
    const el = this.shadowRoot.elementFromPoint ? this.shadowRoot.elementFromPoint(e.clientX, e.clientY) : null;
    return el && this._stage.contains(el) ? el : e.target;
  }

  _onDbl(e) {
    if (this._editing && this._sel?.kind === "item" && hasPts(this._config.items[this._sel.idx])) { this._polyDbl(e); return; }
    if (!this._editing || this._sel?.kind !== "pipe") return;
    const pipe = this._config.pipes[this._sel.idx];
    const tg = this._target(e);
    const hd = tg.closest('[data-handle="pt"]');
    if (hd && Array.isArray(pipe.points) && !hd.classList.contains("auto")) {
      pipe.points.splice(Number(hd.dataset.k), 1);
      if (!pipe.points.length) delete pipe.points;
      this._render(); this._emitChange(); return;
    }
    const pEl = tg.closest("[data-pipe]");
    if (!pEl) return;
    const g = this._pipeGeom(pipe);
    const p = this._pt(e); const sp = [this._snap(p[0]), this._snap(p[1])];
    const all = g.all;
    let best = 0, bd = Infinity;
    for (let k = 0; k < all.length - 1; k++) {
      const a = all[k], b = all[k + 1];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const t = clamp(((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (L * L), 0, 1);
      const dd = Math.hypot(p[0] - (a[0] + t * (b[0] - a[0])), p[1] - (a[1] + t * (b[1] - a[1])));
      if (dd < bd) { bd = dd; best = k; }
    }
    const mid = g.mid.map((a) => [Math.round(a[0]), Math.round(a[1])]);
    mid.splice(best, 0, sp);
    const pts = (g.si ? [] : [all[0]]).concat(mid).concat(g.ei ? [] : [all[all.length - 1]]);
    pipe.points = pts;
    this._render(); this._emitChange();
  }
}

/* ------------------------------------------------------------------ */
/* Reprise des configurations 0.x (schéma « zones »)                   */
/* ------------------------------------------------------------------ */

// Convertit une config 0.1 / 0.2 (zones + supply + manifold + controller) en items / pipes.
// La carte l'applique à la volée ; l'éditeur visuel enregistre ensuite le nouveau format.
function migrateLegacy(c) {
  if (!c || typeof c !== "object" || Array.isArray(c.items) || !Array.isArray(c.zones)) return c;
  const W = num(c.width) ?? 1200, H = num(c.height) ?? 1065;
  const out = { type: c.type, title: c.title, width: W, height: H, items: [], pipes: [] };
  if (c.title === undefined) delete out.title;
  const P = c.plan || {};
  const pAt = P.at || [10, 10], pSz = P.size || [W - 20, Math.round(H * 0.75)];
  if (c.background?.image) out.background = { image: c.background.image, fit: c.background.fit, opacity: c.background.opacity, at: pAt, size: pSz };
  if (out.background && out.background.fit === undefined) delete out.background.fit;
  if (out.background && out.background.opacity === undefined) delete out.background.opacity;
  const VY = num(c.supply?.y) ?? H - 70;
  const m = c.manifold || {}, x0 = num(m.x) ?? 450, step = num(m.step) ?? 140;
  const sup = c.supply || {}, items = out.items, pipes = out.pipes;
  const zones = c.zones.filter((z) => z && typeof z === "object");
  const zid = (z, i) => uidOf(z.id ?? `z${i + 1}`);
  // zones arrosées (dessous)
  zones.forEach((z, i) => {
    const a = { type: "area", id: zid(z, i), name: z.name ?? `Zone ${i + 1}`, at: z.at || [pAt[0] + 20 + i * 60, pAt[1] + 20 + i * 40], size: z.size || [200, 120] };
    if (z.color) a.color = z.color;
    if (z.entity) a.entity = z.entity;
    if (z.on_state != null) a.on_state = z.on_state;
    if (z.tap_action) a.tap_action = z.tap_action;
    const b = [].concat(z.badges || []);
    if (z.moisture_entity) b.unshift({ entity: z.moisture_entity, icon: "mdi:water-percent" });
    if (b.length) a.badges = b;
    items.push(a);
  });
  // arrivée d'eau et équipements de la ligne
  let prev = "arrivee";
  items.push({ type: "tap", id: "arrivee", name: sup.room_name ?? "Arrivée d'eau", at: [20, VY - 30] });
  let x = 100;
  const chain = (it) => { items.push(it); pipes.push({ start: prev, end: it.id, always_flow: true }); prev = it.id; };
  if (sup.meter?.entity) { chain({ type: "flowmeter", id: "compteur", name: "Compteur", at: [x, VY - 20], entity: sup.meter.entity, badges: [{ entity: sup.meter.entity }] }); x += 90; }
  if (sup.pressure?.entity) {
    const g = { type: "gauge", id: "manometre", name: "Pression", at: [x, VY - 75], entity: sup.pressure.entity };
    if (sup.pressure.min != null) g.min = sup.pressure.min;
    if (sup.pressure.max != null) g.max = sup.pressure.max;
    if (sup.pressure.unit) g.unit = sup.pressure.unit;
    items.push(g);
  }
  if (sup.master_valve?.entity) { chain({ type: "solenoid", id: "maitresse", name: "Vanne maîtresse", at: [x, VY - 20], entity: sup.master_valve.entity }); x += 70; }
  if (sup.flow?.entity) { chain({ type: "flowmeter", id: "debitmetre", name: "Débitmètre", at: [x, VY - 20], entity: sup.flow.entity, badges: [{ entity: sup.flow.entity }] }); }
  // électrovannes + tête d'arrosage par zone
  const stations = [];
  zones.forEach((z, i) => {
    const id = zid(z, i), vx = num(z.valve_x) ?? x0 + i * step;
    const v = { type: "solenoid", id: `ev_${id}`, name: z.name ?? id, at: [vx - 20, VY - 120] };
    if (z.entity) { v.entity = z.entity; stations.push(z.entity); }
    if (z.on_state != null) v.on_state = z.on_state;
    if (z.control_entity || z.valve_tap_action) v.tap_action = z.valve_tap_action || { action: "toggle", entity: z.control_entity };
    items.push(v);
    pipes.push({ start: prev, start_edge: "right", start_point: 50, end: v.id, end_edge: "bottom", points: [[vx, VY]], ...(sup.master_valve?.entity ? { flow_entity: sup.master_valve.entity } : { always_flow: true }) });
    const at = z.at || [0, 0], sz = z.size || [200, 120];
    const kind = z.kind || "spray";
    let head;
    if (kind === "drip" || kind === "drip_lines") head = { type: "drip", id: `gag_${id}`, at: [at[0] + 8, at[1] + 8], size: [Math.max(20, sz[0] - 16), Math.max(12, sz[1] - 16)], lines: kind === "drip_lines" ? Math.max(1, num(z.heads) ?? 3) : 1 };
    else {
      const d = Math.round(Math.min(sz[0], sz[1]));
      head = { type: kind === "rotor" ? "rotor" : kind === "micro" ? "micro" : "sprinkler", id: `tete_${id}`, at: [Math.round(at[0] + sz[0] / 2 - d / 2), Math.round(at[1] + sz[1] / 2 - d / 2)], size: [d, d] };
    }
    if (z.entity) { head.entity = z.entity; if (z.on_state != null) head.on_state = z.on_state; }
    items.push(head);
    pipes.push({ start: v.id, start_edge: "top", end: head.id, end_edge: kind.startsWith("drip") ? "left" : "center", valves: [v.id] });
  });
  // contrôleur et capteur de pluie
  const ctl = c.controller || {};
  const ci = { type: "controller", id: "controleur", name: ctl.name ?? "Contrôleur", at: [30, VY - 230] };
  if (ctl.entity) ci.entity = ctl.entity;
  if (ctl.status_entity) ci.status_entity = ctl.status_entity;
  if (stations.length) ci.stations = stations;
  if (ctl.badges) ci.badges = ctl.badges;
  items.push(ci);
  if (c.rain_sensor) {
    const r = { type: "rain_sensor", id: "pluie", name: "Pluie", at: c.rain_sensor.at || [pAt[0] + 40, pAt[1] + 40] };
    if (c.rain_sensor.entity) r.entity = c.rain_sensor.entity;
    if (c.rain_sensor.on_state != null) r.on_state = c.rain_sensor.on_state;
    items.push(r);
  }
  if (Array.isArray(c.badges) && c.badges.length) items.push({ type: "badge", id: "valeurs", at: [W - 280, 10], size: [270, 24], badges: c.badges });
  return out;
}

/* ------------------------------------------------------------------ */
/* Configuration d'exemple (carte ajoutée depuis l'interface)          */
/* ------------------------------------------------------------------ */

const STUB_CONFIG = {
  type: `custom:${CARD_TAG}`,
  title: "Arrosage",
  width: 800,
  height: 460,
  items: [
    { type: "area", id: "pelouse", name: "Pelouse", at: [330, 30], size: [440, 230], color: "#66bb6a" },
    { type: "area", id: "massifs", name: "Massifs", at: [330, 300], size: [440, 130], color: "#ab47bc", shape: "rect" },
    { type: "tap", id: "arrivee", name: "Arrivée d'eau", at: [70, 382] },
    { type: "controller", id: "programmateur", name: "Programmateur", at: [20, 40] },
    { type: "solenoid", id: "ev1", name: "Pelouse", at: [180, 160] },
    { type: "solenoid", id: "ev2", name: "Massifs", at: [250, 160] },
    { type: "rotor", id: "t1", at: [350, 45], size: [200, 200] },
    { type: "rotor", id: "t2", at: [550, 45], size: [200, 200] },
    { type: "drip", id: "gag", at: [350, 330], size: [400, 80], lines: 3 },
  ],
  pipes: [
    { start: "arrivee", start_edge: "right", start_point: 30, end: "ev1", end_edge: "bottom", points: [[200, 396]], always_flow: true },
    { start: "arrivee", start_edge: "right", start_point: 30, end: "ev2", end_edge: "bottom", points: [[270, 396]], always_flow: true },
    { start: "ev1", start_edge: "top", end: "t1", end_edge: "center", points: [[200, 145]], valves: ["ev1"] },
    { start: "t1", start_edge: "center", end: "t2", end_edge: "center", valves: ["ev1"] },
    { start: "ev2", start_edge: "right", end: "gag", end_edge: "left", points: [[310, 180], [310, 370]], valves: ["ev2"] },
    { start: "programmateur", start_edge: "right", end: "ev1", end_edge: "left", end_point: 25, fluid: "signal", points: [[165, 83], [165, 170]] },
    { start: "programmateur", start_edge: "right", end: "ev2", end_edge: "left", end_point: 25, fluid: "signal", points: [[238, 83], [238, 170]] },
  ],
};

/* ------------------------------------------------------------------ */
/* Éditeur visuel                                                      */
/* ------------------------------------------------------------------ */


const sel = (options, mode = "dropdown") => ({ select: { mode, options } });
// Listes d'options traduites : construites à chaque appel, dans la langue courante.
const opts = (prefix, values) => sel(values.map((v) => ({ value: v, label: T(`opt.${prefix}.${v}`) })));
const EDGES = () => opts("edge", ["top", "right", "bottom", "left", "center"]);
const POS = () => opts("pos", ["bottom", "top", "left", "right", "inside", "none"]);
const NUM = (step = 1, min, max) => ({ number: { mode: "box", step, ...(min != null ? { min } : {}), ...(max != null ? { max } : {}) } });
const ENT = (domain) => ({ entity: domain ? { domain } : {} });
const TXT = { text: {} };
const grid = (schema) => ({ type: "grid", name: "", column_min_width: "110px", schema });
// Champs couleur : sortis du ha-form et affichés avec une palette + sélecteur de couleur personnalisée
const COLOR_FIELDS = new Set(["color", "accent_color"]);
const PALETTE = ["#66bb6a", "#43a047", "#9ccc65", "#26a69a", "#4dd0e1", "#29b6f6", "#1e88e5", "#5c6bc0", "#ab47bc", "#ec407a", "#e53935", "#ff7043", "#ffa726", "#ffca28", "#8d6e63", "#9e9e9e", "#607d8b", "#212121"];
function stripColors(schema) {
  const out = [], names = [];
  for (const sc of schema) {
    if (sc.schema) { const r = stripColors(sc.schema); names.push(...r.names); if (r.schema.length) out.push({ ...sc, schema: r.schema }); }
    else if (COLOR_FIELDS.has(sc.name)) names.push(sc.name);
    else out.push(sc);
  }
  return { schema: out, names };
}
// Couleur CSS quelconque (nom, rgb(), #abc…) -> #rrggbb pour <input type="color">, sinon null
function toHex(c) {
  if (c == null || c === "") return null;
  const v = col(String(c));
  if (!v) return null;
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(v)) return `#${v.slice(1).split("").map((x) => x + x).join("")}`.toLowerCase();
  try {
    const cx = document.createElement("canvas").getContext("2d");
    cx.fillStyle = "#000"; cx.fillStyle = v;
    return /^#[0-9a-f]{6}$/i.test(cx.fillStyle) ? cx.fillStyle : null;
  } catch (e) { return null; }
}

function fluidSelect(cfg) {
  const f = { ...FLUIDS_DEFAULT, ...(cfg.fluids || {}) };
  return sel(Object.keys(f).map((k) => ({ value: k, label: tLabel("fluid")(k) })));
}

function itemSchema(type, cfg, selfId) {
  const s = [
    { name: "type", selector: sel(Object.keys(TYPES).map((v) => ({ value: v, label: T(`type.${v}`) }))) },
    grid([{ name: "id", required: true, selector: TXT }, { name: "name", selector: TXT }]),
    grid([{ name: "x", selector: NUM() }, { name: "y", selector: NUM() }, { name: "w", selector: NUM(1, 4) }, { name: "h", selector: NUM(1, 4) }]),
  ];
  if (type === "plan") {
    s.push({ name: "image", selector: TXT }, grid([{ name: "opacity", selector: NUM(0.05, 0, 1) }, { name: "fit", selector: opts("fit", ["contain", "cover", "stretch"]) }]));
    return s;
  }
  {
    // parents possibles : plans, zones et cadres, sauf l'équipement lui-même et ses descendants (pas de boucle)
    const items = cfg?.items || [], self = selfId != null ? String(selfId) : null;
    const desc = new Set(self != null ? [self] : []);
    for (let grew = true; grew;) { grew = false; for (const o of items) if (o.parent != null && desc.has(String(o.parent)) && !desc.has(String(o.id))) { desc.add(String(o.id)); grew = true; } }
    const parents = items.filter((o) => PARENT_TYPES.has(o.type) && !desc.has(String(o.id))).map((o) => ({ value: String(o.id), label: `${o.name || o.id} (${o.id})` }));
    s.push({ name: "parent", selector: sel([{ value: "", label: T("ui.no_parent") }, ...parents]) });
  }
  if (type === "zone") { s.push({ name: "color", selector: TXT }); return s; }
  if (type === "label") {
    s.push(grid([{ name: "font_size", selector: NUM(1, 6, 80) }, { name: "align", selector: opts("align", ["left", "center", "right"]) }, { name: "bold", selector: { boolean: {} } }]), { name: "color", selector: TXT });
    return s;
  }
  if (type === "badge") { s.push({ name: "direction", selector: opts("dir", ["row", "column"]) }); return s; }
  const noState = ["junction", "check_valve", "manifold"].includes(type);
  if (!noState) {
    s.push({ name: "entity", selector: ENT() });
    s.push(grid([{ name: "on_state", selector: TXT }, { name: "on_above", selector: NUM(0.1) }]));
  }
  if (type === "area") s.push(grid([{ name: "color", selector: TXT }, { name: "shape", selector: opts("shape", ["polygon", "rounded", "rect", "ellipse"]) }, { name: "opacity", selector: NUM(0.05, 0, 1) }]));
  if (HEAD_TYPES.has(type)) s.push(grid([{ name: "arc", selector: NUM(5, 10, 360) }, { name: "rotation", selector: NUM(5, -360, 360) }]));
  if (type === "drip") {
    s.push(grid([{ name: "free_line", selector: { boolean: {} } }, { name: "drippers", selector: NUM(1, 1, 300) }]));
    s.push(grid([{ name: "lines", selector: NUM(1, 1, 30) }, { name: "spacing", selector: NUM(1, 5, 200) }]));
  }
  if (type === "manifold") s.push(grid([{ name: "outlets", selector: NUM(1, 1, 24) }, { name: "flip", selector: { boolean: {} } }]));
  if (type === "controller") s.push({ name: "stations", selector: { entity: { multiple: true } } });
  if (type === "moisture") s.push(grid([{ name: "min", selector: NUM() }, { name: "max", selector: NUM() }]));
  if (type === "tank") s.push({ name: "level_entity", selector: ENT() });
  if (type === "gauge") s.push(grid([{ name: "min", selector: TXT }, { name: "max", selector: TXT }, { name: "warn_above", selector: TXT }, { name: "alarm_above", selector: TXT }, { name: "unit", selector: TXT }, { name: "decimals", selector: NUM(1, 0, 4) }]));
  if (VALVE_TYPES.has(type)) s.push(grid([{ name: "orientation", selector: opts("orient", ["horizontal", "vertical"]) }, { name: "default_state", selector: opts("vstate", ["open", "closed"]) }]));
  else if (ORIENT_TYPES.has(type)) s.push({ name: "orientation", selector: opts("orient", ["horizontal", "vertical"]) });
  if (type === "valve3") s.push(grid([{ name: "rotation", selector: sel(["0", "90", "180", "270"].map((v) => ({ value: v, label: `${v}°` }))) }, { name: "default_state", selector: opts("v3", ["a", "b"]) }]));
  if (type === "check_valve") s.push({ name: "rotation", selector: sel(["0", "90", "180", "270"].map((v) => ({ value: v, label: `${v}°` }))) });
  if (["pump", "flowmeter", "rotor"].includes(type)) s.push(grid([{ name: "speed_entity", selector: ENT() }, { name: "speed_min", selector: NUM() }, { name: "speed_max", selector: NUM() }]));
  if (type === "device") s.push(grid([{ name: "icon", selector: { icon: {} } }, { name: "image", selector: TXT }]));
  if (!["junction"].includes(type)) {
    s.push({ name: "status_entity", selector: ENT() });
    s.push(grid([{ name: "alarm_entity", selector: ENT() }, { name: "alarm_state", selector: TXT }]));
  }
  s.push(grid([{ name: "label_position", selector: POS() }, { name: "fluid", selector: fluidSelect(cfg) }, { name: "accent_color", selector: TXT }]));
  s.push(grid([{ name: "bdx", selector: NUM() }, { name: "bdy", selector: NUM() }]));
  s.push({ name: "tap_action", selector: { ui_action: {} } });
  return s;
}

const BADGE_SCHEMA = [
  grid([{ name: "entity", selector: ENT() }, { name: "name", selector: TXT }]),
  grid([{ name: "icon", selector: { icon: {} } }, { name: "attribute", selector: TXT }, { name: "unit", selector: TXT }, { name: "decimals", selector: NUM(1, 0, 4) }]),
  { name: "thresholds", selector: { object: {} } },
];

function pipeSchema(cfg) {
  const ids = cfg.items.map((it) => ({ value: String(it.id), label: `${it.name || it.id} (${it.id})` }));
  const valves = [];
  cfg.items.forEach((it) => {
    if (VALVE_TYPES.has(it.type)) valves.push({ value: String(it.id), label: it.name || it.id });
    if (it.type === "valve3") { valves.push({ value: `${it.id}:a`, label: `${it.name || it.id} ${T("opt.v3route.a")}` }, { value: `${it.id}:b`, label: `${it.name || it.id} ${T("opt.v3route.b")}` }); }
  });
  const s = [
    grid([{ name: "start", selector: sel(ids) }, { name: "start_edge", selector: EDGES() }, { name: "start_point", selector: NUM(5, 0, 100) }, { name: "start_outlet", selector: NUM(1, 1, 24) }]),
    grid([{ name: "end", selector: sel(ids) }, { name: "end_edge", selector: EDGES() }, { name: "end_point", selector: NUM(5, 0, 100) }, { name: "end_outlet", selector: NUM(1, 1, 24) }]),
    { name: "points_txt", selector: TXT },
    grid([{ name: "fluid", selector: fluidSelect(cfg) }, { name: "style", selector: opts("style", ["dots", "dashes", "none"]) }]),
    { name: "flow_entity", selector: { entity: { multiple: true } } },
    grid([{ name: "flow_any", selector: { boolean: {} } }, { name: "flow_on_above", selector: NUM(0.1) }]),
    grid([{ name: "always_flow", selector: { boolean: {} } }, { name: "reverse", selector: { boolean: {} } }]),
  ];
  if (valves.length) s.push({ name: "valves", selector: { select: { multiple: true, mode: "list", options: valves } } });
  s.push(grid([{ name: "width", selector: NUM(1, 1, 30) }, { name: "speed", selector: NUM(5, 5, 400) }, { name: "color", selector: TXT }]));
  s.push(grid([{ name: "speed_entity", selector: ENT() }, { name: "speed_min", selector: NUM() }, { name: "speed_max", selector: NUM() }]));
  s.push({ name: "tap_action", selector: { ui_action: {} } });
  return s;
}

const generalSchema = () => [
  { name: "title", selector: TXT },
  grid([{ name: "width", selector: NUM(10, 100) }, { name: "height", selector: NUM(10, 100) }, { name: "grid_size", selector: NUM(1, 1, 50) }]),
  grid([{ name: "pipe_width", selector: NUM(1, 1, 30) }, { name: "line_radius", selector: NUM(1, 0, 40) }, { name: "flow_speed", selector: NUM(5, 5, 400) }]),
  grid([{ name: "scale", selector: NUM(0.05, 0.1, 5) }, { name: "max_scale", selector: NUM(0.05, 0.1, 5) }, { name: "font", selector: TXT }]),
  grid([{ name: "show_toggles", selector: { boolean: {} } }, { name: "animations", selector: { boolean: {} } }, { name: "show_values", selector: { boolean: {} } }, { name: "debug", selector: { boolean: {} } }]),
  grid([
    { name: "bypass_storage", selector: opts("storage", ["system", "user", "local"]) },
    { name: "storage_key", selector: TXT },
    { name: "show_bypass_buttons", selector: { boolean: {} } },
  ]),
  { name: "fluids", selector: { object: {} } },
];

const backgroundSchema = () => [
  { name: "bg_image", selector: TXT },
  grid([{ name: "bg_opacity", selector: NUM(0.05, 0, 1) }, { name: "bg_fit", selector: opts("fit", ["contain", "cover", "stretch"]) }]),
  grid([{ name: "bg_x", selector: NUM() }, { name: "bg_y", selector: NUM() }, { name: "bg_w", selector: NUM(1, 10) }, { name: "bg_h", selector: NUM(1, 10) }]),
];

function bypassSchema(cfg) {
  const opts = cfg.items.filter((it) => VALVE_TYPES.has(it.type) || it.type === "valve3").map((it) => ({ value: String(it.id), label: `${it.name || it.id} (${it.id})` }));
  return [
    grid([{ name: "id", required: true, selector: TXT }, { name: "name", selector: TXT }]),
    { name: "line", selector: { select: { multiple: true, mode: "list", options: opts } } },
    { name: "bypass", selector: { select: { multiple: true, mode: "list", options: opts } } },
    grid([{ name: "default", selector: { boolean: {} } }, { name: "entity", selector: ENT() }]),
  ];
}

const schemaNames = (schema) => schema.flatMap((s) => (s.schema ? schemaNames(s.schema) : [s.name]));
const setOrDel = (o, k, v) => {
  if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length) || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length)) delete o[k];
  else o[k] = v;
};

const EDITOR_CSS = `
:host{display:block}
.ver{font-size:11px;color:var(--secondary-text-color)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.root.fs{position:fixed;inset:0;z-index:9999;display:flex;background:var(--primary-background-color,#fafafa);color:var(--primary-text-color)}
.root.fs .left{flex:1;min-width:0;padding:12px 16px;overflow:auto;box-sizing:border-box;height:100%}
.root.fs .right{width:min(440px,38vw);flex:none;overflow:auto;padding:12px 16px;box-sizing:border-box;border-left:1px solid var(--divider-color);background:var(--card-background-color,#fff);height:100%}
.root.fs .list{max-height:34vh}
.pv{border:1px solid var(--divider-color);border-radius:var(--ha-card-border-radius,12px);overflow:hidden}
.hint{font-size:12px;color:var(--secondary-text-color);margin:6px 2px 12px;line-height:1.5}
.tabs{display:flex;gap:4px;border-bottom:1px solid var(--divider-color);margin-bottom:12px}
.tabs button{background:none;border:none;border-bottom:2px solid transparent;padding:8px 12px;color:var(--secondary-text-color);cursor:pointer;font:inherit;font-weight:500}
.tabs button.on{color:var(--primary-color);border-bottom-color:var(--primary-color)}
.list{position:relative;display:flex;flex-direction:column;gap:2px;max-height:260px;overflow:auto;border:1px solid var(--divider-color);border-radius:8px;padding:4px;margin-bottom:8px}
.row{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:6px;cursor:pointer;font-size:13px;min-height:22px;flex:none}
.row:hover{background:var(--secondary-background-color)}
.row.child ha-icon:first-child{--mdc-icon-size:16px}
.row.on{background:rgba(var(--rgb-primary-color,3,169,244),.14)}
.row .grow{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .muted{color:var(--secondary-text-color);font-size:11px}
.row ha-icon{--mdc-icon-size:18px;color:var(--secondary-text-color);display:inline-flex;width:18px;height:18px;flex:none}
.ib{background:none;border:none;color:var(--secondary-text-color);cursor:pointer;padding:2px;border-radius:50%;display:inline-flex}
.ib:hover{color:var(--primary-color);background:var(--secondary-background-color)}
.ib ha-icon{--mdc-icon-size:18px;display:inline-flex;width:18px;height:18px}
.add{display:flex;gap:6px;align-items:center;margin-bottom:14px}
.add select{flex:1;padding:8px;border-radius:6px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font:inherit}
.btn{border:1px solid var(--primary-color);background:none;color:var(--primary-color);border-radius:16px;padding:6px 14px;cursor:pointer;font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:4px}
.btn ha-icon{--mdc-icon-size:16px}
h4{margin:16px 0 8px;font-size:14px;font-weight:500;display:flex;align-items:center;justify-content:space-between}
.sub{border:1px solid var(--divider-color);border-radius:8px;padding:8px;margin-bottom:8px}
.sub .bar{display:flex;justify-content:flex-end}
.empty{color:var(--secondary-text-color);font-size:13px;padding:8px}
.crow{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 10px}
.crow .clab{flex:1 1 100%;font-size:12px;color:var(--secondary-text-color)}
.crow .sw{width:22px;height:22px;border-radius:50%;border:2px solid var(--card-background-color,#fff);box-shadow:0 0 0 1px var(--divider-color);cursor:pointer;padding:0}
.crow .sw.on{box-shadow:0 0 0 2px var(--primary-color)}
.crow .sw.none{background:repeating-linear-gradient(45deg,transparent 0 4px,rgba(127,127,127,.35) 4px 6px)}
.crow input[type=color]{width:34px;height:26px;padding:0;border:1px solid var(--divider-color);border-radius:6px;background:none;cursor:pointer}
.crow input[type=text]{width:110px;padding:4px 6px;border:1px solid var(--divider-color);border-radius:6px;background:var(--card-background-color);color:var(--primary-text-color);font:inherit;font-size:12px}
`;

class IrrigationHydraulicCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._tab = "items";
    this._sel = null;
    this._forms = [];
    this._key = "";
  }

  set hass(h) {
    this._hass = h;
    if (setLang(h) && this._built) {
      // langue changée : on reconstruit l'interface de l'éditeur
      this._built = false;
      this._key = "";
      this._ensure();
      this._updatePreview();
      this._sync();
      return;
    }
    if (this._preview) this._preview.hass = h;
    this._forms.forEach((f) => (f.el.hass = h));
  }

  setConfig(config) {
    const s = JSON.stringify(config);
    if (s === this._last) return;
    this._config = clone(config);
    if (!Array.isArray(this._config.items)) this._config.items = [];
    this._last = s;
    this._ensure();
    this._updatePreview();
    this._sync();
  }

  connectedCallback() { this._loadHelpers(); this._listen(true); }

  async _loadHelpers() {
    if (customElements.get("ha-form") && customElements.get("ha-entity-picker")) return;
    try {
      const h = await window.loadCardHelpers?.();
      const c = await h?.createCardElement({ type: "entities", entities: [] });
      await c?.constructor?.getConfigElement?.();
    } catch (e) { /* ignoré */ }
    this._key = "";
    if (this._config) this._sync();
  }

  _ensure() {
    if (this._built) return;
    this.shadowRoot.innerHTML = `<style>${EDITOR_CSS}</style>
      <div class="root"><div class="left">
      <div class="bar"><button class="btn fsbtn" title="${esc(T("ui.fullscreen_title"))}"><ha-icon icon="mdi:fullscreen"></ha-icon><span>${esc(T("ui.fullscreen"))}</span></button><span class="ver">irrigation-hydraulic-card v${IHC_VERSION}</span></div>
      <div class="pv"></div>
      <div class="hint">${T("ui.hint")}</div>
      </div><div class="right">
      <div class="tabs">
        <button data-tab="general">${esc(T("ui.tab_general"))}</button><button data-tab="items">${esc(T("ui.tab_items"))}</button><button data-tab="pipes">${esc(T("ui.tab_pipes"))}</button>
      </div>
      <div class="panel"></div></div></div>`;
    const R = this.shadowRoot;
    this._root = R.querySelector(".root");
    this._left = R.querySelector(".left");
    this._fsBtn = R.querySelector(".fsbtn");
    this._fsBtn.addEventListener("click", () => this._toggleFs());
    this._onFsChange = () => { if (this._fsApi && !document.fullscreenElement && this._fs) this._toggleFs(false); };
    this._onKey = (e) => { if (e.key === "Escape" && this._fs) this._toggleFs(false); };
    this._onResize = () => this._fitPreview();
    this._listen(true);
    this._panel = R.querySelector(".panel");
    R.querySelector(".tabs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-tab]");
      if (b) { this._tab = b.dataset.tab; this._sync(); }
    });
    this._preview = document.createElement(CARD_TAG);
    this._preview._editing = true;
    this._preview.addEventListener("ihc-change", (e) => { e.stopPropagation(); this._config = e.detail.config; this._commit(false); this._sync(); });
    this._preview.addEventListener("ihc-select", (e) => {
      e.stopPropagation();
      const d = e.detail;
      this._sel = d.kind ? { kind: d.kind, idx: d.idx } : null;
      if (d.kind === "item") this._tab = "items";
      if (d.kind === "pipe") this._tab = "pipes";
      this._sync();
    });
    // on bloque la remontée des actions vers HA pendant l'édition
    this._preview.addEventListener("hass-more-info", (e) => e.stopPropagation());
    R.querySelector(".pv").appendChild(this._preview);
    if (this._hass) this._preview.hass = this._hass;
    this._built = true;
  }

  disconnectedCallback() {
    if (this._fs) this._toggleFs(false);
    this._listen(false);
  }

  _listen(on) {
    if (!this._onKey || this._listening === on) return;
    this._listening = on;
    const f = on ? "addEventListener" : "removeEventListener";
    document[f]("fullscreenchange", this._onFsChange);
    window[f]("keydown", this._onKey);
    window[f]("resize", this._onResize);
  }

  async _toggleFs(force) {
    const on = force === undefined ? !this._fs : force;
    if (on === this._fs) return;
    this._fs = on;
    this._root.classList.toggle("fs", on);
    this._fsBtn.innerHTML = `<ha-icon icon="${on ? "mdi:fullscreen-exit" : "mdi:fullscreen"}"></ha-icon><span>${esc(on ? T("ui.fullscreen_exit") : T("ui.fullscreen"))}</span>`;
    if (on) {
      this._fsApi = false;
      try { if (this._root.requestFullscreen) { await this._root.requestFullscreen({ navigationUI: "hide" }); this._fsApi = true; } } catch (e) { /* repli : superposition CSS */ }
    } else if (this._fsApi) {
      this._fsApi = false;
      try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) { /* */ }
    }
    requestAnimationFrame(() => this._fitPreview());
  }

  _fitPreview() {
    if (!this._preview) return;
    if (this._fs) {
      const used = [...this._left.children].filter((c) => !c.classList.contains("pv")).reduce((a, c) => a + c.offsetHeight, 0);
      const head = this._preview.shadowRoot?.querySelector(".hdr")?.offsetHeight || 0;
      this._preview._maxH = Math.max(150, this._left.clientHeight - used - head - 60);
    } else this._preview._maxH = 0;
    this._preview._applyScale?.();
  }

  _updatePreview() {
    try {
      this._preview._sel = this._sel;
      this._preview.setConfig(clone(this._config));
      if (this._hass) this._preview.hass = this._hass;
    } catch (e) { /* config temporairement invalide */ }
  }

  _commit(updatePreview = true) {
    this._last = JSON.stringify(this._config);
    if (updatePreview) this._updatePreview();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: clone(this._config) }, bubbles: true, composed: true }));
  }

  _setSel(sel) {
    this._sel = sel;
    if (this._preview) this._preview.setSelection(sel);
    this._sync();
  }

  /* ---------- construction des panneaux ---------- */
  _sync() {
    if (!this._panel || !this._config) return;
    this.shadowRoot.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === this._tab));
    const c = this._config;
    const selIt = this._sel?.kind === "item" ? c.items[this._sel.idx] : null;
    // structure : les identifiants sont remplacés par la position de l'équipement, pour qu'un renommage
    // (saisie de l'identifiant ou du nom) ne reconstruise pas le formulaire et ne fasse pas perdre le focus
    const pos = new Map(c.items.map((i, k) => [String(i.id), k]));
    const ref = (v) => (v != null && pos.has(String(v)) ? `#${pos.get(String(v))}` : v);
    const key = JSON.stringify([
      this._tab, this._sel, c.items.map((i) => [i.type, (i.badges || []).length, ref(i.parent)]), (c.pipes || []).map((p) => [ref(p.start), ref(p.end), p.fluid]),
      selIt?.type, Object.keys(c.fluids || {}), (c.bypasses || []).map((b) => b.id),
    ]);
    const labels = JSON.stringify([c.items.map((i) => [i.id, i.name]), (c.pipes || []).map((p) => [p.start, p.end])]);
    if (key !== this._key) { this._key = key; this._labels = labels; this._buildPanel(); }
    else {
      const renamed = labels !== this._labels;
      if (renamed) { this._labels = labels; this._refreshLabels(); }
      this._forms.forEach((f) => { if (renamed && f.schema) f.el.schema = f.schema(); f.el.data = f.data(); });
    }
    if (this._preview && JSON.stringify(this._preview._sel) !== JSON.stringify(this._sel)) this._preview.setSelection(this._sel);
  }

  _form(schema, dataFn, onChange, prefix = "f", schemaFn) {
    const el = document.createElement("ha-form");
    const sp = stripColors(schema);
    el.hass = this._hass;
    el.schema = sp.schema;
    el.data = dataFn();
    el.computeLabel = (s) => tLabel(prefix)(s.name);
    el.addEventListener("value-changed", (e) => { e.stopPropagation(); onChange(e.detail.value || {}); });
    this._forms.push({ el, data: dataFn, schema: schemaFn ? () => stripColors(schemaFn()).schema : undefined });
    if (!sp.names.length) return el;
    const box = document.createElement("div");
    box.appendChild(el);
    sp.names.forEach((n) => box.appendChild(this._colorRow(tLabel(prefix)(n), () => dataFn()[n], (val) => onChange({ ...dataFn(), [n]: val }))));
    return box;
  }

  // Ligne de choix de couleur : palette, « par défaut », sélecteur personnalisé (pipette du navigateur) et saisie libre
  _colorRow(label, get, set, placeholder) {
    const row = document.createElement("div");
    row.className = "crow";
    let refresh = () => {};
    const put = (v) => { set(v); refresh(); };
    const lab = document.createElement("span");
    lab.className = "clab"; lab.textContent = label;
    row.appendChild(lab);
    const mk = (c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = `sw${c ? "" : " none"}`; b.title = c || T("ui.no_color");
      if (c) b.style.background = c;
      b.dataset.c = c || "";
      b.addEventListener("click", (e) => { e.stopPropagation(); put(c || undefined); });
      row.appendChild(b);
    };
    mk("");
    PALETTE.forEach(mk);
    const pick = document.createElement("input");
    pick.type = "color"; pick.title = T("ui.custom_color");
    pick.addEventListener("input", (e) => { e.stopPropagation(); put(pick.value); });
    pick.addEventListener("change", (e) => e.stopPropagation());
    const txt = document.createElement("input");
    txt.type = "text"; txt.placeholder = placeholder || "#rrggbb";
    txt.addEventListener("change", (e) => { e.stopPropagation(); put(txt.value.trim() || undefined); });
    txt.addEventListener("input", (e) => e.stopPropagation());
    row.append(pick, txt);
    refresh = () => {
      const v = get(), hx = toHex(v ?? placeholder);
      if (document.activeElement !== txt && this.shadowRoot?.activeElement !== txt) txt.value = v ?? "";
      if (hx && pick.value !== hx) pick.value = hx;
      row.querySelectorAll(".sw").forEach((b) => b.classList.toggle("on", (b.dataset.c || "") === String(v ?? "").toLowerCase()));
    };
    refresh();
    this._forms.push({ el: { set data(_) { refresh(); } }, data: () => null });
    return row;
  }

  _btn(icon, title, fn, cls = "ib") {
    const b = document.createElement("button");
    b.className = cls; b.title = title;
    b.innerHTML = `<ha-icon icon="${icon}"></ha-icon>${cls === "btn" ? `<span>${esc(title)}</span>` : ""}`;
    b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    return b;
  }

  _buildPanel() {
    this._forms = [];
    this._itemTitle = null;
    this._panel.innerHTML = "";
    if (this._tab === "general") this._buildGeneral();
    else if (this._tab === "items") this._buildItems();
    else this._buildPipes();
  }

  _buildGeneral() {
    const schema0 = generalSchema();
    const names = schemaNames(schema0);
    this._panel.appendChild(this._form(schema0, () => {
      const d = {};
      names.forEach((n) => { if (this._config[n] !== undefined) d[n] = this._config[n]; });
      if (d.width === undefined) d.width = 1000;
      if (d.height === undefined) d.height = 600;
      return d;
    }, (v) => {
      names.forEach((n) => setOrDel(this._config, n, v[n]));
      this._commit();
    }));

    const hf = document.createElement("h4");
    hf.innerHTML = `<span>${esc(T("ui.fluid_colors"))}</span>`;
    this._panel.appendChild(hf);
    const fk = [...new Set([...Object.keys(FLUIDS_DEFAULT), ...Object.keys(this._config.fluids || {})])];
    fk.forEach((k) => this._panel.appendChild(this._colorRow(tLabel("fluid")(k), () => this._config.fluids?.[k], (val) => {
      const f = { ...(this._config.fluids || {}) };
      if (val == null || val === "" || val === FLUIDS_DEFAULT[k]) delete f[k]; else f[k] = val;
      setOrDel(this._config, "fluids", f);
      this._commit(); this._sync();
    }, FLUIDS_DEFAULT[k])));

    const fitRow = document.createElement("div");
    fitRow.className = "add";
    fitRow.appendChild(this._btn("mdi:arrow-expand-all", T("ui.fit_drawing"), () => this._fitDrawing(), "btn"));
    this._panel.appendChild(fitRow);
    const fh = document.createElement("div");
    fh.className = "hint";
    fh.textContent = T("ui.fit_hint");
    this._panel.appendChild(fh);

    const hb = document.createElement("h4");
    hb.innerHTML = `<span>${esc(T("ui.background"))}</span>`;
    this._panel.appendChild(hb);
    const hbh = document.createElement("div");
    hbh.className = "hint";
    hbh.textContent = T("ui.background_hint");
    this._panel.appendChild(hbh);
    this._panel.appendChild(this._form(backgroundSchema(), () => {
      const b = this._config.background;
      const o = typeof b === "string" ? { image: b } : b || {};
      const d = { bg_image: o.image, bg_opacity: o.opacity, bg_fit: o.fit, bg_x: o.at?.[0], bg_y: o.at?.[1], bg_w: o.size?.[0], bg_h: o.size?.[1] };
      Object.keys(d).forEach((k) => d[k] === undefined && delete d[k]);
      return d;
    }, (v) => {
      const b = {};
      setOrDel(b, "image", v.bg_image);
      setOrDel(b, "opacity", v.bg_opacity);
      setOrDel(b, "fit", v.bg_fit);
      if (v.bg_x != null || v.bg_y != null) b.at = [Number(v.bg_x) || 0, Number(v.bg_y) || 0];
      if (v.bg_w != null || v.bg_h != null) b.size = [Number(v.bg_w) || Number(this._config.width) || 1000, Number(v.bg_h) || Number(this._config.height) || 600];
      setOrDel(this._config, "background", b);
      this._commit();
    }));
    const bg = this._config.background;
    if (typeof bg === "string" ? bg : bg?.image) {
      const row = document.createElement("div");
      row.className = "add";
      row.appendChild(this._btn("mdi:floor-plan", T("ui.bg_to_plan"), () => this._bgToPlan(), "btn"));
      this._panel.appendChild(row);
      const ph = document.createElement("div");
      ph.className = "hint";
      ph.textContent = T("ui.bg_to_plan_hint");
      this._panel.appendChild(ph);
    }

    const h = document.createElement("h4");
    h.innerHTML = `<span>By-pass</span>`;
    h.appendChild(this._btn("mdi:plus", T("ui.add_bypass"), () => {
      const c = this._config;
      c.bypasses = c.bypasses || [];
      let n = c.bypasses.length + 1;
      while (c.bypasses.some((b) => b.id === `bypass_${n}`)) n++;
      c.bypasses.push({ id: `bypass_${n}`, name: T("ui.new_bypass", { n }), line: [], bypass: [] });
      this._commit(); this._sync();
    }, "btn"));
    this._panel.appendChild(h);
    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = T("ui.bypass_hint");
    this._panel.appendChild(hint);
    const schema = bypassSchema(this._config);
    const bn = schemaNames(schema);
    (this._config.bypasses || []).forEach((bp, k) => {
      const box = document.createElement("div");
      box.className = "sub";
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.appendChild(this._btn("mdi:delete-outline", T("ui.delete"), () => {
        this._config.bypasses.splice(k, 1);
        if (!this._config.bypasses.length) delete this._config.bypasses;
        this._commit(); this._sync();
      }));
      box.appendChild(bar);
      box.appendChild(this._form(schema, () => ({ ...(this._config.bypasses?.[k] || {}) }), (v) => {
        const b = this._config.bypasses[k];
        bn.forEach((n) => setOrDel(b, n, v[n]));
        if (!b.id) b.id = `bypass_${k + 1}`;
        this._commit();
      }, "bp"));
      this._panel.appendChild(box);
    });
  }

  // Le fond (`background`) devient un équipement « plan » placé tout en dessous, et tout ce qui n'a pas de parent
  // y est accroché (coordonnées converties, rien ne bouge à l'écran).
  _bgToPlan() {
    const c = this._config, b = c.background;
    const o = typeof b === "string" ? { image: b } : b || {};
    if (!o.image) return;
    const W = Number(c.width) || 1000, H = Number(c.height) || 600;
    const at = Array.isArray(o.at) ? [Number(o.at[0]) || 0, Number(o.at[1]) || 0] : [0, 0];
    const size = Array.isArray(o.size) ? [Number(o.size[0]) || W, Number(o.size[1]) || H] : [W, H];
    const id = this._uniqueId("plan");
    const plan = { type: "plan", id, name: T("type.plan"), image: o.image, at, size };
    if (o.opacity != null) plan.opacity = o.opacity;
    if (o.fit) plan.fit = o.fit;
    c.items.forEach((it) => {
      if (it.type === "plan" || (it.parent != null && it.parent !== "")) return;
      if (hasPts(it)) it.points = polyPts(it).map(([px, py]) => [r2(px - at[0]), r2(py - at[1])]);
      else { const g = localGeo(it); it.at = [r2(g.x - at[0]), r2(g.y - at[1])]; }
      it.parent = id;
    });
    c.items.unshift(plan);
    delete c.background;
    this._commit();
    this._tab = "items";
    this._setSel({ kind: "item", idx: 0 });
  }

  // Met tout le dessin à l'échelle de la largeur de la carte (marge de 10 px), proportions gardées.
  _fitDrawing() {
    const c = this._config;
    const W = Number(c.width) || 1000, H = Number(c.height) || 600, m = 10;
    const b = drawingBox(c);
    if (!b || b.w <= 0 || b.h <= 0) return;
    // échelle fixée par la largeur ; la hauteur de la carte suit
    const k = (W - 2 * m) / b.w;
    scaleDrawing(c, k, m - b.x * k, m - b.y * k);
    c.height = Math.ceil(b.h * k + 2 * m);
    this._commit();
    this._sync();
  }

  _uniqueId(base) {
    const ids = new Set(this._config.items.map((i) => String(i.id)));
    let n = 1, id = base;
    while (ids.has(id)) id = `${base}_${++n}`;
    return id;
  }

  // Renommage seul : on remplace la liste et le titre sans toucher aux formulaires (le champ garde le focus).
  _refreshLabels() {
    if (this._tab !== "items") return;
    const old = this._panel.querySelector(".list");
    if (old) {
      const list = this._itemList(), st = old.scrollTop;
      old.replaceWith(list);
      list.scrollTop = st;
    }
    const it = this._sel?.kind === "item" ? this._config.items[this._sel.idx] : null;
    if (it && this._itemTitle) this._itemTitle.textContent = `${T(`type.${it.type}`)} — ${it.name || it.id}`;
  }

  // Amène la ligne sélectionnée dans la partie visible de la liste (et la liste dans le panneau en plein écran).
  // Mesure faite après rendu des icônes, sinon la position calculée est fausse quand la liste est longue.
  _revealSel(list) {
    const go = () => {
      const onRow = list.isConnected && list.querySelector(".row.on");
      if (!onRow) return;
      const top = onRow.offsetTop, bottom = top + onRow.offsetHeight;
      if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) list.scrollTop = Math.max(0, top - (list.clientHeight - onRow.offsetHeight) / 2);
      const pane = this._fs ? list.closest(".right") : null;
      if (pane) {
        const lr = list.getBoundingClientRect(), pr = pane.getBoundingClientRect();
        if (lr.top < pr.top) pane.scrollTop += lr.top - pr.top - 8;
        else if (lr.bottom > pr.bottom) pane.scrollTop += Math.min(lr.bottom - pr.bottom + 8, lr.top - pr.top - 8);
      }
    };
    go();
    requestAnimationFrame(() => requestAnimationFrame(go));
    setTimeout(go, 250);
  }

  _buildItems() {
    const c = this._config;
    const list = this._itemList();
    this._panel.appendChild(list);
    this._revealSel(list);

    const add = document.createElement("div");
    add.className = "add";
    const s = document.createElement("select");
    s.innerHTML = Object.keys(TYPES).map((k) => `<option value="${k}">${esc(T(`type.${k}`))}</option>`).join("");
    s.value = "solenoid";
    add.append(s, this._btn("mdi:plus", T("ui.add"), () => this._addItem(s.value), "btn"));
    this._panel.appendChild(add);

    const it = this._sel?.kind === "item" ? c.items[this._sel.idx] : null;
    if (!it) return;
    const idx = this._sel.idx;
    const h = document.createElement("h4");
    h.textContent = `${T(`type.${it.type}`)} — ${it.name || it.id}`;
    this._itemTitle = h;
    this._panel.appendChild(h);
    const schema = itemSchema(it.type, c, it.id);
    const names = schemaNames(schema);
    this._panel.appendChild(this._form(schema, () => {
      const cur = this._config.items[idx];
      const d = {};
      names.forEach((n) => { if (cur[n] !== undefined) d[n] = cur[n]; });
      const g = IrrigationHydraulicCard.prototype._geo.call(null, cur);
      Object.assign(d, { x: g.x, y: g.y, w: g.w, h: g.h });
      if (cur.type === "drip") d.free_line = isLine(cur);
      if (Array.isArray(cur.badges_offset)) { d.bdx = cur.badges_offset[0]; d.bdy = cur.badges_offset[1]; }
      if (d.rotation != null && (cur.type === "valve3" || cur.type === "check_valve")) d.rotation = String(d.rotation);
      return d;
    }, (v) => this._itemChanged(idx, v, names), "f", () => itemSchema(this._config.items[idx]?.type || it.type, this._config, this._config.items[idx]?.id)));

    if (["label", "zone", "junction"].includes(it.type)) return;
    const bh = document.createElement("h4");
    bh.innerHTML = `<span>${esc(T("ui.values_title"))}</span>`;
    bh.appendChild(this._btn("mdi:plus", T("ui.add_value"), () => {
      const cur = this._config.items[idx];
      cur.badges = cur.badges || [];
      cur.badges.push({ entity: "" });
      this._commit(); this._sync();
    }, "btn"));
    this._panel.appendChild(bh);
    (it.badges || []).forEach((b, k) => {
      const box = document.createElement("div");
      box.className = "sub";
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.append(
        this._btn("mdi:arrow-up", T("ui.move_up"), () => { const a = this._config.items[idx].badges; if (k > 0) { [a[k - 1], a[k]] = [a[k], a[k - 1]]; this._commit(); this._key = ""; this._sync(); } }),
        this._btn("mdi:delete-outline", T("ui.delete"), () => { const a = this._config.items[idx].badges; a.splice(k, 1); if (!a.length) delete this._config.items[idx].badges; this._commit(); this._sync(); }),
      );
      box.appendChild(bar);
      const bn = schemaNames(BADGE_SCHEMA);
      box.appendChild(this._form(BADGE_SCHEMA, () => ({ ...(this._config.items[idx].badges?.[k] || {}) }), (v) => {
        const b2 = this._config.items[idx].badges[k];
        bn.forEach((n) => setOrDel(b2, n, v[n]));
        if (b2.entity === undefined) b2.entity = "";
        this._commit();
      }));
      this._panel.appendChild(box);
    });
  }

  _itemList() {
    const c = this._config;
    const list = document.createElement("div");
    list.className = "list";
    if (!c.items.length) list.innerHTML = `<div class="empty">${esc(T("ui.no_items"))}</div>`;
    // arborescence : chaque zone est suivie de ses équipements (indentés)
    const ids = new Set(c.items.map((o) => String(o.id)));
    const isChild = (o) => canHaveParent(o) && o.parent != null && o.parent !== "" && ids.has(String(o.parent)) && String(o.parent) !== String(o.id);
    const order = [];
    const seen = new Set();
    const visit = (it, i, depth) => {
      if (seen.has(i) || depth > 8) return;
      seen.add(i); order.push([it, i, depth]);
      c.items.forEach((o, j) => { if (isChild(o) && String(o.parent) === String(it.id)) visit(o, j, depth + 1); });
    };
    c.items.forEach((it, i) => { if (!isChild(it)) visit(it, i, 0); });
    c.items.forEach((it, i) => { if (!seen.has(i)) visit(it, i, 0); });
    order.forEach(([it, i, depth]) => {
      const row = document.createElement("div");
      row.className = `row${this._sel?.kind === "item" && this._sel.idx === i ? " on" : ""}${depth ? " child" : ""}`;
      if (depth) row.style.paddingLeft = `${6 + depth * 20}px`;
      row.innerHTML = `<ha-icon icon="${TYPES[it.type]?.icon || "mdi:help"}"></ha-icon><span class="grow">${esc(it.name || it.id)} <span class="muted">${esc(it.id)} · ${esc(T(`type.${it.type}`))}</span></span>`;
      row.addEventListener("click", () => this._setSel({ kind: "item", idx: i }));
      row.append(
        this._btn("mdi:arrow-up", T("ui.move_up_below"), () => this._moveItem(i, -1)),
        this._btn("mdi:arrow-down", T("ui.move_down_above"), () => this._moveItem(i, 1)),
        this._btn("mdi:content-copy", T("ui.duplicate"), () => this._dupItem(i)),
        this._btn("mdi:delete-outline", T("ui.delete"), () => this._delItem(i)),
      );
      list.appendChild(row);
    });
    return list;
  }

  _itemChanged(idx, v, names) {
    const it = this._config.items[idx];
    const oldId = String(it.id), oldType = it.type, oldVert = isVert(it), hadSize = Array.isArray(it.size);
    const oldG = IrrigationHydraulicCard.prototype._geo.call(null, it), wasPoly = hasPts(it), oldShape = it.shape, wasLine = isLine(it);
    const find = finder(this._config.items);
    const oldParent = String(it.parent ?? ""), oldOrigin = parentOrigin(find, it);
    for (const n of names) {
      if (["x", "y", "w", "h", "bdx", "bdy", "free_line"].includes(n)) continue;
      let val = v[n];
      if (n === "rotation" && val != null && val !== "") val = Number(val);
      if (n === "id") { val = String(val || "").trim().replace(/\s+/g, "_"); if (!val) val = oldId; if (val !== oldId && this._config.items.some((o, j) => j !== idx && String(o.id) === val)) val = oldId; }
      setOrDel(it, n, val);
    }
    // parent valide : plan, zone ou cadre existant, ni lui-même ni un de ses descendants (sinon on garde l'ancien)
    if (it.parent != null && it.parent !== "") {
      const pp = find(String(it.parent));
      let bad = !canHaveParent(it) || !pp || !PARENT_TYPES.has(pp.type);
      for (let q = pp, k = 0; !bad && q && k < 10; q = q.parent != null && q.parent !== "" ? find(String(q.parent)) : null, k++) if (q === it) bad = true;
      if (bad) { if (oldParent) it.parent = oldParent; else delete it.parent; }
    }
    // goutte-à-goutte : passage rectangle <-> ligne libre
    if (it.type === "drip" && v.free_line && !isLine(it)) {
      const n = Math.max(2, Math.round(oldG.w / (Number(it.spacing) || 30)) * (Number(it.lines) || 1));
      it.points = [[oldG.x, r2(oldG.y + oldG.h / 2)], [oldG.x + oldG.w, r2(oldG.y + oldG.h / 2)]];
      it.drippers = it.drippers || n;
      ["at", "size", "lines", "spacing"].forEach((k) => delete it[k]);
    } else if (wasLine && (it.type !== "drip" || v.free_line === false)) {
      it.at = [oldG.x, oldG.y]; it.size = [Math.max(20, oldG.w), Math.max(20, oldG.h)];
      delete it.points;
    }
    // zone : passage polygone <-> forme simple
    if (it.type === "area" && it.shape === "polygon" && !isPoly(it)) {
      it.points = boxPoly(oldG, oldShape === "ellipse");
      delete it.at; delete it.size;
    } else if (wasPoly && !wasLine && (it.type !== "area" || it.shape !== "polygon")) {
      it.at = [oldG.x, oldG.y]; it.size = [oldG.w, oldG.h];
      delete it.points;
    }
    if (hasPts(it)) {
      // ligne libre ou polygone rattaché : changement de parent sans déplacement sur le plan
      {
        const find = finder(this._config.items);
        if (it.parent === "" || !canHaveParent(it)) delete it.parent;
        if (String(it.parent ?? "") !== oldParent) {
          const no = parentOrigin(find, it);
          it.points = polyPts(it).map(([px, py]) => [r2(px + oldOrigin[0] - no[0]), r2(py + oldOrigin[1] - no[1])]);
          this._commit(); this._sync(); return;
        }
      }
      if (!wasLine && isLine(it)) { this._commit(); this._sync(); return; }
      const nx = Number(v.x), ny = Number(v.y), nw = Number(v.w), nh = Number(v.h);
      const g = polyBox(polyPts(it));
      setBox(it, Number.isFinite(nx) ? nx : g.x, Number.isFinite(ny) ? ny : g.y, nw > 0 ? nw : g.w, nh > 0 ? nh : g.h);
      if (String(it.id) !== oldId) this._renameRefs(oldId, String(it.id));
      this._commit();
      if (!wasPoly || oldType !== it.type || String(it.id) !== oldId) this._sync();
      return;
    }
    if (v.x != null || v.y != null) it.at = [Number(v.x) || 0, Number(v.y) || 0];
    // changement de zone parente : l'équipement garde sa place sur le plan, ses X / Y deviennent relatifs au nouveau parent
    if (!canHaveParent(it) || it.parent === "" || String(it.parent ?? "") === String(it.id)) delete it.parent;
    if (String(it.parent ?? "") !== oldParent) {
      const p = it.parent != null ? find(String(it.parent)) : null;
      if (it.parent != null && (!p || !PARENT_TYPES.has(p.type))) delete it.parent;
      const no = parentOrigin(find, it);
      it.at = [r2(oldG.x + oldOrigin[0] - no[0]), r2(oldG.y + oldOrigin[1] - no[1])];
      this._commit(); this._sync(); return;
    }
    const dg = localGeo({ type: it.type, orientation: it.orientation }), def = [dg.w, dg.h];
    if (v.w != null || v.h != null) {
      const sz = [Number(v.w) || def[0], Number(v.h) || def[1]];
      if (oldType !== it.type) it.size = [...def];
      else if (Array.isArray(it.size) || sz[0] !== def[0] || sz[1] !== def[1]) it.size = sz;
    }
    // passage horizontal <-> vertical : le cadre pivote autour de son centre (largeur et hauteur échangées)
    if (oldType === it.type && isVert(it) !== oldVert) {
      const cx = oldG.x + oldG.w / 2, cy = oldG.y + oldG.h / 2;
      const at = Array.isArray(it.at) ? it.at : [oldG.x, oldG.y];
      it.at = [r2(Number(at[0]) + cx - oldG.h / 2 - oldG.x), r2(Number(at[1]) + cy - oldG.w / 2 - oldG.y)];
      const def = localGeo({ type: it.type, orientation: it.orientation });
      if (hadSize || oldG.h !== def.w || oldG.w !== def.h) it.size = [oldG.h, oldG.w]; else delete it.size;
      if (it.orientation !== "vertical") delete it.orientation;
      this._commit(); this._sync(); return;
    }
    if (v.bdx || v.bdy) it.badges_offset = [Number(v.bdx) || 0, Number(v.bdy) || 0]; else delete it.badges_offset;
    if (String(it.id) !== oldId) this._renameRefs(oldId, String(it.id));
    this._commit();
    if (wasPoly || oldType !== it.type || String(it.id) !== oldId) this._sync();
  }

  _renameRefs(a, b) {
    this._config.items.forEach((o) => { if (o.parent != null && String(o.parent) === a) o.parent = b; });
    (this._config.bypasses || []).forEach((bp) => {
      ["line", "bypass"].forEach((k) => { if (bp[k]) bp[k] = [].concat(bp[k]).map((v) => (String(v) === a ? b : v)); });
    });
    (this._config.pipes || []).forEach((p) => {
      if (String(p.start) === a) p.start = b;
      if (String(p.end) === a) p.end = b;
      if (p.valves) p.valves = [].concat(p.valves).map((v) => { const [id, port] = String(v).split(":"); return id === a ? (port ? `${b}:${port}` : b) : v; });
    });
  }

  _addItem(type) {
    const c = this._config;
    const W = Number(c.width) || 1000, H = Number(c.height) || 600;
    const sz = TYPES[type].size;
    const id = this._uniqueId(type);
    const it = { type, id, name: type === "junction" || HEAD_TYPES.has(type) || type === "drip" ? undefined : T(`type.${type}`), at: [Math.round((W - sz[0]) / 2), Math.round((H - sz[1]) / 2)] };
    if (type === "badge") it.badges = [{ entity: "" }];
    if (type === "drip") {
      const [x, y] = it.at;
      it.points = [[x, y + 15], [x + 90, y + 5], [x + 180, y + 15]];
      it.drippers = 10;
      delete it.at;
    }
    if (type === "area") {
      // nouvelle zone arrosée : polygone à 5 sommets, à déformer sur le plan
      const [x, y] = it.at, [w, h] = sz;
      it.shape = "polygon";
      it.points = [[x, y + h * 0.2], [x + w * 0.6, y], [x + w, y + h * 0.4], [x + w * 0.8, y + h], [x + w * 0.1, y + h]].map(([a, b]) => [Math.round(a), Math.round(b)]);
      delete it.at;
    }
    if (it.name === undefined) delete it.name;
    // les fonds (cadres, zones arrosées) passent sous les autres équipements, après les fonds déjà présents
    if (type === "plan") { it.size = [W, H]; it.at = [0, 0]; }
    const under = UNDER_TYPES.has(type);
    // un plan passe tout en dessous ; zones et cadres après les plans et fonds déjà présents
    const pos = type === "plan" ? 0 : under ? c.items.findIndex((x) => !UNDER_TYPES.has(x.type)) : -1;
    const at = under && pos >= 0 ? pos : c.items.length;
    c.items.splice(at, 0, it);
    this._commit();
    this._setSel({ kind: "item", idx: at });
  }

  _dupItem(i) {
    const c = this._config;
    const it = clone(c.items[i]);
    it.id = this._uniqueId(String(it.id));
    const g = IrrigationHydraulicCard.prototype._geo.call(null, it);
    setBox(it, g.x + 20, g.y + 20);
    c.items.splice(i + 1, 0, it);
    this._commit();
    this._setSel({ kind: "item", idx: i + 1 });
  }

  _delItem(i) {
    const c = this._config;
    const id = String(c.items[i].id);
    // les enfants de l'équipement supprimé repassent en coordonnées absolues (place inchangée)
    const find = finder(c.items);
    c.items.forEach((o) => {
      if (o.parent == null || String(o.parent) !== id) return;
      const org = parentOrigin(find, o), g = localGeo(o);
      // rattaché au grand-parent s'il y en a un, sinon en absolu (place inchangée)
      const gp = c.items[i].parent, no = gp != null && gp !== "" ? parentOrigin(find, c.items[i]) : [0, 0];
      if (hasPts(o)) o.points = polyPts(o).map(([px, py]) => [r2(px + org[0] - no[0]), r2(py + org[1] - no[1])]);
      else o.at = [r2(g.x + org[0] - no[0]), r2(g.y + org[1] - no[1])];
      if (gp != null && gp !== "") o.parent = gp; else delete o.parent;
    });
    c.items.splice(i, 1);
    c.pipes = (c.pipes || []).filter((p) => String(p.start) !== id && String(p.end) !== id);
    c.pipes.forEach((p) => { if (p.valves) { p.valves = [].concat(p.valves).filter((v) => String(v).split(":")[0] !== id); if (!p.valves.length) delete p.valves; } });
    if (!c.pipes.length) delete c.pipes;
    (c.bypasses || []).forEach((bp) => ["line", "bypass"].forEach((k) => { if (bp[k]) bp[k] = [].concat(bp[k]).filter((v) => String(v) !== id); }));
    this._commit();
    this._setSel(null);
  }

  _moveItem(i, d) {
    const a = this._config.items, j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    this._commit();
    this._setSel({ kind: "item", idx: j });
  }

  _buildPipes() {
    const c = this._config;
    c.pipes = c.pipes || [];
    const list = document.createElement("div");
    list.className = "list";
    if (!c.pipes.length) list.innerHTML = `<div class="empty">${esc(T("ui.no_pipes"))}</div>`;
    const nm = (id) => { const it = c.items.find((x) => String(x.id) === String(id)); return it ? it.name || it.id : id ?? "—"; };
    c.pipes.forEach((p, i) => {
      const row = document.createElement("div");
      row.className = `row${this._sel?.kind === "pipe" && this._sel.idx === i ? " on" : ""}`;
      const color = { ...FLUIDS_DEFAULT, ...(c.fluids || {}) }[p.fluid || "eau"] || "#29b6f6";
      row.innerHTML = `<ha-icon icon="mdi:pipe" style="color:${esc(color)}"></ha-icon><span class="grow">${esc(nm(p.start))} → ${esc(nm(p.end))} <span class="muted">${esc(tLabel("fluid")(p.fluid || "eau"))}</span></span>`;
      row.addEventListener("click", () => this._setSel({ kind: "pipe", idx: i }));
      row.append(
        this._btn("mdi:swap-horizontal", T("ui.reverse_pipe"), () => this._flipPipe(i)),
        this._btn("mdi:content-copy", T("ui.duplicate"), () => { c.pipes.splice(i + 1, 0, clone(p)); this._commit(); this._setSel({ kind: "pipe", idx: i + 1 }); }),
        this._btn("mdi:delete-outline", T("ui.delete"), () => { c.pipes.splice(i, 1); if (!c.pipes.length) delete c.pipes; this._commit(); this._setSel(null); }),
      );
      list.appendChild(row);
    });
    if (!c.pipes.length) delete c.pipes;
    this._panel.appendChild(list);
    this._revealSel(list);
    const add = document.createElement("div");
    add.className = "add";
    add.appendChild(this._btn("mdi:plus", T("ui.add_pipe"), () => {
      const cc = this._config;
      cc.pipes = cc.pipes || [];
      const a = cc.items.find((x) => !["zone", "area", "label", "badge"].includes(x.type));
      const b = cc.items.filter((x) => !["zone", "area", "label", "badge"].includes(x.type))[1];
      cc.pipes.push({ start: a?.id, end: b?.id, fluid: "eau" });
      this._commit();
      this._setSel({ kind: "pipe", idx: cc.pipes.length - 1 });
    }, "btn"));
    this._panel.appendChild(add);

    const idx = this._sel?.kind === "pipe" ? this._sel.idx : -1;
    const p = c.pipes?.[idx];
    if (!p) return;
    const h = document.createElement("h4");
    h.textContent = T("ui.pipe_title", { a: nm(p.start), b: nm(p.end) });
    this._panel.appendChild(h);
    const schema = pipeSchema(c);
    const names = schemaNames(schema);
    this._panel.appendChild(this._form(schema, () => {
      const cur = this._config.pipes[idx];
      const d = {};
      names.forEach((n) => { if (cur[n] !== undefined) d[n] = cur[n]; });
      if (cur.start != null) d.start = String(cur.start);
      if (cur.end != null) d.end = String(cur.end);
      if (d.flow_entity && !Array.isArray(d.flow_entity)) d.flow_entity = [d.flow_entity];
      if (d.valves && !Array.isArray(d.valves)) d.valves = [d.valves];
      d.points_txt = Array.isArray(cur.points) ? cur.points.map((a) => `${a[0]},${a[1]}`).join(" ") : "";
      return d;
    }, (v) => {
      const cur = this._config.pipes[idx];
      for (const n of names) {
        if (n === "points_txt") continue;
        let val = v[n];
        if (n === "flow_entity" && Array.isArray(val)) val = val.length === 1 ? val[0] : val;
        setOrDel(cur, n, val);
      }
      const pts = String(v.points_txt || "").split(/[\s;]+/).map((s) => s.split(",").map(Number)).filter((a) => a.length === 2 && a.every(Number.isFinite));
      if (pts.length) cur.points = pts; else delete cur.points;
      this._commit();
    }));
    const tools = document.createElement("div");
    tools.className = "add";
    tools.append(
      this._btn("mdi:vector-polyline-remove", T("ui.clear_points"), () => { delete this._config.pipes[idx].points; this._commit(); this._sync(); }, "btn"),
    );
    this._panel.appendChild(tools);
  }

  _flipPipe(i) {
    const p = this._config.pipes[i];
    const sw = (a, b) => { const t = p[a]; setOrDel(p, a, p[b]); setOrDel(p, b, t); };
    sw("start", "end"); sw("start_edge", "end_edge"); sw("start_point", "end_point"); sw("start_outlet", "end_outlet");
    if (Array.isArray(p.points)) p.points.reverse();
    this._commit();
    this._key = ""; this._sync();
  }
}

/* ------------------------------------------------------------------ */
/* Enregistrement                                                      */
/* ------------------------------------------------------------------ */

if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, IrrigationHydraulicCard);
if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, IrrigationHydraulicCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: T("card.name"),
    description: T("card.desc"),
    preview: true,
    documentationURL: "https://github.com/freddye83/irrigation-hydraulic-card",
  });
}

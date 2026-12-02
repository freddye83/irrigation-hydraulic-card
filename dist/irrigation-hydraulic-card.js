/*!
 * irrigation-hydraulic-card — plan d'arrosage animé pour Home Assistant (Lovelace)
 * Même famille que pool-hydraulic-card : plan du terrain en fond, zones, vannes, tuyaux animés.
 * https://github.com/freddye83/irrigation-hydraulic-card — Licence MIT
 */
const IHC_VERSION = "0.2.0";
const CARD_TAG = "irrigation-hydraulic-card";
const EDITOR_TAG = "irrigation-hydraulic-card-editor";

console.info(
  `%c IRRIGATION-HYDRAULIC-CARD %c v${IHC_VERSION} `,
  "color:#fff;background:#2e7d32;font-weight:700;border-radius:3px 0 0 3px",
  "color:#2e7d32;background:#e8f5e9;font-weight:700;border-radius:0 3px 3px 0"
);

/* ------------------------------------------------------------------ */
/* Traductions                                                         */
/* ------------------------------------------------------------------ */

const I18N = {
  en: {
    place: "Place zones", done: "Done", copy: "Copy YAML", copied: "Copied", copy_fail: "Select the text and copy it",
    edit_hint: "Drag a zone to move it, drag the orange handle to resize it, then paste the zones below into the card configuration.",
    controller: "Controller", idle: "Idle", running: "{n} running", rain: "Paused (rain)", rain_lbl: "Rain",
    meter: "Meter", filter: "Filter", reducer: "Reducer", master: "Master", flow: "Flow meter", manifold: "Valve box",
    plant_room: "Plant room", unavailable: "unavailable", soil: "Soil",
    "kind.spray": "Spray heads", "kind.rotor": "Rotors", "kind.micro": "Micro-sprinklers", "kind.drip": "Drip line", "kind.drip_lines": "Drip lines",
    "err.zones": "The configuration needs a `zones` list.", "err.zone": "Zone #{i}: `id`, `at` and `size` are required.", "err.dup": "Zone #{i}: id `{id}` is used twice.",
    "err.kind": "Zone #{i}: unknown kind `{k}` (spray, rotor, micro, drip, drip_lines).",
    "ui.tab_general": "General", "ui.tab_zones": "Zones", "ui.tab_equipment": "Equipment",
    "ui.fullscreen": "Full screen", "ui.fullscreen_exit": "Exit full screen", "ui.fullscreen_title": "Edit in full screen (Esc to exit)",
    "ui.hint": "Drag a zone to move it, drag its orange handle to resize it. Click a zone to edit it.",
    "ui.add_zone": "Add a zone", "ui.no_zones": "No zone yet.", "ui.new_zone": "Zone {n}",
    "ui.up": "Move up", "ui.down": "Move down", "ui.duplicate": "Duplicate", "ui.delete": "Delete",
    "ui.controller": "Controller", "ui.rain": "Rain sensor", "ui.supply": "Water supply", "ui.manifold": "Valve manifold", "ui.badges": "Value badges",
    "ui.plan": "Plot plan",
    "f.title": "Title", "f.width": "Width", "f.height": "Height", "f.image": "Plan image (/local/…)", "f.fit": "Fit", "f.opacity": "Opacity",
    "f.plan_x": "Plan x", "f.plan_y": "Plan y", "f.plan_w": "Plan width", "f.plan_h": "Plan height", "f.show_edit_button": "\"Place zones\" button",
    "f.id": "Id", "f.name": "Name", "f.kind": "Watering kind", "f.heads": "Heads / lines", "f.x": "x", "f.y": "y", "f.w": "Width", "f.h": "Height",
    "f.color": "Colour", "f.entity": "Running entity", "f.on_state": "Running state", "f.control_entity": "Entity toggled by the valve",
    "f.moisture_entity": "Soil moisture", "f.label": "Text under the name", "f.valve_x": "Valve position (x)", "f.tap_action": "Tap on the zone",
    "f.valve_tap_action": "Tap on the valve", "f.badges": "Extra badges (YAML)",
    "f.status_entity": "Online / status entity", "f.rx": "x", "f.ry": "y", "f.supply_y": "Pipe height (y)", "f.room_name": "Room name",
    "f.meter": "Water meter", "f.pressure": "Pressure", "f.p_min": "Min", "f.p_max": "Max", "f.unit": "Unit", "f.master": "Master valve", "f.flow": "Flow rate",
    "f.manifold_name": "Name", "f.manifold_x": "First valve (x)", "f.manifold_step": "Spacing",
    "opt.fit.contain": "Whole plan", "opt.fit.cover": "Fill",
  },
  fr: {
    place: "Placer les zones", done: "Terminé", copy: "Copier le YAML", copied: "Copié", copy_fail: "Sélectionne le texte et copie-le",
    edit_hint: "Glisse une zone pour la déplacer, tire la poignée orange pour la redimensionner, puis colle les zones ci-dessous dans la configuration de la carte.",
    controller: "Contrôleur", idle: "Au repos", running: "{n} en cours", rain: "Suspendu (pluie)", rain_lbl: "Pluie",
    meter: "Compteur", filter: "Filtre", reducer: "Réducteur", master: "Maîtresse", flow: "Débitmètre", manifold: "Regard de vannes",
    plant_room: "Local technique", unavailable: "indisponible", soil: "Sol",
    "kind.spray": "Tuyères", "kind.rotor": "Turbines", "kind.micro": "Micro-asperseurs", "kind.drip": "Goutte-à-goutte", "kind.drip_lines": "Goutte-à-goutte (lignes)",
    "err.zones": "La configuration doit contenir une liste `zones`.", "err.zone": "Zone n°{i} : `id`, `at` et `size` sont obligatoires.", "err.dup": "Zone n°{i} : l'id `{id}` est utilisé deux fois.",
    "err.kind": "Zone n°{i} : type `{k}` inconnu (spray, rotor, micro, drip, drip_lines).",
    "ui.tab_general": "Général", "ui.tab_zones": "Zones", "ui.tab_equipment": "Équipements",
    "ui.fullscreen": "Plein écran", "ui.fullscreen_exit": "Quitter le plein écran", "ui.fullscreen_title": "Éditer en plein écran (Échap pour sortir)",
    "ui.hint": "Glisse une zone pour la déplacer, tire sa poignée orange pour la redimensionner. Clique une zone pour la modifier.",
    "ui.add_zone": "Ajouter une zone", "ui.no_zones": "Aucune zone pour l'instant.", "ui.new_zone": "Zone {n}",
    "ui.up": "Monter", "ui.down": "Descendre", "ui.duplicate": "Dupliquer", "ui.delete": "Supprimer",
    "ui.controller": "Contrôleur", "ui.rain": "Capteur de pluie", "ui.supply": "Arrivée d'eau", "ui.manifold": "Nourrice", "ui.badges": "Valeurs affichées",
    "ui.plan": "Plan du terrain",
    "f.title": "Titre", "f.width": "Largeur", "f.height": "Hauteur", "f.image": "Image du plan (/local/…)", "f.fit": "Ajustement", "f.opacity": "Opacité",
    "f.plan_x": "Plan x", "f.plan_y": "Plan y", "f.plan_w": "Largeur du plan", "f.plan_h": "Hauteur du plan", "f.show_edit_button": "Bouton « Placer les zones »",
    "f.id": "Id", "f.name": "Nom", "f.kind": "Type d'arrosage", "f.heads": "Têtes / lignes", "f.x": "x", "f.y": "y", "f.w": "Largeur", "f.h": "Hauteur",
    "f.color": "Couleur", "f.entity": "Entité « en cours »", "f.on_state": "État « en cours »", "f.control_entity": "Entité basculée par la vanne",
    "f.moisture_entity": "Humidité du sol", "f.label": "Texte sous le nom", "f.valve_x": "Position de la vanne (x)", "f.tap_action": "Appui sur la zone",
    "f.valve_tap_action": "Appui sur la vanne", "f.badges": "Valeurs en plus (YAML)",
    "f.status_entity": "Entité en ligne / état", "f.rx": "x", "f.ry": "y", "f.supply_y": "Hauteur du tuyau (y)", "f.room_name": "Nom du local",
    "f.meter": "Compteur", "f.pressure": "Pression", "f.p_min": "Min", "f.p_max": "Max", "f.unit": "Unité", "f.master": "Vanne maîtresse", "f.flow": "Débit",
    "f.manifold_name": "Nom", "f.manifold_x": "Première vanne (x)", "f.manifold_step": "Espacement",
    "opt.fit.contain": "Plan entier", "opt.fit.cover": "Remplir",
  },
};
let LANG = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
const setLang = (h) => { const l = String(h?.locale?.language || h?.language || "").toLowerCase().startsWith("fr") ? "fr" : "en"; const c = l !== LANG; LANG = l; return c; };
const T = (k, v = {}) => String(I18N[LANG][k] ?? I18N.en[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");

/* ------------------------------------------------------------------ */
/* Utilitaires                                                         */
/* ------------------------------------------------------------------ */

const KINDS = ["spray", "rotor", "micro", "drip", "drip_lines"];
const ON_STATES = ["on", "open", "opening", "running", "watering", "true"];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v, d = 0) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
const clone = (o) => JSON.parse(JSON.stringify(o));
const COLOR_RE = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|var\(--[\w-]+\))$/i;
const safeColor = (c, d) => (typeof c === "string" && COLOR_RE.test(c.trim()) ? c.trim() : d);
const ZONE_COLORS = ["#43a047", "#2e7d32", "#c2185b", "#8d6e63", "#558b2f", "#00897b", "#f9a825", "#5e35b1"];

const STUB_CONFIG = {
  title: "Jardin",
  width: 1000,
  height: 760,
  plan: { at: [10, 10], size: [980, 480] },
  controller: { name: "OpenSprinkler" },
  zones: [
    { id: "z1", name: "Pelouse", kind: "spray", heads: 4, at: [60, 60], size: [400, 200] },
    { id: "z2", name: "Potager", kind: "drip_lines", heads: 3, at: [520, 60], size: [260, 200] },
    { id: "z3", name: "Haie", kind: "drip", at: [60, 320], size: [720, 110] },
  ],
};

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const STYLE = `
:host{display:block}
ha-card{overflow:hidden}
.head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:12px 16px 4px}
.title{font-size:var(--ha-card-header-font-size,20px);font-weight:500;color:var(--primary-text-color)}
button{font:inherit;font-size:13px;color:var(--primary-text-color);background:var(--secondary-background-color,#eee);border:1px solid var(--divider-color,#ddd);border-radius:8px;padding:6px 12px;cursor:pointer}
button.on{background:#f0a400;border-color:#f0a400;color:#1a1200}
[hidden]{display:none!important}
svg{display:block;width:100%;height:auto;user-select:none}
svg.editing{touch-action:none}
text{font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif);fill:var(--primary-text-color)}
.lbl{font-size:14px;font-weight:700}
.sub{font-size:12px;fill:var(--secondary-text-color)}
.onplan .lbl,.onplan .sub{paint-order:stroke;stroke:var(--card-background-color,#fff);stroke-width:4px;stroke-linejoin:round}
.onplan .sub{fill:var(--primary-text-color)}
.pipe{fill:none;stroke:var(--disabled-text-color,#b9c3cc);stroke-width:8;stroke-linecap:round;stroke-linejoin:round;opacity:.7}
.pipe.thin{stroke-width:4}
.pipe.br{stroke-width:5;opacity:.55}
.flow{fill:none;stroke:var(--ihc-water,#1e88e5);stroke-width:8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:14 10;animation:run .9s linear infinite}
.flow.thin{stroke-width:4}.flow.br{stroke-width:5}
.sig{fill:none;stroke:var(--ihc-signal,#8e6cd8);stroke-width:2;stroke-dasharray:5 5;opacity:.75}
@keyframes run{to{stroke-dashoffset:-24}}
.spray{fill:var(--ihc-water,#1e88e5);opacity:.22;animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{50%{opacity:.4}}
.drop{fill:var(--ihc-water,#1e88e5);opacity:.4}.drop.on{opacity:1}
.box{fill:var(--card-background-color,#fff);stroke:var(--secondary-text-color);stroke-width:2}
.valve{cursor:pointer}.valve.on rect{fill:var(--ihc-water,#1e88e5);stroke:var(--ihc-water,#1e88e5)}.valve.on path{stroke:#fff}
.zone{cursor:pointer}.editing .zone{cursor:move}.editing>:not(.zone):not(.handle){pointer-events:none}
.handle{fill:#f0a400;stroke:var(--card-background-color,#fff);stroke-width:2;cursor:nwse-resize}
.badge rect{fill:var(--card-background-color,#fff);stroke:var(--divider-color,#ddd)}.badge text{font-size:12px}
.badge{cursor:pointer}
.alarm{stroke:var(--error-color,#db4437)!important;stroke-dasharray:6 4}
.paused .flow,.paused .spray{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.flow,.spray{animation:none}}
.editbox{padding:8px 16px 16px;font-size:13px;color:var(--secondary-text-color)}
.editbox pre{overflow-x:auto;background:var(--secondary-background-color,#f4f4f4);border-radius:8px;padding:10px;font-size:12px;color:var(--primary-text-color)}
.err{padding:16px;color:var(--error-color,#db4437)}
`;

/* ------------------------------------------------------------------ */
/* Carte                                                               */
/* ------------------------------------------------------------------ */

class IrrigationHydraulicCard extends HTMLElement {
  static getConfigElement() { return document.createElement(EDITOR_TAG); }
  static getStubConfig() { return clone(STUB_CONFIG); }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._editing = false;
    this._drag = null;
  }

  setConfig(config) {
    if (!config || !Array.isArray(config.zones) || !config.zones.length) throw new Error(T("err.zones"));
    const seen = new Set();
    config.zones.forEach((z, i) => {
      if (!z || !z.id || !Array.isArray(z.at) || !Array.isArray(z.size)) throw new Error(T("err.zone", { i }));
      if (seen.has(String(z.id))) throw new Error(T("err.dup", { i, id: z.id }));
      if (z.kind && !KINDS.includes(z.kind)) throw new Error(T("err.kind", { i, k: z.kind }));
      seen.add(String(z.id));
    });
    this._config = clone(config);
    this._zones = this._config.zones.map((z, i) => ({ ...z, kind: z.kind || "spray", box: [num(z.at[0]), num(z.at[1]), num(z.size[0], 100), num(z.size[1], 60)], color: safeColor(z.color, ZONE_COLORS[i % ZONE_COLORS.length]) }));
    this._entities = this._collectEntities();
    this._render();
  }

  set hass(h) {
    const old = this._hass;
    this._hass = h;
    const lc = setLang(h);
    if (!this._config) return;
    if (!old || lc || this._entities.some((e) => old.states[e] !== h.states[e])) this._render();
  }
  get hass() { return this._hass; }

  getCardSize() { return Math.max(3, Math.round(this._H() / 60)); }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

  connectedCallback() {
    if (window.IntersectionObserver && !this._io) this._io = new IntersectionObserver((e) => this._svg?.classList.toggle("paused", !e.some((x) => x.isIntersecting)));
    this._io?.observe(this);
  }
  disconnectedCallback() { this._io?.disconnect(); }

  /* ---------- géométrie générale ---------- */
  _W() { return num(this._config.width, 1200); }
  _H() { return num(this._config.height, 1065); }
  _plan() { const p = this._config.plan || {}; return { at: p.at || [10, 10], size: p.size || [this._W() - 20, Math.round(this._H() * 0.75)] }; }
  _VY() { return num(this._config.supply?.y, this._H() - 70); }

  _collectEntities() {
    const out = new Set();
    const walk = (v) => {
      if (typeof v === "string") { if (/^[a-z_]+\.[a-z0-9_]+$/.test(v)) out.add(v); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(this._config);
    return [...out];
  }

  _st(e) { return e ? this._hass?.states?.[e] : undefined; }
  _isOn(e, onState) {
    const s = this._st(e); if (!s) return false;
    if (onState != null) return [].concat(onState).map(String).includes(s.state);
    return ON_STATES.includes(String(s.state).toLowerCase());
  }
  _val(b) {
    const s = this._st(b.entity);
    if (!s) return T("unavailable");
    let v = b.attribute ? s.attributes?.[b.attribute] : s.state;
    if (v == null || v === "unavailable" || v === "unknown") return T("unavailable");
    if (b.decimals != null && Number.isFinite(Number(v))) v = Number(v).toFixed(b.decimals);
    const u = b.unit ?? (b.attribute ? "" : s.attributes?.unit_of_measurement || "");
    return `${b.name ? b.name + " " : ""}${v}${u ? " " + u : ""}`;
  }

  /* ---------- dessin ---------- */
  _zoneGeom(z) {
    const [x, y, w, h] = z.box; let ly, lat = "", em = "", cx;
    const running = this._isOn(z.entity, z.on_state);
    const n = Math.max(1, num(z.heads, z.kind === "rotor" ? 3 : 4));
    if (z.kind === "drip_lines") {
      const k = Math.min(Math.max(2, n), 5), ys = Array.from({ length: k }, (_, i) => Math.round(y + h * (0.45 + (0.4 * i) / (k - 1))));
      ly = ys[k - 1]; cx = x + w / 2;
      lat = ys.map((v) => `M${x + 14} ${v}H${x + w - 14}`).join("") + `M${cx} ${ys[0]}V${ly}`;
      ys.forEach((v) => { for (let px = x + 22; px <= x + w - 22; px += 18) em += `<circle cx="${px}" cy="${v}" r="3" class="drop${running ? " on" : ""}"/>`; });
    } else {
      ly = Math.round(y + h * (z.kind === "drip" ? 0.72 : 0.62));
      lat = `M${x + 14} ${ly}H${x + w - 14}`;
      if (z.kind === "drip") { for (let px = x + 22; px <= x + w - 22; px += 22) em += `<circle cx="${px}" cy="${ly}" r="3" class="drop${running ? " on" : ""}"/>`; }
      else {
        const r0 = { spray: 0.3, rotor: 0.42, micro: 0.22 }[z.kind], step = (w - 28) / n;
        const r = Math.max(8, Math.min(h * r0, step * (z.kind === "rotor" ? 0.62 : 0.55)));
        for (let i = 0; i < n; i++) {
          const px = x + 14 + step * (i + 0.5);
          if (running) em += `<circle class="spray" cx="${px}" cy="${ly}" r="${r}"/>`;
          em += `<circle cx="${px}" cy="${ly}" r="${z.kind === "rotor" ? 6 : 4}" class="drop${running ? " on" : ""}"/>`;
        }
      }
    }
    return { ly, lat, em, cx, running };
  }

  _valveX() {
    const m = this._config.manifold || {}, x0 = num(m.x, 450), step = num(m.step, 140);
    const order = [...this._zones].sort((a, b) => a.box[0] + a.box[2] / 2 - (b.box[0] + b.box[2] / 2));
    const out = {}; order.forEach((z, i) => (out[z.id] = num(z.valve_x, x0 + i * step))); return out;
  }

  _badge(x, y, text, w, entity) {
    const ww = w || Math.round(String(text).length * 6.6 + 16);
    return `<g class="badge"${entity ? ` data-more="${esc(entity)}"` : ""}><rect x="${x}" y="${y}" width="${ww}" height="22" rx="11"/><text x="${x + 8}" y="${y + 15}">${esc(text)}</text></g>`;
  }
  _valve(x, y, id, on, label) {
    return `<g class="valve${on ? " on" : ""}" data-valve="${esc(id)}" tabindex="0" role="button" aria-label="${esc(label)}"><rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="6" class="box"/><path d="M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x - 7} ${y + 7}L${x + 7} ${y - 7}" stroke="var(--secondary-text-color)" stroke-width="2.5"/></g>`;
  }

  _render() {
    if (!this._config) return;
    const c = this._config, W = this._W(), H = this._H(), VY = this._VY(), P = this._plan(), VX = this._valveX();
    const bg = c.background || {}, onPlan = !!bg.image, op = Math.min(1, Math.max(0.1, num(bg.opacity, 1)));
    const rainE = c.rain_sensor?.entity, rain = rainE ? this._isOn(rainE, c.rain_sensor.on_state) : false;
    const zs = this._zones.map((z) => ({ z, g: this._zoneGeom(z) }));
    const anyRun = zs.some((q) => q.g.running), master = c.supply?.master_valve?.entity ? this._isOn(c.supply.master_valve.entity) : anyRun;
    const maxV = Math.max(...Object.values(VX)), dy = VY - 690;
    let s = "";
    if (onPlan) {
      const [px, py] = P.at, [pw, ph] = P.size;
      s += `<image href="${esc(bg.image)}" x="${px}" y="${py}" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid ${bg.fit === "cover" ? "slice" : "meet"}" opacity="${op}"/>`;
    }
    for (const { z } of zs) {
      const [x, y, w, h] = z.box;
      const fill = onPlan ? `color-mix(in srgb,${z.color} 22%,transparent)` : `color-mix(in srgb,${z.color} 18%,var(--card-background-color,#fff))`;
      s += `<rect class="zone" data-zone="${esc(z.id)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${z.color}" stroke-width="${this._embedded && String(this._selId) === String(z.id) ? 5 : 2.5}"${this._editing ? ' stroke-dasharray="8 5"' : ""}/>`;
    }
    // tuyaux
    s += `<path class="pipe" d="M40 ${VY} H${maxV}"/>`;
    for (const { z, g } of zs) {
      const cx = g.cx ?? Math.min(Math.max(VX[z.id], z.box[0] + 14), z.box[0] + z.box[2] - 14);
      g.d = `M${VX[z.id]} ${VY} V${z.box[1] + z.box[3] + 12} H${cx} V${g.ly}`;
      s += `<path class="pipe br" d="${g.d}"/><path class="pipe thin" d="${g.lat}"/>`;
    }
    if (anyRun) {
      const far = Math.max(...zs.filter((q) => q.g.running).map((q) => VX[q.z.id]));
      s += `<path class="flow" d="M40 ${VY} H${far}"/>`;
    }
    for (const { g } of zs) { if (g.running) s += `<path class="flow br" d="${g.d}"/><path class="flow thin" d="${g.lat}"/>`; s += g.em; }
    // libellés des zones
    for (const { z } of zs) {
      const [x, y, w, h] = z.box;
      s += `<text class="lbl" x="${x + 12}" y="${y + 22}" pointer-events="none">${esc(z.name ?? z.id)}</text>`;
      if (w >= 150) s += `<text class="sub" x="${x + 12}" y="${y + 39}" pointer-events="none">${esc(z.label ?? T("kind." + z.kind))}</text>`;
      let by = y + 8;
      const bads = [].concat(z.moisture_entity ? [{ entity: z.moisture_entity, name: T("soil") }] : [], z.badges || []);
      bads.forEach((b) => { const t = this._val(b); const bw = Math.round(t.length * 6.6 + 16); if (w >= 250) { s += this._badge(x + w - bw - 10, by, t, bw, b.entity); by += 26; } else if (h >= 90) { s += this._badge(x + 10, y + 46 + (by - y - 8), t, bw, b.entity); by += 26; } });
      if (this._editing) s += `<rect class="handle" data-zone="${esc(z.id)}" data-rs="1" x="${x + w - 9}" y="${y + h - 9}" width="18" height="18" rx="4"/>`;
    }
    // bande technique (coordonnées 515..750 décalées de dy)
    const sup = c.supply || {}, ctl = c.controller || {};
    s += `<g transform="translate(0,${dy})">`;
    s += `<rect x="20" y="515" width="380" height="235" rx="10" fill="none" stroke="var(--divider-color,#ddd)" stroke-dasharray="6 5"/><text class="sub" x="34" y="742">${esc(sup.room_name ?? T("plant_room"))}</text>`;
    s += `<rect x="405" y="655" width="${maxV - 380}" height="70" rx="10" fill="none" stroke="var(--divider-color,#ddd)" stroke-dasharray="6 5"/><text class="sub" x="${maxV + 25}" y="745" text-anchor="end">${esc(c.manifold?.name ?? T("manifold"))}</text>`;
    s += `<path class="sig" d="M150 610 V660 H${maxV}"/>`;
    [290, 360, ...Object.values(VX)].forEach((x) => (s += `<path class="sig" d="M${x} 660 V676"/>`));
    s += `<circle cx="60" cy="690" r="18" class="box"/><text x="60" y="695" text-anchor="middle" font-size="11" font-weight="700">m³</text><text class="sub" x="60" y="725" text-anchor="middle">${T("meter")}</text>`;
    if (sup.meter?.entity) s += `<text x="60" y="660" text-anchor="middle" font-size="12" font-weight="700" data-more="${esc(sup.meter.entity)}">${esc(this._val(sup.meter))}</text>`;
    s += `<rect x="118" y="668" width="34" height="44" rx="8" class="box"/><path d="M124 678H146M124 686H146M124 694H146M124 702H146" stroke="var(--secondary-text-color)"/><text class="sub" x="135" y="725" text-anchor="middle">${T("filter")}</text>`;
    s += `<path d="M196 674 L226 690 L196 706Z" class="box"/><text class="sub" x="212" y="725" text-anchor="middle">${T("reducer")}</text>`;
    const pr = sup.pressure;
    if (pr?.entity) {
      const v = num(this._st(pr.entity)?.state, 0), mn = num(pr.min, 0), mx = num(pr.max, 6), a = ((Math.min(mx, Math.max(mn, v)) - mn) / (mx - mn || 1)) * 270 - 135;
      s += `<path class="pipe thin" d="M212 674 V650"/><circle cx="212" cy="632" r="18" class="box" data-more="${esc(pr.entity)}"/><path d="M212 632 L212 619" stroke="var(--error-color,#e53935)" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 212 632)"/><text x="236" y="628" font-size="13" font-weight="700">${esc(this._val({ ...pr, unit: pr.unit ?? "bar", decimals: pr.decimals ?? 1 }))}</text>`;
    }
    s += this._valve(290, 690, "__master", master, T("master")) + `<text class="sub" x="290" y="725" text-anchor="middle">${T("master")}</text>`;
    s += `<rect x="342" y="674" width="36" height="32" rx="16" class="box"/><path d="M350 690h20" stroke="var(--ihc-water,#1e88e5)" stroke-width="2"/><text class="sub" x="360" y="725" text-anchor="middle">${T("flow")}</text>`;
    if (sup.flow?.entity) s += `<text x="360" y="745" text-anchor="middle" font-size="13" font-weight="700" data-more="${esc(sup.flow.entity)}">${esc(this._val(sup.flow))}</text>`;
    s += `<rect x="410" y="682" width="${maxV - 390}" height="16" rx="8" fill="none" stroke="var(--secondary-text-color)" stroke-width="1.5"/>`;
    zs.forEach(({ z, g }, i) => (s += this._valve(VX[z.id], 690, z.id, g.running, z.name ?? z.id) + `<text class="sub" x="${VX[z.id]}" y="718" text-anchor="middle">V${i + 1}</text>`));
    const ctlOff = ctl.status_entity && !this._isOn(ctl.status_entity, ctl.status_on_state);
    const nRun = zs.filter((q) => q.g.running).length;
    s += `<rect x="30" y="530" width="240" height="80" rx="12" fill="var(--card-background-color,#fff)" stroke="var(--ihc-signal,#8e6cd8)" stroke-width="2" class="${ctlOff ? "alarm" : ""}" data-more="${esc(ctl.entity || "")}"/><text class="lbl" x="46" y="554">${esc(ctl.name ?? T("controller"))}</text><text class="sub" x="46" y="574">${esc(rain ? T("rain") : nRun ? T("running", { n: nRun }) : T("idle"))}</text>`;
    (ctl.badges || []).slice(0, 1).forEach((b) => (s += `<text class="sub" x="46" y="594">${esc(this._val(b))}</text>`));
    (c.badges || []).forEach((b, i) => (s += this._badge(num(b.at?.[0], 420 + i * 150), num(b.at?.[1], 730), this._val(b), 0, b.entity)));
    s += `</g>`;
    if (c.rain_sensor) {
      const [rx, ry] = c.rain_sensor.at || [P.at[0] + 40, P.at[1] + 40];
      s += `<path class="sig" d="M${rx} ${ry + 14} V${P.at[1] + P.size[1] + 10} H150 V${530 + dy}"/><g data-more="${esc(rainE || "")}"><circle cx="${rx}" cy="${ry}" r="14" fill="${rain ? "var(--ihc-signal,#8e6cd8)" : "var(--card-background-color,#fff)"}" stroke="var(--ihc-signal,#8e6cd8)" stroke-width="2"/><path d="M${rx - 6} ${ry - 2} q6 -10 12 0" fill="none" stroke="${rain ? "#fff" : "var(--ihc-signal,#8e6cd8)"}" stroke-width="2"/></g><text class="sub" x="${rx + 20}" y="${ry + 4}">${T("rain_lbl")}</text>`;
    }

    const showEdit = c.show_edit_button !== false;
    if (!this._shell) {
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="head"><div class="title"></div><button id="edit"></button></div><svg role="img"></svg><div class="editbox" hidden><span id="hint"></span><p><button id="copy"></button></p><pre id="yaml"></pre></div></ha-card>`;
      this._shell = true;
      this._svg = this.shadowRoot.querySelector("svg");
      this._bind();
      if (this._io) this._io.observe(this);
    }
    const R = this.shadowRoot, head = R.querySelector(".head"), btn = R.getElementById("edit"), box = R.querySelector(".editbox");
    head.hidden = !(c.title || (showEdit && !this._embedded));
    R.querySelector(".title").textContent = c.title || "";
    btn.hidden = !showEdit || !!this._embedded; btn.textContent = this._editing ? T("done") : T("place"); btn.classList.toggle("on", this._editing);
    this._svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    this._svg.setAttribute("aria-label", c.title || "Irrigation");
    this._svg.classList.toggle("onplan", onPlan); this._svg.classList.toggle("editing", this._editing);
    this._svg.innerHTML = s;
    box.hidden = !this._editing || !!this._embedded;
    if (this._editing && !this._embedded) { R.getElementById("hint").textContent = T("edit_hint"); R.getElementById("copy").textContent = T("copy"); R.getElementById("yaml").textContent = this._zonesYaml(); }
  }

  _zonesYaml() {
    return "zones:\n" + this._zones.map((z) => {
      const keep = Object.entries(this._config.zones.find((o) => String(o.id) === String(z.id)) || {}).filter(([k]) => !["at", "size"].includes(k));
      const lines = [`  - id: ${z.id}`, ...keep.filter(([k]) => k !== "id").map(([k, v]) => `    ${k}: ${JSON.stringify(v)}`), `    at: [${z.box[0]}, ${z.box[1]}]`, `    size: [${z.box[2]}, ${z.box[3]}]`];
      return lines.join("\n");
    }).join("\n");
  }

  /* ---------- interactions ---------- */
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true })); }
  _action(a, entity) {
    a = a || {};
    switch (a.action) {
      case "none": return;
      case "toggle": if (entity) this._hass.callService("homeassistant", "toggle", { entity_id: entity }); return;
      case "navigate": if (a.navigation_path) { history.pushState(null, "", a.navigation_path); this._fire("location-changed", { replace: false }); } return;
      case "call-service": case "perform-action": {
        const [d, sv] = String(a.perform_action || a.service || "").split(".");
        if (d && sv) this._hass.callService(d, sv, { ...(a.data || a.service_data || {}) }, a.target);
        return;
      }
      default: if (entity) this._fire("hass-more-info", { entityId: entity });
    }
  }

  _bind() {
    const root = this.shadowRoot, svg = this._svg;
    root.getElementById("edit")?.addEventListener("click", () => { this._editing = !this._editing; this._render(); });
    root.getElementById("copy")?.addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(this._zonesYaml()); e.target.textContent = T("copied"); } catch (_) { e.target.textContent = T("copy_fail"); }
    });
    const pt = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    const snap = (v) => Math.round(v / 5) * 5;
    svg.addEventListener("pointerdown", (e) => {
      const zt = e.target.closest("[data-zone]");
      if (!this._editing) {
        const v = e.target.closest("[data-valve]"), m = e.target.closest("[data-more]");
        if (v) {
          if (v.dataset.valve === "__master") { const me = this._config.supply?.master_valve; if (me?.entity) this._action(me.tap_action || { action: "more-info" }, me.entity); return; }
          const z = this._zones.find((q) => q.id === v.dataset.valve); if (z) this._action(z.valve_tap_action || { action: "toggle" }, z.control_entity || z.entity); return;
        }
        if (zt) { const z = this._zones.find((q) => q.id === zt.dataset.zone); if (z) this._action(z.tap_action || { action: "more-info" }, z.control_entity || z.entity); return; }
        if (m && m.dataset.more) this._action({ action: "more-info" }, m.dataset.more);
        return;
      }
      if (!zt) return;
      const z = this._zones.find((q) => q.id === zt.dataset.zone);
      if (this._embedded && String(this._selId) !== String(z.id)) { this._selId = z.id; this._fire("ihc-select", { id: z.id }); }
      this._drag = { z, rs: !!zt.dataset.rs, p: pt(e), b: [...z.box] };
      svg.setPointerCapture(e.pointerId); e.preventDefault();
    });
    svg.addEventListener("pointermove", (e) => {
      const d = this._drag; if (!d) return;
      const p = pt(e), dx = p.x - d.p.x, dy = p.y - d.p.y, b = d.b, z = d.z, P = this._plan();
      const maxX = P.at[0] + P.size[0], maxY = P.at[1] + P.size[1];
      if (d.rs) { z.box[2] = snap(Math.min(Math.max(60, b[2] + dx), maxX - b[0])); z.box[3] = snap(Math.min(Math.max(50, b[3] + dy), maxY - b[1])); }
      else { z.box[0] = snap(Math.min(Math.max(P.at[0], b[0] + dx), maxX - b[2])); z.box[1] = snap(Math.min(Math.max(P.at[1], b[1] + dy), maxY - b[3])); }
      this._render();
    });
    const end = () => {
      if (!this._drag) return;
      const z = this._drag.z, moved = z.box.some((v, i) => v !== this._drag.b[i]);
      this._drag = null; this._render();
      if (moved && this._embedded) {
        const cfg = clone(this._config);
        cfg.zones.forEach((o) => { const q = this._zones.find((x) => String(x.id) === String(o.id)); if (q) { o.at = [q.box[0], q.box[1]]; o.size = [q.box[2], q.box[3]]; } });
        this._config = cfg;
        this._fire("ihc-change", { config: clone(cfg) });
      }
    };
    svg.addEventListener("pointerup", end);
    svg.addEventListener("pointercancel", end);
    svg.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const v = e.target.closest("[data-valve]"); if (!v || this._editing) return;
      e.preventDefault();
      const z = this._zones.find((q) => q.id === v.dataset.valve); if (z) this._action(z.valve_tap_action || { action: "toggle" }, z.control_entity || z.entity);
    });
  }
}

/* ------------------------------------------------------------------ */
/* Éditeur visuel                                                      */
/* ------------------------------------------------------------------ */

const sel = (options, mode = "dropdown") => ({ select: { mode, options } });
const NUM = (step = 1, min, max) => ({ number: { mode: "box", step, ...(min != null ? { min } : {}), ...(max != null ? { max } : {}) } });
const ENT = (domain) => ({ entity: domain ? { domain } : {} });
const TXT = { text: {} };
const BOOL = { boolean: {} };
const grid = (schema) => ({ type: "grid", name: "", column_min_width: "110px", schema });
const schemaNames = (schema) => schema.flatMap((s) => (s.schema ? schemaNames(s.schema) : [s.name]));
const isEmpty = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length) || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length);
const setOrDel = (o, k, v) => { if (isEmpty(v)) delete o[k]; else o[k] = v; };
const tidy = (o) => { Object.keys(o).forEach((k) => { if (isEmpty(o[k])) delete o[k]; }); return o; };
const pick = (o, keys) => { const d = {}; keys.forEach((k) => { if (o?.[k] !== undefined) d[k] = o[k]; }); return d; };

const generalSchema = () => [
  { name: "title", selector: TXT },
  grid([{ name: "width", selector: NUM(10, 300) }, { name: "height", selector: NUM(10, 300) }, { name: "show_edit_button", selector: BOOL }]),
];
const planSchema = () => [
  { name: "image", selector: TXT },
  grid([{ name: "fit", selector: sel(["contain", "cover"].map((v) => ({ value: v, label: T(`opt.fit.${v}`) }))) }, { name: "opacity", selector: NUM(0.05, 0.1, 1) }]),
  grid([{ name: "plan_x", selector: NUM() }, { name: "plan_y", selector: NUM() }, { name: "plan_w", selector: NUM(1, 50) }, { name: "plan_h", selector: NUM(1, 50) }]),
];
const zoneSchema = () => [
  grid([{ name: "id", required: true, selector: TXT }, { name: "name", selector: TXT }]),
  grid([{ name: "kind", selector: sel(KINDS.map((k) => ({ value: k, label: T(`kind.${k}`) }))) }, { name: "heads", selector: NUM(1, 1, 12) }, { name: "color", selector: TXT }]),
  grid([{ name: "x", selector: NUM() }, { name: "y", selector: NUM() }, { name: "w", selector: NUM(1, 60) }, { name: "h", selector: NUM(1, 50) }]),
  { name: "entity", selector: ENT() },
  grid([{ name: "on_state", selector: TXT }, { name: "valve_x", selector: NUM() }]),
  { name: "control_entity", selector: ENT() },
  { name: "moisture_entity", selector: ENT("sensor") },
  { name: "label", selector: TXT },
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "valve_tap_action", selector: { ui_action: {} } },
  { name: "badges", selector: { object: {} } },
];
const controllerSchema = () => [grid([{ name: "name", selector: TXT }, { name: "entity", selector: ENT() }]), { name: "status_entity", selector: ENT() }];
const rainSchema = () => [{ name: "entity", selector: ENT() }, grid([{ name: "rx", selector: NUM() }, { name: "ry", selector: NUM() }, { name: "on_state", selector: TXT }])];
const supplySchema = () => [
  grid([{ name: "supply_y", selector: NUM() }, { name: "room_name", selector: TXT }]),
  { name: "meter", selector: ENT("sensor") },
  { name: "pressure", selector: ENT("sensor") },
  grid([{ name: "p_min", selector: NUM(0.1) }, { name: "p_max", selector: NUM(0.1) }, { name: "unit", selector: TXT }]),
  { name: "master", selector: ENT() },
  { name: "flow", selector: ENT("sensor") },
];
const manifoldSchema = () => [grid([{ name: "manifold_name", selector: TXT }, { name: "manifold_x", selector: NUM() }, { name: "manifold_step", selector: NUM(5, 40) }])];
const badgesSchema = () => [{ name: "badges", selector: { object: {} } }];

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
.list{display:flex;flex-direction:column;gap:2px;max-height:260px;overflow:auto;border:1px solid var(--divider-color);border-radius:8px;padding:4px;margin-bottom:8px}
.row{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:6px;cursor:pointer;font-size:13px}
.row:hover{background:var(--secondary-background-color)}
.row.on{background:rgba(var(--rgb-primary-color,3,169,244),.14)}
.row .grow{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .muted{color:var(--secondary-text-color);font-size:11px}
.dot{width:10px;height:10px;border-radius:50%;flex:none}
.ib{background:none;border:none;color:var(--secondary-text-color);cursor:pointer;padding:2px;border-radius:50%;display:inline-flex}
.ib:hover{color:var(--primary-color);background:var(--secondary-background-color)}
.ib ha-icon{--mdc-icon-size:18px}
.btn{border:1px solid var(--primary-color);background:none;color:var(--primary-color);border-radius:16px;padding:6px 14px;cursor:pointer;font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:4px}
.btn ha-icon{--mdc-icon-size:16px}
h4{margin:16px 0 8px;font-size:14px;font-weight:500;display:flex;align-items:center;justify-content:space-between}
.empty{color:var(--secondary-text-color);font-size:13px;padding:8px}
`;

class IrrigationHydraulicCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._tab = "zones";
    this._sel = null;
    this._forms = [];
    this._key = "";
  }

  set hass(h) {
    this._hass = h;
    if (setLang(h) && this._built) { this._built = false; this._key = ""; this._ensure(); this._updatePreview(); this._sync(); return; }
    if (this._preview) this._preview.hass = h;
    this._forms.forEach((f) => (f.el.hass = h));
  }

  setConfig(config) {
    const s = JSON.stringify(config);
    if (s === this._last) return;
    this._config = clone(config);
    if (!Array.isArray(this._config.zones)) this._config.zones = [];
    this._last = s;
    this._ensure();
    this._updatePreview();
    this._sync();
  }

  connectedCallback() { this._loadHelpers(); this._listen(true); }
  disconnectedCallback() { if (this._fs) this._toggleFs(false); this._listen(false); }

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
      <div class="hint">${esc(T("ui.hint"))}</div>
      </div><div class="right">
      <div class="tabs"><button data-tab="general">${esc(T("ui.tab_general"))}</button><button data-tab="zones">${esc(T("ui.tab_zones"))}</button><button data-tab="equipment">${esc(T("ui.tab_equipment"))}</button></div>
      <div class="panel"></div></div></div>`;
    const R = this.shadowRoot;
    this._root = R.querySelector(".root");
    this._fsBtn = R.querySelector(".fsbtn");
    this._fsBtn.addEventListener("click", () => this._toggleFs());
    this._onFsChange = () => { if (this._fsApi && !document.fullscreenElement && this._fs) this._toggleFs(false); };
    this._onKey = (e) => { if (e.key === "Escape" && this._fs) this._toggleFs(false); };
    this._listen(true);
    this._panel = R.querySelector(".panel");
    R.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest("button[data-tab]"); if (b) { this._tab = b.dataset.tab; this._sync(); } });
    this._preview = document.createElement(CARD_TAG);
    this._preview._embedded = true;
    this._preview._editing = true;
    this._preview.addEventListener("ihc-change", (e) => { e.stopPropagation(); this._config = e.detail.config; this._commit(false); this._sync(); });
    this._preview.addEventListener("ihc-select", (e) => {
      e.stopPropagation();
      const i = this._config.zones.findIndex((z) => String(z.id) === String(e.detail.id));
      this._sel = i >= 0 ? i : null; this._tab = "zones"; this._sync();
    });
    this._preview.addEventListener("hass-more-info", (e) => e.stopPropagation());
    R.querySelector(".pv").appendChild(this._preview);
    if (this._hass) this._preview.hass = this._hass;
    this._built = true;
  }

  _listen(on) {
    if (!this._onKey || this._listening === on) return;
    this._listening = on;
    const f = on ? "addEventListener" : "removeEventListener";
    document[f]("fullscreenchange", this._onFsChange);
    window[f]("keydown", this._onKey);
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
  }

  _updatePreview() {
    if (!this._preview) return;
    this._preview._selId = this._sel != null ? this._config.zones[this._sel]?.id : null;
    try { this._preview.setConfig(clone(this._config)); if (this._hass) this._preview.hass = this._hass; } catch (e) { /* config temporairement invalide */ }
  }

  _commit(updatePreview = true) {
    this._last = JSON.stringify(this._config);
    if (updatePreview) this._updatePreview();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: clone(this._config) }, bubbles: true, composed: true }));
  }

  _setSel(i) { this._sel = i; this._updatePreview(); this._sync(); }

  _sync() {
    if (!this._panel || !this._config) return;
    this.shadowRoot.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === this._tab));
    const key = JSON.stringify([this._tab, this._sel, this._config.zones.map((z) => [z.id, z.name, z.kind, z.color])]);
    if (key !== this._key) { this._key = key; this._buildPanel(); }
    else this._forms.forEach((f) => { f.el.data = f.data(); });
  }

  _form(schema, dataFn, onChange) {
    const el = document.createElement("ha-form");
    el.hass = this._hass;
    el.schema = schema;
    el.data = dataFn();
    el.computeLabel = (s) => T(`f.${s.name}`);
    el.addEventListener("value-changed", (e) => { e.stopPropagation(); onChange(e.detail.value || {}); });
    this._forms.push({ el, data: dataFn });
    return el;
  }

  _btn(icon, title, fn, cls = "ib") {
    const b = document.createElement("button");
    b.className = cls; b.title = title;
    b.innerHTML = `<ha-icon icon="${icon}"></ha-icon>${cls === "btn" ? `<span>${esc(title)}</span>` : ""}`;
    b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    return b;
  }

  _h4(text, btn) { const h = document.createElement("h4"); const s = document.createElement("span"); s.textContent = text; h.appendChild(s); if (btn) h.appendChild(btn); this._panel.appendChild(h); }

  _buildPanel() {
    this._forms = [];
    this._panel.innerHTML = "";
    if (this._tab === "general") this._buildGeneral();
    else if (this._tab === "zones") this._buildZones();
    else this._buildEquipment();
  }

  _buildGeneral() {
    const c = this._config;
    const g = generalSchema(), gn = schemaNames(g);
    this._panel.appendChild(this._form(g, () => ({ width: 1200, height: 1065, ...pick(this._config, gn) }), (v) => { gn.forEach((n) => setOrDel(this._config, n, v[n])); this._commit(); }));
    this._h4(T("ui.plan"));
    this._panel.appendChild(this._form(planSchema(), () => {
      const b = this._config.background || {}, p = this._config.plan || {};
      return tidy({ image: b.image, fit: b.fit || "contain", opacity: b.opacity ?? 1, plan_x: p.at?.[0], plan_y: p.at?.[1], plan_w: p.size?.[0], plan_h: p.size?.[1] });
    }, (v) => {
      const c2 = this._config;
      const bg = tidy({ ...(c2.background || {}), image: v.image, fit: v.fit, opacity: v.opacity });
      if (!bg.image) delete c2.background; else c2.background = bg;
      if ([v.plan_x, v.plan_y, v.plan_w, v.plan_h].some((x) => x != null && x !== "")) {
        const W = num(c2.width, 1200), H = num(c2.height, 1065);
        c2.plan = { at: [num(v.plan_x, 10), num(v.plan_y, 10)], size: [num(v.plan_w, W - 20), num(v.plan_h, Math.round(H * 0.75))] };
      } else delete c2.plan;
      this._commit();
    }));
    void c;
  }

  _uniqueId(base) {
    const ids = new Set(this._config.zones.map((z) => String(z.id)));
    let n = 1, id = base;
    while (ids.has(id)) id = `${base}_${++n}`;
    return id;
  }

  _buildZones() {
    const c = this._config;
    const list = document.createElement("div");
    list.className = "list";
    if (!c.zones.length) list.innerHTML = `<div class="empty">${esc(T("ui.no_zones"))}</div>`;
    c.zones.forEach((z, i) => {
      const row = document.createElement("div");
      row.className = `row${this._sel === i ? " on" : ""}`;
      row.innerHTML = `<span class="dot" style="background:${esc(safeColor(z.color, ZONE_COLORS[i % ZONE_COLORS.length]))}"></span><span class="grow">V${i + 1} ${esc(z.name || z.id)} <span class="muted">${esc(z.id)} · ${esc(T(`kind.${z.kind || "spray"}`))}</span></span>`;
      row.addEventListener("click", () => this._setSel(i));
      row.append(
        this._btn("mdi:arrow-up", T("ui.up"), () => this._move(i, -1)),
        this._btn("mdi:arrow-down", T("ui.down"), () => this._move(i, 1)),
        this._btn("mdi:content-copy", T("ui.duplicate"), () => this._dup(i)),
        this._btn("mdi:delete-outline", T("ui.delete"), () => this._del(i)),
      );
      list.appendChild(row);
    });
    this._panel.appendChild(list);
    this._panel.appendChild(this._btn("mdi:plus", T("ui.add_zone"), () => this._add(), "btn"));

    const z = this._sel != null ? c.zones[this._sel] : null;
    if (!z) return;
    const idx = this._sel, schema = zoneSchema(), names = schemaNames(schema);
    this._h4(`V${idx + 1} — ${z.name || z.id}`);
    this._panel.appendChild(this._form(schema, () => {
      const cur = this._config.zones[idx] || {};
      return { kind: "spray", ...pick(cur, names), x: cur.at?.[0], y: cur.at?.[1], w: cur.size?.[0], h: cur.size?.[1] };
    }, (v) => this._zoneChanged(idx, v, names)));
  }

  _zoneChanged(idx, v, names) {
    const z = this._config.zones[idx];
    const oldId = String(z.id);
    for (const n of names) {
      if (["x", "y", "w", "h"].includes(n)) continue;
      let val = v[n];
      if (n === "id") { val = String(val || "").trim().replace(/\s+/g, "_") || oldId; if (val !== oldId && this._config.zones.some((o, j) => j !== idx && String(o.id) === val)) val = oldId; }
      if (n === "badges" && val != null && !Array.isArray(val)) val = [val];
      setOrDel(z, n, val);
    }
    z.at = [num(v.x, z.at?.[0] ?? 0), num(v.y, z.at?.[1] ?? 0)];
    z.size = [Math.max(60, num(v.w, z.size?.[0] ?? 200)), Math.max(50, num(v.h, z.size?.[1] ?? 120))];
    this._commit();
    if (String(z.id) !== oldId) this._sync();
  }

  _add() {
    const c = this._config, P = { at: c.plan?.at || [10, 10], size: c.plan?.size || [num(c.width, 1200) - 20, Math.round(num(c.height, 1065) * 0.75)] };
    const n = c.zones.length + 1, id = this._uniqueId(`zone_${n}`);
    c.zones.push({ id, name: T("ui.new_zone", { n }), kind: "spray", heads: 3, at: [Math.round(P.at[0] + P.size[0] / 2 - 120), Math.round(P.at[1] + P.size[1] / 2 - 60)], size: [240, 120] });
    this._commit();
    this._setSel(c.zones.length - 1);
  }
  _dup(i) {
    const c = this._config, z = clone(c.zones[i]);
    z.id = this._uniqueId(String(z.id));
    z.at = [num(z.at?.[0]) + 20, num(z.at?.[1]) + 20];
    c.zones.splice(i + 1, 0, z);
    this._commit(); this._setSel(i + 1);
  }
  _del(i) { this._config.zones.splice(i, 1); this._commit(); this._setSel(null); }
  _move(i, d) {
    const a = this._config.zones, j = i + d;
    if (j < 0 || j >= a.length) return;
    [a[i], a[j]] = [a[j], a[i]];
    this._commit(); this._setSel(j);
  }

  _section(title, schema, get, set) {
    this._h4(title);
    this._panel.appendChild(this._form(schema, get, (v) => { set(v); this._commit(); }));
  }

  _buildEquipment() {
    const C = () => this._config;
    const put = (k, o) => { tidy(o); if (Object.keys(o).length) C()[k] = o; else delete C()[k]; };
    this._section(T("ui.controller"), controllerSchema(), () => ({ ...(C().controller || {}) }), (v) => put("controller", { ...(C().controller || {}), name: v.name, entity: v.entity, status_entity: v.status_entity }));
    this._section(T("ui.rain"), rainSchema(), () => { const r = C().rain_sensor || {}; return tidy({ entity: r.entity, rx: r.at?.[0], ry: r.at?.[1], on_state: r.on_state }); }, (v) => {
      put("rain_sensor", { entity: v.entity, on_state: v.on_state, at: v.rx != null || v.ry != null ? [num(v.rx), num(v.ry)] : undefined });
    });
    this._section(T("ui.supply"), supplySchema(), () => {
      const s = C().supply || {};
      return tidy({ supply_y: s.y, room_name: s.room_name, meter: s.meter?.entity, pressure: s.pressure?.entity, p_min: s.pressure?.min, p_max: s.pressure?.max, unit: s.pressure?.unit, master: s.master_valve?.entity, flow: s.flow?.entity });
    }, (v) => {
      const s = C().supply || {};
      const ent = (o, e, extra = {}) => (e ? tidy({ ...(o || {}), entity: e, ...extra }) : undefined);
      put("supply", {
        ...s, y: v.supply_y, room_name: v.room_name,
        meter: ent(s.meter, v.meter), pressure: ent(s.pressure, v.pressure, { min: v.p_min, max: v.p_max, unit: v.unit }),
        master_valve: ent(s.master_valve, v.master), flow: ent(s.flow, v.flow),
      });
    });
    this._section(T("ui.manifold"), manifoldSchema(), () => { const m = C().manifold || {}; return tidy({ manifold_name: m.name, manifold_x: m.x, manifold_step: m.step }); }, (v) => put("manifold", { name: v.manifold_name, x: v.manifold_x, step: v.manifold_step }));
    this._section(T("ui.badges"), badgesSchema(), () => tidy({ badges: C().badges }), (v) => { const b = v.badges; if (isEmpty(b)) delete C().badges; else C().badges = Array.isArray(b) ? b : [b]; });
  }
}

if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, IrrigationHydraulicCard);
if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, IrrigationHydraulicCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: "Irrigation Hydraulic Card",
    description: "Plan d'arrosage animé : plan du terrain, zones, électrovannes, contrôleur et capteur de pluie.",
    preview: true,
    documentationURL: "https://github.com/freddye83/irrigation-hydraulic-card",
  });
}

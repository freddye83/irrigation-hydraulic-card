/*!
 * irrigation-hydraulic-card — plan d'arrosage animé pour Home Assistant (Lovelace)
 * Même famille que pool-hydraulic-card : plan du terrain en fond, zones, vannes, tuyaux animés.
 * https://github.com/freddye83/irrigation-hydraulic-card — Licence MIT
 */
const IHC_VERSION = "0.1.0";
const CARD_TAG = "irrigation-hydraulic-card";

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
      s += `<rect class="zone" data-zone="${esc(z.id)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${z.color}" stroke-width="2.5"${this._editing ? ' stroke-dasharray="8 5"' : ""}/>`;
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
    head.hidden = !(c.title || showEdit);
    R.querySelector(".title").textContent = c.title || "";
    btn.hidden = !showEdit; btn.textContent = this._editing ? T("done") : T("place"); btn.classList.toggle("on", this._editing);
    this._svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    this._svg.setAttribute("aria-label", c.title || "Irrigation");
    this._svg.classList.toggle("onplan", onPlan); this._svg.classList.toggle("editing", this._editing);
    this._svg.innerHTML = s;
    box.hidden = !this._editing;
    if (this._editing) { R.getElementById("hint").textContent = T("edit_hint"); R.getElementById("copy").textContent = T("copy"); R.getElementById("yaml").textContent = this._zonesYaml(); }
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
    const end = () => { if (this._drag) { this._drag = null; this._render(); } };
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

if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, IrrigationHydraulicCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TAG)) {
  window.customCards.push({
    type: CARD_TAG,
    name: "Irrigation Hydraulic Card",
    description: "Plan d'arrosage animé : plan du terrain, zones, électrovannes, contrôleur et capteur de pluie.",
    preview: false,
    documentationURL: "https://github.com/freddye83/irrigation-hydraulic-card",
  });
}

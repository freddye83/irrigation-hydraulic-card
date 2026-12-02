# Irrigation Hydraulic Card

[English](README.md) · **Français**

Carte Lovelace pour [Home Assistant](https://www.home-assistant.io/) qui dessine ton **arrosage** sur le **plan 2D de ton terrain** : zones, nourrice d'électrovannes, contrôleur, capteur de pluie et arrivée d'eau. L'eau circule dans les tuyaux des zones qui arrosent et les arroseurs s'animent.

Carte sœur de [pool-hydraulic-card](https://github.com/freddye83/pool-hydraulic-card).

![Capture](docs/images/screenshot-light.png)

> **État : 0.1.0, première version.** Configuration en YAML uniquement (pas encore d'éditeur visuel), zones rectangulaires.

## Fonctions

- **Plan du terrain en fond** : n'importe quelle image (plan cadastral, vue satellite recadrée, dessin), avec opacité et ajustement `contain` / `cover`.
- **Zones** posées sur le plan avec leurs arroseurs : tuyères (`spray`), turbines (`rotor`), micro-asperseurs (`micro`), goutte-à-goutte (`drip`, `drip_lines` pour un potager).
- **Arrivée d'eau** : compteur, filtre, réducteur de pression et manomètre, vanne maîtresse, débitmètre.
- **Nourrice** : une vanne par zone, rangées de gauche à droite pour limiter les croisements.
- **Contrôleur** avec son état et **capteur de pluie** (affiché « Suspendu » quand il est actif).
- **Eau animée** dans les tuyaux de chaque zone en cours ; l'animation s'arrête quand la carte n'est pas visible ou si *réduire les animations* est demandé.
- Mode **Placer les zones** : déplace et redimensionne les zones sur le plan, puis copie le YAML `zones:` généré dans ta configuration.
- Suit le thème et la langue de Home Assistant (français / anglais).

## Installation

### HACS (dépôt personnalisé)

1. HACS → ⋮ → *Dépôts personnalisés* → ajoute `https://github.com/freddye83/irrigation-hydraulic-card`, catégorie **Tableau de bord**.
2. Installe **Irrigation Hydraulic Card**, puis recharge le navigateur.

### Manuelle

Copie `dist/irrigation-hydraulic-card.js` dans `/config/www/` et ajoute la ressource `/local/irrigation-hydraulic-card.js` (module JavaScript).

## Démarrage rapide

1. Copie le plan de ton terrain dans `/config/www/plans/` (par exemple `parcelle_1386.png`, voir [examples](examples)).
2. Ajoute la carte en partant de [`examples/parcelle-1386.yaml`](examples/parcelle-1386.yaml) ou [`examples/minimal.yaml`](examples/minimal.yaml).
3. Clique **Placer les zones**, mets chaque zone à sa vraie place, clique **Copier le YAML** et colle le bloc `zones:` dans la configuration de la carte.

## Configuration

Toutes les options sont décrites dans le [README anglais](README.md#configuration). En résumé : `background` (image du plan), `plan` (zone du plan), `zones` (obligatoire), `supply` (compteur, pression, vanne maîtresse, débit), `manifold`, `controller`, `rain_sensor` et `badges`.

### Avec OpenSprinkler

L'intégration OpenSprinkler crée pour chaque station un capteur binaire « en cours » et des services pour la lancer ou l'arrêter. Mets le capteur binaire en `entity` et un `valve_tap_action` qui appelle le service de lancement. Vérifie les noms exacts dans *Outils de développement* : ils dépendent du nom de tes stations.

## Démo

Ouvre [`demo/index.html`](demo/index.html) dans un navigateur (depuis un clone local) : un faux `hass` simule les entités de l'exemple de la parcelle 1386.

## Licence

[MIT](LICENSE)

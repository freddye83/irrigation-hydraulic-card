# Irrigation Hydraulic Card

[English](README.md) · **Français**

Carte Lovelace pour [Home Assistant](https://www.home-assistant.io/) qui dessine ton **arrosage** sur le **plan 2D de ton terrain**. Chaque équipement se place librement : programmateurs (autant que tu en as), électrovannes, tuyères, turbines, goutte-à-goutte, nourrice, compteur, capteurs. Les tuyaux et les câbles de commande se tracent point par point. L'eau circule dans les tuyaux des vannes ouvertes et les arroseurs s'animent.

Même moteur que sa carte sœur [pool-hydraulic-card](https://github.com/freddye83/pool-hydraulic-card) : les configurations se ressemblent.

![Capture](docs/images/screenshot-light.png)

## Fonctions

- **Plan du terrain en fond** : n'importe quelle image (plan cadastral, vue satellite recadrée, dessin), avec opacité, ajustement et position.
- **Zones arrosées polygonales** qui suivent le contour réel d'une pelouse ou d'un massif, modifiables sommet par sommet.
- **Arborescence** : les arroseurs rattachés à leur zone (`parent`) ont des coordonnées relatives et la suivent quand on la déplace.
- **Zoom** − / + sur le plan (et Ctrl + molette).
- **Équipements libres** : 26 types placés et dimensionnés au pixel, en nombre illimité, y compris **plusieurs programmateurs**.
- **Arroseurs avec leur portée** :
  - tuyères et micro-asperseurs avec angle et direction ;
  - turbines dont le jet balaie l'angle ;
  - goutte-à-goutte à plusieurs lignes, ou en ligne libre tracée point par point avec un nombre de goutteurs fixé.
- **Tuyaux** entre équipements avec points de passage libres.
  - Fluides : eau du réseau, de pluie, de puits, engrais, vidange, câble de commande, alimentation.
  - Un tuyau coule quand ses entités sont en marche (toutes, ou au moins une), quand les électrovannes traversées sont ouvertes, ou en permanence.
- **Programmateurs** avec un voyant par station, câblés à leurs électrovannes.
- **Éditeur visuel** identique à celui de pool-hydraulic-card :
  - glisser-déposer sur l'aperçu en direct ;
  - **Maj + clic** sur deux équipements crée un tuyau ;
  - double-clic pour ajouter un point ;
  - les sommets des zones polygonales se glissent, s'ajoutent et se suppriment de la même façon ;
  - onglets *Général*, *Équipements* et *Tuyaux* avec toutes les options ;
  - mode plein écran.
- Groupes de by-pass, badges de valeurs avec seuils de couleur, alarmes, cadre « hors ligne », actions au clic.
- Suit le thème et la langue de Home Assistant (français / anglais).

## Installation

### HACS (dépôt personnalisé)

1. HACS → ⋮ → *Dépôts personnalisés* → ajoute `https://github.com/freddye83/irrigation-hydraulic-card`, catégorie **Tableau de bord**.
2. Installe **Irrigation Hydraulic Card**, puis recharge le navigateur.

### Manuelle

Copie `dist/irrigation-hydraulic-card.js` dans `/config/www/` et ajoute la ressource `/local/irrigation-hydraulic-card.js` (module JavaScript).

## Démarrage

1. Copie le plan du terrain dans `/config/www/plans/`, par exemple `parcelle_1386.png` (voir [examples](examples)).
2. Ajoute la carte depuis le sélecteur (un petit exemple est créé), ou colle [`examples/parcelle-1386.yaml`](examples/parcelle-1386.yaml).
3. Dans l'éditeur, renseigne l'image du plan dans *Général*, puis ajoute et place tes équipements et trace les tuyaux.

## Éditeur visuel

- **Aperçu** : glisse un équipement pour le déplacer, la poignée en bas à droite le redimensionne, **Alt** déplace sans la grille.
- **Tuyaux** : sélectionne un équipement puis **Maj + clic** sur un second. Sur un tuyau sélectionné :
  - glisse les points et les extrémités (dépose une extrémité sur un autre équipement pour la rebrancher) ;
  - double-clic sur le tuyau pour ajouter un point, sur un point pour le supprimer.
- **Zones polygonales** : sélectionne la zone, puis :
  - glisse un sommet pour le déplacer ;
  - glisse le petit point au milieu d'un côté pour ajouter un sommet ;
  - double-clic sur un sommet pour le supprimer (3 sommets minimum).
  - Mets *Forme* sur *Polygone* pour transformer un rectangle ou une ellipse en polygone.
- **Général** : titre, taille (le bouton *Mettre le dessin à l'échelle de la largeur* adapte tout le dessin à une nouvelle largeur), grille, tuyaux, animations, plan du terrain (image, opacité, ajustement, position), by-pass, couleurs des fluides.
- **Équipements** : liste (ordre = ordre de dessin), ajout, duplication, suppression, et formulaire complet de l'équipement sélectionné avec ses badges.
- **Tuyaux** : liste et formulaire (extrémités, côtés, points, fluide, entités de flux, vannes traversées, vitesse, couleur).

## Configuration

Les options sont détaillées dans le [README anglais](README.md#configuration). En résumé :

- `background` : `image`, `opacity`, `fit` (`contain`, `cover`, `stretch`), `at` / `size`.
- `items` : chaque équipement a `type`, `id`, `name`, `at`, `size`, `entity`, `parent` (plan, zone ou cadre dont il suit les déplacements ; `at`, ou `points` pour un polygone ou une ligne libre, devient relatif à son coin haut-gauche ; zones et cadres peuvent eux-mêmes être accrochés à un plan ou à un cadre) et ses options propres :
  - `plan` (plan du terrain déplaçable, dessiné sous les tuyaux) : `image`, `opacity`, `fit` ;
  - `area` (zone arrosée) : `color`, `shape` (`polygon`, `rounded`, `rect`, `ellipse`), `points` (sommets `[[x, y], …]` en coordonnées du plan, remplacent `at` / `size`), `opacity` ;
  - `controller` : `stations` ;
  - `solenoid` (électrovanne) ;
  - `sprinkler` / `rotor` / `micro` : `arc`, `rotation` ;
  - `drip` : `lines`, `spacing`, ou ligne libre : `points` et `drippers` (nombre de goutteurs) ;
  - `manifold` : `outlets`, `flip` (verticale : sorties à droite, à gauche avec `flip`) ;
  - `tap`, `well`, `pump`, `tank`, `filter`, `pressure_reducer`, `flowmeter`, `gauge`, `rain_sensor`, `moisture`, `junction`, `device`, `badge`, `label`, `zone`, `valve`, `valve3`, `check_valve`.
- `orientation: vertical` pose un équipement à la verticale (quart de tour horaire) : nourrice, filtre, pompe, cuve, robinet, puits, réducteur, débitmètre, contrôleur, capteurs, vannes, goutte-à-goutte, équipement générique. Sans `size`, largeur et hauteur par défaut sont échangées.
- `pipes` : `start` / `end`, `start_edge` / `end_edge`, `start_outlet` / `end_outlet` (n° de sortie de la nourrice, 1 = à gauche, ou en haut si verticale), `points`, `fluid`, `flow_entity` (+ `flow_any`), `valves`, `always_flow`.

### Passage depuis la 0.x

La 1.0 remplace le schéma 0.x (`zones`, `supply`, `manifold`, `controller`). Une config 0.x reste affichée : la carte la convertit à la volée en équipements et tuyaux. Ouvre l'éditeur visuel et enregistre une fois pour stocker le nouveau format, puis ajuste les positions.

## Démo

Ouvre [`demo/index.html`](demo/index.html) dans un navigateur (depuis un clone local) : un faux `hass` simule les entités de l'exemple parcelle 1386.

## Licence

[MIT](LICENSE)

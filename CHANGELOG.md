# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`).

*Toutes les évolutions notables du projet sont listées ici. Chaque entrée est en anglais puis en français.*

## [Unreleased]

## [0.1.0] - 2026-12-02

### Added
- First version: 2D plot plan as background, rectangular watering zones (spray heads, rotors, micro-sprinklers, drip line, drip lines), supply line (meter, filter, pressure reducer and gauge, master valve, flow meter), valve manifold, controller and rain sensor.
- Water flows in the pipes of every running zone; sprinklers and drippers light up.
- Tap a valve to toggle its zone, tap a zone or a value for more-info; `tap_action` / `valve_tap_action` configurable.
- "Place zones" mode: drag and resize zones on the plan, then copy the generated `zones:` YAML.
- English / French interface following the Home Assistant language.

*Ajouté : première version. Plan du terrain en fond, zones (tuyères, turbines, micro-asperseurs, goutte-à-goutte), arrivée d'eau (compteur, filtre, réducteur, manomètre, vanne maîtresse, débitmètre), nourrice, contrôleur et capteur de pluie. Eau animée dans les zones en cours, mode « Placer les zones » avec YAML à copier, interface en français et en anglais.*

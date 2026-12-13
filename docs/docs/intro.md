---
title: DevOps Project 2026 - 2027
sidebar_position: 1
slug: /
---

# DevOps Project 2026 - 2027

## Inleiding

### Autheur

- Naam: Lesley Uiterloo
- studenten-nummer: S173038
- klas: 2ITCSC2a

### Project

Voor het vak DEVOPS moest ik docker containers zelf hosten. Deze containers draaien op mijn Windows-lachine.
Elke publieke dienst(container) zal zijn eigen subdomein hebben

Verkeer komt binnen via **Tailscale Funnel**, gaat naar de reverse proxy **Traefik** en wordt door **Authelia** gecontroleerd voor het bij een dienst aankomt.

## Onderdelen

- De URL's vind je in het README-bestand.

| Onderdeel        | Inhoud                                                                         |
| ---------------- | ------------------------------------------------------------------------------ |
| Toegang          | Tailscale-sidecars verzorgen publieke HTTPS, Traefik routeert op hostnaam      |
| Authenticatie    | Authelia: beheerders gebruiken 2FA, gasten een wachtwoord met beperkte toegang |
| Applicaties      | WealthNest (eigen React-app) en Miniflux, een RSS-lezer met PostgreSQL         |
| Data en back-ups | PostgreSQL 18, dagelijkse databasedump, Borg UI en Syncthing                   |
| Beheer           | Homarr als startpagina, Uptime Kuma voor bewaking, pgAdmin enkel lokaal        |

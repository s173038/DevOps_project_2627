---
title: Miniflux
sidebar_position: 6
---

# Miniflux

## Algemeen doel

Een eenvoudige RSS-lezer die nieuws van verschillende websites bundelt.

## Motivatie

Miniflux is klein en sober, gebruikt PostgreSQL en heeft minder onderdelen dan uitgebreidere lezers zoals FreshRSS. Zo volg ik nieuws op één plaats, zonder reclame of algoritme.

## Technische opmerkingen

- Verbindt met PostgreSQL via het netwerk `backend`; de verbindingsstring is een secret.
- Zit ook op `proxy` om bereikbaar te zijn en feeds op te halen.
- Voert databasemigraties en het aanmaken van de beheerder automatisch uit.

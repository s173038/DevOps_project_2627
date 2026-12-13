---
title: Syncthing
sidebar_position: 4
---

# Syncthing

## Algemeen doel

Syncthing synchroniseert bestanden rechtstreeks tussen verschillende toestellen, zonder dat er cloudopslag nodig is.

## Motivatie

Ik heb voor Syncthing gekozen omdat ik mijn bestanden wil synchroniseren zonder te betalen voor een andere clouddienst.

## Technische werking

### Service

- Poort `22000` (TCP en UDP) wordt gebruikt voor het synchroniseren van bestanden.
- Poort `21027` (UDP) wordt gebruikt om andere toestellen op het lokale netwerk te vinden.
- De webinterface is bereikbaar via Traefik.

### Clients

- Elk toestel moet de Syncthing-app hebben om bestanden te kunnen synchroniseren.
- Ik heb de URL van mijn Syncthing-server ingesteld op de toestellen.
- De toestellen staan voorlopig ingesteld op alleen ontvangen (*Receive Only*). Ze ontvangen dus bestanden van de server, maar sturen zelf geen wijzigingen terug.

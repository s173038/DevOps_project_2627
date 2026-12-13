---
title: Redis
sidebar_position: 3
---

# Redis


## Algemeen doel

Redis is een snelle opslag in het geheugen. In dit project gebruikt Borg UI Redis als cache om gegevens tijdelijk op te slaan.

## Motivatie

Borg UI gebruikt Redis om sneller door back-uparchieven te bladeren. Zonder deze cache kan het openen van grote archieven merkbaar langer duren.

## Technische werking

- Slaat gegevens alleen tijdelijk op in het geheugen. De cache wordt niet bewaard na het stoppen van de container.
- Gebruikt maximaal 2 GB geheugen.
- Gebruikt `allkeys-lru` als opruimbeleid. Daarbij worden de minst recent gebruikte gegevens eerst verwijderd als de cache vol raakt.
- Is alleen verbonden met het netwerk `backend`.


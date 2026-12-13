---
title: pg-backup
sidebar_position: 5
---

# pg-backup


## Algemeen doel

Deze hulpcontainer maakt elke dag een dump van alle databases. Zo heb ik een back-up van de gegevens in mijn databases.

## Motivatie

Een kopie maken van de bestanden van een draaiende database is niet altijd betrouwbaar. Een dump is hiervoor een betere oplossing. Met een dump kan ik de database ook op een andere machine terugzetten.

## Technische werking

- Gebruikt hetzelfde Docker-image als de databaseserver. Zo gebruikt `pg_dumpall` dezelfde versie.
- Slaat de dumps op in `data/dumps`.
- Verwijdert dumps die ouder zijn dan 7 dagen.
- Is alleen verbonden met het netwerk `backend`.


---
title: pgAdmin
sidebar_position: 6
---

# pgAdmin


## Algemeen doel

pgAdmin is een webinterface waarmee ik mijn PostgreSQL-database kan beheren.

## Motivatie

Voor mijn eigen applicatie heb ik een database nodig. Met pgAdmin kan ik controleren of mijn SQL-query's, zoals `INSERT` en `DELETE`, correct werken. Zo kan ik de gegevens in mijn database bekijken en beheren.

## Technische werking

- pgAdmin is niet publiek bereikbaar. Het is bedoeld voor development.
- De webinterface is alleen bereikbaar via `http://localhost:5050`.
- De container is verbonden met twee netwerken:
  - `proxy`
  - `backend`

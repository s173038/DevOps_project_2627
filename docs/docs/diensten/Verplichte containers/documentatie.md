---
title: Documentatie (Docusaurus)
sidebar_position: 1
---

# Docusaurus(documentatie)


## Algemeen doel

Docusaurus maakt een documentatiewebsite op basis van Markdown-bestanden.

## Motivatie

Ik werk regelmatig met Markdown-bestanden. Daarom heb ik gekozen voor Docusaurus om mijn documentatie overzichtelijk op een website te tonen.

## Technische werking

- De bronbestanden staan in de map `docs/`.
- De website wordt in twee stappen gebouwd:
  1. Node bouwt de website op basis van de Markdown-bestanden.
  2. Nginx serveert de gebouwde website.
- De website is bereikbaar via `docs.<tailnet>.ts.net`. Hiervoor gebruikt hij de sidecar `ts-docs` en Traefik.
- Er is geen login nodig, zodat iedereen de documentatie kan bekijken.


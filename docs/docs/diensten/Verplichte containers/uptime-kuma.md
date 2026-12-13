---
title: Uptime Kuma
sidebar_position: 6
---

# Uptime Kuma


## Algemeen doel

Uptime Kuma controleert of mijn diensten bereikbaar zijn. Het kan ook meldingen sturen wanneer een dienst niet meer werkt.

## Motivatie

Ik heb voor Uptime Kuma gekozen omdat ik op een eenvoudige manier wil controleren of mijn diensten nog werken. Zo hoef ik niet telkens mijn terminal te openen om dit te controleren.

## Technische werking

- Heeft een healthcheck om te controleren of de container goed werkt.
- Gebruikt logrotatie. Er worden maximaal 3 logbestanden van 10 MB bijgehouden.
- De diensten die gecontroleerd moeten worden, stel ik in via de webinterface.


---
title: Homarr
sidebar_position: 2
---

# Homarr


## Algemeen doel

Homarr is een dashboard waarop ik een overzicht heb van mijn diensten en containers. Vanuit dit dashboard kan ik de verschillende diensten openen.

## Motivatie

Elke container is bereikbaar via een eigen subdomein. Homarr brengt al deze links samen op één pagina. Zo hoef ik niet elke link apart te bewaren als bladwijzer, maar kan ik alles gemakkelijk openen vanuit Homarr.

## Technische werking

- De encryptiesleutel wordt ingelezen via een Docker secret.
- De Docker-socket is bewust niet gekoppeld. Deze geeft namelijk vergaande controle over de Docker-host.

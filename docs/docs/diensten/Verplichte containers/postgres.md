---
title: PostgreSQL
sidebar_position: 3
---

# PostgreSQL


## Algemeen doel

PostgreSQL is de relationele database van mijn stack. Hierin worden de gegevens van mijn applicaties opgeslagen.

## Motivatie

PostgreSQL is een veelgebruikte en betrouwbare database die Miniflux nodig heeft. Ik beheer de database zelf, zodat mijn gegevens op mijn eigen hardware blijven staan.

## Technische werking

- Is alleen verbonden met het interne netwerk `backend`. Er is geen poort naar buiten geopend.
- Het wachtwoord wordt ingelezen via een Docker secret.
- Een healthcheck met `pg_isready` controleert of de database klaar is voor gebruik. Afhankelijke diensten kunnen hierdoor wachten tot de database beschikbaar is.
- Vanaf PostgreSQL versie 18 wordt het volume gekoppeld aan `/var/lib/postgresql`.

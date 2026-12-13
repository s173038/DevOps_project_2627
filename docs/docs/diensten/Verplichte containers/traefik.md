---
title: Traefik
sidebar_position: 8
---

# Traefik

## Algemeen doel

Een reverse proxy: hij ontvangt de verzoeken en stuurt ze op basis van de hostnaam naar de juiste container.

## Motivatie

Ik koos Traefik boven Nginx Proxy Manager omdat de routes als labels in de compose file staan. Ze zitten dus mee in versiebeheer en moeten niet in een webinterface aangeklikt worden. Een nieuwe dienst toevoegen is daardoor enkel een kwestie van een paar labels.

## Technische opmerkingen

- Entrypoint `funnel` (poort 8000, zonder TLS) is enkel voor de Tailscale-sidecars; TLS is daar al afgehandeld.
- Forwarded headers worden enkel vertrouwd van `172.30.0.0/24`, het netwerk `edge`.
- `exposedbydefault=false`: een container is pas bereikbaar met `traefik.enable=true`.
- De Docker-socket is alleen-lezen gekoppeld en poort 80 en 443 luisteren enkel lokaal.
- Het dashboard is enkel lokaal bereikbaar, achter basic auth.

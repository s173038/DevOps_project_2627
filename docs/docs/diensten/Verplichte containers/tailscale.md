---
title: Tailscale (sidecars)
sidebar_position: 7
---

# Tailscale (sidecars)

## Algemeen doel

Een VPN op basis van WireGuard. Met Funnel maakt Tailscale een dienst via HTTPS bereikbaar vanaf het publieke internet.

## Motivatie

Hiermee hoef ik geen VPS te huren, geen poorten op mijn router open te zetten en geen certificaten zelf te beheren. Mijn server staat thuis, dus dit is de eenvoudigste veilige manier om hem van buitenaf te bereiken.

## Technische opmerkingen

- Elke publieke dienst heeft een eigen sidecar, zodat hij een eigen subdomein krijgt.
- Alle sidecars delen `tailscale/config/serve.json`; `${TS_CERT_DOMAIN}` wordt per container ingevuld.
- Ze zitten enkel op netwerk `edge` en kunnen dus alleen Traefik bereiken.
- De auth key is een Docker secret en de status wordt bewaard in `data/tailscale/`.

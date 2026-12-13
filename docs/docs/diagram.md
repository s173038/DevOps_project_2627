---
title: Docker-diagram
sidebar_position: 7
---

# Docker-diagram

```mermaid
flowchart TB
  net([Internet]) -->|HTTPS via Funnel| ts
  subgraph edge [netwerk edge]
    ts[Tailscale-sidecars]
  end
  subgraph proxy [netwerk proxy]
    traefik[Traefik :8000]
    authelia[Authelia]
    open[docs-site<br/>geen login]
    apps[Homarr, WealthNest, Syncthing,<br/>Uptime Kuma]
    miniflux[Miniflux]
    borg[Borg UI]
    pgadmin[pgAdmin<br/>enkel lokaal]
  end
  subgraph backend [netwerk backend, intern]
    db[(PostgreSQL 18)]
    redis[(Redis)]
    backup[pg-backup]
  end
  ts --> traefik
  traefik -->|forward-auth| authelia
  traefik --> open
  traefik --> apps
  traefik --> miniflux
  traefik --> borg
  miniflux --> db
  pgadmin --> db
  backup --> db
  borg --> redis
```

## Een verzoek stap voor stap

Wanneer iemand een dienst opent, verloopt het verkeer als volgt:

1. De bezoeker opent bijvoorbeeld `home.<tailnet>.ts.net` in de browser.
2. Tailscale Funnel ontvangt het verkeer en stuurt het door naar de sidecar `ts-home`. Deze zorgt voor de HTTPS-verbinding.
3. De sidecar stuurt het verkeer door naar Traefik op poort `8000`.
4. Traefik controleert via Authelia of de bezoeker aangemeld is. Is dat niet het geval, dan wordt de bezoeker doorgestuurd naar de loginpagina.
5. Na een geslaagde login stuurt Traefik het verzoek door naar Homarr.

Zo worden alle bezoekers eerst gecontroleerd voordat ze toegang krijgen tot de diensten.

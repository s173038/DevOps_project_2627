---
title: Containers overzicht
sidebar_position: 3
---
# Netwerk
- edge
    - Verkeer toegelaten met subnet 172.30.0.0/24
- Proxy 
    - Voor tailscale 
- backend 
    - Interne netwerk 
# Alle containers

| Container          | Hostnaam                   | Netwerken      |
|--------------------|----------------------------|----------------|
| `authelia`         | auth.\<tailnet\>           | proxy          |
| `traefik`          | dashboard.docker.localhost | proxy, edge    |
| `setup-page`       | setup.\<tailnet\>          | proxy          |
| `miniflux`         | rss.\<tailnet\>            | proxy, backend |
| `pg-backup`        | –                          | backend        |
| `homarr-dashboard` | home.\<tailnet\>           | proxy          |
| `syncthing`        | sync.\<tailnet\>           | proxy          |
| `borg-web`         | backup.\<tailnet\>         | proxy, backend |
| `redis`            | –                          | backend        |
| `postgres_18`      | –                          | backend        |
| `pgadmin`          | –                          | proxy, backend |
| `uptime-kuma`      | monitor.\<tailnet\>        | proxy          |
| `docs-site` | docs.\<tailnet\> | proxy |
| `wealthnest`       | fin.\<tailnet\>            | proxy          |

Daarnaast draait er per publiek subdomein een `ts-`sidecar.

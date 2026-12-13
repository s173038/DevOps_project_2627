---
title: Projectstructuur
sidebar_position: 6
---

# Projectstructuur

Hieronder zie je de mappen en bestanden van het project. Bij elk onderdeel staat kort waarvoor het dient.

```text
devops-project/
├── docker-compose.yml          # Configuratie van alle containers
├── setup.ps1                   # Script om het project op te starten
├── .env.example                # Voorbeeld van de omgevingsvariabelen
├── README.md                   # Algemene uitleg over het project
├── .gitignore                  # Bestanden die Git niet bijhoudt
│
├── .github/
│   └── workflows/
│       ├── ci.yml              # Controleert de Docker Compose-configuratie
│       └── deploy.yml          # Start de deployment
│
├── app/                        # Broncode en Dockerfile van WealthNest
│
├── authelia/
│   ├── configuration.yml       # Instellingen en toegangsregels
│   └── users_database.yml      # Gebruikers en hun groepen
│
├── backup/                     # Back-ups gemaakt door Borg
│
├── backup-scripts/
│   └── pg-backup.sh            # Maakt dagelijks een databaseback-up
│
├── config/
│   ├── certs/                  # TLS-certificaten
│   └── dynamic/                # Extra configuratie voor Traefik
│
├── data/                       # Gegevens van de verschillende diensten
│
├── docs/                       # Docusaurus-documentatie
│   ├── docs/                   # Documentatiepagina's in Markdown
│   ├── src/                    # Bronbestanden van de website
│   ├── Dockerfile              # Bouwt de documentatiewebsite
│   └── docusaurus.config.js    # Instellingen van Docusaurus
│
├── secrets/                    # Wachtwoorden en geheime sleutels
│
└── tailscale/
    └── config/
        └── serve.json          # Instellingen voor Tailscale Funnel
```

## Bestanden aanpassen

Hieronder zie je waar je moet zijn als je iets aan het project wilt veranderen.

| Ik wil... | Bestand of map |
| :--- | :--- |
| Een nieuwe dienst toevoegen | `docker-compose.yml`: voeg een service, Traefik-labels en een Tailscale-sidecar toe. |
| Toegangsregels wijzigen | `authelia/configuration.yml`. Herstart daarna Authelia. |
| Een gebruiker toevoegen | `authelia/users_database.yml`. |
| Een Docker-image updaten | Pas de image-tag aan in `docker-compose.yml` of voeg een update van Renovate samen. |
| Van Tailscale-netwerk veranderen | Pas `TS_DOMAIN` aan in `.env` en gebruik een nieuwe Tailscale Auth Key. |

### Authelia herstarten

Na het aanpassen van de toegangsregels moet je Authelia herstarten:

```powershell
docker compose restart authelia
```
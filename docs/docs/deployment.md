# Deployment

Het project draait op mijn eigen Windows-computer met Docker Desktop en Docker Compose. In het bestand `docker-compose.yml` staan alle containers en hun instellingen.

Voor de eerste installatie gebruik ik het script `setup.ps1`. Dit script controleert de configuratie, maakt ontbrekende secrets aan, maakt de eerste Authelia-gebruiker aan en start alle containers op.

Na de eerste installatie kan ik het project opnieuw starten met:

```powershell
docker compose up -d 
```

De volledige installatie wordt uitgelegd op de [setup-pagina](./setup.md).

## Updates

De projectbestanden staan in een publieke Git-repository op GitHub.

Voor updates gebruik ik Renovate. Dit controleert of er nieuwe versies van Docker-images beschikbaar zijn en maakt hiervoor pull requests aan. Ik kan dan zelf beslissen welke updates ik wil installeren.

## Externe toegang en beveiliging

Om mijn diensten van buitenaf bereikbaar te maken, gebruik ik Tailscale Funnel. Hierdoor heb ik geen VPS of port forwarding nodig.

Wanneer iemand een dienst opent, komt de verbinding eerst bij een Tailscale-sidecar terecht. Deze zorgt voor HTTPS en stuurt het verkeer door naar Traefik.

Traefik controleert vervolgens via Authelia of de bezoeker toegang heeft. Na een geslaagde controle wordt het verzoek doorgestuurd naar de juiste dienst.

De PostgreSQL-database staat op een apart intern netwerk. Hierdoor is de database niet rechtstreeks bereikbaar vanaf het internet.

Bekijk ook het [architectuurdiagram](./diagram.md) voor een overzicht van de volledige werking.
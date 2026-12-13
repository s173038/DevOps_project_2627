---
title: Opzetten
sidebar_position: 2
---

# Setup

Op deze pagina lees je hoe je het project kunt downloaden, instellen en opstarten.

## Vereisten

Om het project te kunnen gebruiken, heb je het volgende nodig:

- Docker
- Git
- Een Tailscale-account
    - device connected aan netwerk

## Project downloaden

De GitHub-repository is publiek. Je kunt het project downloaden door de volgende stappen uit te voeren.

**1. Repository clonen**

Open een terminal en voer het volgende commando uit:

```bash
git clone git@github.com:s173038/DevOps_project_2627.git
```

**2. Naar de projectmap gaan**

```bash
cd DevOps_project_2627
```

## Configuratie

Voor je het project opstart, moet je eerst het configuratiebestand aanmaken.

Voer het volgende commando uit:

```powershell
cp .env.example .env
```

### Omgevingsvariabelen (.env)

Het bestand `.env` bevat de instellingen van het project. Elke variabele heeft een standaardwaarde. Daardoor hoef je niet alles zelf in te vullen.

Voor gevoelige gegevens worden aparte bestanden gebruikt. Deze staan in de map `secrets`.

| Variabele | Betekenis |
| :--- | :--- |
| `TS_DOMAIN` | Naam van je Tailscale-netwerk, zonder machinenaam. Bijvoorbeeld `voorbeeld.ts.net`. |
| `POSTGRES_USER` | Gebruikersnaam voor PostgreSQL. |
| `POSTGRES_DB` | Naam van de PostgreSQL-database. |
| `DASHBOARD_USER` | Gebruikersnaam voor het Traefik-dashboard. |
| `DASHBOARD_PASSWORD_HASH` | Gehashte versie van het wachtwoord voor het Traefik-dashboard. Zet de waarde tussen enkele quotes. |
| `DEFAULT_EMAIL` | E-mailadres voor de login van pgAdmin. |
| `BORG_PORT` | Poort waarop Borg UI bereikbaar is. |
| `PGADMIN_PORT` | Poort waarop pgAdmin bereikbaar is. |
| `KUMA_PORT` | Poort waarop Uptime Kuma bereikbaar is. |
| `FIN_PORT` | Poort waarop WealthNest bereikbaar is. |

**Let op:** Pas de standaardwaarden aan als je het project in een eigen omgeving gebruikt.

### Secrets en wachtwoorden

Om wachtwoorden en andere gevoelige gegevens te beschermen, gebruikt het project Docker Secrets.

Deze bestanden staan in de map `secrets`.

| Bestand | Betekenis |
| :--- | :--- |
| `authelia_jwt` | Sleutel waarmee Authelia links voor het opnieuw instellen van een wachtwoord beveiligt. |
| `authelia_session` | Sleutel waarmee Authelia gegevens van ingelogde gebruikers beveiligt. |
| `authelia_storage` | Sleutel waarmee Authelia gevoelige gegevens in de database versleutelt. |
| `homarr_encryption_key` | Sleutel waarmee Homarr wachtwoorden en API-sleutels versleutelt. |
| `miniflux_admin_password` | Wachtwoord van de beheerder van Miniflux. |
| `miniflux_database_url` | Verbindingsgegevens waarmee Miniflux verbinding maakt met PostgreSQL. |
| `pgadmin_password` | Wachtwoord van de beheerder van pgAdmin. |
| `postgres_password` | Wachtwoord van de PostgreSQL-gebruiker. |
| `ts_key` | Sleutel waarmee de Tailscale-container verbinding maakt met je Tailscale-netwerk. |

**Let op:**

- Deel deze bestanden nooit publiekelijk.
- De map `secrets` staat in `.gitignore` en wordt dus niet toegevoegd aan Git.
- Gebruik sterke wachtwoorden en verschillende sleutels.
- Maak een veilige back-up van je secrets. Zonder bepaalde sleutels kun je opgeslagen gegevens mogelijk niet meer openen.

#### Encryptiesleutel voor Homarr

Homarr heeft een eigen encryptiesleutel nodig. Je kunt deze zelf aanmaken met OpenSSL:

```bash
openssl rand -hex 32
```

Dit commando maakt een willekeurige sleutel aan van 64 tekens.

Plaats de gegenereerde sleutel in:

```text
secrets/homarr_encryption_key
```

### Startup-script

Het project bevat een script dat alles automatisch instelt en opstart.

Het script voert de volgende stappen uit:

1. Controleert of alle benodigde secrets bestaan. Ontbrekende bestanden worden automatisch aangemaakt.
2. Vraagt je Tailscale Auth Key om verbinding te maken met je Tailscale-netwerk.
3. Vraagt de gegevens voor de eerste Authelia-gebruiker:
   - Gebruikersnaam
   - E-mailadres
   - Wachtwoord
4. Maakt deze gebruiker aan en voegt hem toe aan de groep `admins`.
5. Start alle Docker-containers.

Je hoeft de gegevens dus niet vooraf zelf aan te maken. Het script vraagt alles tijdens het opstarten.

**Let op:**

- Het script werkt alleen op een Windows-computer.
- Docker Desktop moet actief zijn.
- Deel je Tailscale Auth Key nooit met anderen.

#### Script uitvoeren

Open PowerShell in de hoofdmap van het project en voer het volgende commando uit:

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

## 2FA registreren

Na het opstarten moet je tweestapsverificatie (2FA) instellen voor je Authelia-account.

**1. Aanmelden bij Authelia**

Open de Authelia-pagina. De juiste URL vind je in het `README`-bestand.

```text
https://auth.<tailnet>.ts.net
```

Meld je aan met de gebruikersnaam en het wachtwoord die je tijdens het opstarten hebt aangemaakt.

**2. Authenticator instellen**

Kies voor **One-Time Password (OTP)**.

Volg de stappen op het scherm om je authenticator-app te koppelen.

**3. Bevestigingscode ophalen**

Er is geen e-mailserver ingesteld. Daarom wordt de bevestigingscode niet via e-mail verstuurd.

De code wordt opgeslagen in een bestand. Open PowerShell en voer het volgende commando uit:

```powershell
Get-Content .\data\authelia\notification.txt
```

Gebruik de getoonde code om je registratie te bevestigen.

**Let op:** De URL van Authelia hangt af van je Tailscale-domein. Je vindt de juiste URL in het `README`-bestand.

### Gastaccount (optioneel)

Voor het mondelinge examen is er een apart gastaccount voorzien.

Wil je zelf een gastaccount toevoegen? Volg dan deze stappen:

**1. Wachtwoordhash maken**

Voer het volgende commando uit:

```powershell
docker exec -it authelia authelia crypto hash generate argon2
```

Vul het gewenste wachtwoord in. Het commando maakt een hash van dit wachtwoord.

**2. Gebruiker toevoegen**

Open het bestand:

```text
authelia/users_database.yml
```

Voeg de nieuwe gebruiker toe en geef deze de groep `guests`.

**3. Authelia herstarten**

Voer het volgende commando uit:

```powershell
docker compose restart authelia
```

Gasten hebben geen toegang tot de diensten `backup` en `sync`.

## Diensten instellen

Na het opstarten moeten sommige diensten nog ingesteld worden.

- **Borg UI:** Stel de opslaglocatie in op `/backup` en de bronmap op `/local`. Stel een dagelijkse back-up in. Sluit `/local/postgres` en `/local/borg-cache` uit.
- **Uptime Kuma:** Maak een beheerdersaccount aan en voeg de gewenste controles (monitors) toe.
- **Miniflux:** Meld je aan met gebruiker `admin`. Het wachtwoord staat in `secrets/miniflux_admin_password`.
- **Syncthing:** Stel een wachtwoord in voor de webinterface.

## Controleren

Je kunt controleren of alle containers actief zijn met:

```powershell
docker compose ps -a
```

Controleer ook of Tailscale Funnel actief is:

```powershell
docker exec ts-home tailscale funnel status
```

Test daarna de publieke URL's op een toestel zonder Tailscale-verbinding. Bijvoorbeeld een smartphone die verbonden is met mobiele data.

Zo controleer je of de diensten ook van buiten je eigen netwerk bereikbaar zijn.

## Problemen oplossen

Hieronder staan enkele mogelijke foutmeldingen en hun oplossingen.

| Foutmelding | Oplossing |
| :--- | :--- |
| `TS_DOMAIN is missing` | Vul `TS_DOMAIN` in het `.env`-bestand in. |
| `/run/secrets/…: is a directory` | Voer `docker compose down` uit en start daarna opnieuw met `setup.ps1`. |
| `open /config/configuration.yml: read-only file system` | Controleer of `authelia/configuration.yml` bestaat. |
| `No serve config` | Controleer `tailscale/config/serve.json` en kijk na of HTTPS Certificates ingeschakeld zijn. |
| Subdomein niet bereikbaar | Controleer de logs met `docker compose logs ts-<naam>`. Na de eerste start kan het even duren voordat de publieke DNS werkt. |

## Database terugzetten

Je kunt een databaseback-up terugzetten wanneer je database leeg is.

**1. Miniflux stoppen**

```powershell
docker compose stop miniflux
```

**2. Back-up naar de PostgreSQL-container kopiëren**

Vervang `<bestand>` door de naam van je SQL-back-up.

```powershell
docker cp data/dumps/<bestand>.sql postgres_18:/tmp/restore.sql
```

**3. Database herstellen**

Vervang `<POSTGRES_USER>` door de gebruikersnaam uit je `.env`-bestand.

```powershell
docker compose exec postgres psql -U <POSTGRES_USER> -d postgres -f /tmp/restore.sql
```

**4. Miniflux opnieuw starten**

```powershell
docker compose start miniflux
```

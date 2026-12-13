---
title: Authelia
sidebar_position: 1
---

# Authelia
## Algemeen doel

Authelia is de centrale loginservice van het project. Het zorgt voor een extra beveiligingslaag, zodat niet iedereen zomaar toegang krijgt tot de diensten.

## Motivatie

Ik heb voor Authelia gekozen om de toegang tot mijn diensten op één plaats te beheren. Zo kan ik zelf bepalen wie toegang krijgt tot welke dienst.

Door één loginservice te gebruiken, hoef ik niet voor elke dienst apart de toegangscontrole te regelen.

## Technische werking

### Werking

- Traefik controleert bij elk verzoek via Forward Auth of de gebruiker aangemeld is (`authelia@docker`).
- Gebruikers uit de groep `admins` moeten naast hun wachtwoord ook een code invoeren via een authenticator-app.
- Ik heb dit getest met Proton Authenticator.

### Beperking

Omdat er geen mailserver is ingesteld, kan Authelia geen e-mails versturen.

Daarom worden meldingen en verificatiecodes opgeslagen in het volgende bestand:

```text
data/authelia/notification.txt
```

### Gebruikersgroepen

Authelia gebruikt verschillende groepen om te bepalen welke diensten gebruikers mogen openen.

**`admins`**

- Standaard beheerdersgroep.
- Gebruikt tweestapsverificatie (2FA).
- Heeft toegang tot alle diensten.

**`guests`**

- Groep voor gewone gasten.
- Gebruikt alleen een wachtwoord.
- Heeft toegang tot alle diensten, behalve `backup` en `sync`.

**`Lector`**

- Tijdelijke groep die speciaal voor het mondeling examen is aangemaakt.
- Gebruikt alleen een wachtwoord.
- De inloggegevens vind je in het `README`-bestand.

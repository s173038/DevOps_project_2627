---
title: Borg UI
sidebar_position: 2
---

# Borg UI
## Algemeen doel

Borg UI is een webpagina waarmee ik back-ups kan maken en beheren. De back-ups worden versleuteld en dubbele bestanden worden maar één keer opgeslagen. Zo bespaar ik opslagruimte.

## Motivatie

Ik heb Borg UI gekozen om mijn back-ups automatisch te maken. Zo hoef ik dit niet telkens zelf te doen en kan ik mij bezighouden met de andere diensten.

## Technische werking

### Werking

- De gegevens van de containers worden opgeslagen in de map `./data`.
- Borg UI maakt een back-up van deze map.
- De back-ups worden beveiligd en opgeslagen in de map `./backup`.
- Borg heeft alleen leesrechten op de originele bestanden. Zo kan het deze bestanden niet aanpassen of verwijderen.

### Back-upstrategie

- Elke zondag wordt automatisch een back-up gemaakt.
- De back-ups worden beveiligd opgeslagen met BorgBackup.
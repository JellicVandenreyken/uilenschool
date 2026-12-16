# 🦉 Uilenschool

Educatieve game voor de **kleuterschool (1ste–3de kleuterklas)** en de **lagere school (1ste–6de leerjaar)**, afgestemd op de Vlaamse minimumdoelen basisonderwijs. Zie **[DOELEN.md](DOELEN.md)** voor het overzicht per klas met de decreetcodes.

- 9 klassen met Rekenen, Meten en meetkunde en Taal, plus Frans, Engels en Duits vanaf het 3de leerjaar.
- Elk spel: 5 vragen, alles wordt **voorgelezen**, 1–3 sterren, drie niveaus (⭐ begin / ⭐⭐ einde schooljaar / ⭐⭐⭐ uitdaging).
- **Afwisselende spelvormen**: bij elke nieuwe reeks een andere vorm (kiezen, ballonnen, juist of fout, zelf intypen, zelf aantikken).
- **Optionele oefentesten in de 3de kleuterklas**: luisteren in KOALA-stijl en taal- en rekenvoorwaarden in TOETER-stijl (geen officiële testitems, aan/uit te zetten).
- **Uiltjes per kind** (kleur + prentje voor kleuters, klasnummer vanaf het 1ste leerjaar; tot 40 per toestel, geen namen): elk kind heeft eigen sterren, klas en niveau. **Klasmodus**: een uiltje voor elke leerling in één keer, kaartjes afdrukken om de namen op te schrijven, alles wissen voor een nieuw schooljaar.
- **Veertjes en uilennest**: elke ster is een veertje; de uil groeit van ei tot meesteruil en het nest krijgt spulletjes.
- **Avonturenpad**: de spelletjes van een klas als haltes op een pad (of de gewone tegels per domein).
- **Badges per leerdomein**: Ontdekker (alles gespeeld) en Kampioen (alles 3 sterren op niveau ⭐⭐/⭐⭐⭐).
- **Nog eens oefenen**: een spel met 1 ster komt na twee dagen terug, met extra veertjes.
- **Tijdrace en combo's (4de–6de leerjaar)**: een klokje en een eigen record per spel, extra veertjes voor een nieuw record en voor 3+ juist op rij. Nooit vergelijken met anderen; uit te zetten.
- **Uitdaging**: 3 sterren op niveau ⭐⭐⭐ geeft 💎 en 2 extra veertjes.
- **Naar de volgende klas**: wie een klas op de drie niveaus uitspeelt, ziet zijn uiltje naar de volgende klas wandelen en groter worden (+10 veertjes); daarna kan het kind een ander prentje of nummer kiezen voor zijn uiltje.
- **Het bos**: het avonturenpad is een bospad met bomen, struiken en bloemen. Bij sommige haltes wacht een bosvriendje (vosje, egeltje, hertje, …): speel dat spelletje uit en het komt als sticker in je stickerboek. Aan het einde van het pad staat een kampvuur (⭐), tentje (⭐⭐) of kasteel (⭐⭐⭐). Kleuters vinden bosvriendjes; vanaf het 1ste leerjaar heeft elk leerjaar een eigen bos met stickers voor die leeftijd: dino's, ridders, piraten, sport, ruimte, uitvindingen. Het stickerboek (in het nest) toont nog te vinden stickers als silhouet.
- **Dansjes**: de uil doet na elke reeks een ander dansje.
- Volledig **offline**: één HTML-bestand, geen externe bibliotheken, geen tracking.

Eén spel, vier manieren om het te gebruiken. Ze delen allemaal dezelfde map `www/`.

| Manier | Voor wie | Hoe |
|---|---|---|
| 🌐 **Web-app (GitHub Pages)** | iPhone, iPad, Android, pc | link openen → *Zet op beginscherm* |
| 🤖 **Android-app (.apk)** | Android-tablets en -gsm's | automatisch gebouwd door GitHub |
| 🍏 **iPhone-app** | iPhone / iPad als echte app | Mac of Apple Developer-account nodig |
| 🏠 **NAS (VM of Docker)** | thuis- of klasnetwerk | `install-vm.sh` of `docker compose` |

```
www/          ← het spel: index.html (schermen), css/ (stijl), js/ (code) + web-app-bestanden — pas inhoud HIER aan
android/      ← Android-project (Capacitor)
ios/          ← Xcode-project (Capacitor)
assets/       ← bron voor app-icoon en opstartscherm
.github/      ← automatische bouw: web-app, Android-APK, iOS-test
Dockerfile, docker-compose.yml, install-vm.sh  ← NAS-installatie
```

---

## 🌐 Web-app via GitHub Pages (ook voor iPhone)

**Eenmalig instellen:** ga in deze repository naar **Settings › Pages** en kies bij *Source* voor **GitHub Actions**. Start daarna in het tabblad **Actions** de workflow *Web-app publiceren* (of push een wijziging in `www/`).

Het spel staat dan op **https://jellicvandenreyken.github.io/uilenschool/**

- **iPhone/iPad:** open de link in **Safari** › deel-knop › **Zet op beginscherm**. Het spel opent schermvullend met eigen icoon.
- **Android:** open in Chrome › menu ⋮ › **App installeren**.
- Na de eerste keer openen werkt het spel ook **zonder internet** (service worker `www/sw.js`).

> GitHub Pages werkt alleen bij een **publieke** repository, of een privé-repository met een betaald GitHub-abonnement.

## 🤖 Android-app (automatisch)

Bij elke push naar `main` bouwt GitHub de app. Ga naar **Actions › Android APK bouwen** › laatste run › onderaan **Uilenschool-android** (zip met `Uilenschool.apk`). Zet de APK op het toestel en tik erop; Android vraagt eenmalig om *installeren uit onbekende bronnen* toe te staan.

**Google Play Store?** Kan met een Play Console-account (eenmalig ±25 USD) en een ondertekende release-build. Een kinderapp valt onder het *Families*-beleid; omdat de app geen gegevens verzamelt is dat eenvoudig.

## 🍏 iPhone-app

Apple laat apps alleen op een iPhone installeren als ze **ondertekend** zijn.

| Wat je hebt | Wat kan je? |
|---|---|
| Niets extra | Gebruik de **web-app** hierboven, werkt prima op iPhone/iPad. |
| Een Mac + gratis Apple ID | `npm install` › `npm run ios` › in Xcode je Apple ID kiezen bij *Signing* › ▶️ op een aangesloten toestel. De app werkt 7 dagen, daarna opnieuw installeren. |
| Apple Developer Program (99 USD/jaar) | 1 jaar geldig, delen via **TestFlight** of publiceren in de **App Store**. Kan ook zonder eigen Mac: GitHub bouwt dan op een Mac in de cloud, met je certificaten als *Secrets* in de repository. |

De workflow **iOS testbouw** (handmatig te starten in *Actions*) controleert of de iPhone-app bouwt, zonder ondertekening. macOS-minuten zijn duurder, start hem dus alleen als je hem nodig hebt.

## 🏠 NAS

### Ubuntu/Debian-VM (bv. Synology Virtual Machine Manager)
```bash
git clone https://github.com/JellicVandenreyken/uilenschool.git
cd uilenschool
sudo bash install-vm.sh        # of: sudo bash install-vm.sh 8080
```
**Updaten:** `git pull` en `sudo bash install-vm.sh` opnieuw.

### Docker / Synology Container Manager
```bash
docker compose up -d --build   # daarna op http://IP:8080
```

---

## Aanpassen

- **Inhoud** (woordjes, rijmparen, beginklanken): `www/js/inhoud.js` (`ITEMS`, `VOCAB`, `RHYMES`, `SOUNDS`, …). Pushen naar GitHub = web-app en Android-app worden automatisch bijgewerkt.
- Verhoog bij een wijziging `VERSION` in `www/sw.js`, zodat geïnstalleerde web-apps de nieuwe versie ophalen. Voeg je een nieuw css- of js-bestand toe, zet het dan ook in de lijst `FILES` in `www/sw.js` (voor offline gebruik) en in `www/index.html`.

### Opbouw van de code

Alles werkt nog steeds offline en zonder externe bibliotheken. `index.html` bevat alleen de schermen; de stijl en de code staan in aparte bestanden. De scripts worden in deze volgorde geladen en delen dezelfde globale namen: een bestand mag bij het laden alleen gebruiken wat in een eerder bestand staat (binnen functies mag alles).

| Bestand | Wat staat erin |
|---|---|
| `css/basis.css` | Kleuren, schermen, knoppen, spelletjes, hulpklassen |
| `css/uiltjes.css` | Uiltjes, nest, avonturenpad (bos), badges, tocht, tijdrace, stickers, vraagvenster |
| `js/kern.js` | Hulpjes, instellingen, voorlezen, geluidjes, tekenfuncties |
| `js/inhoud.js` | Woorden, beelden, kleuren en vormen voor de spelletjes |
| `js/spellen-rekenen.js` | Registratie van spelletjes (`G(...)`) en alle rekenspelletjes |
| `js/spellen-ruimte.js` | Ruimte en vormen (kleuterklas) |
| `js/spellen-taal.js` | Nederlands |
| `js/spellen-vreemde-talen.js` | Frans, Engels, Duits |
| `js/spellen-oefenmodules.js` | KOALA- en TOETER-stijl (3de kleuterklas) |
| `js/niveau3.js` | Niveau 3 (uitdaging) |
| `js/motor.js` | Klassen, domeinen, bewaren, schermen wisselen |
| `js/uiltjes.js` | Profielen, kenteken (prentje/klasnummer), veertjes, nest, badges, tijdrace, herhaling, rondes op het pad |
| `js/tocht.js` | Tocht naar de volgende klas |
| `js/bos.js` | Het bos: bosvriendjes, stickers per leeftijd, avonturenpad tekenen |
| `js/schermen.js` | Wie speelt er, nest, stickerboek, klaskeuze, spelmenu |
| `js/spel.js` | Spelvormen, juist/fout-vragen, vragen tonen, antwoorden, beloning |
| `js/volwassenen.js` | Voor juf, meester en ouders |
| `js/start.js` | Knoppen, vraagvenster, klasmodus, opstarten |
| `js/offline.js` | Offline-ondersteuning registreren (service worker) |
- **App-naam / ID**: `capacitor.config.json`. **Icoon / opstartscherm**: vervang de PNG's in `assets/` en voer `npm run icons` uit.

## Tips

- **Stem:** het voorlezen gebruikt de spraak van het toestel. Kies bij voorkeur een Vlaamse stem (nl-BE) via *Voor juf, meester en ouders › Stem*. Controleer of er een Nederlandse stem is geïnstalleerd: iPhone *Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen*, Android *Instellingen › Toegankelijkheid › Tekst-naar-spraak*.
- **Kind in de app houden:** iPad *Begeleide toegang*, Android *Scherm vastzetten*.

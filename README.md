# **Group Feed Prototype (Vue.js)**

## Om Prosjektet

Dette er en fungerende prototype av en **gruppefeed-funksjon** bygget i **Vue.js**.
Prosjektet utforsker hvordan man kan designe og strukturere et sosialt feed-system med innlegg, likes og oppretting av nye innlegg — på en enkel og brukervennlig måte.

Målet var å vise **god arkitektur**, **modulær kode**, og **intuitiv brukeropplevelse**.

---

## Hva Prototypen Gjør

* Viser en gruppefeed med innlegg fra brukere
* Lar brukere like innlegg og se antall likes
* Lar brukere opprette nye innlegg
* Simulerer ekte data fra en backend-tjeneste
* Har et rent, responsivt grensesnitt på norsk

---

## Hvordan Koden er Organisert

### Hoveddeler

* **Group Feed** (`GroupFeed.vue`) – Hovedvisningen med alle innlegg
* **Create Post** (`CreatePost.vue`) – Popup-modul for å lage nye innlegg
* **Group Service** (`GroupService.js`) – Håndterer data og logikk
* **Data Models** (`Group.js`) – Definerer struktur for grupper og innlegg

### Viktige Filer

* `simple-index.html` – Minimal, fungerende demo
* `GroupFeed.vue` – Komponent for gruppeinnhold
* `GroupService.js` – Simulerer serverkommunikasjon
* `Group.js` – Datastrukturer for grupper og innlegg

---

## Kom i Gang

### Enkleste Måte (Anbefalt)

1. Åpne `simple-index.html` i nettleseren
2. Ferdig! Appen kjører umiddelbart

### Med Utviklerverktøy

```bash
# Installer avhengigheter
npm install

# Kjør utviklingsserver
npm run dev

# Bygg for produksjon
npm run build
```

---

## Design og Arkitektur

* **Enkelt og rent** – Lett å bruke og forstå
* **Modulær kode** – Lett å vedlikeholde og utvide
* **Responsivt grensesnitt** – Fungerer på mobil og desktop
* **Norsk språk** – Brukervennlig og tydelig

---

## Videre Utvikling

* Kommentarfunksjon
* Filopplasting
* Push-varsler
* Backend-integrasjon

---

## Om Utvikleren

**Aira Naveed**
Frontend & Mobilutvikler
📧 [airanaveed000@hotmail.com]
🔗 [github.com/Aira00](https://github.com/Aira00)


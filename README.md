# Arly Diaries Japan Companion (free web beta)

A free web app for Japan travelers by Arly Diaries (Buckelew Media LLC):
itineraries in Arly's best order, Japanese phrases with hiragana and romaji,
"Show staff" cards, a food & allergy card, and a **Near me** live guide.

**Languages:** English, Español, Italiano, Português (Brasil), Français, Deutsch.

## What works without any paid service
- Arly's 27-day route and city guides (Osaka 2 days, Kyoto 4 days, Tokyo 6 days)
- Show-staff cards, phrasebook, allergy card, saved phrases, pronunciation tips
- **Near me**: your location, distance and direction to your next stop, spoken directions,
  nearest stations, "I'm lost" card, and a nearby search for trash cans, konbini,
  restrooms, coin lockers, ATMs and vending machines (OpenStreetMap data)
- 🧭 Take me here (opens Google Maps directions)
- Works offline once opened, and installs on the home screen
- Microphone in browsers that support speech recognition (best on Android Chrome)

## Optional: free AI live help and translation
Set up the tiny AI helper in [`worker/README.md`](worker/README.md), then paste its address
into `AI_URL` in [`config.js`](config.js). Until then, the AI parts show a friendly note.

## Privacy
This repository is public. It contains only the tester version: no personal itinerary,
no friends' names, no home addresses. Location stays on the traveler's phone and is
only sent to OpenStreetMap (for nearby search) and, if AI help is used, to the AI helper.

Map data © OpenStreetMap contributors.

Updated Dec 30

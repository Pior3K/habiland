# Habiland (Android i iPhone)

Jeden kod dla obu systemów (Capacitor). Identyfikator aplikacji jest roboczy.

- `src/index.html`: cała aplikacja (ekrany, punkty, rysunki)
- `src/native.js`: zapis na telefonie, przypomnienia, przycisk Wstecz
- `android/`, `ios/`: projekty dla sklepów

- `docs/`: wersja instalowana z przeglądarki, tworzy ją `npm run web`

Potrzebny jest Node 24 lub nowszy.

    npm install
    npm run android   # otwiera Android Studio
    npm run ios       # otwiera Xcode, tylko na Macu

Przed pierwszą publikacją zmień `appId` i `appName` w `capacitor.config.json`
oraz w projektach `android/` i `ios/`. Po publikacji `appId` nie da się zmienić.
Dane są zapisywane tylko na telefonie. Kont i synchronizacji jeszcze nie ma.

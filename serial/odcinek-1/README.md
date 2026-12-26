# Odcinek 1: „Piątak"

Animacja 3D w stylu anime (three.js + three-vrm, cieniowanie MToon), 1080×1920, 24 kl./s, 80 s.

- `chars.mjs`: postacie (przefarbowane i przebrane modele VRM), `sets.mjs`: plany (ulica, altanka, ogród), `film.mjs`: gra postaci, kamera, światło, napisy, ujęcia
- `bg.js`, `core.js`: malowane tła i dym
- `lines3.json` + `tts.py`: głosy (Supertonic 3 przez sherpa-onnx), `vo/`: wybrane duble, `env.py`: czas kwestii i ruch ust
- `audio.py`: muzyka z nagranych próbek (Rhodes, pianino Knight z VCSL, perkusja z Sonic Pi), nagrane efekty i miks do `mix.wav`

Poza repo (duże pliki, własne licencje): modele VRM w `vrm/` (HairSample_Male, AvatarSample_A/B/C, Sakurada_Fumiriya), `Xbot.glb` z przykładów three.js (bieg), próbki w `../src/` i `../sfx/`.

Budowa: `npm i && mkdir -p bake st && npx esbuild film.mjs --bundle --format=iife --outfile=film.js`
Podgląd klatek: `node render.js stills 3.3,52`, render: `node render.js seg 0 1920 obraz.mp4`, potem złożenie z `mix.wav` w ffmpeg.

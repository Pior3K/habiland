# Odcinek 1: „Piątak"

Animacja rysowana kodem (Canvas 2D), 1080×1920, 24 kl./s, 1915 klatek.

- `core.js`: postacie i dłonie, `bg.js`: tła, `scenes.js`: ujęcia, kamera, napisy
- `lines.json`: kwestie, `tts.py`: głosy (Piper, polskie głosy gosia, darkman i mc_speech w `../dl/`)
- `env.py`: czas kwestii i ruch ust (zapisuje `lines.js`)
- `audio.py`: muzyka (FluidSynth + FluidR3_GM), efekty i miks do `mix.wav`

Podgląd klatek: `mkdir -p st && node render.js stills 3.3,52`
Render: `node render.js seg 0 1915 obraz.mp4`, potem złożenie z `mix.wav` w ffmpeg.
Potrzebne: Node z Playwright, ffmpeg, fluidsynth, Python (piper-tts, pedalboard, mido, scipy, soundfile).

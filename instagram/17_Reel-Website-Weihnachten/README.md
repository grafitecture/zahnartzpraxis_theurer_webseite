# Instagram-Reel 17 – „Bei uns schneit’s!“ (01.12.2026)

Reel zum Weihnachtsbalken und Schneefall auf der Website (Commit 81449b8).
Nur auf diesem Branch, wird nicht deployt (Deploy-Action nur für `main`).
Dient als öffentliche Quelle für den Canva-Import.

- `17_Reel-Website-Weihnachten.mp4` – 1080 × 1920, 30 fps, 12 s, ohne Ton
- `17_Reel-Website-Weihnachten_Cover.png` – erstes Bild = Titelbild
- `17_Reel-Website-Weihnachten_Caption.txt` – Beschriftung mit Hashtags
- `quelle/reel.html` – Komposition (nach `public/_post17/` legen, `public/`
  lokal ausliefern, die Startseite läuft im iframe); `quelle/render.py`
  rendert 360 Bilder mit angehaltenen Animationen, danach
  `ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p`

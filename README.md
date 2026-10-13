# Portfolio – Leander Klein

Onepager (About, Cases, Kontakt) als reines HTML/CSS/JS.

```
index.html            Seite
assets/css/style.css  Gestaltung (Farben oben in :root)
assets/js/dots.js     Punkte-Welle im Hintergrund (Stellschrauben in CFG)
assets/js/cases.js    alle Cases – neue Arbeiten hier eintragen
assets/js/main.js     Karten, Filter, Detail-Dialog, E-Mail kopieren
assets/img/           Screenshots und Video-Standbilder
assets/video/         komprimierte Videos (1600 px, H.264)
```

## Starten

```
python3 -m http.server 4330
```

Dann `http://localhost:4330` öffnen.

## Neuen Case anlegen

In `assets/js/cases.js` einen Eintrag kopieren und anpassen. Bilder nach
`assets/img/`, Videos vorher verkleinern:

```
ffmpeg -i quelle.mp4 -c:v libx264 -crf 24 -preset slow -vf scale=1600:-2 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart assets/video/name.mp4
```

## Vor dem Livegang

- Impressum und Datenschutz verlinken
- Schrift Rubik lokal einbinden statt über Google Fonts (DSGVO)

/* ==========================================================================
   Cases – hier neue Arbeiten eintragen.
   cats:    Filter (web, motion, video, design, social)
   cover:   Bild der Karte, video: optional (spielt beim Hover stumm ab)
   gallery: Bilder im Detail, versions: optionaler Versionsverlauf
   soon:    true = Platzhalter, Beispiele folgen
   ========================================================================== */

window.CASES = [
  {
    id: 'ichbinchrist',
    title: 'ichbinchrist.de',
    client: 'ICH BIN CHRIST',
    year: '2025 – 2026',
    cats: ['web', 'design'],
    label: 'Web · Shop',
    badge: '3 Versionen',
    cover: 'assets/img/ibc-limited-produkt.jpg',
    teaser: 'Streetwear-Shop mit Drops: vom ersten Entwurf über das fliegende LIMITED-Shirt bis zum Shop im macOS-Look.',
    lead: 'Für die Streetwear-Marke ICH BIN CHRIST baue ich die Seiten rund um jeden Drop – jedes Mal mit einer eigenen Idee.',
    facts: { Kunde: 'ICH BIN CHRIST', Rolle: 'Konzept, Design, Code', Tools: 'HTML, CSS, JS, Shopify Liquid' },
    text: [
      'Jeder Drop bekommt eine eigene Bühne. Ich entwerfe die Seiten zuerst als schnellen HTML-Prototyp, teste sie im Browser und übertrage sie danach in ein Shopify-Theme, das der Kunde selbst hochladen kann.',
      'Beim <strong>LIMITED Drop</strong> fliegt das Shirt wie das alte DVD-Logo über den Bildschirm, prallt an den Rändern ab und explodiert beim Antippen. Dazu kamen eine Produktseite mit Countdown, eine geheime Drop-Seite hinter einem Link-Gate und eine Fassung mit Soundeffekten.'
    ],
    versions: [
      { tag: 'Version 1', title: 'Startseite mit Splash und Produktgrid', text: 'Der erste Entwurf: großer Splash in Markenpink, darunter die Produkte.', img: 'assets/img/ibc-v1-startseite.jpg' },
      { tag: 'Version 2', title: 'LIMITED Drop – Landing', text: 'Dunkle Bühne, das Shirt fliegt mit eigener Physik über die Seite. Antippen löst eine Explosion aus.', img: 'assets/img/ibc-limited-landing.jpg' },
      { tag: 'Version 2', title: 'Produktseite mit Countdown', text: 'Teaser bis zum Drop, mit WhatsApp-Channel als Einstieg in die Community.', img: 'assets/img/ibc-limited-produkt.jpg' },
      { tag: 'Version 2', title: 'Geheime Drop-Seite', text: 'Nur über einen Link erreichbar: Größen, Kauf und Galerie. Als Shopify-Theme in drei Fassungen – mit Gate, offen und mit Sound.', img: 'assets/img/ibc-limited-drop.jpg' },
      { tag: 'Version 3', accent: true, title: 'Shop im macOS-Look', text: 'Der nächste Drop: ein Finder-Fenster als Shop, mit Ordnern, Hell- und Dunkelmodus und kleinen macOS-Animationen. Bald live.', img: 'assets/img/ibc-macui.jpg' }
    ]
  },
  {
    id: 'breuker',
    title: 'Breuker Industries',
    client: 'Breuker Industries',
    year: '2026',
    cats: ['motion', 'video'],
    label: 'Motion Graphic',
    badge: '0:30',
    cover: 'assets/img/breuker-poster.jpg',
    video: 'assets/video/breuker.mp4',
    teaser: '30 Sekunden Motion Graphic für einen Spezialisten für Young- und Oldtimer-Ersatzteile.',
    lead: 'Ein 30-sekündiger Motion-Spot, der den Webshop von Breuker Industries vorstellt – klar, schnell und auf den Punkt.',
    facts: { Kunde: 'Breuker Industries', Rolle: 'Konzept, Motion Design', Tools: 'HTML-Animation, Playwright, ffmpeg' },
    text: [
      'Der Spot führt durch die Seite und zeigt in kurzer Zeit, was Breuker Industries anbietet: Bremsen, Fahrwerke, Auspuff, Felgen und mehr – mit Beratung vom Fachmann.',
      'Der Spot ist komplett im Code animiert: Szenen als HTML, Bild für Bild gerendert und mit ffmpeg zum Video zusammengesetzt. So bleiben Typo und Interface gestochen scharf.'
    ]
  },
  {
    id: 'kundn',
    title: 'Klein und Neumann',
    client: 'Klein und Neumann Kommunikationsdesign',
    year: '2026',
    cats: ['web'],
    label: 'Website · CMS',
    cover: 'assets/img/kundn-kostproben.jpg',
    teaser: 'Neue Website für eine Agentur für Kommunikationsdesign – mit eigenem Redaktionsbereich.',
    lead: 'Für die Agentur Klein und Neumann aus Iserlohn habe ich die Website neu gebaut – inklusive eines Backends, mit dem die Agentur ihre Projekte selbst pflegt.',
    facts: { Kunde: 'Klein und Neumann', Rolle: 'Umsetzung, Backend', Tools: 'PHP, HTML, CSS, JS' },
    text: [
      'Die Seite zeigt die Arbeiten der Agentur als „Kostproben“, filterbar nach Corporate Design, Ausstellungen, Briefmarken, Büchern und Kampagnen.',
      'Im <strong>Redaktionsbereich</strong> lassen sich Projekte anlegen, sortieren und bebildern. Hochgeladene Bilder werden automatisch verkleinert und komprimiert – damit die Seite schnell bleibt, ohne dass sich jemand darum kümmern muss.'
    ],
    gallery: [
      { src: 'assets/img/kundn-start.jpg', caption: 'Startseite', wide: true },
      { src: 'assets/img/kundn-kostproben.jpg', caption: 'Kostproben mit Filter' },
      { src: 'assets/img/kundn-leistungen.jpg', caption: 'Leistungen' }
    ]
  },
  {
    id: 'klein',
    title: 'Klein – App-Promo',
    client: 'Eigene App',
    year: '2026',
    cats: ['motion', 'video'],
    label: 'SaaS-Video',
    badge: '0:44',
    cover: 'assets/img/klein-poster.jpg',
    video: 'assets/video/klein.mp4',
    teaser: 'Promo-Spot für Klein, meine selbst gebaute App für Aufgaben und Team-Chat an einem Ort.',
    lead: 'Klein ist eine App, die ich selbst entwickelt habe: Aufgaben, Projekte und Team-Chat an einem Ort. Für den Launch habe ich den passenden Promo-Spot gleich mitgebaut.',
    facts: { Kunde: 'Eigene App', Rolle: 'App, UI-Design, Motion', Tools: 'HTML-Animation, Playwright, ffmpeg' },
    text: [
      '<strong>Die App:</strong> Klein bringt zusammen, was sonst über mehrere Tools verstreut ist – Aufgaben mit Liste und Board, Zuweisungen, Erwähnungen, Posteingang, Suche und Chat. Idee, Design und Umsetzung stammen von mir.',
      '<strong>Der Spot:</strong> Er startet beim bekannten Chaos – Aufgaben im einen Tool, Nachrichten im nächsten – und löst es mit „Das geht einfacher.“ auf. Danach führt er in 44 Sekunden durch die echte Oberfläche: Übersicht, Board mit Drag & Drop, Zuweisen, Erwähnen und Suchen.',
      'Wie meine anderen Spots ist er komplett im Code animiert und Bild für Bild gerendert, die Soundeffekte sitzen genau auf den Bewegungen.'
    ]
  },
  {
    id: 'grafik',
    title: 'Grafikdesign',
    cats: ['design'],
    label: 'Design',
    soon: true,
    teaser: 'Key Visuals, Plakate und Layouts – Beispiele folgen in Kürze.'
  },
  {
    id: 'social',
    title: 'Social Media',
    cats: ['social', 'design'],
    label: 'Social',
    soon: true,
    teaser: 'Grafiken, Reels und Content für Instagram & Co. – Beispiele folgen in Kürze.'
  }
];

# Designsystem – Zahnarztpraxis Theurer

Frisch, modern, viel Weißraum. Weiße Flächen im Wechsel mit Verläufen von
Hellblau zu Weiß, Überschriften in Praxisblau, eine klare Hierarchie über die
Schriftgröße. Alle Werte sind als CSS-Variablen in
`public/assets/css/main.css` (Abschnitt „Tokens“) hinterlegt.

## Farben

| Token | Wert | Rolle | Kontrast auf Weiß |
|---|---|---|---|
| `--c-blue` | `#0087cb` | Praxisblau (Marke): große Schrift ab 24 px, Icons, Telefonnummer, Fokusrahmen | 3,9 : 1 |
| `--c-sky` | `#a3cbeb` | Himmelblau (Marke): Akzentflächen | 1,7 : 1 (nur Fläche) |
| `--c-silver` | `#b5bfc5` | Silbergrau (Marke): Status „geschlossen“, Zahn-Grafik | 1,9 : 1 (nur Fläche) |
| `--c-blue-ink` | `#00649a` | Abgeleitet: Links, Buttons, kleine blaue Schrift | 6,4 : 1 (auf `--c-grad-top` 5,2 : 1) |
| `--c-blue-deep` | `#00517a` | Abgeleitet: Hover und aktiv | 8,5 : 1 |
| `--c-line-strong` | `#0087cb` | Dunkle Linien (Praxisblau), immer 1 px | 3,9 : 1 |
| `--c-line` | `#0087cb` mit 50 % Deckkraft | Helle Linien, immer 1 px | – |
| `--c-grad-top` | `#daeaf7` | Start der Verlaufsflächen (Himmelblau mit 60 % Weiß) | Praxisblau darauf 3,2 : 1 |
| `--c-sky-50` | `#edf5fb` | Kacheln hinter den Porträts (Zahnärztin, Team), Bühne hinter dem Teamfoto im Hero | – |
| `--c-ink` | `#1a2933` | Auszeichnungen, Rollen, Tabellenköpfe | 14,9 : 1 |
| `--c-text` | `#33434d` | Fließtext | 10,2 : 1 |
| `--c-muted` | `#56646d` | Nebeninformationen | 6,1 : 1 |

Praxisblau `#0087cb` erreicht auf Weiß 3,9 : 1. Das genügt WCAG AA nur für
große Schrift. Für Buttons, Links und kleine blaue Texte gibt es deshalb das
abgeleitete Tiefblau `#00649a` im gleichen Farbton. Es ist so dunkel gewählt
(bis 02.11.2026: `#006da3`), dass kleine blaue Texte auch auf dem Hellblau der
Verläufe mit der Zahn-Grafik darüber noch 4,5 : 1 erreichen.

**Ausnahme:** Das Grafitecture-Feld ganz unten in Impressum und Datenschutz
behält Farben und Größe der Agentur (Lime `#dafd55`, Schrift `#435960`, Linie
Weiß; höchstens 25,2 rem breit). Es kommt unverändert aus
`kit/grafitecture-credit/` und folgt nicht den Tokens dieser Website.

## Überschriften und Flächen

- **Überschriften blau:** h1–h4 (ab 24 px) in Praxisblau `#0087cb`, kleinere
  Überschriften (h5, h6, Namen, Listentitel) im dunkleren `#00649a`, damit auch
  sie AA erfüllen.
- **Flächen im Wechsel:** Verlauf `--c-grad-top` → Weiß (von oben nach unten),
  dazwischen weiße Abschnitte. Der Hero-Verlauf ist umgedreht (oben Weiß,
  unten Hellblau). Reihenfolge der Startseite: Hero + Auf einen
  Blick (Verlauf) · Frau Theurer (weiß) · Leistungen (Verlauf) · Team (weiß) ·
  Praxis (Verlauf) · Anfahrt (weiß) · Kontakt (Verlauf) · Fußzeile (weiß mit
  Zahn-Grafik). Der Verlaufsstart ist so gewählt, dass Praxisblau darauf noch
  3,2 : 1 erreicht.
- **Unterseiten** (Impressum, Datenschutz, 404): Der Kopf mit der Überschrift
  hat wie der Hero den umgedrehten Verlauf (oben Weiß, unten Hellblau), der
  Text darunter steht auf Weiß.
- **Zahn-Grafik** (Silbergrau mit höchstens 30 % Deckkraft), mittig,
  mindestens 60 rem breit:
  - **Startseite, mitwandernd** (`.intro__tooth`, `zahn-schwebend-1920`):
    beginnt 2,5 rem (40 px) unter der Kopfzeile (um `--header-h` + 2,5 rem
    versetzt), bleibt beim Scrollen fest im Fenster und blendet bis zum
    Seitenende aus: Deckkraft
    = (1 − Scrollfortschritt)^1,5 (`TOOTH_FADE` in `main.js`). Sie liegt
    über den Flächen und Verläufen der Abschnitte, aber hinter allen
    Inhalten (`main .wrap` und `.site-footer .wrap` mit `z-index: 1`).
    Ohne JavaScript und bei „Bewegung reduzieren“ steht sie fest oben im
    Hero. Die Grafik ist reines Silbergrau `--c-silver` mit Transparenz
    (`tools/zahn-schwebend.cjs`), damit sie auf Hellblau ohne weißen
    Schleier ausläuft.
  - **Fußzeile** (`zahn-hintergrund-1920`): auf Weiß, oben angesetzt.
  - Kontrast: an jeder Scrollposition gemessen (390, 768, 1024, 1440 px),
    alle Texte halten WCAG AA. Die Kurve 1,5 hält blaue Überschriften auf
    `--c-grad-top` über 3 : 1, das Tiefblau `#00649a` kleine Texte über
    4,5 : 1. Nachmessung 03.11.2026 nach der Verschiebung um 40 px:
    unverändert gegenüber vorher; knappste Stelle ist die Überschrift
    „Leistungen“ bei 768–1024 px mit 2,99 : 1 (vorher ebenso).

## Logo und Kopfzeile

- Logo in Kopf- und Fußzeile immer gleich groß: `--logo-h`, fluide von
  4,25 rem (360 px) bis 6 rem (1440 px).
- Die Kopfzeile ist oben transparent und bleibt beim Scrollen immer oben
  angeheftet (dann mit heller, leicht transparenter Fläche und feiner Linie).
  Das Logo schrumpft nie.
- **Telefonnummer nur einmal im Bild:** Am Desktop (ab `64em`) steht die
  Nummer auf der Startseite im Dreierblock des Hero. Solange er sichtbar ist,
  ist der Telefon-Button der Kopfzeile ausgeblendet; er klappt weich auf,
  sobald der Block aus dem Bild scrollt. Unterseiten zeigen den Telefon-Button
  immer. Mobil und auf dem Tablet (unter `64em`) gibt es keinen Dreierblock;
  dort ist die Schnellkontakt-Leiste immer sichtbar (seit 25.11.2026).
- Navigationspunkte (Kopf- und Fußzeile): 16 px, keine Unterstreichung, kein
  Rahmen. Eine Fläche mit Verlauf (Rundung 2 px) erscheint nur bei
  Mouseover (`#c8e0f3` → `#edf5fb`) und beim aktiven Punkt
  (Himmelblau `#a3cbeb` → `#daeaf7`).
- **Sprachumschalter** (`.lang-switch`, eingeführt 05.11.2026): ein leiser
  Link auf die andere Sprache – „EN“ auf deutschen, „DE“ auf englischen
  Seiten – mit Globus-Symbol (`#i-globe`, 1,125 rem, Praxisblau, Strich
  1,5). Schrift wie die Navigationspunkte (16 px, Gewicht 500, `--c-ink`,
  Laufweite 0,04 em), ohne Rahmen; Fläche nur bei Mouseover wie in der
  Navigation. Immer in der Kopfzeile sichtbar, im Quelltext direkt nach dem
  Logo: mobil vor dem Menü-Button (Abstand `--space-2xs`, Höhe 2,75 rem),
  ab `64em` vor der Navigation, abgesetzt durch eine helle Linie
  (`--c-line`, 1 px, halbe Höhe). Unter `22.5em` (360 px) nur das Kürzel ohne
  Globus, engere Abstände. In der Fußzeile zusätzlich als letzter Punkt
  „English“ bzw. „Deutsch“. Screenreader hören „EN – English version“ bzw.
  „DE – Deutsche Fassung“ in der jeweiligen Sprache (`lang`, `hreflang`).
- **Menü-Button** (mobil, unter `64em`; seit 05.11.2026 ohne Wort): nur das
  Hamburger-Symbol (`#i-menu`, 1,25 rem), geöffnet das Schließen-Kreuz
  (`#i-close`), in einem weißen Kreis von 2,75 rem (44 px, Touch) mit heller
  Linie `--c-line`, bei Mouseover dunkle Linie `--c-line-strong`. Die
  Bezeichnung „Menü“/„Schließen“ bzw. „Menu“/„Close“ steht unsichtbar für
  Screenreader (`.nav__toggle-label`, Text aus `TEXT` in `main.js`).

## Schrift

Corporate S (Light 300 für Überschriften, Regular 400 für Text, Demi/Bold für
Auszeichnungen). Ersatzschrift: Source Sans 3, selbst gehostet.

## Typo-Skala: Perfect Fourth (1,333), fluide

Die Werte wachsen stufenlos mit der Fensterbreite (`clamp()`): bei 360 px gilt
eine Minor Third (1,2), ab 1440 px die volle Perfect Fourth. So passen lange
deutsche Wörter wie „Zahngesundheit“ auch auf kleine Displays.

| Stufe | Element | 360 px | ab 1440 px | CSS |
|---|---|---|---|---|
| `--step-6` | h1 | 2,986 rem | 5,61 rem (`--step-6-max`) | `clamp(2.986rem, 2.111rem + 3.887vw, var(--step-6-max))` |
| `--step-5` | h2 | 2,488 rem | 4,209 rem | `clamp(2.488rem, 1.914rem + 2.55vw, 4.209rem)` |
| `--step-4` | h3 | 2,074 rem | 3,157 rem | `clamp(2.074rem, 1.713rem + 1.604vw, 3.157rem)` |
| `--step-3` | h4 | 1,728 rem | 2,369 rem | `clamp(1.728rem, 1.514rem + 0.9496vw, 2.369rem)` |
| `--step-2` | h5 | 1,44 rem | 1,777 rem | `clamp(1.44rem, 1.328rem + 0.4993vw, 1.777rem)` |
| `--step-1` | h6, Lead | 1,2 rem | 1,333 rem | `clamp(1.2rem, 1.156rem + 0.197vw, 1.333rem)` |
| `--step-0` | p | 1 rem | 1 rem | `1rem` |
| `--step-n1` | small | 0,833 rem | 0,75 rem | `clamp(0.75rem, 0.8607rem - 0.123vw, 0.833rem)` |
| `--step-n2` | xs | 0,694 rem | 0,563 rem | `clamp(0.563rem, 0.7377rem - 0.1941vw, 0.694rem)` |

Kleine Stufen werden auf dem Smartphone größer statt kleiner: 12 px sind am
Desktop vertretbar, auf dem Handy für ältere Patienten nicht. `xs` ist
definiert, wird für lesbare Inhalte aber bewusst nicht eingesetzt.

Ausnahme Hero-Überschrift auf Smartphone und Tablet (unter `64em`): so groß
wie möglich, aber nie größer, als Überschrift, Einleitungstext und Teamfoto
zusammen in den ersten Bildschirm passen (Details unter „Teamfoto im Hero“).
Bei genug Höhe füllt das längste Wort „Zahngesundheit,“ (6,53 em) die Breite
der Spalte (`14.5cqi`, höchstens `--step-6-max`, 5,61 rem), die englische
Fassung hat dann dieselbe Größe.

Semantik und Optik sind getrennt: `.t-h1` … `.t-h6` geben jedem Element die
passende Größe, ohne die Überschriften-Hierarchie zu verbiegen.

## Abstände

Gleiche fluide Logik von 360 px bis 1440 px, z. B. `--space-s` 1 → 1,25 rem,
`--space-xl` 3 → 3,75 rem, `--space-3xl` 6 → 7,5 rem (Abstand zwischen
Abschnitten). Seitenrand `--gutter` 1,25 → 2,5 rem.

## Breakpoints

Inhaltsbasiert und in `em`, damit sie mitwachsen, wenn Nutzer die
Schriftgröße im Browser erhöhen.

| Breakpoint | ≈ px | Was passiert | Warum hier |
|---|---|---|---|
| Basis | < 480 | einspaltig, Schnellkontakt-Leiste unten (immer sichtbar), kein Dreierblock | Smartphones |
| `30em` | 480 | „Auf einen Blick“ zweispaltig | ab hier passen zwei kurze Infoblöcke nebeneinander |
| `48em` | 768 | Text und Bild nebeneinander, Team zweispaltig, Galerie als Raster, Instagram-Kacheln mit Titel bei Mouseover | Textspalte erreicht ~ 45 Zeichen neben einem Bild |
| `64em` | 1024 | volle Navigation statt Menü, Schnellkontakt-Leiste entfällt, im Hero Dreierblock (Kacheln) statt Buttons, 12-Spalten-Raster, Team vierspaltig | Logo, Sprachumschalter, fünf Menüpunkte und Telefon-Button passen mit Reserve in eine Zeile (gemessen mit Source Sans 3: rund 290 von 960 px frei; Englisch kürzer) |
| `80em` | 1280 | Inhalt erreicht seine Maximalbreite (75 rem), Leistungen vierspaltig | darüber wachsen nur noch die Ränder |
| fluide Skala | 360–1440 | Schrift und Abstände wachsen stufenlos | volle Perfect Fourth auf gängigen Desktop-Breiten |

## Formen und Linien

- **Linien immer 1 px**, nur in zwei Farben: dunkle Linien Praxisblau `#0087cb`
  (`--c-line-strong`), helle Linien Praxisblau mit 50 % Deckkraft (`--c-line`).
  Dunkel: Linie unter den Leistungsgruppen, Rahmen des Ghost-Buttons,
  Hover-Rahmen (Dreierblock, Menü-Button). Hell: alle Trenner (Kopfzeile,
  Listen, Werdegang, Sprechzeiten, Kontaktwege, Fußzeile), Rahmen des
  Dreierblocks, der Hinweisboxen, des Menü-Buttons und der Karte, Hinweislinie
  links neben Notizen. Nicht betroffen: Fokusrahmen (3 px, Barrierefreiheit),
  Link-Unterstreichungen, Icons, die Karte selbst und das Grafitecture-Feld.
- Buttons: Pillenform (`--radius-pill`), Mindesthöhe 48 px (Touch)
- Schnellkontakt-Leiste (mobil und Tablet, < 1024 px): drei gleich breite
  Buttons Anrufen / WhatsApp / Anfahrt, Icon mittig über dem Text, Rundung
  `--radius-m`, Höhe 60 px; „Anrufen“ gefüllt in `--c-blue-ink`, die anderen
  auf `--c-sky-50`. Sie ist die Button-Version der drei Call to Actions des
  Hero und immer sichtbar (seit 25.11.2026; vorher tauchte sie ab, solange der
  Dreierblock im Bild war). Ab `48em` stehen die Buttons mittig (höchstens
  40 rem breit), die Fläche der Leiste geht über die volle Breite.
- Dreierblock im Hero (`.reach`): Telefon / WhatsApp / Anfahrt als drei
  gleich breite, kompakte Kacheln, bewusst zurückhaltend; die ganze Kachel ist
  ein Link. Aufbau: rundes Symbol (2,5 rem), Bezeichnung klein (`--step-n1`),
  Nummer bzw. Adresse in Tiefblau, Demi (`--step-0`, ab 64em `--step-1`),
  Hinweis klein (`--step-n1`). Alle drei weiß mit heller Linie
  `--c-line`, Hover dunkle Linie `--c-line-strong` auf `--c-sky-25`, Rundung
  `--radius-m`. Das Telefon ist nur über sein gefülltes Symbol
  (`--c-blue-ink`) hervorgehoben und zeigt den Live-Status der Sprechzeiten.
  Nur am Desktop (ab `64em`), dort nebeneinander; darunter ausgeblendet
  (samt der versteckten Überschrift `.reach-title`), weil dort die
  Schnellkontakt-Leiste die drei Wege als Buttons zeigt.
- Fotos: `--radius-m` (0,875 rem)
- Porträts (Frau Theurer, Team): vollflächige Kachel `--c-sky-50` hinter dem
  freigestellten Foto, Rundung `--radius-m` an allen Ecken
- Bühne hinter dem Teamfoto im Hero: `--c-sky-50`, beginnt bei 26 % der
  Bildhöhe, oben `--radius-l` (1,75 rem), unten gerade (mobil randlos)
- Gliederung über feine Linien (`--c-line`), nicht über Karten mit Schatten
- Hinweisboxen in Rechtstexten (`.callout`): weiße Fläche, helle Linie
  `--c-line`, Rundung `--radius-m`
- Fachgesellschaften (`.societies`): Logo (4,5 rem breit, Graustufen, 85 %
  Deckkraft, bei Hover 100 %) links, rechts voller Name (Demi, `--c-ink`) und
  eine Zeile Beschreibung (`--step-n1`, `--c-muted`); die ganze Zeile ist ein
  Link in neuem Fenster. Mobil untereinander, ab `48em` zweispaltig.

## Bildsprache

Freigestellte Porträts von Frau Theurer und dem Team stehen auf
vollflächigen hellblauen Kacheln (`--c-sky-50`). Das Teamfoto im Hero steht
auf einer Bühne in derselben Farbe; die Köpfe ragen über deren Oberkante.
Praxisfotos hell, ohne Filter. Die Anfahrtskarte ist eine eigene Grafik in den
Hausfarben (Daten: OpenStreetMap).

**Leistungs-Icons** (Vorsorge, Zähne erhalten, Zahnersatz, Ästhetik): eigene
Zeichnungen auf Basis derselben Zahnform – Schild mit Zahn, Zahn mit Herz,
Krone auf Implantat, Zahn mit Glanz. **Keine Linien, nur Flächen mit
Verläufen:** Kreis mit Verlauf Weiß → `--c-sky-50` (ohne Rand); die blauen
Formen teilen sich einen durchgehenden Verlauf Himmelblau (oben links) →
aufgehelltes Praxisblau (unten rechts; 60 % Praxisblau, 40 % Himmelblau); Innenformen (Zahn im Schild, Herz, Glanz) sind
helle Aussparungen mit Verlauf Weiß → `--c-sky-50`; das Implantat-Gewinde
entsteht aus Lücken zwischen den Flächen. Größe 4 rem, ab `64em` 4,5 rem,
über der Gruppenüberschrift. Die Symbole stehen im Sprite von `index.html`
(`#si-…`); die Verlaufsstopps bekommen ihre Farben über Klassen
(`.si-stop-*`) aus den Tokens, weil die CSP keine Inline-Styles erlaubt.

**Hero = genau ein Bildschirm (seit 25.11.2026, Wunsch Martin).** Auf allen
Geräten füllen Kopfzeile (Logo, Navigation), Überschrift, Einleitungstext,
Teamfoto und die drei Call to Actions (Telefon, WhatsApp, Anfahrt) zusammen
den ersten Bildschirm (`100svh`). Mobil und auf dem Tablet (unter `64em`)
sind die Call to Actions die Buttons der Schnellkontakt-Leiste, am Desktop
die Kacheln des Dreierblocks.

**Smartphone und Tablet (unter `64em`):** Das Teamfoto steht randlos unten im
ersten Bildschirm, direkt auf der Schnellkontakt-Leiste. Darüber stehen
Überschrift und Einleitungstext (Abstand `--space-m`), gemeinsam senkrecht
mittig im freien Raum (Raster: Luft | Überschrift | Einleitung | Luft |
Teamfoto). Das Raster ist genau `100svh` minus Kopfzeile, Abstand oben
(`--space-m`) und Leiste (`--action-bar-h`, 4,875 rem, plus
Sicherheitsabstand unten) hoch. Abstände darin: Überschrift → Text
`--space-m`, Text → Teamfoto mindestens `--space-m`. Die Teamfoto-Zeile
wächst bis zur natürlichen Größe des randlosen Fotos (`34.375vw`) und
schrumpft nur, wenn der Platz nicht reicht (Querformat), wie am Desktop:
erst unten beschnitten, dann schmaler (siehe unten).

Die Überschrift bekommt die Höhe, die nach Text und Teamfoto übrig bleibt
(rein in CSS, `@supports` mit `svh` und `cqi`). Zwei Formen, die größere
gewinnt (auf dem Tablet ab `48em` nur Form B):

| Form | Deutsch | Englisch | Größe |
|---|---|---|---|
| A volle Breite | 4 Zeilen: „Für Ihre / Zahngesundheit, / hier bei uns / in Oldendorf.“ | 3 Zeilen: „For your dental / health, right here / in Oldendorf.“ | `14.5cqi`, kleiner wenn die Höhe nicht reicht |
| B zwei Zeilen | „Für Ihre Zahngesundheit, / hier bei uns in Oldendorf.“ | „For your dental health, / right here in Oldendorf.“ | höchstens Spalte ÷ 9,75 (DE) bzw. ÷ 9 (EN), höchstens `--step-6-max` |

Untergrenze `--step-3`. Deutsch bricht jede Hälfte für sich um (`span` als
Block) und nie am weichen Trennstrich (`hyphens: none`), sonst entstünde
„Für Ihre Zahn-/gesundheit,“. Gerechnet wird mit der Zeilenzahl des
Einleitungstextes: Smartphone 3 Zeilen (30 rem breit), unter 375 px (Deutsch)
bzw. 360 px (Englisch) 4 Zeilen (gemessen: unter 369 px bzw. 346 px);
Tablet 2 Zeilen (34 rem breit). Beispiele (Deutsch, gemessen mit Source
Sans 3 am 25.11.2026): 390 × 664 px Form A mit 48 px, 375 × 548 px Form B mit
34 px, 430 × 746 px Form A mit 56 px (volle Größe), 768 × 1024 px Form B mit
73 px (Foto 768 × 264 px), 834 × 1194 px Form B mit 80 px, 1023 × 768 px
Form B mit 41 px. Bei Änderungen an Überschrift, Einleitung, Teamfoto oder
Abständen die Werte in `main.css` prüfen.

**Querformat auf dem Smartphone** (unter `64em`, Querformat, unter 600 px
hoch): Die Überschrift läuft als ein Satz (meist eine Zeile), Größe
`max(--step-1, min(Spalte ÷ 20 (DE) bzw. ÷ 18 (EN), 8svh))`; Abstand oben
`clamp(--space-2xs, 3svh, --space-m)`, Abstände zum Text und zum Foto
`--space-xs`, Einleitung 34 rem breit; das Teamfoto bekommt den Rest
(mindestens 3 rem, Köpfe ganz). Beispiele: 844 × 390 px Überschrift 31 px,
Foto 357 × 76 px; 667 × 375 px 30 px, Foto 326 × 69 px. Passt ab etwa
360 px Bildschirmhöhe; darunter ragt das Foto unter die Leiste.

**Desktop (ab `64em`):** Überschrift, Einleitungstext, Teamfoto und darunter
der Dreierblock stehen zusammen im ersten Bildschirm. Das Raster ist
mindestens `100svh` minus Kopfzeile und Abstände hoch; das Teamfoto bekommt
die übrige Höhe (Zeile `1fr`) und steht darin mittig.

**Teamfoto (alle Breiten):** Die Abbildung ist ein Größen-Container; das
Foto wird höchstens so groß wie die Spalte breit ist (Spaltenbreite ×
550/1600). Wird es niedriger, wird es zuerst unten beschnitten (bis 62 % der
Bildhöhe sichtbar, Ausschnitt `object-position: 50% 20%`, die Köpfe bleiben
ganz), erst dann schmaler; es steht mittig auf der hellblauen Bühne, die
immer über die volle Breite geht (Oberkante auf 26 % der unbeschnittenen
Bildhöhe; unter `64em` randlos ohne Rundung).
Auf flachen Desktop-Bildschirmen schrumpfen Überschrift und Abstände mit:
Überschrift `min(var(--step-6), 9svh)`, Abstand oben
`clamp(var(--space-s), 4svh, var(--space-xl))`, Abstände dazwischen und
unten `clamp(var(--space-s), 3.5svh, var(--space-l))`; unter 720 px Höhe
(`44.99em`) haben die Kacheln des Dreierblocks weniger Innenabstand
(`--space-xs`). Beispiele (gemessen am 25.11.2026): 1440 × 790 px Foto
992 × 211 px, 1366 × 625 px 561 × 120 px, 1920 × 950 px 1200 × 313 px,
1024 × 600 px 549 × 117 px. Passt ab etwa 580 px Bildschirmhöhe; darunter
ragt der Dreierblock knapp unter den Rand. Ohne `svh`/Container-Einheiten
bleibt die alte Reihenfolge (Desktop: Dreierblock über dem Teamfoto).

## Weihnachtsbalken (Dezember 2026)

Wunsch Martin (01.12.2026): Kopfbereich weihnachtlich, ein Balken mit
hängenden Weihnachtselementen, alles im Praxisblau; live bis 26.12.2026,
24:00 Uhr. Die erste Fassung hatte in der Mitte eine große Kugel mit dem Logo;
auf Martins Wunsch noch am selben Tag ohne Logo und so groß wie die anderen
Anhänger.

- **Aufbau:** Tannengirlande über die volle Breite (Band und Zweige in
  Praxisblau, hintere Zweige in Himmelblau), darunter an gepunkteten Fäden
  Glocke, Geschenk, Schneeflocke, Tanne, Kugel mit Punktring und Stern (Mitte),
  Zahn, Stern, Socke und kleine Kugel mit Zickzackband – alle gleich groß
  (46–48 `--u`), eigene Zeichnungen; Smartphone ohne Schneeflocke und Tanne.
  Die Anhänger schaukeln sanft (nur bei
  `prefers-reduced-motion: no-preference`).
- **Lage:** als eigener Balken über der Kopfzeile auf allen Seiten mit
  Kopfzeile. Er scrollt weg, die Kopfzeile bleibt angeheftet. Weißer Grund.
  Dekorativ (`aria-hidden`), keine Links.
- **Höhe** `--banner-h` (Token in `main.css`, sonst `0px`): Smartphone
  `clamp(5.25rem, 13svh, 6.5rem)`, ab `48em` `clamp(6rem, 13svh, 8rem)`, ab
  `64em` `clamp(4.5rem, 11svh, 7.5rem)`. Alle Maße der Anhänger in
  `--u` = 1/100 der Balkenhöhe.
- **Hero = ein Bildschirm bleibt:** Der Hero zieht `--banner-h` ab
  (`--hero-chrome` mobil, `min-height` am Desktop). Balken, Kopfzeile und Hero
  füllen zusammen den ersten Bildschirm; Überschrift und Teamfoto werden dafür
  kleiner (z. B. 1440 × 790: Foto 124 statt 211 px hoch; 390 × 664:
  Überschrift Form B statt Form A). Die mitwandernde Zahn-Grafik beginnt um
  die Balkenhöhe tiefer.
- **Schneefall** (Wunsch Martin, 01.12.2026: „von oben schneit es, dezent“):
  32 weiße Flocken (Smartphone 18), abwechselnd Kristalle (`flocke.svg`,
  0,9–1,4 rem, mit zarter himmelblauer Kontur, damit sie auch auf Weiß zu sehen
  sind) und weiche Punkte (0,4–0,6 rem). Sie fallen langsam (16–30 s pro
  Bildschirmhöhe) und pendeln leicht seitlich. Ebene fest im Fenster
  (`.xmas-snow`, am Ende von `<body>`, `z-index: 0`): über Flächen und
  Verläufen, aber hinter Text, Fotos, Kopfzeile und Balken. Nur im
  Weihnachtszeitraum und bei `prefers-reduced-motion: no-preference`.
- **Ohne Balken und Schnee:** Querformat auf Smartphones (unter 600 px hoch,
  nur der Balken entfällt), hoher Kontrast (`forced-colors`), Druck, ohne
  JavaScript.
- **Zeitsteuerung:** `assets/js/weihnachten.js` (im `<head>` ohne `defer`,
  damit nichts springt) setzt `.is-xmas` an `<html>` vom 01.12.2026, 00:00 Uhr
  bis 26.12.2026, 24:00 Uhr (MEZ). Danach ist die Seite pixelgleich wie ohne
  Balken (geprüft 390, 1024, 1440 px). Für ein anderes Jahr nur die beiden
  Daten dort ändern. Stile: `assets/css/weihnachten.css`; Grafiken:
  `node tools/weihnachten.cjs` → `assets/img/weihnachten/`.

## Instagram-Kacheln und Link-Seite

**Kacheln** (`.insta`, im Abschnitt Praxis der Startseite, Anker `#instagram`):
Überschrift `.t-h3`, Profil-Chip (rundes Profilbild 3,5 rem mit heller Linie,
Handle Demi `--c-ink`, Zusatz `--step-n1` `--c-muted`), ein Satz, Ghost-Button
„Auf Instagram folgen“ mit Kamera-Symbol (`#i-instagram`) und ein kleiner
Datenschutzhinweis (`--step-n1`, `--c-muted`). Darunter bzw. daneben das Raster:
3 Spalten, Kacheln im Format 3:4 wie das Instagram-Profilraster, Typ-Symbol
oben rechts (`#i-stack` Karussell, `#i-reel` Reel) in einem Kreis aus
`--c-ink` mit 45 % Deckkraft.

| Breite | Raster |
|---|---|
| Basis (< 30em) | randlos über die volle Breite wie in der App, Abstand 2 px, keine Rundung, kein Titel |
| ab `30em` | im Satzspiegel, Abstand `--space-3xs`, Rundung `--radius-s` |
| ab `48em` | Abstand `--space-2xs`, Rundung `--radius-m`; Titel des Beitrags bei Mouseover und Tastaturfokus (Verlauf aus `--c-ink`, Schrift weiß, Demi) |
| ab `64em` | 12er-Raster: Text links (4 Spalten, beim Scrollen angeheftet), Kacheln rechts (8 Spalten), Abstand `--space-xs` |
| ab `80em` | Abstand `--space-s` |

Die Bilder sind eigene Dateien (AVIF/WebP, 360 und 720 px), keine
Einbettung. Druck: Raster ausgeblendet.

**Link-Seite** (`/instagram/`, `/en/instagram/`): Kopf wie die Rechtstexte
(Verlauf oben Weiß, unten Hellblau), mittig: Profilbild 5,5 rem, Überschrift,
Adresse, Live-Status der Sprechzeiten. Darunter höchstens 34 rem breit eine
Liste von Link-Kacheln (`.linkhub__item`: Symbol in Praxisblau, Titel Demi,
Unterzeile `--step-n1`, helle Linie, `--radius-m`, Mindesthöhe 4 rem;
Mouseover dunkle Linie auf `--c-sky-25`). „Anrufen“ ist gefüllt in
`--c-blue-ink`. Ganz unten Impressum · Datenschutz.

## Barrierefreiheit

- Textkontraste nach WCAG AA (automatisch geprüft, 0 Fehler)
- sichtbarer Fokusrahmen, Skip-Link, Tastaturbedienung der Navigation
- Bewegungen nur bei `prefers-reduced-motion: no-preference`
- Telefon, WhatsApp und Anfahrt auf Handy und Tablet jederzeit mit einem Tipp
  erreichbar (Schnellkontakt-Leiste, immer sichtbar)
- Externe Links öffnen immer in einem neuen Fenster (`target="_blank"
  rel="noopener"`); Screenreader hören über `aria-describedby` den Hinweis
  „öffnet in neuem Fenster“ bzw. „opens in a new window“ (versteckter Text
  `#hinweis-neues-fenster` je Seite)
- Zwei Sprachen (`/` Deutsch, `/en/` Englisch): jede Seite mit `lang`,
  `hreflang` und Sprachumschalter; keine automatische Weiterleitung nach
  Browsersprache, nichts wird gespeichert

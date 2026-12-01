/*
 * Weihnachtsbalken (assets/css/weihnachten.css): zeitgesteuert.
 * Setzt .is-xmas an <html>, solange der Zeitraum läuft. Wird im <head> ohne
 * defer geladen, damit der Balken ohne Flackern und ohne Springen erscheint.
 * Zeitraum in deutscher Zeit (MEZ = UTC+1):
 *   ab   Dienstag, 01.12.2026, 00:00 Uhr
 *   bis  Samstag,  26.12.2026, 24:00 Uhr (= 27.12.2026, 00:00 Uhr)
 * Für ein anderes Jahr nur die beiden Daten anpassen.
 */
(function () {
  'use strict';
  var START = Date.UTC(2026, 10, 30, 23, 0); // 01.12.2026, 00:00 MEZ
  var END = Date.UTC(2026, 11, 26, 23, 0);   // 26.12.2026, 24:00 MEZ
  var now = Date.now();
  if (now >= START && now < END) {
    document.documentElement.classList.add('is-xmas');
  }
})();

# LernBlatt

Lern-App für Kinder im Duolingo-Stil: Themen wie im Schulbuch, drei Stufen pro Thema (Basis, Training, Extra), Sterne, Tagesserie und Familien-Liga.

Aktueller Inhalt:

- **Mathe Klasse 4** nach *MiniMax 4* (Klett), 12 Themen
- **Mathe Klasse 7** nach *Lambacher Schweizer 7, G9 NRW* (Klett), 33 Themen
- **Französisch Klasse 9** angelehnt an *À plus ! 3* (Cornelsen), 20 Themen nach Unités und Volets, mit eigener Konjugations-Engine
- **Mathe Klasse 9** nach *Lambacher Schweizer 9, G9 NRW* (Klett), 29 Themen

Jedes Profil hat eine Klasse; pro Klasse können später mehrere Fächer dazukommen. Die Aufgaben werden bei jeder Lektion neu erzeugt.

## Auf iPhone oder iPad installieren

1. Die App-Adresse in **Safari** öffnen: <https://pacermkn.github.io/lernblatt/>
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen und bestätigen.

Die App startet dann vom Home-Bildschirm im Vollbild und funktioniert auch offline. Updates kommen automatisch beim nächsten Öffnen.

**Wichtig:** Profile und Lernstand werden auf dem jeweiligen Gerät gespeichert. Wird das App-Symbol vom Home-Bildschirm gelöscht, ist auch der Lernstand auf diesem Gerät weg.

## Punkte und Belohnungen

- Bestandene Lektion: Basis 20, Training 22, Extra 24 XP. Jede Stufe gibt einen Stern: 1× gelöst Bronze, 2× Silber, 3× Gold. Erst nach Gold zählt weiteres Lösen als Wiederholung (15 XP). Nicht bestanden: 5 XP. Lektionen von vor der Einführung der Sternfarben zählen als Bronze. Abzeichen-Kategorie Goldsterne (1, 5, 10, 25, 50, 100).
- Tagesbonus: 2. Lektion am Tag +5, 3. Lektion +10.
- Tagesziel: 60 XP. Jedes erreichte Tagesziel gibt 1 Diamant, jedes Abzeichen 3 Diamanten.
- Wochensieg: Wer in einer abgeschlossenen Woche (Mo–So) die meisten XP hat, bekommt 1 Diamant (bei Gleichstand alle Besten; mindestens zwei Profile müssen geübt haben). Wochensiege sind eine eigene Abzeichen-Kategorie (1, 3, 5, 10, 25). Die Liga zeigt Sieger und Ergebnis der letzten Woche.
- Shop: Serienschutz (5, einer gratis, max. 2), +5 XP für alle Lektionen heute (3), doppelte XP heute (10).

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/curriculum.js` | Fächer, Klassen, Themen, Buchseiten |
| `js/generators.js` | Aufgabengeneratoren Klasse 4 |
| `js/gen7.js` | Aufgabengeneratoren Klasse 7 |
| `js/verbs-fr.js` | Konjugation Französisch (Präsens bis subjonctif) |
| `js/franz9.js` | Aufgaben Französisch Klasse 9 |
| `js/gen9.js` | Aufgabengeneratoren Klasse 9 (Dezimalzahlen, negative Zahlen, gerundete Ergebnisse) |
| `js/store.js` | Profile, XP, Tagesserie, Sterne (lokal gespeichert) |
| `js/app.js` | Bildschirme und Bedienung |
| `sw.js` | Offline-Fähigkeit |
| `tests/` | Automatische Prüfung aller Generatoren (`npm test`) |

Kein Build-Schritt nötig: Die Dateien werden direkt über GitHub Pages ausgeliefert.

## Geplant

- Arbeitsblatt fotografieren → passendes Thema finden (KI)
- Sync zwischen Geräten und geräteübergreifende Familien-Liga
- Weitere Themen (zweiter Teil MiniMax 4), weitere Klassen und Fächer

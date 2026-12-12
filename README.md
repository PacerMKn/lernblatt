# LernBlatt

Lern-App für Kinder im Duolingo-Stil: Themen wie im Schulbuch, drei Stufen pro Thema (Basis, Training, Extra), Sterne, Tagesserie und Familien-Liga.

Aktueller Inhalt: **Mathe Klasse 4**, Themen und Seitenzahlen nach dem Inhaltsverzeichnis von *MiniMax 4* (Klett). Die Aufgaben werden bei jeder Lektion neu erzeugt.

## Auf iPhone oder iPad installieren

1. Die App-Adresse in **Safari** öffnen: <https://pacermkn.github.io/lernblatt/>
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen und bestätigen.

Die App startet dann vom Home-Bildschirm im Vollbild und funktioniert auch offline. Updates kommen automatisch beim nächsten Öffnen.

**Wichtig:** Profile und Lernstand werden auf dem jeweiligen Gerät gespeichert. Wird das App-Symbol vom Home-Bildschirm gelöscht, ist auch der Lernstand auf diesem Gerät weg.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/curriculum.js` | Fächer, Klassen, Themen, Buchseiten |
| `js/generators.js` | Aufgabengeneratoren je Thema und Stufe |
| `js/store.js` | Profile, XP, Tagesserie, Sterne (lokal gespeichert) |
| `js/app.js` | Bildschirme und Bedienung |
| `sw.js` | Offline-Fähigkeit |
| `tests/` | Automatische Prüfung aller Generatoren (`npm test`) |

Kein Build-Schritt nötig: Die Dateien werden direkt über GitHub Pages ausgeliefert.

## Geplant

- Arbeitsblatt fotografieren → passendes Thema finden (KI)
- Sync zwischen Geräten und geräteübergreifende Familien-Liga
- Weitere Themen (zweiter Teil MiniMax 4), weitere Klassen und Fächer

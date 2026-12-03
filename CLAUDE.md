# it-trainer

**Zweck:** Lern-App, die Philip (IT-Einsteiger) IT und Programmieren von Grund auf beibringt – Staffeln mit Folgen
wie eine gute Doku, Schichten-Karte „Vom Sandkorn zur KI“. Live: https://it-trainer.pages.dev · Vorschau: https://vorschau.it-trainer.pages.dev
**Stack:** statische PWA ohne Backend/Framework/Build-Werkzeug (nur unser eigenes `werkzeuge/bauen.mjs`), offline per Service Worker, Cloudflare Pages.

## Aufbau
- `config.json` – alles Themenspezifische (Name, Farben, Stufen, Schichten, Staffelplan mit Folgen-IDs, Abschnitte, Regeln).
- `content/` – Inhalte (Markdown), Format für Nicht-Programmierer in `content/README.md`. **Inhalte und Code strikt getrennt.**
- `inhalt/` + `manifest.webmanifest` – ERZEUGT von `npm run bauen`. **Nie von Hand bearbeiten** (Test prüft).
- `js/kern/` – themenneutraler Kern (übernehmbar für bim-trainer, siehe `docs/kern.md`); `js/ui/` – Oberfläche, je Ansicht ein Modul;
  `js/sim/` – Simulatoren (lazy geladen, Schnittstelle `js/sim/README.md`); `js/app.js` – nur Start und Routing.
- `werkzeuge/lib/inhaltsformat.mjs` – Parser/Prüfer des Inhaltsformats.

## Regeln
- **Stabile IDs** (Folgen, Fragen, Karten, Übungen, Glossar): nie ändern/löschen – `tests/fixtures/ids.json`, neue mit `npm run ids-aufnehmen`.
  Speicherformat (`js/kern/speicher.js`, Schlüssel `ittrainer.v1`) nur mit Migration und **nach Rückfrage bei Philip**.
- **Format (Philip, 26.11.2026):** Jede Folge steht für sich (keine Bilder/Geschichten anderer Folgen, Fachwissen kurz neu erklären).
  Quiz und Karten gehören in den **Reiter Lernen**, nicht in die Folge; Folge endet mit „Auf den Punkt“.
- **Aufbau (Philip, 26.11.2026):** drei Reiter Start (nur Doku-Reihe: Schichten + Staffeln) · Lernen (schlicht: Staffel → Folgen,
  „X von Y sicher“, Unsicheres zuerst – keine Tagesrunde/Festigkeit/Fächer sichtbar) · Glossar; Zahnrad oben rechts für Einstellungen,
  Fortschritt, Neuigkeiten. Keine Lern-Elemente auf Start. Details: `content/README.md` → „Aufbau der App und Lernen“.
- Folgen-Status `entwurf → geprueft → freigegeben`. `geprueft` nur nach bestandenem **unabhängigem Faktencheck** (Subagent, der nicht
  geschrieben hat; Bericht in `docs/faktencheck/`). `freigegeben` erst bei bestandenem Check + grünen Tests. Live zeigt nur `freigegeben`.
- Scheitert ein Faktencheck **zweimal**: Philip nur fragen, wenn **grundsätzliche fachliche Fehler oder Verständnisprobleme** bleiben.
  Bleiben nur kleine Detailfehler (Jahreszahlen, Namen, Formulierungen): korrigieren, weiteren Durchgang laufen lassen, bei Bestehen
  selbst freigeben (Philip, 26.11.2026). Philip fragen außerdem bei Kosten/neuen Diensten, Gefahr für den Lernfortschritt,
  grundlegenden Konzept-/Formatänderungen. Alles andere selbst entscheiden und in `CHANGELOG.md` notieren.
- **Neue Staffel:** Vorlagen für Subagenten in `docs/auftraege/` (Folgen schreiben, Faktencheck, Karteikarten). Bewährt: mehrere
  Autoren parallel, Glossar in Einzeldateien sammeln und zusammenführen, Korrekturen an den Autor zurück, aus einem Worktree veröffentlichen.
- Routinearbeit (Karteikarten aus fertigem Text u. Ä.) an günstigeres Modell (Subagent `sonnet`/`haiku`); Konzept, Didaktik, Faktencheck mit dem starken.
- Mobile first, Tippflächen ≥ 44 px, kleinste Schrift 15 px; Farben nur über CSS-Variablen.
- Neue JS-Datei → `sw.js` (`APP_DATEIEN`); Test prüft. Sichtbare Änderung → `app.version` in `config.json` + Eintrag in `content/neuigkeiten.md`.
- Keine persönlichen Daten in Code/Commits; neutraler Git-Absender ist im Repo eingestellt.

## Befehle
- `npm run bauen` · `npm run pruefen` · `npm test` · `npm run oberflaeche` (Browser-Durchlauf lokal, Bilder: `-- --bilder /workspace/tmp/x`)
- `npm start` → http://127.0.0.1:8080 (nur im Container)
- Icons: `RESVG_ORDNER=/workspace/werkzeuge/resvg node werkzeuge/icons-erzeugen.mjs` (Stil: „it“ kleingeschrieben in Inter Tight SemiBold unten links auf Petrol, Philip 03.12.2026 – wie bim/nw; Text in der App bleibt Barlow; braucht auch `/workspace/werkzeuge/opentype` + `schriften/`)

## Veröffentlichen (ohne OK von Philip – Vereinbarung 26.11.2026)
1. Branch → committen → `./deploy.sh vorschau` (lädt hoch und prüft die Vorschau automatisch: Dateien/Links, Handy-Screenshots,
   Folgen durchklicken, Export/Import, offline). Bestanden → Merker `.git/vorschau-geprueft`.
2. `git switch main && git merge --ff-only <branch>` → `./deploy.sh live` (nur main, nur der geprüfte Commit) → `git push origin main`.
3. Push an Philip mit „Was ist neu“. Screenshots selbst ansehen (Automatik findet nicht alles).
- Phase 1 abgeschlossen; Format-Feedback (26.11.2026) ist in `content/README.md` → „Bilder, Grafiken und Mitmachen“ festgehalten:
  kein durchgehendes Bild, pro Thema das treffendste Alltagsbild, mehr interaktive Übungen, Stufen Grundlagen/Aufbau/Vertiefung, Abschlussprojekt.
- GitHub: privates Repo `philipauras/it-trainer` per Deploy-Key (eingerichtet; SSH-Befehl steht in `git config core.sshCommand` – einfach `git push`), nur Sicherung.
- Zugangsdaten `~/.claude/secrets/cloudflare.env` – nie anzeigen, nie `source`n.

---
id: cli-quickstart
sidebar_position: 4
description: Installieren Sie die Frenglish-CLI, melden Sie sich an und übersetzen Sie Ihre Lokalisierungsdateien über das Terminal. Diese Anleitung enthält Befehle, Optionen und Umgebungsvariablen.
slug: /CLI
---

# CLI-Schnellstart

## Einführung
Eine leistungsstarke Befehlszeilenschnittstelle zur Verwaltung von Übersetzungen mit Frenglish.ai. Mit diesem CLI-Tool können Sie Ihre Übersetzungsprojekte verwalten, Einstellungen konfigurieren und Übersetzungen für Ihre Lokalisierungsdateien erstellen – alles direkt im Terminal.

## Funktionen

- 🔐 Sichere Authentifizierung bei Frenglish.ai
- 📦 Projektverwaltung (neue Projekte erstellen oder bestehende verwenden)
- 🌍 Unterstützung mehrerer Sprachen
- 📂 Interaktive Verzeichnisnavigation zur Dateiauswahl
- ⚙️ Flexible Konfigurationsoptionen
- 🔄 Unterstützung vollständiger und inkrementeller Übersetzungen
- 🧪 Testmodus mit Unterstützung für simulierte Daten
- 💾 Dauerhafte lokale Speicherung der Konfiguration. Alle Änderungen an Ihrer Konfiguration und Ihren Projekten werden auch auf Frenglish.ai angezeigt.

## Installation

```bash
npm install -g @frenglish/cli
```

## Verwendung

### Grundlegende Befehle

```bash
# Login and initiate interactive translation flow
frenglish login

# Translate files based on .env setup
frenglish translate
```

## Interaktiver Ablauf
Wenn Sie `frenglish login` ausführen, werden Sie durch einen interaktiven Einrichtungs- und Übersetzungsprozess geführt:
1. **Authentifizierung**: Öffnet Ihren Browser für eine sichere Anmeldung
2. **Projektauswahl**: Erstellen Sie ein neues Projekt oder verwenden Sie ein bestehendes
3. **Konfiguration**: Richten Sie Ihre Übersetzungseinstellungen ein oder aktualisieren oder bestätigen Sie sie:
   - Projektname
   - Ausgangssprache
   - Zielsprachen
   - Übersetzungspfade
   - Übersetzungsregeln
4. **Übersetzung**: Möglichkeit, die Übersetzung sofort zu starten

## Lokale Konfiguration
Der interaktive CLI-Ablauf speichert Ihre Konfiguration in `frenglish.config.json` im Stammverzeichnis Ihres Projekts. Dazu gehören:
- Projektname
- Übersetzungspfade
- Spracheinstellungen
- Übersetzungsregeln

und mehr

## Befehlsbeispiele ohne den interaktiven Ablauf

```bash
# Basic translation with default settings
frenglish translate

# Translation with custom path
frenglish translate --path ./src/locales

# Full translation with custom configuration
frenglish translate --isFullTranslation --partialConfig '{"languages":["fr","es"]}'

# Translation using a configuration file
frenglish translate --partialConfig "./config.json"
```

### Übersetzungsoptionen
Beim Ausführen von `frenglish translate` können Sie die folgenden Optionen verwenden:

```bash
--apiKey <key>           # Frenglish API key (or set via FRENGLISH_API_KEY)
--path <path>           # Custom path for translation
--isFullTranslation     # Perform a full translation (overwrites existing translations)
--partialConfig <json>  # Partial config as JSON string or file path
```

#### Umgebungsvariablen \[OPTIONAL]
Diese benötigen Sie nur, wenn Sie `frenglish.config.json` nicht verwenden. Diese Datei wird von `frenglish login` im Stammverzeichnis Ihres Projekts erstellt, um Ihre Einstellungen zu speichern.

```bash
FRENGLISH_API_KEY=<your_api_key>
TRANSLATION_PATH=<path_to_source_files>
TRANSLATION_OUTPUT_PATH=<path_for_translated_files>
EXCLUDED_TRANSLATION_PATH=<json_array_of_excluded_paths>
```

## Support
Weitere Informationen finden Sie unter [https://www.frenglish.ai](https://www.frenglish.ai)
---
id: translationFilesManagement
sidebar_position: 2
description: Zwei Möglichkeiten, Ihre Sprachdateien für die automatische Übersetzung mit Frenglish zu organisieren, mit Beispielen für Ordnerstrukturen und Übersetzungspfade.
slug: /translation-files-management
---

# Übersetzungsdateien organisieren

## So strukturierst du deine Übersetzungsdateien für automatische Übersetzungen

### Option 1: ein Ordner pro Sprache

- Der Ordner für die Ausgangssprache sollte mit dem Sprachcode benannt werden (z. B. "en")
- Die Dateien im Ordner der Ausgangssprache sollten nur die zu übersetzenden Dateien enthalten
- Diese Dateien müssen nicht den Namen des Ausgangssprachen-Ordners enthalten (z. B. intro.md, about.json, contactUs.po)

**Beispiel für eine Verzeichnisstruktur**
- Die Übersetzungsdateien werden wie folgt organisiert. Der Übersetzungspfad für dieses Beispiel wäre `docs/locales/*`:

```plaintext
    docs/
    ├─ locales/
        ├─ en/
        │  ├─ common.json
        │  └─ about.json
        └─ fr/
           ├─ common.json
           └─ about.json
```

### Option 2: der Sprachcode in jedem Dateinamen

- Lege einen übergeordneten Ordner an, z. B. `locales`, `languages` oder einen anderen Namen, der darauf hinweist, dass alle Unterordner Übersetzungs-/Sprachdateien enthalten
- Benenne jede Datei mit dem Sprachcode im Dateinamen
- Dateien mit dem Code Ihrer Ausgangssprache dienen als Quelle und werden nicht verändert. Frenglish schreibt die Übersetzungen in die Dateien mit den Codes Ihrer Zielsprachen

**Beispiel für eine Verzeichnisstruktur**
- Die Übersetzungsdateien werden wie folgt organisiert. Der Übersetzungspfad für dieses Beispiel wäre `docs/locales/*`:

```plaintext
    docs/
    ├─ locales/
        ├─ en_common.json
        ├─ en_about.json
        ├─ fr_common.json
        └─ fr_about.json
```
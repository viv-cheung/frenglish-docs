---
id: translationFilesManagement
sidebar_position: 2
description: Zwei Möglichkeiten, Ihre Sprachdateien so zu organisieren, dass Frenglish sie automatisch übersetzen kann, mit Beispielen für Ordnerstrukturen und Übersetzungspfade.
slug: /translation-files-management
---

# Übersetzungsdateien organisieren

## So strukturieren Sie Ihre Übersetzungsdateien für automatische Übersetzungen

### Option 1: ein Ordner pro Sprache

- Der Ordner für die Ausgangssprache sollte nach dem Sprachcode benannt sein (z. B. „en“).
- Der Ordner für die Ausgangssprache sollte nur Dateien enthalten, die übersetzt werden müssen.
- Die Namen dieser Dateien müssen den Namen des Ausgangssprachenordners nicht enthalten (z. B. intro.md, about.json, contactUs.po).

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

- Verwenden Sie einen übergeordneten Ordner namens `locales`, `languages` oder einen anderen Namen, der erkennen lässt, dass alle darin enthaltenen Dateien Übersetzungs- oder Sprachdateien sind.
- Nehmen Sie den Sprachcode in jeden Dateinamen auf.
- Dateien mit dem Code Ihrer Ausgangssprache dienen als Quelle und werden nicht verändert. Frenglish übersetzt in die Dateien mit den Codes Ihrer Zielsprachen.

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
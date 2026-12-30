---
id: method-descriptions
sidebar_position: 2
description: Referenz für die Übersetzungsmethoden des Frenglish-SDKs mit Parametern, Rückgabewerten, Fehlern, Beispielen, Übersetzungsregeln und JSON-Schlüsselfiltern.
---

# SDK-Methodenreferenz

## Einführung
Das Frenglish-SDK ist ein leistungsstarkes Tool, mit dem Entwickler die automatische Übersetzung von Inhalten in ihre Anwendungen integrieren können. Es übernimmt den gesamten Übersetzungsprozess, vom Einreichen der Inhalte bis zum Abrufen der Übersetzungen. Dieses Dokument enthält ausführliche Informationen zur Verwendung der einzelnen SDK-Methoden.

## Installation
Installationsanweisungen finden Sie in der [Schnellstartanleitung](./quickstart.md#installation).

## Regeln und Schlüsselfilter \{#rules-and-key-filters}
Konfigurationsoptionen, die steuern, _was_ übersetzt wird und _wie_ die Übersetzung erfolgt, lassen sich in Regeln und Schlüsselfilter unterteilen. Sie können diese beim Aufruf von `translate()` oder `translateString()` über `partialConfig` übergeben oder im Dashboard Ihres Projekts festlegen.

### Übersetzungsregeln \{#translation-rules}

- **rules** (String, optional) – Allgemeine Anweisungen für die Übersetzung, z. B. zu Ton, Terminologie und Stil. Gelten für alle Zielsprachen, sofern sie nicht durch sprachspezifische Regeln überschrieben werden.
- **rulesPerLanguage** (Array aus `{ language, rules }`, optional) – Überschreibt Regeln für bestimmte Zielsprachen. Jeder Eintrag enthält einen Sprachcode (z. B. `"fr"`) und einen `rules`-String. Nützlich, wenn für eine Sprach- oder Regionsvariante ein anderer Stil oder eine andere Terminologie erforderlich ist.

Ein Beispiel zum Speichern von Regeln in Ihrem Projekt finden Sie unter [Regeln und Glossar](./rules-and-glossary.md#rules).

### Include- und Exclude-Filter (Schlüsselfilter) \{#include-and-exclude-filters-key-filters}
Schlüsselfilter steuern, welche **Schlüssel** in Ihrem JSON oder anderen strukturierten Inhalten zur Übersetzung gesendet werden. Sie werden auf den Schlüsselpfad angewendet, z. B. auf den Schlüssel `"title"` auf oberster Ebene oder einen verschachtelten Pfad wie `"meta.description"`.
-   **keyFilters** (Objekt oder `null`, optional):
    - **includeFilters** – Array von Mustern. Wenn das Array **nicht leer** ist, werden nur Schlüssel übersetzt, deren Pfad mit **mindestens einem** dieser Muster übereinstimmt. Alle anderen Schlüssel bleiben unverändert.
    - **excludeFilters** – Array von Mustern. Schlüssel, deren Pfad mit **einem** dieser Muster übereinstimmt, werden **nicht** übersetzt und bleiben in der Ausgangssprache.
    - Wenn `includeFilters` und `excludeFilters` jeweils entweder `null` oder leer sind, werden **alle** Schlüssel übersetzt (keine Filterung).
    - **Verhalten, wenn beide gesetzt sind:** Zuerst wird der Include-Filter angewendet, sodass nur übereinstimmende Schlüssel berücksichtigt werden. Anschließend entfernt der Exclude-Filter übereinstimmende Schlüssel aus dieser Auswahl. Ein Schlüssel wird also nur übersetzt, wenn sein Pfad mit keinem Exclude-Muster und, falls Include-Muster vorhanden sind, mit mindestens einem Include-Muster übereinstimmt.

-   **keyFiltersPerLanguage** (Array aus `{ language, keyFilters }`, optional) – Überschreibt Schlüsselfilter für einzelne Zielsprachen. Jeder Eintrag enthält einen Sprachcode und ein `keyFilters`-Objekt mit eigenen `includeFilters` und `excludeFilters`. Wenn Sie für eine Sprache keinen eigenen Filter festlegen, wird für sie der globale `keyFilters`-Wert verwendet.

**Musterformat:** Jedes Muster ist ein durch Punkte getrennter Schlüsselpfad, z. B. `title` oder `meta.description`. Der Schlüsselpfad eines Eintrags wird mit diesen Mustern abgeglichen. Ein Muster ohne `*` stimmt mit jedem Schlüsselpfad überein, der den Text des Musters enthält. So stimmt `id` auch mit `video` überein. Verwenden Sie `*`, um ganze Schlüssel abzugleichen: `*` steht für eine beliebige Anzahl von Schlüsseln oder Array-Positionen. So stimmt `*.id` mit `id` auf jeder Ebene überein und `meta.*` mit allem innerhalb von `meta`. Weitere Informationen finden Sie unter [JSON-Schlüsselfilter](./json-field-filters.md#pattern-syntax). Sie können nicht dasselbe Muster sowohl für Include als auch für Exclude verwenden.

**Typische Anwendungsfälle:**
- **Nur bestimmte Schlüssel einschließen:** Legen Sie in `includeFilters` Muster für die Schlüssel fest, die übersetzt werden sollen, z. B. `["title", "meta.label"]`. Alles andere bleibt unübersetzt.
- **Sensible oder von der Übersetzung auszunehmende Schlüssel ausschließen:** Legen Sie in `excludeFilters` Muster für Schlüssel fest, die nicht übersetzt werden dürfen, z. B. `["internalId", "code", "url"]`. Alle anderen Schlüssel werden übersetzt.
- **Unterschiedliche Schlüssel je Sprache:** Verwenden Sie `keyFiltersPerLanguage`, damit beispielsweise für eine Sprache nur ein Teil der Schlüssel und für eine andere alle Schlüssel übersetzt werden.

**Beispiel: Eingabe-JSON und Ausgabe mit Filtern**

Angenommen, die Ausgangssprache ist Englisch und Sie übersetzen ins Französische. Eingabe-JSON:

```json
{
  "id": "user-42",
  "title": "Welcome",
  "meta": {
    "label": "Home",
    "code": "H1"
  }
}
```

- **Mit `includeFilters: ["title", "meta.label"]`** — Nur diese Schlüsselpfade werden übersetzt; der Rest bleibt in der Ausgangssprache:

```json
{
  "id": "user-42",
  "title": "Bienvenue",
  "meta": {
    "label": "Accueil",
    "code": "H1"
  }
}
```

- **Mit `excludeFilters: ["id", "code"]`** — Alles wird übersetzt, außer Schlüsseln, deren Pfad `id` oder `code` enthält:

```json
{
  "id": "user-42",
  "title": "Bienvenue",
  "meta": {
    "label": "Accueil",
    "code": "H1"
  }
}
```

Sie können Schlüsselfilter beim Aufruf von `translate()` in `partialConfig` übergeben. Siehe die Parameter von [translate](#translate) und das Beispiel weiter unten in diesem Abschnitt.

## SDK-Methoden

### translate

```javascript
translate(content: string[], isFullTranslation?: boolean, filenames?: string[], partialConfig?: PartialConfiguration): Promise<RequestTranslationResponse>
```

Sendet Inhalte zur Übersetzung. Diese Methode übernimmt die regelmäßige Statusabfrage automatisch und gibt nach Abschluss die übersetzten Inhalte zurück.

#### Parameter:

- content: string\[] - Ein Array mit den zu übersetzenden Textinhalten. Jedes Element steht für einen separaten Inhalt.
- isFullTranslation: boolean (optional, Standardwert false) - Steuert das Übersetzungsverhalten:
  - Bei false (Standardwert): Optimiert die Übersetzung durch Prüfung bereits übersetzter Inhalte in der Datenbank. Nur neue oder geänderte Inhalte werden übersetzt, was Zeit und Kosten spart.
  - Bei true: Erzwingt eine vollständige Neuübersetzung aller Inhalte und ignoriert vorhandene Übersetzungen.
- filenames: string\[] (optional) - Ein Array mit Dateinamen, die den einzelnen Inhalten entsprechen. Dient dazu, Übersetzungen innerhalb Ihres Projekts nachzuverfolgen und zu identifizieren. Falls angegeben, muss das Array dieselbe Länge wie das content-Array haben. Die Dateinamen sollten Dateiendungen enthalten, z. B. .json.
- partialConfig: PartialConfiguration (optional) - Überschreibt die Standardkonfiguration für diese Übersetzung. Wichtigste Optionen:
  - **originLanguage**, **languages** – Sprachcodes für Ausgangs- und Zielsprachen.
  - **rules**, **rulesPerLanguage** – Übersetzungsregeln (siehe [Regeln und Schlüsselfilter](#rules-and-key-filters)).
  - **keyFilters** – `{ includeFilters: string[], excludeFilters: string[] } | null`, um Schlüssel in die Übersetzung einzuschließen oder davon auszuschließen (siehe [Include- und Exclude-Filter](#include-and-exclude-filters-key-filters)).
  - **keyFiltersPerLanguage** – Sprachspezifische Überschreibungen für Schlüsselfilter (siehe [Include- und Exclude-Filter](#include-and-exclude-filters-key-filters)).
  - **autoMergeToBaseBranch** – Einstellung für das automatische Zusammenführen.

#### Rückgabe:
Ein Promise, das bei erfolgreichem Abschluss ein RequestTranslationResponse-Objekt mit folgenden Eigenschaften liefert:
- translationId: number - Eindeutige Kennung der Übersetzungsanfrage.
- content?: TranslationResponse\[] - Array von TranslationResponse-Objekten, die jeweils übersetzte Inhalte für eine bestimmte Sprache enthalten.

#### Beispiel:

```javascript
const contents = [
  '{"hello": "Hello, world!"}',
  '{"goodbye": "Goodbye, world!"}'
];
const filenames = ['greetings.json', 'farewells.json'];
const partialConfig = {
  languages: ['fr', 'es'],
  rules: 'use an informal tone'
};

try {
  const translation = await frenglish.translate(contents, false, filenames, partialConfig);
  if (translation && translation.content) {
    console.log('Translation completed:', translation.content);
  } else {
    console.log('Translation in progress or failed.');
  }
} catch (error) {
  console.error('Translation error:', error.message);
}
```

**Beispiel mit Include-/Exclude-Filtern** (nur bestimmte Schlüssel übersetzen oder andere ausschließen):

```javascript
// Only translate keys matching these patterns; leave all other keys unchanged
const partialConfigInclude = {
  languages: ['fr'],
  keyFilters: {
    includeFilters: ['title', 'description', 'meta.*'],
    excludeFilters: null
  }
};

// Translate all keys except those matching these patterns
const partialConfigExclude = {
  languages: ['fr'],
  keyFilters: {
    includeFilters: null,
    excludeFilters: ['internalId', 'code', 'url']
  }
};

const translation = await frenglish.translate(contents, false, filenames, partialConfigExclude);
```

#### Fehler:

- Löst einen Fehler aus, wenn die Übersetzungsanfrage fehlschlägt oder die Statusabfrage die maximal zulässige Zeit überschreitet.
- Löst einen Fehler aus, wenn die Übersetzung abgebrochen wird.

### translateString

```javascript
translateString(content: string | string[], lang: string, isFullTranslation?: boolean, partialConfig?: PartialConfiguration): Promise<string | string[] | undefined>
```

#### Parameter:

- content: string | string\[] - Der zu übersetzende Text oder ein Array von Texten.
- lang: string - Der Sprachcode der Zielsprache, z. B. 'fr' für Französisch.
- isFullTranslation: boolean (optional, Standardwert false) - Bei true wird der Text erneut übersetzt, auch wenn bereits eine Übersetzung vorhanden ist.
- partialConfig: PartialConfiguration (optional) - Überschreibt die Standardkonfiguration für diese Übersetzung. Gleiche Struktur wie bei der Methode translate().

#### Rückgabe:
Ein Promise, das bei erfolgreichem Abschluss den übersetzten String liefert. Wurde ein Array übergeben, liefert es ein Array übersetzter Strings.

#### Beispiel:

```javascript
try {
  const translatedText = await frenglish.translateString('Hello, world!', 'fr');
  console.log('Translated text:', translatedText);
} catch (error) {
  console.error('Error translating string:', error.message);
}
```

#### Fehler:

- Löst einen Fehler aus, wenn die Zielsprache nicht unterstützt wird.
- Löst einen Fehler aus, wenn die Übersetzungsanfrage fehlschlägt oder die Statusabfrage die maximal zulässige Zeit überschreitet.

### getTranslationContent

```javascript
getTranslationContent(translationId: number): Promise<TranslationResponse[]>
```

Ruft die übersetzten Inhalte einer abgeschlossenen Übersetzungsanfrage ab.

#### Parameter:

- translationId: number - Die eindeutige Kennung der Übersetzungsanfrage.

#### Rückgabe:
Ein Promise, das bei erfolgreichem Abschluss ein Array von TranslationResponse-Objekten liefert.

#### Beispiel:

```javascript
try {
  const translationContent = await frenglish.getTranslationContent(translationId);
  console.log('Translation content:', translationContent);
} catch (error) {
  console.error('Error getting translation content:', error.message);
}
```

#### Fehler:

- Löst einen Fehler aus, wenn die Anfrage fehlschlägt.

### getDefaultConfiguration

```javascript
getDefaultConfiguration(): Promise<Configuration>
```

Ruft die Standardkonfiguration des Frenglish SDK ab.

#### Parameter:
Keine.

#### Rückgabe:
Ein Promise, das bei erfolgreichem Abschluss ein Configuration-Objekt liefert.

#### Beispiel:

```javascript
try {
  const defaultConfig = await frenglish.getDefaultConfiguration();
  console.log('Default configuration:', defaultConfig);
} catch (error) {
  console.error('Error getting default configuration:', error.message);
}
```

#### Fehler:

- Löst einen Fehler aus, wenn die Anfrage fehlschlägt.

### getSupportedLanguages

```javascript
getSupportedLanguages(): Promise<string[]>
```

Ruft eine Liste der von der Frenglish API unterstützten Sprachen ab.

#### Parameter:
Keine.

#### Rückgabe:
Ein Promise, das bei erfolgreichem Abschluss ein Array der unterstützten Sprachcodes liefert.

#### Beispiel:

```javascript
try {
  const supportedLanguages = await frenglish.getSupportedLanguages();
  console.log('Supported languages:', supportedLanguages);
} catch (error) {
  console.error('Error getting supported languages:', error.message);
}
```

### getSupportedFileTypes

```javascript
getSupportedFileTypes(): Promise<string[]>
```

Ruft eine Liste der von der Frenglish API unterstützten Dateitypen ab.

#### Parameter:
Keine.

#### Rückgabe:
Ein Promise, das bei erfolgreicher Auflösung ein Array mit den unterstützten Dateiendungen liefert.

#### Beispiel:

```javascript
try {
  const supportedFileTypes = await frenglish.getSupportedFileTypes();
  console.log('Supported file types:', supportedFileTypes);
} catch (error) {
  console.error('Error getting supported file types:', error.message);
}
```

#### Fehler:

- Löst einen Fehler aus, wenn die Anfrage fehlschlägt.
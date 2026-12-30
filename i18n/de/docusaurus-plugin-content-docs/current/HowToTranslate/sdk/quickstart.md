---
id: sdk-quickstart
sidebar_position: 1
description: Installieren Sie das Frenglish SDK für JavaScript und TypeScript, übersetzen Sie Ihre ersten Inhalte und lernen Sie alle Methoden für Projekte, Einstellungen und das Glossar kennen.
---

# SDK-Schnellstart

## Einführung
Das Frenglish SDK ist ein leistungsstarkes Tool, mit dem Entwickler die automatische Übersetzung von Inhaltsdateien in ihre Anwendungen integrieren können. Es übernimmt den gesamten Übersetzungsprozess, vom Einreichen der Dateien bis zum Abrufen der übersetzten Inhalte.

## Installation \{#installation}

```bash
npm install @frenglish/sdk
```

## Schnellstart

```javascript
import { FrenglishSDK } from '@frenglish/sdk';

// Initialize the SDK with your API key
const sdk = FrenglishSDK('your_api_key');

// Example: Translate content
async function translateContent() {
  try {
    const result = await sdk.translate(
      ['Hello world', 'Welcome to our app'],
      true, // isFullTranslation
      ['welcome.txt', 'greeting.txt']
    );
    console.log('Translation result:', result);
  } catch (error) {
    console.error('Translation failed:', error);
  }
}
```

## Kernfunktionen

### Übersetzung

```javascript
// Translate multiple strings
const result = await sdk.translate(
  content: string[],           // Array of content to translate
  isFullTranslation?: boolean, // Whether to perform a full translation
  filenames?: string[],        // Optional filenames for the content
  partialConfig?: PartialConfiguration // Optional configuration overrides
);

// Translate a single string
const translated = await sdk.translateString(
  content: string | string[],            // String or string[] to translate
  lang: string,                          // Target language code
  isFullTranslation?: boolean,           // Whether to perform a full translation
  partialConfig?: PartialConfiguration
);
```

### Projektverwaltung

```javascript
// Get project information
const project = await sdk.getProjectInformation();

// Update project name
await sdk.updateProjectName('New Project Name');

// Toggle project active status
await sdk.setProjectActiveStatus(true);

// Toggle test mode
await sdk.setTestMode(true);
```

### Konfiguration

```javascript
// Get default configuration
const config = await sdk.getDefaultConfiguration();

// Update configuration
await sdk.updateConfiguration({
  originLanguage: 'en',
  languages: ['fr', 'es'],
  rules: 'Use a casual tone'
});

// Get supported languages
const languages = await sdk.getSupportedLanguages();

// Get supported file types
const fileTypes = await sdk.getSupportedFileTypes();
```

### Dateiverwaltung

```javascript
// Get project's text map
const textMap = await sdk.getTextMap();
```

## SDK-Methodenreferenz

### Übersetzungsmethoden

1.  **translate**
    - Beschreibung: Übersetzt mehrere Strings oder Inhaltsblöcke in alle konfigurierten Zielsprachen
    - Parameter:
      - `content`: string\[] - Array der zu übersetzenden Inhalte
      - `isFullTranslation`: boolean (optional) - Gibt an, ob eine vollständige Übersetzung durchgeführt werden soll
      - `filenames`: string\[] (optional) - Dateinamen für die Inhalte
      - `partialConfig`: PartialConfiguration (optional) - Überschreibungen der Konfiguration
    - Rückgabe: `Promise<{ translationId: number, content: TranslationResponse[] }>`

2.  **translateString**
    - Beschreibung: Übersetzt einen einzelnen String in eine bestimmte Zielsprache
    - Parameter:
      - `content`: string | string\[] - Ein einzelner zu übersetzender String oder ein Array zu übersetzender Strings
      - `lang`: string - Sprachcode der Zielsprache
      - `isFullTranslation`: boolean (optional) - Gibt an, ob eine vollständige Übersetzung durchgeführt werden soll
      - `partialConfig`: PartialConfiguration (optional) - Überschreibungen der Konfiguration
    - Rückgabe: `Promise<string | string[] | undefined>`

3.  **getTranslationStatus**
    - Beschreibung: Prüft den aktuellen Status einer Übersetzungsanfrage, z. B. abgeschlossen, in Bearbeitung oder abgebrochen
    - Parameter:
      - `translationId`: number - ID der zu prüfenden Übersetzung
    - Rückgabe: `Promise<TranslationStatus>`

4.  **getTranslationContent**
    - Beschreibung: Ruft die übersetzten Inhalte einer abgeschlossenen Übersetzung ab
    - Parameter:
      - `translationId`: number - ID der abzurufenden Übersetzung
    - Rückgabe: `Promise<TranslationResponse[]>`

### Methoden zur Projektverwaltung

1.  **getProjectInformation**
    - Beschreibung: Ruft ausführliche Informationen zum aktuellen Projekt ab
    - Rückgabe: `Promise<Project>`

2.  **updateProjectName**
    - Beschreibung: Aktualisiert den Namen des aktuellen Projekts
    - Parameter:
      - `updatedProjectName`: string - Neuer Projektname
    - Rückgabe: `Promise<Project>`

3.  **setProjectActiveStatus**
    - Beschreibung: Aktiviert oder deaktiviert das Projekt
    - Parameter:
      - `isActive`: boolean - Neuer Aktivierungsstatus
    - Rückgabe: `Promise<Project>`

4.  **setTestMode**
    - Beschreibung: Schaltet den Testmodus für das Projekt ein oder aus. Nützlich für Tests ohne Verbrauch von API-Guthaben
    - Parameter:
      - `isTestMode`: boolean - Neuer Status des Testmodus
    - Rückgabe: `Promise<Project>`

### Konfigurationsmethoden

1.  **getDefaultConfiguration**
    - Beschreibung: Ruft die Standardkonfiguration des Projekts ab
    - Rückgabe: `Promise<Configuration>`

2.  **updateConfiguration**
    - Beschreibung: Aktualisiert die Konfiguration des Projekts
    - Parameter:
      - `partiallyUpdatedConfig`: PartialConfiguration - Konfigurationsänderungen
    - Rückgabe: `Promise<Configuration>`

3.  **getProjectSupportedLanguages**
    - Beschreibung: Ruft die Liste der vom Projekt unterstützten Sprachen und die Ausgangssprache ab
    - Rückgabe: `Promise<{ languages: string[], originLanguage: string }>`

4.  **getSupportedLanguages**
    - Beschreibung: Ruft alle vom Frenglish-Dienst unterstützten Sprachen ab
    - Rückgabe: `Promise<string[]>`

5.  **getSupportedFileTypes**
    - Beschreibung: Ruft alle Dateitypen ab, die zur Übersetzung verarbeitet werden können
    - Rückgabe: `Promise<string[]>`

### Methoden zur Dateiverwaltung

1. **getTextMap**
   - Beschreibung: Ruft die Textzuordnung des Projekts ab, die Zuordnungen von Textinhalten zur Wahrung der Konsistenz enthält
   - Rückgabe: `Promise<{ content: FlatJSON[] } | null>`

### Glossarmethoden
Beispiele finden Sie unter [Regeln und Glossar](./rules-and-glossary.md).
1.  **saveGlossaryEntries**
    - Beschreibung: Fügt Glossarbegriffe hinzu oder aktualisiert sie. Nicht übermittelte Begriffe bleiben erhalten
    - Parameter:
      - `entries`: TranslationResponse\[] - Ein Eintrag pro Zielsprache, der jeweils Ausgangsbegriffe ihren Übersetzungen zuordnet
    - Rückgabe: `Promise<{ success: boolean }>`

2.  **getGlossaryEntries**
    - Beschreibung: Ruft das Glossar des Projekts mit einem Eintrag pro Zielsprache ab
    - Rückgabe: `Promise<TranslationResponse[]>`

3.  **modifyGlossaryEntries**
    - Beschreibung: Ändert bestehende Glossarbegriffe in einer Zielsprache
    - Parameter:
      - `entries`: GlossaryModification\[] - Die zu ändernden Begriffe (`oldKey`, `newKey`, `oldValue`, `newValue`)
      - `language`: string (optional) - Zielsprache, in der die Glossarbegriffe geändert werden sollen. Erforderlich, wenn das Projekt mehr als eine Zielsprache hat
    - Rückgabe: `Promise<{ success: boolean, language: string, updated: number }>`

4.  **deleteGlossaryEntries**
    - Beschreibung: Löscht Glossarbegriffe anhand ihres Ausgangstextes
    - Parameter:
      - `entries`: string\[] - Ausgangstexte der zu löschenden Begriffe
      - `language`: string (optional) - Löscht nur die Übersetzung in dieser Sprache. Weglassen, um die Begriffe in allen Sprachen zu löschen
    - Rückgabewert: `Promise<{ success: boolean, removed: number }>`

### Methoden zur Domainverwaltung

1.  **getProjectDomain**
    - Beschreibung: Ruft die Domain-URL des aktuellen Projekts ab
    - Rückgabewert: `Promise<string>`

2.  **getPublicAPIKeyFromDomain**
    - Beschreibung: Ruft den öffentlichen API-Schlüssel für eine bestimmte Domain ab
    - Parameter:
      - `domainURL`: string - Domain-URL, für die der API-Schlüssel abgerufen werden soll
    - Rückgabewert: `Promise<string>`

## Konfigurationstypen

```ts
// Define the PartialConfiguration type
type PartialConfiguration = {
  originLanguage?: string;
  languages?: string[];
  rules?: string;
  rulesPerLanguage?: { language: string; rules: string }[];
  // ... other configuration options
};
```
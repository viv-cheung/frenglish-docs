---
id: sdk-quickstart
sidebar_position: 1
description: Installez le SDK Frenglish pour JavaScript et TypeScript, traduisez votre premier contenu et découvrez toutes les méthodes relatives aux projets, aux paramètres et au glossaire.
---

# Démarrage rapide du SDK

## Introduction
Le SDK Frenglish est un outil puissant qui permet aux développeurs d’intégrer la traduction automatique de fichiers de contenu à leurs applications. Il prend en charge l’ensemble du processus de traduction, de l’envoi des fichiers à traduire à la récupération du contenu traduit.

## Installation \{#installation}

```bash
npm install @frenglish/sdk
```

## Démarrage rapide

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

## Fonctionnalités principales

### Traduction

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

### Gestion de projet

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

### Configuration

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

### Gestion des fichiers

```javascript
// Get project's text map
const textMap = await sdk.getTextMap();
```

## Référence des méthodes du SDK

### Méthodes de traduction

1.  **translate**
    - Description : traduit plusieurs chaînes ou blocs de contenu dans toutes les langues cibles configurées
    - Paramètres :
      - `content`: string\[] - Tableau de contenus à traduire
      - `isFullTranslation`: boolean (facultatif) - Indique si une traduction complète doit être effectuée
      - `filenames`: string\[] (facultatif) - Noms des fichiers correspondant au contenu
      - `partialConfig`: PartialConfiguration (facultatif) - Paramètres remplaçant la configuration par défaut
    - Valeur de retour : `Promise<{ translationId: number, content: TranslationResponse[] }>`

2.  **translateString**
    - Description : traduit une chaîne dans une langue cible donnée
    - Paramètres :
      - `content`: string | string\[] - Chaîne ou tableau de chaînes à traduire
      - `lang`: string - Code de la langue cible
      - `isFullTranslation`: boolean (facultatif) - Indique si une traduction complète doit être effectuée
      - `partialConfig`: PartialConfiguration (facultatif) - Paramètres remplaçant la configuration par défaut
    - Valeur de retour : `Promise<string | string[] | undefined>`

3.  **getTranslationStatus**
    - Description : vérifie l’état actuel d’une demande de traduction (par exemple, terminée, en cours, annulée)
    - Paramètres :
      - `translationId`: number - Identifiant de la traduction à vérifier
    - Valeur de retour : `Promise<TranslationStatus>`

4.  **getTranslationContent**
    - Description : récupère le contenu traduit d’une traduction terminée
    - Paramètres :
      - `translationId`: number - Identifiant de la traduction à récupérer
    - Valeur de retour : `Promise<TranslationResponse[]>`

### Méthodes de gestion de projet

1.  **getProjectInformation**
    - Description : récupère des informations détaillées sur le projet actuel
    - Valeur de retour : `Promise<Project>`

2.  **updateProjectName**
    - Description : met à jour le nom du projet actuel
    - Paramètres :
      - `updatedProjectName`: string - Nouveau nom du projet
    - Valeur de retour : `Promise<Project>`

3.  **setProjectActiveStatus**
    - Description : active ou désactive le projet
    - Paramètres :
      - `isActive`: boolean - Nouvel état d’activation
    - Valeur de retour : `Promise<Project>`

4.  **setTestMode**
    - Description : active ou désactive le mode test du projet, utile pour effectuer des tests sans consommer de crédits API
    - Paramètres :
      - `isTestMode`: boolean - Nouvel état du mode test
    - Valeur de retour : `Promise<Project>`

### Méthodes de configuration

1.  **getDefaultConfiguration**
    - Description : récupère les paramètres de configuration par défaut du projet
    - Valeur de retour : `Promise<Configuration>`

2.  **updateConfiguration**
    - Description : met à jour les paramètres de configuration du projet
    - Paramètres :
      - `partiallyUpdatedConfig`: PartialConfiguration - Modifications de la configuration
    - Valeur de retour : `Promise<Configuration>`

3.  **getProjectSupportedLanguages**
    - Description : récupère la liste des langues prises en charge par le projet et la langue source
    - Valeur de retour : `Promise<{ languages: string[], originLanguage: string }>`

4.  **getSupportedLanguages**
    - Description : récupère toutes les langues prises en charge par le service Frenglish
    - Valeur de retour : `Promise<string[]>`

5.  **getSupportedFileTypes**
    - Description : récupère tous les types de fichiers pouvant être traités pour la traduction
    - Valeur de retour : `Promise<string[]>`

### Méthodes de gestion des fichiers

1. **getTextMap**
   - Description : récupère la table de correspondance des textes du projet, qui contient les correspondances entre les contenus textuels pour assurer leur cohérence
   - Valeur de retour : `Promise<{ content: FlatJSON[] } | null>`

### Méthodes du glossaire
Consultez [Règles et glossaire](./rules-and-glossary.md) pour des exemples.
1.  **saveGlossaryEntries**
    - Description : ajoute ou met à jour des termes du glossaire. Les termes que vous n’envoyez pas sont conservés
    - Paramètres :
      - `entries`: TranslationResponse\[] - Une entrée par langue cible, chacune associant les termes sources à leurs traductions
    - Valeur de retour : `Promise<{ success: boolean }>`

2.  **getGlossaryEntries**
    - Description : récupère le glossaire du projet, avec une entrée par langue cible
    - Valeur de retour : `Promise<TranslationResponse[]>`

3.  **modifyGlossaryEntries**
    - Description : modifie les termes existants du glossaire dans une langue cible
    - Paramètres :
      - `entries`: GlossaryModification\[] - Les termes à modifier (`oldKey`, `newKey`, `oldValue`, `newValue`)
      - `language`: string (facultatif) - Langue cible dans laquelle modifier les termes. Obligatoire lorsque le projet comporte plusieurs langues cibles
    - Valeur de retour : `Promise<{ success: boolean, language: string, updated: number }>`

4.  **deleteGlossaryEntries**
    - Description : supprime les termes du glossaire désignés par leur texte source
    - Paramètres :
      - `entries`: string\[] - Textes sources des termes à supprimer
      - `language`: string (facultatif) - Indique la langue cible dans laquelle supprimer les traductions des termes. Omettez ce paramètre pour supprimer les termes dans toutes les langues
    - Valeur de retour : `Promise<{ success: boolean, removed: number }>`

### Méthodes de gestion des domaines

1.  **getProjectDomain**
    - Description : récupère l’URL du domaine associé au projet actuel
    - Valeur de retour : `Promise<string>`

2.  **getPublicAPIKeyFromDomain**
    - Description : Récupère la clé API publique associée à un domaine donné
    - Paramètres :
      - `domainURL` : string - URL du domaine dont vous souhaitez récupérer la clé API
    - Valeur de retour : `Promise<string>`

## Types de configuration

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
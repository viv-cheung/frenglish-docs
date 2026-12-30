---
id: method-descriptions
sidebar_position: 2
description: "Référence des méthodes de traduction du SDK Frenglish : paramètres, valeurs de retour, erreurs, exemples, règles de traduction et filtres de clés JSON."
---

# Référence des méthodes du SDK

## Introduction
Le SDK Frenglish est un outil puissant qui permet aux développeurs d’intégrer la traduction automatique de contenu à leurs applications. Il prend en charge l’ensemble du processus de traduction, de l’envoi du contenu à traduire à la récupération du contenu traduit. Ce document explique en détail comment utiliser chaque méthode du SDK.

## Installation
Consultez le [guide de démarrage rapide](./quickstart.md#installation) pour les instructions d’installation.

## Règles et filtres de clés \{#rules-and-key-filters}
Les options de configuration qui déterminent _ce qui_ est traduit et _comment_ peuvent être regroupées en règles et en filtres de clés. Vous pouvez les transmettre via `partialConfig` lors de l’appel à `translate()` ou `translateString()`, ou les définir dans le tableau de bord de votre projet.

### Règles de traduction \{#translation-rules}

- **rules** (chaîne, facultatif) – Instructions générales pour la traduction (par exemple, ton, terminologie, style). Elles s’appliquent à toutes les langues cibles, sauf si des règles propres à une langue les remplacent.
- **rulesPerLanguage** (tableau de `{ language, rules }`, facultatif) – Remplace les règles pour certaines langues cibles. Chaque entrée contient un code de langue (par exemple, `"fr"`) et une chaîne `rules`. Utile lorsqu’une langue nécessite un style ou une terminologie différente.

Pour un exemple d’enregistrement de règles dans votre projet, consultez [Règles et glossaire](./rules-and-glossary.md#rules).

### Filtres d’inclusion et d’exclusion (filtres de clés) \{#include-and-exclude-filters-key-filters}
Les filtres de clés déterminent quelles **clés** de votre JSON (ou d’un autre contenu structuré) sont envoyées pour traduction. Ils s’appliquent au chemin de la clé (par exemple, une clé de premier niveau comme `"title"` ou un chemin imbriqué comme `"meta.description"`).
-   **keyFilters** (objet ou `null`, facultatif) :
    - **includeFilters** – Tableau de motifs. Lorsqu’il **n’est pas vide**, seules les clés dont le chemin correspond à **au moins un** de ces motifs sont traduites. Toutes les autres clés restent inchangées.
    - **excludeFilters** – Tableau de motifs. Les clés dont le chemin correspond à **l’un** de ces motifs ne sont **pas** traduites et restent dans la langue source.
    - Si `includeFilters` et `excludeFilters` sont tous deux `null` ou vides, **toutes** les clés sont traduites (aucun filtrage).
    - **Comportement lorsque les deux sont définis :** le filtre d’inclusion est appliqué en premier (seules les clés correspondantes sont retenues), puis le filtre d’exclusion est appliqué (les clés correspondantes sont retirées de cet ensemble). Une clé n’est donc traduite que si elle correspond à un motif d’inclusion (lorsque des filtres d’inclusion sont définis) et ne correspond à aucun motif d’exclusion.

-   **keyFiltersPerLanguage** (tableau de `{ language, keyFilters }`, facultatif) – Remplace les filtres de clés pour chaque langue cible. Chaque entrée contient un code de langue et un objet `keyFilters` avec ses propres `includeFilters` et `excludeFilters`. Si vous ne définissez pas de filtre propre à une langue, le paramètre global `keyFilters` est utilisé pour cette langue.

**Format des motifs :** chaque motif est un chemin de clés dont les éléments sont séparés par des points (par exemple, `title`, `meta.description`). Le chemin de clés d’une entrée est comparé à ces motifs. Un motif sans `*` correspond à tout chemin de clés qui contient son texte : ainsi, `id` correspond aussi à `video`. Utilisez `*` pour cibler des clés entières : `*` représente un nombre quelconque de clés ou de positions dans un tableau. Ainsi, `*.id` correspond à `id` à n’importe quel niveau d’imbrication, et `meta.*` correspond à tout ce qui se trouve dans `meta`. Pour en savoir plus, consultez [Filtres de clés JSON](./json-field-filters.md#pattern-syntax). Vous ne pouvez pas utiliser le même motif à la fois pour l’inclusion et l’exclusion.

**Cas d’utilisation courants :**
- **Inclure uniquement certaines clés :** définissez `includeFilters` avec les motifs correspondant aux clés à traduire (par exemple, `["title", "meta.label"]`). Tout le reste demeure non traduit.
- **Exclure les clés sensibles ou non traduisibles :** définissez `excludeFilters` avec les motifs correspondant aux clés qui ne doivent pas être traduites (par exemple, `["internalId", "code", "url"]`). Toutes les autres clés sont traduites.
- **Utiliser des clés différentes selon la langue :** utilisez `keyFiltersPerLanguage` pour qu’une langue ne reçoive, par exemple, qu’un sous-ensemble de clés, tandis qu’une autre les reçoit toutes.

**Exemple : JSON d’entrée et résultat avec filtres**

Supposons que la langue source soit l’anglais et que vous traduisiez vers le français. JSON d’entrée :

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

- **Avec `includeFilters: ["title", "meta.label"]`** — Seuls ces chemins de clés sont traduits ; le reste demeure dans la langue source :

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

- **Avec `excludeFilters: ["id", "code"]`** — Tout est traduit, sauf les clés dont le chemin contient `id` ou `code` :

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

Vous pouvez transmettre des filtres de clés dans `partialConfig` lors de l’appel à `translate()` ; consultez les paramètres de [translate](#translate) et l’exemple ci-dessous dans cette section.

## Méthodes du SDK

### translate

```javascript
translate(content: string[], isFullTranslation?: boolean, filenames?: string[], partialConfig?: PartialConfiguration): Promise<RequestTranslationResponse>
```

Envoie du contenu à traduire. Cette méthode vérifie automatiquement et à intervalles réguliers l’état de la demande, puis renvoie le contenu traduit une fois la traduction terminée.

#### Paramètres :

- content: string\[] - Tableau de contenus textuels à traduire. Chaque élément représente un contenu distinct.
- isFullTranslation: boolean (facultatif, false par défaut) - Contrôle le comportement de la traduction :
  - Lorsque la valeur est false (par défaut) : optimise la traduction en vérifiant le contenu déjà traduit dans la base de données. Seul le contenu nouveau ou modifié est traduit, ce qui réduit le temps et les coûts de traduction.
  - Lorsque la valeur est true : force une nouvelle traduction complète de tout le contenu, sans tenir compte des traductions existantes.
- filenames: string\[] (facultatif) - Tableau des noms de fichiers correspondant à chaque élément de contenu. Utilisé pour suivre et identifier les traductions dans votre projet. S’il est fourni, il doit contenir autant d’éléments que le tableau content. Les noms de fichiers doivent inclure leur extension (par exemple, .json).
- partialConfig: PartialConfiguration (facultatif) - Remplace les paramètres de configuration par défaut pour cette traduction. Options principales :
  - **originLanguage**, **languages** – Codes des langues source et cibles.
  - **rules**, **rulesPerLanguage** – Règles de traduction (voir [Règles et filtres de clés](#rules-and-key-filters)).
  - **keyFilters** – `{ includeFilters: string[], excludeFilters: string[] } | null` pour inclure ou exclure des clés de la traduction (voir [Filtres d’inclusion et d’exclusion](#include-and-exclude-filters-key-filters)).
  - **keyFiltersPerLanguage** – Filtres de clés propres à chaque langue, qui remplacent les filtres globaux (voir [Filtres d’inclusion et d’exclusion](#include-and-exclude-filters-key-filters)).
  - **autoMergeToBaseBranch** – Paramètre de fusion automatique.

#### Valeur de retour :
Une Promise qui se résout en un objet RequestTranslationResponse contenant :
- translationId: number - Identifiant unique de la demande de traduction.
- content?: TranslationResponse\[] - Tableau d’objets TranslationResponse, chacun représentant le contenu traduit pour une langue donnée.

#### Exemple :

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

**Exemple avec des filtres d’inclusion et d’exclusion** (traduire uniquement certaines clés ou en exclure d’autres) :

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

#### Erreurs :

- Lève une erreur si la demande de traduction échoue ou si les vérifications périodiques de son état se poursuivent au-delà du délai maximal autorisé.
- Lève une erreur si la traduction est annulée.

### translateString

```javascript
translateString(content: string | string[], lang: string, isFullTranslation?: boolean, partialConfig?: PartialConfiguration): Promise<string | string[] | undefined>
```

#### Paramètres :

- content: string | string\[] - Texte à traduire ou tableau de textes.
- lang: string - Code de la langue cible (par exemple, « fr » pour le français).
- isFullTranslation: boolean (facultatif, false par défaut) - Lorsque la valeur est true, traduit à nouveau le texte même si une traduction existe déjà.
- partialConfig: PartialConfiguration (facultatif) - Remplace les paramètres de configuration par défaut pour cette traduction. Même structure que dans la méthode translate().

#### Valeur de retour :
Une Promise qui fournit la chaîne traduite ou, si un tableau a été fourni, un tableau de chaînes traduites.

#### Exemple :

```javascript
try {
  const translatedText = await frenglish.translateString('Hello, world!', 'fr');
  console.log('Translated text:', translatedText);
} catch (error) {
  console.error('Error translating string:', error.message);
}
```

#### Erreurs :

- Lève une erreur si la langue cible n’est pas prise en charge.
- Lève une erreur si la demande de traduction échoue ou si les vérifications périodiques de son état se poursuivent au-delà du délai maximal autorisé.

### getTranslationContent

```javascript
getTranslationContent(translationId: number): Promise<TranslationResponse[]>
```

Récupère le contenu traduit d’une demande de traduction terminée.

#### Paramètres :

- translationId: number - Identifiant unique de la demande de traduction.

#### Valeur de retour :
Une Promise qui se résout en un tableau d’objets TranslationResponse.

#### Exemple :

```javascript
try {
  const translationContent = await frenglish.getTranslationContent(translationId);
  console.log('Translation content:', translationContent);
} catch (error) {
  console.error('Error getting translation content:', error.message);
}
```

#### Erreurs :

- Lève une erreur si la demande échoue.

### getDefaultConfiguration

```javascript
getDefaultConfiguration(): Promise<Configuration>
```

Récupère la configuration par défaut du SDK Frenglish.

#### Paramètres :
Aucun.

#### Valeur de retour :
Une Promise qui se résout en un objet Configuration.

#### Exemple :

```javascript
try {
  const defaultConfig = await frenglish.getDefaultConfiguration();
  console.log('Default configuration:', defaultConfig);
} catch (error) {
  console.error('Error getting default configuration:', error.message);
}
```

#### Erreurs :

- Lève une erreur si la demande échoue.

### getSupportedLanguages

```javascript
getSupportedLanguages(): Promise<string[]>
```

Récupère la liste des langues prises en charge par l’API Frenglish.

#### Paramètres :
Aucun.

#### Valeur de retour :
Une Promise qui se résout en un tableau contenant les codes des langues prises en charge.

#### Exemple :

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

Récupère la liste des types de fichiers pris en charge par l’API Frenglish.

#### Paramètres :
Aucun.

#### Valeur de retour :
Une Promise qui se résout en un tableau contenant les extensions des types de fichiers pris en charge.

#### Exemple :

```javascript
try {
  const supportedFileTypes = await frenglish.getSupportedFileTypes();
  console.log('Supported file types:', supportedFileTypes);
} catch (error) {
  console.error('Error getting supported file types:', error.message);
}
```

#### Erreurs :

- Lève une erreur si la demande échoue.
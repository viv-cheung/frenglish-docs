---
description: Choisissez les champs JSON que Frenglish traduit. Utilisez keyFilters pour inclure les libellés et les titres, et exclure les identifiants, les slugs, les URL et les routes.
---

# Filtres de clés JSON
Traduisez **uniquement** les champs JSON de votre choix. Utilisez `keyFilters` dans l’appel au SDK pour inclure les chaînes visibles par les utilisateurs (libellés, titres) et exclure les clés structurelles (identifiants, slugs, routes, etc.).

---

## Démarrage rapide

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const fr = FrenglishSDK(process.env.FRENGLISH_API_KEY!)

await fr.translate(
  [JSON.stringify(myJson)],      // content array
  false,                         // full file vs. delta
  ['config.json'],               // file identifiers
  {
    keyFilters: {
      includeFilters: [
        '*.title', '*.subtitle', '*.label',
        'sections.*.heading',
      ],
      excludeFilters: [
        '*.id', '*.slug', '*.path', '*.url',
        '*.routes',
      ],
    },
  }
)
```

> **Règle générale :** incluez le texte visible par les utilisateurs ; excluez les clés utilisées pour le routage, les recherches ou la logique du programme.

---

## Types (issus de `packages/utils/src/types/configuration.ts`)

```ts
export interface Configuration {
  id: number;
  projectID: number;
  originLanguage: string | null;
  languages: string[] | null;
  languageSelector: LanguageSelector | null;
  excludedTranslationBlocks: ExcludedTranslationBlock[] | null;
  rules: string | null;
  knowledgeBaseFiles: string[];
  autoMergeToBaseBranch: boolean;
  rulesPerLanguage: Rule[] | null;
  oneTimeTranslation: boolean;
  keyFilters: Filter | null;              // ← use this
  createdAt: string | null;
  lastModifiedAt: string | null;
}

export type PartialConfiguration = Partial<Configuration>;

export interface Filter {
  includeFilters: string[] | null;
  excludeFilters: string[] | null;
}
```

Transmettez `keyFilters` dans l’argument **`PartialConfiguration` propre à chaque appel** de `translate(...)` ou `translateString(...)`.

---

## Syntaxe des motifs \{#pattern-syntax}

- Les éléments des chemins sont **séparés par des points** : `meta.title`, `profile.bio`.
- **Sans `*`**, un motif correspond à tous les chemins qui contiennent son texte. `title` correspond à `title`, `meta.title` et `subtitle`, et `id` correspond aussi à `video`.
- **Avec `*`**, chaque partie du motif doit correspondre à une clé entière. Le `*` représente un nombre quelconque de clés ou de positions dans un tableau :
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.id` → `id` à n’importe quel niveau, mais pas `video`.
  - `*.meta.title` → tout `meta.title`, quel que soit son préfixe.
  - `meta.*` → tout ce qui se trouve dans `meta`.
- **Priorité** : `excludeFilters` prévaut sur `includeFilters`.
- **Conflits** : un même motif présent dans les deux listes entraîne une erreur.

---

## Exemples (généraux)

### Contenu de CMS
Traduisez le texte destiné aux auteurs ; ignorez les champs techniques.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### Paramètres d’application
Localisez ce que les utilisateurs lisent ; ignorez les valeurs techniques par défaut.

```ts
keyFilters: {
  includeFilters: ['settings.*.title', 'settings.*.description'],
  excludeFilters: ['settings.*.key', 'settings.*.default']
}
```

### Données de navigation
Conservez la structure intacte ; traduisez uniquement les libellés visibles.

```ts
keyFilters: {
  includeFilters: ['nav.*.group', 'nav.*.label'],
  excludeFilters: ['nav.*.path', 'nav.*.slug']
}
```

---

## Exemple minimal de bout en bout

```ts
import { promises as fs } from 'fs'
import { FrenglishSDK } from '@frenglish/sdk'

const fr = FrenglishSDK(process.env.FRENGLISH_API_KEY!)

const raw = await fs.readFile('input.json', 'utf8')
const out = await fr.translate([raw], false, ['input.json'], {
  keyFilters: {
    includeFilters: ['*.title', '*.subtitle', '*.label'],
    excludeFilters: ['*.id', '*.slug', '*.path', '*.url']
  }
})

// One entry per target language, each with its translated files
for (const { language, files } of out.content ?? []) {
  await fs.writeFile(`output.${language}.json`, files[0].content, 'utf8')
}
```

---

_Utilisez `keyFilters` pour garantir des traductions sûres, prévisibles et faciles à vérifier lors des revues de code._
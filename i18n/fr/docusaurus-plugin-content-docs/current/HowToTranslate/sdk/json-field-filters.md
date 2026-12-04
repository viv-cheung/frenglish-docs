# Filtres de clés JSON (SDK)
Traduisez **uniquement** les champs JSON souhaités. Utilisez `keyFilters` dans l’appel au SDK pour inclure les chaînes visibles par les utilisateurs (libellés, titres) et exclure les clés structurelles (identifiants, slugs, routes, etc.).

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
        'title', 'subtitle', 'label',
        'sections.*.heading',
      ],
      excludeFilters: [
        'id', 'slug', 'path', 'url',
        'routes', 'pages', 'keys',
      ],
    },
  }
)
```

> **Règle générale :** incluez le texte visible par les utilisateurs ; excluez les clés qui déterminent le routage, les recherches ou la logique du programme.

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

Transmettez `keyFilters` dans l’argument **`PartialConfiguration` propre à l’appel** de `translate(...)` ou `translateString(...)`.

---

## Syntaxe des motifs

- Les segments des chemins sont **séparés par des points** : `meta.title`, `profile.bio`.
- Le caractère générique `*` correspond aux segments et aux éléments de tableaux :
  - `sections.*.heading` → `sections[0].heading`, `sections[1].heading`, …
  - `*.meta.title` → tout `meta.title`, quel que soit son préfixe.
- **Priorité** : `excludeFilters` l’emporte sur `includeFilters`.
- **Conflits** : un même motif présent dans les deux listes doit générer une erreur.

---

## Exemples génériques

### Contenu du CMS
Traduisez le texte destiné aux auteurs ; ignorez les champs techniques.

```ts
keyFilters: {
  includeFilters: ['fields.*.label', 'fields.*.placeholder', 'helpText'],
  excludeFilters: ['fields.*.id', 'fields.*.name', 'fields.*.key']
}
```

### Paramètres de l’application
Traduisez ce que les utilisateurs lisent ; ignorez les valeurs techniques par défaut.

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
  excludeFilters: ['nav.*.path', 'nav.*.slug', 'nav.*.children']
}
```

---

## Exemple complet minimal

```ts
const raw = await fs.readFile('input.json', 'utf8')
const out = await fr.translate([raw], false, ['input.json'], {
  keyFilters: {
    includeFilters: ['*.title', '*.subtitle', '*.label'],
    excludeFilters: ['*.id', '*.slug', '*.path', '*.url']
  }
})

await fs.writeFile('output.json', out.content[0], 'utf8')
```

---

_Utilisez `keyFilters` pour obtenir des traductions fiables, prévisibles et faciles à vérifier lors de la revue de code._
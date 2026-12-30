---
description: Avec le SDK ou l’API Frenglish, définissez le ton et le style de vos traductions à l’aide de règles, et fixez la forme à utiliser pour les noms de produits et les termes clés à l’aide d’un glossaire.
---

# Règles de traduction et glossaire
Contrôlez la façon dont Frenglish traduit votre contenu de deux manières :
- **Règles** : instructions rédigées en langage courant sur le ton, le style et votre produit.
- **Glossaire** : traductions fixes pour des termes précis, comme les noms de produits ou le vocabulaire propre à votre secteur.

Les deux se configurent avec la **clé API privée** de votre projet. Les méthodes du glossaire nécessitent `@frenglish/sdk` version 1.0.67 ou ultérieure.

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const frenglish = FrenglishSDK(process.env.FRENGLISH_API_KEY!)
```

---

## Règles \{#rules}
Les règles sont des instructions rédigées en langage courant pour le traducteur. Elles permettent aussi de fournir des informations sur votre produit ou votre public. Les deux champs, `rules` et `rulesPerLanguage`, sont décrits dans la [référence du SDK](./methodDescriptions.md#translation-rules). Pour les enregistrer dans votre projet :

```ts
await frenglish.updateConfiguration({
  rules: 'We sell project management software to construction firms. Keep product names in English. Friendly, direct tone.',
  rulesPerLanguage: [
    { language: 'fr', rules: 'Use "vous".' },
    { language: 'de', rules: 'Use "Sie".' },
  ],
})
```

> **Envoyez la liste complète.** `rulesPerLanguage` est enregistré dans son intégralité. Incluez toutes les langues à chaque envoi, sinon les langues omises perdront leurs règles.

Pour appliquer des règles à une seule traduction sans modifier les paramètres enregistrés de votre projet, transmettez-les dans l’argument `partialConfig` de [`translate`](./methodDescriptions.md#translate), ou utilisez l’option `--partialConfig` de la CLI.

---

## Glossaire

### Ajouter ou mettre à jour des termes
Envoyez une entrée par langue cible. Chaque entrée contient un seul fichier `glossary` dont le contenu est une chaîne JSON associant votre terme source à la traduction souhaitée.

```ts
await frenglish.saveGlossaryEntries([
  {
    language: 'fr',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({
        'site manager': 'chef de chantier',
        'Acme Planner': 'Acme Planner',
      }),
    }],
  },
  {
    language: 'de',
    files: [{
      fileId: 'glossary',
      content: JSON.stringify({ 'site manager': 'Bauleiter' }),
    }],
  },
])
```

L’enregistrement ajoute ou met à jour les termes envoyés et conserve les autres. Pour qu’un nom ne soit pas traduit, associez-le à lui-même, comme pour « Acme Planner » ci-dessus.

### Consulter le glossaire

```ts
const glossary = await frenglish.getGlossaryEntries()
// [{ language: 'fr', files: [{ fileId: 'glossary', content: '{"site manager":"chef de chantier", ...}' }] }, ...]
```

Le résultat contient une entrée par langue cible, dans le même format que celui attendu par `saveGlossaryEntries`.

### Modifier un terme

```ts
await frenglish.modifyGlossaryEntries(
  [{
    oldKey: 'site manager',          // the source term today
    newKey: 'site manager',          // the source term after the change
    oldValue: 'chef de chantier',    // the translation today
    newValue: 'conducteur de travaux',
  }],
  'fr',
)
// { success: true, language: 'fr', updated: 1 }
```

La nouvelle traduction s’applique à la langue indiquée. La modification d’un terme source (`newKey`) s’applique à toutes les langues.

La langue est obligatoire lorsque votre projet comporte plusieurs langues cibles. Sans elle, la requête est refusée.

### Supprimer des termes
Désignez les termes par leur texte source.

```ts
// Remove the French translation only
await frenglish.deleteGlossaryEntries(['site manager'], 'fr')

// Remove the term from every language
await frenglish.deleteGlossaryEntries(['Acme Planner'])
// { success: true, removed: 2 }
```

`removed` indique le nombre d’entrées supprimées.

---

## Bon à savoir

- **Les modifications s’appliquent aux nouvelles traductions.** Le texte déjà traduit conserve sa traduction actuelle. Pour retraduire le contenu existant avec vos nouvelles règles et votre nouveau glossaire, lancez une traduction complète : définissez `isFullTranslation` sur `true` dans [`translate`](./methodDescriptions.md#translate), ou utilisez l’option `--isFullTranslation` de la CLI.
- **Limitez le glossaire à l’essentiel.** Répertoriez les termes importants : noms de produits, vocabulaire propre à votre secteur et mots ayant plusieurs traductions possibles.
- **Tableau de bord et CLI.** Vous pouvez également gérer les règles et le glossaire dans le tableau de bord. La CLI permet de définir des règles avec `frenglish login`, mais ne dispose pas de commande pour le glossaire.

---

## Sans le SDK
Les mêmes opérations sont disponibles sous forme de requêtes `POST` vers `https://api.frenglish.ai`, avec votre clé API privée dans le champ `apiKey` du corps JSON.

| Point de terminaison                           | Corps                                                             |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `/api/configuration/update-translation-config` | `{ apiKey, partiallyUpdatedConfig: { rules, rulesPerLanguage } }` |
| `/api/project/save-project-glossary`           | `{ apiKey, entries }`                                             |
| `/api/project/get-project-glossary`            | `{ apiKey }`                                                      |
| `/api/project/modify-project-glossary-entries` | `{ apiKey, entries, language }`                                   |
| `/api/project/delete-project-glossary-entries` | `{ apiKey, entries, language }`                                   |

`entries` suit les formats présentés ci-dessus, à une exception près : pour `modify-project-glossary-entries`, sérialisez la liste des modifications en une chaîne JSON.

```json
{
  "apiKey": "<your private key>",
  "language": "fr",
  "entries": [{
    "files": [{
      "content": "[{\"oldKey\":\"site manager\",\"newKey\":\"site manager\",\"oldValue\":\"chef de chantier\",\"newValue\":\"conducteur de travaux\"}]"
    }]
  }]
}
```
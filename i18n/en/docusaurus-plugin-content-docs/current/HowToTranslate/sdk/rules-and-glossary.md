---
description: Set the tone and style of your translations with rules, and lock product names and key terms with a glossary, using the Frenglish SDK or API.
---

# Translation rules and glossary

Control how Frenglish translates your content in two ways:

- **Rules**: instructions about tone, style and your product, written in plain language.
- **Glossary**: fixed translations for specific terms, such as product names or industry vocabulary.

Both are set with your project's **private API key**. The glossary methods need `@frenglish/sdk` 1.0.67 or later.

```ts
import { FrenglishSDK } from '@frenglish/sdk'

const frenglish = FrenglishSDK(process.env.FRENGLISH_API_KEY!)
```

---

## Rules {#rules}

Rules are plain-language instructions for the translator, and the place for background about your product or audience. The two fields, `rules` and `rulesPerLanguage`, are described in the [SDK reference](./methodDescriptions.md#translation-rules). To save them on your project:

```ts
await frenglish.updateConfiguration({
  rules: 'We sell project management software to construction firms. Keep product names in English. Friendly, direct tone.',
  rulesPerLanguage: [
    { language: 'fr', rules: 'Use "vous".' },
    { language: 'de', rules: 'Use "Sie".' },
  ],
})
```

> **Send the full list.** `rulesPerLanguage` is saved as a whole. Include every language each time, or the languages you leave out lose their rules.

To apply rules to a single translation without changing your project's saved settings, pass them as the `partialConfig` argument of [`translate`](./methodDescriptions.md#translate), or with the CLI's `--partialConfig` option.

---

## Glossary

### Add or update terms

Send one entry per target language. Each entry has a single `glossary` file whose content is a JSON string mapping your source term to the translation you want.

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

Saving adds or updates the terms you send and keeps the rest. To keep a name untranslated, map it to itself, as with "Acme Planner" above.

### Read the glossary

```ts
const glossary = await frenglish.getGlossaryEntries()
// [{ language: 'fr', files: [{ fileId: 'glossary', content: '{"site manager":"chef de chantier", ...}' }] }, ...]
```

The result has one entry per target language, in the same shape `saveGlossaryEntries` takes.

### Change a term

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

The new translation applies to the language you name. A changed source term (`newKey`) applies to every language.

The language is required when your project has more than one target language. Without it the request is refused.

### Delete terms

Name the terms by their source text.

```ts
// Remove the French translation only
await frenglish.deleteGlossaryEntries(['site manager'], 'fr')

// Remove the term from every language
await frenglish.deleteGlossaryEntries(['Acme Planner'])
// { success: true, removed: 2 }
```

`removed` counts the entries that were deleted.

---

## Good to know

- **Changes apply to new translations.** Text that is already translated keeps its current translation. To redo existing content with your new rules and glossary, run a full translation: set `isFullTranslation` to `true` in [`translate`](./methodDescriptions.md#translate), or use the CLI's `--isFullTranslation` option.
- **Keep the glossary focused.** List the terms that matter: product names, industry vocabulary, and words with several possible translations.
- **Dashboard and CLI.** You can also manage rules and the glossary in the dashboard. The CLI sets rules through `frenglish login`; it has no glossary command.

---

## Without the SDK

The same operations are available as `POST` requests to `https://api.frenglish.ai`, with your private API key as `apiKey` in the JSON body.

| Endpoint | Body |
| --- | --- |
| `/api/configuration/update-translation-config` | `{ apiKey, partiallyUpdatedConfig: { rules, rulesPerLanguage } }` |
| `/api/project/save-project-glossary` | `{ apiKey, entries }` |
| `/api/project/get-project-glossary` | `{ apiKey }` |
| `/api/project/modify-project-glossary-entries` | `{ apiKey, entries, language }` |
| `/api/project/delete-project-glossary-entries` | `{ apiKey, entries, language }` |

`entries` has the shapes shown above, with one difference for `modify-project-glossary-entries`: wrap the list of changes as a JSON string.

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
